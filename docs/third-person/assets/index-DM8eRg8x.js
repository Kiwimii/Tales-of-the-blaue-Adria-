(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,ee=1029,te=1030,O=1031,ne=1033,k=33776,A=33777,re=33778,ie=33779,j=35840,ae=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,M=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,De=37821,Oe=36492,ke=36494,Ae=36495,je=36283,Me=36284,Ne=36285,Pe=36286,Fe=2300,N=2301,Ie=2302,Le=2303,Re=2400,P=2401,ze=2402,F=3200,Be=`srgb`,Ve=`srgb-linear`,He=`linear`,Ue=`srgb`,We=7680,Ge=35044,Ke=2e3;function qe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Je(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ye(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Xe(){let e=Ye(`canvas`);return e.style.display=`block`,e}var Ze={};function Qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function $e(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=$e(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=$e(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function et(...e){let t=e.join(` `);t in Ze||(Ze[t]=!0,I(...e))}function tt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var nt={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},rt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},it=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),at=1234567,ot=Math.PI/180,st=180/Math.PI;function ct(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(it[e&255]+it[e>>8&255]+it[e>>16&255]+it[e>>24&255]+`-`+it[t&255]+it[t>>8&255]+`-`+it[t>>16&15|64]+it[t>>24&255]+`-`+it[n&63|128]+it[n>>8&255]+`-`+it[n>>16&255]+it[n>>24&255]+it[r&255]+it[r>>8&255]+it[r>>16&255]+it[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function lt(e,t){return(e%t+t)%t}function ut(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function dt(e,t,n){return e===t?0:(n-e)/(t-e)}function ft(e,t,n){return(1-n)*e+n*t}function pt(e,t,n,r){return ft(e,t,1-Math.exp(-n*r))}function mt(e,t=1){return t-Math.abs(lt(e,t*2)-t)}function ht(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function gt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function _t(e,t){return e+Math.floor(Math.random()*(t-e+1))}function vt(e,t){return e+Math.random()*(t-e)}function yt(e){return e*(.5-Math.random())}function bt(e){e!==void 0&&(at=e);let t=at+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xt(e){return e*ot}function St(e){return e*st}function Ct(e){return(e&e-1)==0&&e!==0}function wt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Tt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Et(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:I(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Dt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var kt={DEG2RAD:ot,RAD2DEG:st,generateUUID:ct,clamp:R,euclideanModulo:lt,mapLinear:ut,inverseLerp:dt,lerp:ft,damp:pt,pingpong:mt,smoothstep:ht,smootherstep:gt,randInt:_t,randFloat:vt,randFloatSpread:yt,seededRandom:bt,degToRad:xt,radToDeg:St,isPowerOfTwo:Ct,ceilPowerOfTwo:wt,floorPowerOfTwo:Tt,setQuaternionFromProperEuler:Et,normalize:Ot,denormalize:Dt},z=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jt.copy(this).projectOnVector(e),this.sub(jt)}reflect(e){return this.sub(jt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jt=new B,Mt=new At,V=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return et(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Nt.makeScale(e,t)),this}rotate(e){return et(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Nt.makeRotation(-e)),this}translate(e,t){return et(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Nt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nt=new V,Pt=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ft=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function It(){let e={enabled:!0,workingColorSpace:Ve,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=Rt(e.r),e.g=Rt(e.g),e.b=Rt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=zt(e.r),e.g=zt(e.g),e.b=zt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?He:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return et(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return et(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ve]:{primaries:t,whitePoint:r,transfer:He,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:r,transfer:Ue,toXYZ:Pt,fromXYZ:Ft,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),e}var Lt=It();function Rt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function zt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Bt,Vt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bt===void 0&&(Bt=Ye(`canvas`)),Bt.width=e.width,Bt.height=e.height;let t=Bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ye(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Rt(i[e]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Rt(t[e]/255)*255):t[e]=Rt(t[e]);return{data:t,width:e.width,height:e.height}}else return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ht=0,Ut=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=ct(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Wt(r[t].image)):e.push(Wt(r[t]))}else e=Wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Vt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var Gt=0,Kt=new B,qt=class r extends rt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=ct(),this.name=``,this.source=new Ut(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Kt).x}get height(){return this.source.getSize(Kt).y}get depth(){return this.source.getSize(Kt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){I(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x);break}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y);break}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null,qt.DEFAULT_MAPPING=300,qt.DEFAULT_ANISOTROPY=1;var Jt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yt=class extends rt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let r=new qt({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ut(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Xt=class extends Yt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Qt=class extends qt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$t=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/en.setFromMatrixColumn(e,0).length(),i=1/en.setFromMatrixColumn(e,1).length(),a=1/en.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nn,e,rn)}lookAt(e,t,n){let r=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),an.crossVectors(n,sn),an.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),an.crossVectors(n,sn)),an.normalize(),on.crossVectors(sn,an),r[0]=an.x,r[4]=on.x,r[8]=sn.x,r[1]=an.y,r[5]=on.y,r[9]=sn.y,r[2]=an.z,r[6]=on.z,r[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],te=r[2],O=r[6],ne=r[10],k=r[14],A=r[3],re=r[7],ie=r[11],j=r[15];return i[0]=a*x+o*T+s*te+c*A,i[4]=a*S+o*E+s*O+c*re,i[8]=a*C+o*D+s*ne+c*ie,i[12]=a*w+o*ee+s*k+c*j,i[1]=l*x+u*T+d*te+f*A,i[5]=l*S+u*E+d*O+f*re,i[9]=l*C+u*D+d*ne+f*ie,i[13]=l*w+u*ee+d*k+f*j,i[2]=p*x+m*T+h*te+g*A,i[6]=p*S+m*E+h*O+g*re,i[10]=p*C+m*D+h*ne+g*ie,i[14]=p*w+m*ee+h*k+g*j,i[3]=_*x+v*T+y*te+b*A,i[7]=_*S+v*E+y*O+b*re,i[11]=_*C+v*D+y*ne+b*ie,i[15]=_*w+v*ee+y*k+b*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,te=_*ee-v*D+y*E+b*T-x*w+S*C;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/te;return e[0]=(o*ee-s*D+c*E)*O,e[1]=(r*D-n*ee-i*E)*O,e[2]=(m*S-h*x+g*b)*O,e[3]=(d*x-u*S-f*b)*O,e[4]=(s*T-a*ee-c*w)*O,e[5]=(t*ee-r*T+i*w)*O,e[6]=(h*y-p*S-g*v)*O,e[7]=(l*S-d*y+f*v)*O,e[8]=(a*D-o*T+c*C)*O,e[9]=(n*T-t*D-i*C)*O,e[10]=(p*x-m*y+g*_)*O,e[11]=(u*y-l*x-f*_)*O,e[12]=(o*w-a*E-s*C)*O,e[13]=(t*E-n*w+r*C)*O,e[14]=(m*v-p*b-h*_)*O,e[15]=(l*b-u*v+d*_)*O,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=en.set(r[0],r[1],r[2]).length(),o=en.set(r[4],r[5],r[6]).length(),s=en.set(r[8],r[9],r[10]).length();i<0&&(a=-a),tn.copy(this);let c=1/a,l=1/o,u=1/s;return tn.elements[0]*=c,tn.elements[1]*=c,tn.elements[2]*=c,tn.elements[4]*=l,tn.elements[5]*=l,tn.elements[6]*=l,tn.elements[8]*=u,tn.elements[9]*=u,tn.elements[10]*=u,t.setFromRotationMatrix(tn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},en=new B,tn=new $t,nn=new B(0,0,0),rn=new B(1,1,1),an=new B,on=new B,sn=new B,cn=new $t,ln=new At,un=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ln.setFromEuler(this),this.setFromQuaternion(ln,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER=`XYZ`;var dn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!=0}},fn=0,pn=new B,mn=new At,hn=new $t,gn=new B,_n=new B,vn=new B,yn=new At,bn=new B(1,0,0),xn=new B(0,1,0),Sn=new B(0,0,1),Cn={type:`added`},wn={type:`removed`},Tn={type:`childadded`,child:null},En={type:`childremoved`,child:null},Dn=class e extends rt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fn++}),this.uuid=ct(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new un,r=new At,i=new B(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new V}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.multiply(mn),this}rotateOnWorldAxis(e,t){return mn.setFromAxisAngle(e,t),this.quaternion.premultiply(mn),this}rotateX(e){return this.rotateOnAxis(bn,e)}rotateY(e){return this.rotateOnAxis(xn,e)}rotateZ(e){return this.rotateOnAxis(Sn,e)}translateOnAxis(e,t){return pn.copy(e).applyQuaternion(this.quaternion),this.position.add(pn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bn,e)}translateY(e){return this.translateOnAxis(xn,e)}translateZ(e){return this.translateOnAxis(Sn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?gn.copy(e):gn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hn.lookAt(_n,gn,this.up):hn.lookAt(gn,_n,this.up),this.quaternion.setFromRotationMatrix(hn),r&&(hn.extractRotation(r.matrixWorld),mn.setFromRotationMatrix(hn),this.quaternion.premultiply(mn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(L(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wn),En.child=e,this.dispatchEvent(En),En.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cn),Tn.child=e,this.dispatchEvent(Tn),Tn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,e,vn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,yn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Dn.DEFAULT_UP=new B(0,1,0),Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var H=class extends Dn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},On={type:`move`},kn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new H,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new H,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new H,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(On)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new H;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},An={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Mn={h:0,s:0,l:0};function Nn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Be){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Lt.workingColorSpace){if(e=lt(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Nn(i,r,e+1/3),this.g=Nn(i,r,e),this.b=Nn(i,r,e-1/3)}return Lt.colorSpaceToWorking(this,r),this}setStyle(e,t=Be){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Be){let n=An[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rt(e.r),this.g=Rt(e.g),this.b=Rt(e.b),this}copyLinearToSRGB(e){return this.r=zt(e.r),this.g=zt(e.g),this.b=zt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Be){return Lt.workingToColorSpace(Pn.copy(this),e),Math.round(R(Pn.r*255,0,255))*65536+Math.round(R(Pn.g*255,0,255))*256+Math.round(R(Pn.b*255,0,255))}getHexString(e=Be){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,r=Pn.g,i=Pn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4;break}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Be){Lt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,r=Pn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(Mn);let n=ft(jn.h,Mn.h,t),r=ft(jn.s,Mn.s,t),i=ft(jn.l,Mn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new U;U.NAMES=An;var Fn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},In=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new U(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ln=class extends Dn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Rn=new B,zn=new B,Bn=new B,Vn=new B,Hn=new B,Un=new B,Wn=new B,Gn=new B,Kn=new B,qn=new B,Jn=new Jt,Yn=new Jt,Xn=new Jt,Zn=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Rn.subVectors(r,t),zn.subVectors(n,t),Bn.subVectors(e,t);let a=Rn.dot(Rn),o=Rn.dot(zn),s=Rn.dot(Bn),c=zn.dot(zn),l=zn.dot(Bn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Vn)!==null&&Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Vn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Vn.x),s.addScaledVector(a,Vn.y),s.addScaledVector(o,Vn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Jn.setScalar(0),Yn.setScalar(0),Xn.setScalar(0),Jn.fromBufferAttribute(e,t),Yn.fromBufferAttribute(e,n),Xn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jn,i.x),a.addScaledVector(Yn,i.y),a.addScaledVector(Xn,i.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),zn.subVectors(e,t),Rn.cross(zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),Rn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Hn.subVectors(r,n),Un.subVectors(i,n),Gn.subVectors(e,n);let s=Hn.dot(Gn),c=Un.dot(Gn);if(s<=0&&c<=0)return t.copy(n);Kn.subVectors(e,r);let l=Hn.dot(Kn),u=Un.dot(Kn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Hn,a);qn.subVectors(e,i);let f=Hn.dot(qn),p=Un.dot(qn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Un,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Wn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Wn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Hn,a).addScaledVector(Un,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,er):er.fromBufferAttribute(r,t),er.applyMatrix4(e.matrixWorld),this.expandByPoint(er);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),tr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),tr.copy(e.boundingBox)),tr.applyMatrix4(e.matrixWorld),this.union(tr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cr),lr.subVectors(this.max,cr),nr.subVectors(e.a,cr),rr.subVectors(e.b,cr),ir.subVectors(e.c,cr),ar.subVectors(rr,nr),or.subVectors(ir,rr),sr.subVectors(nr,ir);let t=[0,-ar.z,ar.y,0,-or.z,or.y,0,-sr.z,sr.y,ar.z,0,-ar.x,or.z,0,-or.x,sr.z,0,-sr.x,-ar.y,ar.x,0,-or.y,or.x,0,-sr.y,sr.x,0];return!fr(t,nr,rr,ir,lr)||(t=[1,0,0,0,1,0,0,0,1],!fr(t,nr,rr,ir,lr))?!1:(ur.crossVectors(ar,or),t=[ur.x,ur.y,ur.z],fr(t,nr,rr,ir,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new B,new B,new B,new B,new B,new B,new B,new B],er=new B,tr=new Qn,nr=new B,rr=new B,ir=new B,ar=new B,or=new B,sr=new B,cr=new B,lr=new B,ur=new B,dr=new B;function fr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){dr.fromArray(e,a);let o=i.x*Math.abs(dr.x)+i.y*Math.abs(dr.y)+i.z*Math.abs(dr.z),s=t.dot(dr),c=n.dot(dr),l=r.dot(dr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var pr=new B,mr=new z,hr=0,gr=class extends rt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ge,this.updateRanges=[],this.gpuType=h,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix4(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyNormalMatrix(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.transformDirection(e),this.setXYZ(t,pr.x,pr.y,pr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},_r=class extends gr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},vr=class extends gr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yr=class extends gr{constructor(e,t,n){super(new Float32Array(e),t,n)}},br=new Qn,xr=new B,Sr=new B,Cr=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?br.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(xr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Sr)),this.expandByPoint(xr.copy(e.center).sub(Sr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wr=0,Tr=new $t,Er=new Dn,Dr=new B,Or=new Qn,kr=new Qn,Ar=new B,jr=class e extends rt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wr++}),this.uuid=ct(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qe(e)?vr:_r)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tr.makeRotationFromQuaternion(e),this.applyMatrix4(Tr),this}rotateX(e){return Tr.makeRotationX(e),this.applyMatrix4(Tr),this}rotateY(e){return Tr.makeRotationY(e),this.applyMatrix4(Tr),this}rotateZ(e){return Tr.makeRotationZ(e),this.applyMatrix4(Tr),this}translate(e,t,n){return Tr.makeTranslation(e,t,n),this.applyMatrix4(Tr),this}scale(e,t,n){return Tr.makeScale(e,t,n),this.applyMatrix4(Tr),this}lookAt(e){return Er.lookAt(e),Er.updateMatrix(),this.applyMatrix4(Er.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new yr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Or.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(this.boundingBox.min,Or.min),this.boundingBox.expandByPoint(Ar),Ar.addVectors(this.boundingBox.max,Or.max),this.boundingBox.expandByPoint(Ar)):(this.boundingBox.expandByPoint(Or.min),this.boundingBox.expandByPoint(Or.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(Or.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];kr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ar.addVectors(Or.min,kr.min),Or.expandByPoint(Ar),Ar.addVectors(Or.max,kr.max),Or.expandByPoint(Ar)):(Or.expandByPoint(kr.min),Or.expandByPoint(kr.max))}Or.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ar.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ar));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ar.fromBufferAttribute(a,t),o&&(Dr.fromBufferAttribute(e,t),Ar.add(Dr)),r=Math.max(r,n.distanceToSquared(Ar))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new gr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let c=new B,l=new B,u=new B,d=new z,f=new z,p=new z,m=new B,h=new B;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new B,y=new B,b=new B,x=new B;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new gr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ar.fromBufferAttribute(e,t),Ar.normalize(),e.setXYZ(t,Ar.x,Ar.y,Ar.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new gr(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ge,this.updateRanges=[],this.version=0,this.uuid=ct()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ct()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ct()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nr=new B,Pr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix4(e),this.setXYZ(t,Nr.x,Nr.y,Nr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyNormalMatrix(e),this.setXYZ(t,Nr.x,Nr.y,Nr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.transformDirection(e),this.setXYZ(t,Nr.x,Nr.y,Nr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),r=Ot(r,this.array),i=Ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Qe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new gr(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Fr=0,Ir=class extends rt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fr++}),this.uuid=ct(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=We,this.stencilZFail=We,this.stencilZPass=We,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){I(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors==`number`?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Lr=class extends Ir{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rr,zr=new B,Br=new B,Vr=new B,Hr=new z,Ur=new z,Wr=new $t,Gr=new B,Kr=new B,qr=new B,Jr=new z,Yr=new z,Xr=new z,Zr=class extends Dn{constructor(e=new Lr){if(super(),this.isSprite=!0,this.type=`Sprite`,Rr===void 0){Rr=new jr;let e=new Mr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute(`position`,new Pr(e,3,0,!1)),Rr.setAttribute(`uv`,new Pr(e,2,3,!1))}this.geometry=Rr,this.material=e,this.center=new z(.5,.5),this.count=1}raycast(e,t){e.camera===null&&L(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Br.setFromMatrixScale(this.matrixWorld),Wr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-Vr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Qr(Gr.set(-.5,-.5,0),Vr,a,Br,r,i),Qr(Kr.set(.5,-.5,0),Vr,a,Br,r,i),Qr(qr.set(.5,.5,0),Vr,a,Br,r,i),Jr.set(0,0),Yr.set(1,0),Xr.set(1,1);let o=e.ray.intersectTriangle(Gr,Kr,qr,!1,zr);if(o===null&&(Qr(Kr.set(-.5,.5,0),Vr,a,Br,r,i),Yr.set(0,1),o=e.ray.intersectTriangle(Gr,qr,Kr,!1,zr),o===null))return;let s=e.ray.origin.distanceTo(zr);s<e.near||s>e.far||t.push({distance:s,point:zr.clone(),uv:Zn.getInterpolation(zr,Gr,Kr,qr,Jr,Yr,Xr,new z),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Qr(e,t,n,r,i,a){Hr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Ur.copy(Hr):(Ur.x=a*Hr.x-i*Hr.y,Ur.y=i*Hr.x+a*Hr.y),e.copy(t),e.x+=Ur.x,e.y+=Ur.y,e.applyMatrix4(Wr)}var $r=new B,ei=new B,ti=new B,ni=new B,ri=new B,ii=new B,ai=new B,oi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($r.copy(this.origin).addScaledVector(this.direction,t),$r.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ei.copy(e).add(t).multiplyScalar(.5),ti.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(ei);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ti),o=ni.dot(this.direction),s=-ni.dot(ti),c=ni.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ei).addScaledVector(ti,d),f}intersectSphere(e,t){$r.subVectors(e.center,this.origin);let n=$r.dot(this.direction),r=$r.dot($r)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,$r)!==null}intersectTriangle(e,t,n,r,i){ri.subVectors(t,e),ii.subVectors(n,e),ai.crossVectors(ri,ii);let a=this.direction.dot(ai),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);let s=o*this.direction.dot(ii.crossVectors(ni,ii));if(s<0)return null;let c=o*this.direction.dot(ri.cross(ni));if(c<0||s+c>a)return null;let l=-o*ni.dot(ai);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends Ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ci=new $t,li=new oi,ui=new Cr,di=new B,fi=new B,pi=new B,mi=new B,hi=new B,gi=new B,_i=new B,vi=new B,W=class extends Dn{constructor(e=new jr,t=new si){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){gi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(hi.fromBufferAttribute(s,e),a?gi.addScaledVector(hi,r):gi.addScaledVector(hi.sub(t),r))}t.add(gi)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ui.copy(n.boundingSphere),ui.applyMatrix4(i),li.copy(e.ray).recast(e.near),!(ui.containsPoint(li.origin)===!1&&(li.intersectSphere(ui,di)===null||li.origin.distanceToSquared(di)>(e.far-e.near)**2))&&(ci.copy(i).invert(),li.copy(e.ray).applyMatrix4(ci),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=bi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=bi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=bi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=bi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function yi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;vi.copy(s),vi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(vi);return l<n.near||l>n.far?null:{distance:l,point:vi.clone(),object:e}}function bi(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,fi),e.getVertexPosition(c,pi),e.getVertexPosition(l,mi);let u=yi(e,t,n,r,fi,pi,mi,_i);if(u){let e=new B;Zn.getBarycoord(_i,fi,pi,mi,e),i&&(u.uv=Zn.getInterpolatedAttribute(i,s,c,l,e,new z)),a&&(u.uv1=Zn.getInterpolatedAttribute(a,s,c,l,e,new z)),o&&(u.normal=Zn.getInterpolatedAttribute(o,s,c,l,e,new B),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new B,materialIndex:0};Zn.getNormal(fi,pi,mi,t.normal),u.face=t,u.barycoord=e}return u}var xi=class extends qt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Si=class extends gr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ci=new $t,wi=new $t,Ti=[],Ei=new Qn,Di=new $t,Oi=new W,ki=new Cr,Ai=class extends W{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Di)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),Ei.copy(e.boundingBox).applyMatrix4(Ci),this.boundingBox.union(Ei)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ci),ki.copy(e.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(ki)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Oi.geometry=this.geometry,Oi.material=this.material,Oi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ki.copy(this.boundingSphere),ki.applyMatrix4(n),e.ray.intersectsSphere(ki)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Ci),wi.multiplyMatrices(n,Ci),Oi.matrixWorld=wi,Oi.raycast(e,Ti);for(let e=0,n=Ti.length;e<n;e++){let n=Ti[e];n.instanceId=i,n.object=this,t.push(n)}Ti.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xi(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new B,Mi=new B,Ni=new V,Pi=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ji.subVectors(n,t).cross(Mi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ji),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ni.getNormalMatrix(e),r=this.coplanarPoint(ji).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Cr,Ii=new z(.5,.5),Li=new B,Ri=class{constructor(e=new Pi,t=new Pi,n=new Pi,r=new Pi,i=new Pi,a=new Pi){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ke,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476+Ii.distanceTo(e.center),Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Li.x=r.normal.x>0?e.max.x:e.min.x,Li.y=r.normal.y>0?e.max.y:e.min.y,Li.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Li)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zi=class extends qt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Bi=class extends qt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vi=class extends qt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ut(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Hi=class extends Vi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ui=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wi=class e extends jr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new yr(c,3)),this.setAttribute(`normal`,new yr(l,3)),this.setAttribute(`uv`,new yr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Gi=class e extends jr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new B,g=new B;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new yr(o,3)),this.setAttribute(`normal`,new yr(s,3)),this.setAttribute(`uv`,new yr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ki=class e extends jr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new yr(a,3)),this.setAttribute(`normal`,new yr(o,3)),this.setAttribute(`uv`,new yr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qi=class e extends jr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new yr(u,3)),this.setAttribute(`normal`,new yr(d,3)),this.setAttribute(`uv`,new yr(f,2));function _(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class e extends qi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yi=class e extends jr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new yr(i,3)),this.setAttribute(`normal`,new yr(i.slice(),3)),this.setAttribute(`uv`,new yr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Xi=class e extends Yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Zi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new z:new B);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new $t;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qi=class extends Zi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$i=class extends Qi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ea(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ta=new B,na=new B,ra=new ea,ia=new ea,aa=new ea,oa=class extends Zi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(na.subVectors(r[0],r[1]).add(r[0]),c=na);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ta.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ta),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ra.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),ia.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),aa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ra.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),ia.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),aa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ra.calc(s),ia.calc(s),aa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sa(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ca(e,t){let n=1-e;return n*n*t}function la(e,t){return 2*(1-e)*e*t}function ua(e,t){return e*e*t}function da(e,t,n,r){return ca(e,t)+la(e,n)+ua(e,r)}function fa(e,t){let n=1-e;return n*n*n*t}function pa(e,t){let n=1-e;return 3*n*n*e*t}function ma(e,t){return 3*(1-e)*e*e*t}function ha(e,t){return e*e*e*t}function ga(e,t,n,r,i){return fa(e,t)+pa(e,n)+ma(e,r)+ha(e,i)}var _a=class extends Zi{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,r.x,i.x,a.x,o.x),ga(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends Zi{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,r.x,i.x,a.x,o.x),ga(e,r.y,i.y,a.y,o.y),ga(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Zi{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Zi{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Zi{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(da(e,r.x,i.x,a.x),da(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Zi{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(da(e,r.x,i.x,a.x),da(e,r.y,i.y,a.y),da(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Zi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(sa(o,s.x,c.x,l.x,u.x),sa(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},wa=Object.freeze({__proto__:null,ArcCurve:$i,CatmullRomCurve3:oa,CubicBezierCurve:_a,CubicBezierCurve3:va,EllipseCurve:Qi,LineCurve:ya,LineCurve3:ba,QuadraticBezierCurve:xa,QuadraticBezierCurve3:Sa,SplineCurve:Ca}),Ta=class extends Zi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new wa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new wa[n.type]().fromJSON(n))}return this}},Ea=class extends Ta{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ya(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new xa(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new _a(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ca([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Qi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Da=class extends Ea{constructor(e){super(e),this.uuid=ct(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Ea().fromJSON(n))}return this}};function Oa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ka(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ia(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ja(a,o,n,s,c,l,0),o}function ka(e,t,n,r,i){let a;if(i===oo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ro(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ro(i/r|0,e[i],e[i+1],a);return a&&Ya(a,a.next)&&(io(a),a=a.next),a}function Aa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ya(n,n.next)||Ja(n.prev,n,n.next)===0)){if(io(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ja(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Va(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Na(e,r,i,a):Ma(e)){t.push(c.i,e.i,l.i),io(e),e=l.next,s=l.next;continue}if(e=l,e===s){o?o===1?(e=Pa(Aa(e),t),ja(e,t,n,r,i,a,2)):o===2&&Fa(e,t,n,r,i,a):ja(Aa(e),t,n,r,i,a,1);break}}}function Ma(e){let t=e.prev,n=e,r=e.next;if(Ja(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ka(i,s,a,c,o,l,m.x,m.y)&&Ja(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Na(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ja(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ua(p,m,t,n,r),v=Ua(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ka(s,u,c,d,l,f,y.x,y.y)&&Ja(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ka(s,u,c,d,l,f,b.x,b.y)&&Ja(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ka(s,u,c,d,l,f,y.x,y.y)&&Ja(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ka(s,u,c,d,l,f,b.x,b.y)&&Ja(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Pa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ya(r,i)&&Xa(r,n,n.next,i)&&eo(r,i)&&eo(i,r)&&(t.push(r.i,n.i,i.i),io(n),io(n.next),n=e=i),n=n.next}while(n!==e);return Aa(n)}function Fa(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&qa(o,e)){let s=no(o,e);o=Aa(o,o.next),s=Aa(s,s.next),ja(o,t,n,r,i,a,0),ja(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ia(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ka(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Wa(o))}i.sort(La);for(let e=0;e<i.length;e++)n=Ra(i[e],n);return n}function La(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ra(e,t){let n=za(e,t);if(!n)return t;let r=no(n,e);return Aa(r,r.next),Aa(n,n.next)}function za(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ya(e,n))return n;do{if(Ya(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Ga(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);eo(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ba(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ba(e,t){return Ja(e.prev,e,t.prev)<0&&Ja(t.next,e,e.next)<0}function Va(e,t,n,r){let i=e;do i.z===0&&(i.z=Ua(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ha(i)}function Ha(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ua(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Wa(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Ga(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ka(e,t,n,r,i,a,o,s){return!(e===o&&t===s)&&Ga(e,t,n,r,i,a,o,s)}function qa(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!$a(e,t)&&(eo(e,t)&&eo(t,e)&&to(e,t)&&(Ja(e.prev,e,t.prev)||Ja(e,t.prev,t))||Ya(e,t)&&Ja(e.prev,e,e.next)>0&&Ja(t.prev,t,t.next)>0)}function Ja(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ya(e,t){return e.x===t.x&&e.y===t.y}function Xa(e,t,n,r){let i=Qa(Ja(e,t,n)),a=Qa(Ja(e,t,r)),o=Qa(Ja(n,r,e)),s=Qa(Ja(n,r,t));return!!(i!==a&&o!==s||i===0&&Za(e,n,t)||a===0&&Za(e,r,t)||o===0&&Za(n,e,r)||s===0&&Za(n,t,r))}function Za(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Qa(e){return e>0?1:e<0?-1:0}function $a(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Xa(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function eo(e,t){return Ja(e.prev,e,e.next)<0?Ja(e,t,e.next)>=0&&Ja(e,e.prev,t)>=0:Ja(e,t,e.prev)<0||Ja(e,e.next,t)<0}function to(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function no(e,t){let n=ao(e.i,e.x,e.y),r=ao(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ro(e,t,n,r){let i=ao(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function io(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ao(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function oo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var so=class{static triangulate(e,t,n=2){return Oa(e,t,n)}},co=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];lo(e),uo(n,e);let a=e.length;t.forEach(lo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,uo(n,t[e]);let o=so.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function lo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function uo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var fo=class e extends Yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},po=class e extends Yi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},mo=class e extends jr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ho=class e extends jr{constructor(e=new Da([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new yr(r,3)),this.setAttribute(`normal`,new yr(i,3)),this.setAttribute(`uv`,new yr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;co.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];co.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=co.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return go(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function go(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var _o=class e extends jr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new yr(p,3)),this.setAttribute(`normal`,new yr(m,3)),this.setAttribute(`uv`,new yr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},vo=class e extends jr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new yr(c,3)),this.setAttribute(`normal`,new yr(l,3)),this.setAttribute(`uv`,new yr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},yo=class e extends jr{constructor(e=new Sa(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new yr(u,3)),this.setAttribute(`normal`,new yr(d,3)),this.setAttribute(`uv`,new yr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new wa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function bo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(So(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(So(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function xo(e){let t={};for(let n=0;n<e.length;n++){let r=bo(e[n]);for(let e in r)t[e]=r[e]}return t}function So(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Co(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function wo(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var To={clone:bo,merge:xo},Eo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Do=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oo=class extends Ir{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eo,this.fragmentShader=Do,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=Co(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Jt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new $t().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ko=class extends Oo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ao=class extends Ir{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jo=class extends Ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=F,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mo=class extends Ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function No(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Po=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Fo=class extends Po{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Re,endingEnd:Re}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case P:i=e,o=2*t-n;break;case ze:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case P:a=e,s=2*n-t;break;case ze:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Io=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Lo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ro=class extends Po{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[p]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},zo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ro(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fe:t=this.InterpolantFactoryMethodDiscrete;break;case N:t=this.InterpolantFactoryMethodLinear;break;case Ie:t=this.InterpolantFactoryMethodSmooth;break;case Le:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fe;case this.InterpolantFactoryMethodLinear:return N;case this.InterpolantFactoryMethodSmooth:return Ie;case this.InterpolantFactoryMethodBezier:return Le}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Je(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ie,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};zo.prototype.ValueTypeName=``,zo.prototype.TimeBufferType=Float32Array,zo.prototype.ValueBufferType=Float32Array,zo.prototype.DefaultInterpolation=N;var Bo=class extends zo{constructor(e,t,n){super(e,t,n)}};Bo.prototype.ValueTypeName=`bool`,Bo.prototype.ValueBufferType=Array,Bo.prototype.DefaultInterpolation=Fe,Bo.prototype.InterpolantFactoryMethodLinear=void 0,Bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends zo{constructor(e,t,n,r){super(e,t,n,r)}};Vo.prototype.ValueTypeName=`color`;var Ho=class extends zo{constructor(e,t,n,r){super(e,t,n,r)}};Ho.prototype.ValueTypeName=`number`;var Uo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)At.slerpFlat(i,0,a,c-o,a,c,s);return i}},Wo=class extends zo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Uo(this.times,this.values,this.getValueSize(),e)}};Wo.prototype.ValueTypeName=`quaternion`,Wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends zo{constructor(e,t,n){super(e,t,n)}};Go.prototype.ValueTypeName=`string`,Go.prototype.ValueBufferType=Array,Go.prototype.DefaultInterpolation=Fe,Go.prototype.InterpolantFactoryMethodLinear=void 0,Go.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends zo{constructor(e,t,n,r){super(e,t,n,r)}};Ko.prototype.ValueTypeName=`vector`;var qo=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},Jo=class{constructor(e){this.manager=e===void 0?qo:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jo.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Yo=class extends Dn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xo=class extends Yo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zo=new $t,Qo=new B,$o=new B,es=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Qo.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qo),$o.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($o),t.updateMatrixWorld(),Zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ts=new B,ns=new At,rs=new B,is=class extends Dn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ts,ns,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ts,ns,rs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ts,ns,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ts,ns,rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},as=new B,os=new z,ss=new z,cs=class extends is{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=st*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ot*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return st*2*Math.atan(Math.tan(ot*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,os,ss),t.subVectors(ss,os)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ot*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=class extends es{constructor(){super(new cs(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=st*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},us=class extends Yo{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ls}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ds=class extends es{constructor(){super(new cs(90,1,.5,500)),this.isPointLightShadow=!0}},fs=class extends Yo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ds}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ps=class extends is{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ms=class extends es{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends Yo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new ms}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},gs=-90,_s=1,vs=class extends Dn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cs(gs,_s,e,t);r.layers=this.layers,this.add(r);let i=new cs(gs,_s,e,t);i.layers=this.layers,this.add(i);let a=new cs(gs,_s,e,t);a.layers=this.layers,this.add(a);let o=new cs(gs,_s,e,t);o.layers=this.layers,this.add(o);let s=new cs(gs,_s,e,t);s.layers=this.layers,this.add(s);let c=new cs(gs,_s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ys=class extends cs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},bs=`\\[\\]\\.:\\/`,xs=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ss=`[^\\[\\]\\.:\\/]`,Cs=`[^`+bs.replace(`\\.`,``)+`]`,ws=`((?:WC+[\\/:])*)`.replace(`WC`,Ss),Ts=`(WCOD+)?`.replace(`WCOD`,Cs),Es=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ss),Ds=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ss),Os=RegExp(`^`+ws+Ts+Es+Ds+`$`),ks=[`material`,`materials`,`bones`,`map`],As=class{constructor(e,t,n){let r=n||js.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},js=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(xs,``)}static parseTrackName(e){let t=Os.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);ks.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;L(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};js.Composite=As,js.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},js.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},js.prototype.GetterByBindingType=[js.prototype._getValue_direct,js.prototype._getValue_array,js.prototype._getValue_arrayElement,js.prototype._getValue_toArray],js.prototype.SetterByBindingTypeAndVersioning=[[js.prototype._setValue_direct,js.prototype._setValue_direct_setNeedsUpdate,js.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[js.prototype._setValue_array,js.prototype._setValue_array_setNeedsUpdate,js.prototype._setValue_array_setMatrixWorldNeedsUpdate],[js.prototype._setValue_arrayElement,js.prototype._setValue_arrayElement_setNeedsUpdate,js.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[js.prototype._setValue_fromArray,js.prototype._setValue_fromArray_setNeedsUpdate,js.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ms=new $t,Ns=class{constructor(e,t,n=0,r=1/0){this.ray=new oi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new dn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Ms.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ms),this}intersectObject(e,t=!0,n=[]){return Fs(e,this,n,t),n.sort(Ps),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Fs(e[r],this,n,t);return n.sort(Ps),n}};function Ps(e,t){return e.distance-t.distance}function Fs(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Fs(r[e],t,n,!0)}}(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Is(e,t,n,r){let i=Ls(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case ee:return e*t/i.components*i.byteLength;case te:return e*t*2/i.components*i.byteLength;case O:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ne:return e*t*4/i.components*i.byteLength;case k:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case re:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case se:return Math.max(e,16)*Math.max(t,8)/4;case j:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case De:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Oe:case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ne:case Pe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ls(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`185`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`185`);function Rs(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function zs(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Bs={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,lights_fragment_begin:`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <cube_uv_reflection_fragment>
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},G={common:{diffuse:{value:new U(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new U(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(16777215)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},Vs={basic:{uniforms:xo([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:Bs.meshbasic_vert,fragmentShader:Bs.meshbasic_frag},lambert:{uniforms:xo([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:Bs.meshlambert_vert,fragmentShader:Bs.meshlambert_frag},phong:{uniforms:xo([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bs.meshphong_vert,fragmentShader:Bs.meshphong_frag},standard:{uniforms:xo([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bs.meshphysical_vert,fragmentShader:Bs.meshphysical_frag},toon:{uniforms:xo([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:Bs.meshtoon_vert,fragmentShader:Bs.meshtoon_frag},matcap:{uniforms:xo([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:Bs.meshmatcap_vert,fragmentShader:Bs.meshmatcap_frag},points:{uniforms:xo([G.points,G.fog]),vertexShader:Bs.points_vert,fragmentShader:Bs.points_frag},dashed:{uniforms:xo([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bs.linedashed_vert,fragmentShader:Bs.linedashed_frag},depth:{uniforms:xo([G.common,G.displacementmap]),vertexShader:Bs.depth_vert,fragmentShader:Bs.depth_frag},normal:{uniforms:xo([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:Bs.meshnormal_vert,fragmentShader:Bs.meshnormal_frag},sprite:{uniforms:xo([G.sprite,G.fog]),vertexShader:Bs.sprite_vert,fragmentShader:Bs.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bs.background_vert,fragmentShader:Bs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:Bs.backgroundCube_vert,fragmentShader:Bs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bs.cube_vert,fragmentShader:Bs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bs.equirect_vert,fragmentShader:Bs.equirect_frag},distance:{uniforms:xo([G.common,G.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bs.distance_vert,fragmentShader:Bs.distance_frag},shadow:{uniforms:xo([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:Bs.shadow_vert,fragmentShader:Bs.shadow_frag}};Vs.physical={uniforms:xo([Vs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:Bs.meshphysical_vert,fragmentShader:Bs.meshphysical_frag};var Hs={r:0,b:0,g:0},Us=new $t,Ws=new V;Ws.set(-1,0,0,0,1,0,0,0,1);function Gs(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new W(new Wi(1,1,1),new Oo({name:`BackgroundCubeMaterial`,uniforms:bo(Vs.backgroundCube.uniforms),vertexShader:Vs.backgroundCube.vertexShader,fragmentShader:Vs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Us.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ws),l.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Ue,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new W(new mo(2,2),new Oo({name:`BackgroundMaterial`,uniforms:bo(Vs.background.uniforms),vertexShader:Vs.background.vertexShader,fragmentShader:Vs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(i.colorSpace)!==Ue,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Hs,wo(e)),n.buffers.color.setClear(Hs.r,Hs.g,Hs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ks(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function qs(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Js(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return!(t!==1023&&r.convert(t)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(I(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ys(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Pi,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Xs=4,Zs=[.125,.215,.35,.446,.526,.582],Qs=20,$s=256,ec=new ps,tc=new U,nc=null,rc=0,ic=0,ac=!1,oc=new B,sc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=oc}=i;nc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,rc,ic),this._renderer.xr.enabled=ac,e.scissorTest=!1,uc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),rc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:g,format:w,colorSpace:Ve,depthBuffer:!1},r=lc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=cc(r)),this._blurMaterial=fc(r,e,t),this._ggxMaterial=dc(r,e,t)}return r}_compileMaterial(e){let t=new W(new jr,e);this._renderer.compile(t,ec)}_sceneToCubeUV(e,t,n,r,i){let a=new cs(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(tc),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new W(new Wi,new si({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(tc),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;uc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;uc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,ec)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Xs?n-d+Xs:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,uc(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,ec),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,uc(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,ec)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&L(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/(2*Qs-1),p=i/f,m=isFinite(i)?1+Math.floor(3*p):Qs;m>Qs&&I(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qs}`);let h=[],g=0;for(let e=0;e<Qs;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];uc(t,3*v*(r>_-Xs?r-_+Xs:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,ec)}};function cc(e){let t=[],n=[],r=[],i=e,a=e-Xs+1+Zs.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-Xs?s=Zs[o-e+Xs-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new jr;h.setAttribute(`position`,new gr(f,3)),h.setAttribute(`uv`,new gr(p,2)),h.setAttribute(`faceIndex`,new gr(m,1)),r.push(new W(h,null)),i>Xs&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function lc(e,t,n){let r=new Xt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function uc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function dc(e,t,n){return new Oo({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:$s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:hc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function fc(e,t,n){let r=new Float32Array(Qs),i=new B(0,1,0);return new Oo({name:`SphericalGaussianBlur`,defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function pc(){return new Oo({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function mc(){return new Oo({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function hc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var gc=class extends Xt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new zi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wi(5,5,5),i=new Oo({name:`CubemapFromEquirect`,uniforms:bo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new W(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new vs(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function _c(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new gc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}else return null}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new sc(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new sc(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function vc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&et(`WebGLRenderer: `+e+` extension not supported.`),t}}}function yc(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?vr:_r)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function bc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function xc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r);break}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Sc(e,t,n){let r=new WeakMap,i=new Jt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Zt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new z(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Cc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var wc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Tc(e,t,n,r,i,a){let o=new Xt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,depthTexture:i?new Vi(t,n):void 0}),s=new Xt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new jr;c.setAttribute(`position`,new yr([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute(`uv`,new yr([0,2,0,0,2,0],2));let l=new ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new W(c,l),d=new ps(-1,1,1,-1,0,1),f=null,p=null,m=!1,h,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(m||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),h=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=h,m=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(f!==e.outputColorSpace||p!==e.toneMapping){f=e.outputColorSpace,p=e.toneMapping,l.defines={},Lt.getTransfer(f)===`srgb`&&(l.defines.SRGB_TRANSFER=``);let t=wc[p];t&&(l.defines[t]=``),l.needsUpdate=!0}l.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}var Ec=new qt,Dc=new Vi(1,1),Oc=new Zt,kc=new Qt,Ac=new zi,jc=[],Mc=[],Nc=new Float32Array(16),Pc=new Float32Array(9),Fc=new Float32Array(4);function Ic(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=jc[i];if(a===void 0&&(a=new Float32Array(i),jc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Lc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Rc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function zc(e,t){let n=Mc[t];n===void 0&&(n=new Int32Array(t),Mc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Bc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lc(n,t))return;e.uniform2fv(this.addr,t),Rc(n,t)}}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Lc(n,t))return;e.uniform3fv(this.addr,t),Rc(n,t)}}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lc(n,t))return;e.uniform4fv(this.addr,t),Rc(n,t)}}function Wc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rc(n,t)}else{if(Lc(n,r))return;Fc.set(r),e.uniformMatrix2fv(this.addr,!1,Fc),Rc(n,r)}}function Gc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rc(n,t)}else{if(Lc(n,r))return;Pc.set(r),e.uniformMatrix3fv(this.addr,!1,Pc),Rc(n,r)}}function Kc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Lc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rc(n,t)}else{if(Lc(n,r))return;Nc.set(r),e.uniformMatrix4fv(this.addr,!1,Nc),Rc(n,r)}}function qc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lc(n,t))return;e.uniform2iv(this.addr,t),Rc(n,t)}}function Yc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lc(n,t))return;e.uniform3iv(this.addr,t),Rc(n,t)}}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lc(n,t))return;e.uniform4iv(this.addr,t),Rc(n,t)}}function Zc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Lc(n,t))return;e.uniform2uiv(this.addr,t),Rc(n,t)}}function $c(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Lc(n,t))return;e.uniform3uiv(this.addr,t),Rc(n,t)}}function el(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Lc(n,t))return;e.uniform4uiv(this.addr,t),Rc(n,t)}}function tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Dc.compareFunction=n.isReversedDepthBuffer()?518:515,a=Dc):a=Ec,n.setTexture2D(t||a,i)}function nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||kc,i)}function rl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Ac,i)}function il(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Oc,i)}function al(e){switch(e){case 5126:return Bc;case 35664:return Vc;case 35665:return Hc;case 35666:return Uc;case 35674:return Wc;case 35675:return Gc;case 35676:return Kc;case 5124:case 35670:return qc;case 35667:case 35671:return Jc;case 35668:case 35672:return Yc;case 35669:case 35673:return Xc;case 5125:return Zc;case 36294:return Qc;case 36295:return $c;case 36296:return el;case 35678:case 36198:case 36298:case 36306:case 35682:return tl;case 35679:case 36299:case 36307:return nl;case 35680:case 36300:case 36308:case 36293:return rl;case 36289:case 36303:case 36311:case 36292:return il}}function ol(e,t){e.uniform1fv(this.addr,t)}function sl(e,t){let n=Ic(t,this.size,2);e.uniform2fv(this.addr,n)}function cl(e,t){let n=Ic(t,this.size,3);e.uniform3fv(this.addr,n)}function ll(e,t){let n=Ic(t,this.size,4);e.uniform4fv(this.addr,n)}function ul(e,t){let n=Ic(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dl(e,t){let n=Ic(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fl(e,t){let n=Ic(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pl(e,t){e.uniform1iv(this.addr,t)}function ml(e,t){e.uniform2iv(this.addr,t)}function hl(e,t){e.uniform3iv(this.addr,t)}function gl(e,t){e.uniform4iv(this.addr,t)}function _l(e,t){e.uniform1uiv(this.addr,t)}function vl(e,t){e.uniform2uiv(this.addr,t)}function yl(e,t){e.uniform3uiv(this.addr,t)}function bl(e,t){e.uniform4uiv(this.addr,t)}function xl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Dc:Ec;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||kc,a[e])}function Cl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Ac,a[e])}function wl(e,t,n){let r=this.cache,i=t.length,a=zc(n,i);Lc(r,a)||(e.uniform1iv(this.addr,a),Rc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Oc,a[e])}function Tl(e){switch(e){case 5126:return ol;case 35664:return sl;case 35665:return cl;case 35666:return ll;case 35674:return ul;case 35675:return dl;case 35676:return fl;case 5124:case 35670:return pl;case 35667:case 35671:return ml;case 35668:case 35672:return hl;case 35669:case 35673:return gl;case 5125:return _l;case 36294:return vl;case 36295:return yl;case 36296:return bl;case 35678:case 36198:case 36298:case 36306:case 35682:return xl;case 35679:case 36299:case 36307:return Sl;case 35680:case 36300:case 36308:case 36293:return Cl;case 36289:case 36303:case 36311:case 36292:return wl}}var El=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=al(t.type)}},Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tl(t.type)}},Ol=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function Al(e,t){e.seq.push(t),e.map[t.id]=t}function jl(e,t,n){let r=e.name,i=r.length;for(kl.lastIndex=0;;){let a=kl.exec(r),o=kl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Al(n,l===void 0?new El(s,e,t):new Dl(s,e,t));break}else{let e=n.map[s];e===void 0&&(e=new Ol(s),Al(n,e)),n=e}}}var Ml=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);jl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Nl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Pl=37297,Fl=0;function Il(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ll=new V;function Rl(e){Lt._getMatrix(Ll,Lt.workingColorSpace,e);let t=`mat3( ${Ll.elements.map(e=>e.toFixed(4))} )`;switch(Lt.getTransfer(e)){case He:return[t,`LinearTransferOETF`];case Ue:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function zl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Il(e.getShaderSource(t),r)}else return i}function Bl(e,t){let n=Rl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Vl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Hl(e,t){let n=Vl[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ul=new B;function Wl(){return Lt.getLuminanceCoefficients(Ul),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ul.x.toFixed(4)}, ${Ul.y.toFixed(4)}, ${Ul.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Gl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Jl).join(`
`)}function Kl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ql(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Jl(e){return e!==``}function Yl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(e){return e.replace(Zl,eu)}var $l=new Map;function eu(e,t){let n=Bs[t];if(n===void 0){let e=$l.get(t);if(e!==void 0)n=Bs[e],I(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Ql(n)}var tu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nu(e){return e.replace(tu,ru)}function ru(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function iu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var au={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ou(e){return au[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var su={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function cu(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:su[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var lu={302:`ENVMAP_MODE_REFRACTION`};function uu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:lu[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var du={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function fu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:du[e.combine]||`ENVMAP_BLENDING_NONE`}function pu(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function mu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ou(n),l=cu(n),u=uu(n),d=fu(n),f=pu(n),p=Gl(n),m=Kl(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Jl).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Jl).join(`
`),_.length>0&&(_+=`
`)):(g=[iu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Jl).join(`
`),_=[iu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Bs.tonemapping_pars_fragment,n.toneMapping===0?``:Hl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Bs.colorspace_pars_fragment,Bl(`linearToOutputTexel`,n.outputColorSpace),Wl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Jl).join(`
`)),o=Ql(o),o=Yl(o,n),o=Xl(o,n),s=Ql(s),s=Yl(s,n),s=Xl(s,n),o=nu(o),s=nu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Nl(i,i.VERTEX_SHADER,y),S=Nl(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=zl(i,x,`vertex`),n=zl(i,S,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Ml(i,h),T=ql(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Pl)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Fl++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var hu=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _u(e),t.set(e,n)),n}},_u=class{constructor(e){this.id=hu++,this.code=e,this.usedTimes=0}};function vu(e){return e===1030||e===37490||e===36285}function yu(e,t,n,r,i,a){let o=new dn,s=new gu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,ee,te,O;if(C){let e=Vs[C];D=e.vertexShader,ee=e.fragmentShader}else{D=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),te=e.id,O=t.id}let ne=e.getRenderTarget(),k=e.state.buffers.depth.getReversed(),A=h.isInstancedMesh===!0,re=h.isBatchedMesh===!0,ie=!!i.map,j=!!i.matcap,ae=!!x,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,M=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.dispersion>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=pe&&!!i.anisotropyMap,be=me&&!!i.clearcoatMap,xe=me&&!!i.clearcoatNormalMap,Se=me&&!!i.clearcoatRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,Ee=_e&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=ve&&!!i.transmissionMap,je=ve&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,Pe=i.alphaTest>0,Fe=!!i.alphaHash,N=!!i.extensions,Ie=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Le={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:ee,defines:i.defines,customVertexShaderID:te,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:re,batchingColor:re&&h._colorsTexture!==null,instancing:A,instancingColor:A&&h.instanceColor!==null,instancingMorph:A&&h.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:j,envMap:ae,envMapMode:ae&&x.mapping,envMapCubeUVHeight:S,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&vu(i.normalMap.format),metalnessMap:M,roughnessMap:fe,anisotropy:pe,anisotropyMap:ye,clearcoat:me,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,dispersion:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:ve,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Pe,alphaHash:Fe,combine:i.combine,mapUv:ie&&m(i.map.channel),aoMapUv:oe&&m(i.aoMap.channel),lightMapUv:se&&m(i.lightMap.channel),bumpMapUv:ce&&m(i.bumpMap.channel),normalMapUv:le&&m(i.normalMap.channel),displacementMapUv:ue&&m(i.displacementMap.channel),emissiveMapUv:de&&m(i.emissiveMap.channel),metalnessMapUv:M&&m(i.metalnessMap.channel),roughnessMapUv:fe&&m(i.roughnessMap.channel),anisotropyMapUv:ye&&m(i.anisotropyMap.channel),clearcoatMapUv:be&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(i.sheenRoughnessMap.channel),specularMapUv:De&&m(i.specularMap.channel),specularColorMapUv:Oe&&m(i.specularColorMap.channel),specularIntensityMapUv:ke&&m(i.specularIntensityMap.channel),transmissionMapUv:Ae&&m(i.transmissionMap.channel),thicknessMapUv:je&&m(i.thicknessMap.channel),alphaMapUv:Ne&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(ie||Ne),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&Lt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:N&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(N&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Vs[t];n=To.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new mu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function bu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function xu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Su(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Cu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t,a){n.length>1&&n.sort(e||xu),r.length>1&&r.sort(t||Su),i.length>1&&i.sort(t||Su),a&&(n.reverse(),r.reverse(),i.reverse())}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function wu(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Cu,e.set(t,[i])):n>=r.length?(i=new Cu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Tu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=n,n}}}function Eu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Du=0;function Ou(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ku(e){let t=new Tu,n=Eu(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new B);let i=new B,a=new $t,o=new $t;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Ou);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Du++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Au(e){let t=new ku(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function ju(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Au(e),t.set(n,[a])):r>=i.length?(a=new Au(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Mu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nu=`uniform sampler2D shadow_pass;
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
}`,Pu=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Fu=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Iu=new $t,Lu=new B,Ru=new B;function zu(e,t,n){let i=new Ri,a=new z,s=new z,c=new Jt,l=new jo,u=new Mo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Oo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:Mu,fragmentShader:Nu}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new jr;y.setAttribute(`position`,new gr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new W(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Xt(a.x,a.y,{format:te,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Vi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new gc(a.x),p.map.depthTexture=new Hi(a.x,m)):(p.map=new Xt(a.x,a.y),p.map.depthTexture=new Vi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}let x=p.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<x;t++){if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Lu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Lu),Ru.copy(e.position),Ru.add(Pu[t]),e.up.copy(Fu[t]),e.lookAt(Ru),e.updateMatrixWorld(),n.makeTranslation(-Lu.x,-Lu.y,-Lu.z),Iu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Iu,e.coordinateSystem,e.reversedDepth)}else p.updateMatrices(d);i=p.getFrustum(),E(n,l,p.camera,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new Xt(a.x,a.y,{format:te,type:g})),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value=n.mapSize,_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value=n.mapSize,v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)E(c[e],r,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Bu(e,t){function n(){let t=!1,n=new Jt,r=null,i=new Jt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?M(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=nt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?M(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,ee=null,te=null,O=null,ne=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,re=0,ie=e.getParameter(e.VERSION);ie.indexOf(`WebGL`)===-1?ie.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),A=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(ie)[1]),A=re>=1);let j=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new Jt().fromArray(oe),le=new Jt().fromArray(se);function ue(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let de={};de[e.TEXTURE_2D]=ue(e.TEXTURE_2D,e.TEXTURE_2D,1),de[e.TEXTURE_CUBE_MAP]=ue(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[e.TEXTURE_2D_ARRAY]=ue(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),de[e.TEXTURE_3D]=ue(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),M(e.DEPTH_TEST),o.setFunc(3),be(!1),xe(1),M(e.CULL_FACE),ve(0);function M(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]===n?!1:(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function me(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function he(t){return h===t?!1:(e.useProgram(t),h=t,!0)}let ge={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ge[103]=e.MIN,ge[104]=e.MAX;let _e={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ve(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(fe(e.BLEND),g=!1);return}if(g===!1&&(M(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t);break}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t);break}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ge[n],ge[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(_e[r],_e[i],_e[o],_e[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ye(t,n){t.side===2?fe(e.CULL_FACE):M(e.CULL_FACE);let r=t.side===1;n&&(r=!r),be(r),t.blending===1&&t.transparent===!1?ve(0):ve(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?M(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function be(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function xe(t){t===0?fe(e.CULL_FACE):(M(e.CULL_FACE),t!==ee&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),ee=t}function Se(t){t!==te&&(A&&e.lineWidth(t),te=t)}function Ce(t,n,r){t?(M(e.POLYGON_OFFSET_FILL),(O!==n||ne!==r)&&(O=n,ne=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function we(t){t?M(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function Te(t){t===void 0&&(t=e.TEXTURE0+k-1),j!==t&&(e.activeTexture(t),j=t)}function Ee(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+k-1:j);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||de[t]),i.type=t,i.texture=n)}function De(){let t=ae[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Oe(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function ke(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ae(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function je(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ne(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Pe(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Fe(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function N(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Ie(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}}function Le(t){return d[t]===void 0?e.getParameter(t):d[t]}function Re(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function P(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function ze(t){le.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),le.copy(t))}function F(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Be(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,ae={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,ee=null,te=null,O=null,ne=null,ce.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:M,disable:fe,bindFramebuffer:pe,drawBuffers:me,useProgram:he,setBlending:ve,setMaterial:ye,setFlipSided:be,setCullFace:xe,setLineWidth:Se,setPolygonOffset:Ce,setScissorTest:we,activeTexture:Te,bindTexture:Ee,unbindTexture:De,compressedTexImage2D:Oe,compressedTexImage3D:ke,texImage2D:N,texImage3D:Ie,pixelStorei:Re,getParameter:Le,updateUBOMapping:F,uniformBlockBinding:Be,texStorage2D:Pe,texStorage3D:Fe,texSubImage2D:Ae,texSubImage3D:je,compressedTexSubImage2D:Me,compressedTexSubImage3D:Ne,scissor:P,viewport:ze,reset:Ve}}function Vu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Ye(`canvas`)}function T(e,t,n){let r=1,i=Le(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function D(e){return e.generateMipmaps}function ee(e){l.generateMipmap(e)}function te(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function O(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?He:Lt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function ne(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function k(e,t){return D(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function A(e){let t=e.target;t.removeEventListener(`dispose`,A),ie(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function re(e){let t=e.target;t.removeEventListener(`dispose`,re),ae(t)}function ie(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&j(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function j(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ae(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let oe=0;function se(){oe=0}function ce(){return oe}function le(e){oe=e}function ue(){let e=oe;return e>=p.maxTextures&&I(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),oe+=1,e}function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function M(e,t){let n=f.get(e);if(e.isVideoTexture&&N(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function fe(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){Se(n,e,t);return}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version){Se(n,e,t);return}d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function me(e,t){let n=f.get(e);if(e.isCubeDepthTexture!==!0&&e.version>0&&n.__version!==e.version){Ce(n,e,t);return}d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let he={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},ge={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},_e={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ve(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,he[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,he[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,he[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,ge[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,ge[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,_e[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ye(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,A));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&j(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=be(r.start,t.width,4),c=be(n.start,t.width,4);r.start<=o+1&&s===c&&be(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function Se(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ye(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Lt.getPrimaries(Lt.workingColorSpace),n=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=T(t.image,!1,p.maxTextureSize);e=Ie(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=O(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);ve(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=k(t,e);if(t.isDepthTexture)u=ne(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture)if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&xe(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data);else if(t.isCompressedTexture)if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023)if(s!==null)if(g){if(v)if(t.layerUpdates.size>0){let e=Is(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}t.clearLayerUpdates()}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0);else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data)}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}else if(t.isDataArrayTexture)if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v)if(t.layerUpdates.size>0){let n=Is(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_)if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=Le(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=Le(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);D(t)&&ee(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n){if(t.image.length!==6)return;let r=ye(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Lt.getPrimaries(Lt.workingColorSpace),o=t.colorSpace===``?null:Lt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=T(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Ie(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=O(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=k(t,h);ve(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Le(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}D(t)&&ee(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function we(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=O(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Fe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Pe(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Te(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=ne(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;Fe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Pe(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Pe(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=O(i.internalFormat,a,o,i.normalized,i.colorSpace);Fe(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Pe(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Pe(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ee(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);if(i.__renderTarget=t,(!i.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),r){if(i.__webglInit===void 0&&(i.__webglInit=!0,t.depthTexture.addEventListener(`dispose`,A)),i.__webglTexture===void 0){i.__webglTexture=l.createTexture(),d.bindTexture(l.TEXTURE_CUBE_MAP,i.__webglTexture),ve(l.TEXTURE_CUBE_MAP,t.depthTexture);let e=m.convert(t.depthTexture.format),n=m.convert(t.depthTexture.type),r;t.depthTexture.format===1026?r=l.DEPTH_COMPONENT24:t.depthTexture.format===1027&&(r=l.DEPTH24_STENCIL8);for(let i=0;i<6;i++)l.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,r,t.width,t.height,0,e,n,null)}}else M(t.depthTexture,0);let a=i.__webglTexture,o=Pe(t),s=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,c=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Fe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else if(t.depthTexture.format===1027)Fe(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,c,s,a,0,o):l.framebufferTexture2D(l.FRAMEBUFFER,c,s,a,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function De(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer)if(n)for(let n=0;n<6;n++)Ee(t.__webglFramebuffer[n],e,n);else{let n=e.texture.mipmaps;n&&n.length>0?Ee(t.__webglFramebuffer[0],e,0):Ee(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Te(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Te(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Oe(e,t,n){let r=f.get(e);t!==void 0&&we(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&De(e)}function ke(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,re);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Fe(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=O(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Pe(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Te(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ve(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)we(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else we(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);D(t)&&ee(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ve(o,r),we(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),D(r)&&ee(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ve(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)we(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else we(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);D(t)&&ee(i),d.unbindTexture()}e.depthBuffer&&De(e)}function Ae(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(D(r)){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),ee(t),d.unbindTexture()}}}let je=[],Me=[];function Ne(e){if(e.samples>0){if(Fe(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(je.length=0,Me.length=0,je.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.resolveDepthBuffer===!1&&(je.push(a),Me.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,Me)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,je))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.resolveDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Pe(e){return Math.min(p.maxSamples,e.samples)}function Fe(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function N(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Ie(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Lt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=ue,this.resetTextureUnits=se,this.getTextureUnits=ce,this.setTextureUnits=le,this.setTexture2D=M,this.setTexture2DArray=fe,this.setTexture3D=pe,this.setTextureCube=me,this.rebindTextures=Oe,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Fe,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function Hu(e,t){function n(n,r=``){let i,a=Lt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Uu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wu=`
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

}`,Gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ui(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Oo({vertexShader:Uu,fragmentShader:Wu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new W(new mo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends rt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Gu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],ee=new z,te=null,O=new cs;O.viewport=new Jt;let ne=new cs;ne.viewport=new Jt;let k=[O,ne],A=new ys,re=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new kn,C[e]=t),t.getHandSpace()};function j(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(ee.width,ee.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Xt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Vi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Xt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let se=new B,ce=new B;function le(e,t,n){se.setFromMatrixPosition(t.matrixWorld),ce.setFromMatrixPosition(n.matrixWorld);let r=se.distanceTo(ce),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ue(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=O.near=t,A.far=ne.far=O.far=n,(re!==A.near||ie!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),re=A.near,ie=A.far),A.layers.mask=e.layers.mask|6,O.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;ue(A,i);for(let e=0;e<a.length;e++)ue(a[e],i);a.length===2?le(A,O,ne):A.projectionMatrix.copy(O.projectionMatrix),de(e,A,i)};function de(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=st*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&p===null))return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let M=null;function fe(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=k[n];o===void 0&&(o=new cs,o.layers.enable(n),o.viewport=new Jt,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ui,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}M&&M(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let pe=new Rs;pe.setAnimationLoop(fe),this.setAnimationLoop=function(e){M=e},this.dispose=function(){}}},qu=new $t,Ju=new V;Ju.set(-1,0,0,0,1,0,0,0,1);function Yu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,wo(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(qu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ju),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Xu(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return L(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return typeof i==`number`||typeof i==`boolean`?r[a]=i:ArrayBuffer.isView(i)?r[a]=i.slice():r[a]=i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Zu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qu=null;function $u(){return Qu===null&&(Qu=new xi(Zu,16,16,te,g),Qu.name=`DFG_LUT`,Qu.minFilter=o,Qu.magFilter=o,Qu.wrapS=t,Qu.wrapT=t,Qu.generateMipmaps=!1,Qu.needsUpdate=!0),Qu}var ed=class{constructor(e={}){let{canvas:t=Xe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ne,O,ee]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D=new B,te=null,k=null,A=[],re=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ae=!1,oe=null,se=null,ce=null,le=null;this._outputColorSpace=Be;let ue=0,de=0,M=null,fe=-1,pe=null,me=new Jt,he=new Jt,ge=null,_e=new U(0),ve=0,ye=t.width,be=t.height,xe=1,Se=null,Ce=null,we=new Jt(0,0,ye,be),Te=new Jt(0,0,ye,be),Ee=!1,De=new Ri,Oe=!1,ke=!1,Ae=new $t,je=new B,Me=new Jt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return M===null?xe:1}let N=n;function Ie(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r185`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,ft,!1),N===null){let t=`webgl2`;if(N=Ie(t,e),N===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw L(`WebGLRenderer: `+e.message),e}let Le,Re,P,ze,F,Ve,He,Ue,We,Ge,qe,Je,Ye,Ze,$e,et,nt,rt,it,at,ot,st,ct;function R(){Le=new vc(N),Le.init(),ot=new Hu(N,Le),Re=new Js(N,Le,e,ot),P=new Bu(N,Le),Re.reversedDepthBuffer&&h&&P.buffers.depth.setReversed(!0),se=N.createFramebuffer(),ce=N.createFramebuffer(),le=N.createFramebuffer(),ze=new xc(N),F=new bu,Ve=new Vu(N,Le,P,F,Re,ot,ze),He=new _c(j),Ue=new zs(N),st=new Ks(N,Ue),We=new yc(N,Ue,ze,st),Ge=new Cc(N,We,Ue,st,ze),rt=new Sc(N,Re,Ve),$e=new Ys(F),qe=new yu(j,He,Le,Re,st,$e),Je=new Yu(j,F),Ye=new wu,Ze=new ju(Le),nt=new Gs(j,He,P,Ge,x,s),et=new zu(j,Ge,Re),ct=new Xu(N,ze,Re,P),it=new qs(N,Le,ze),at=new bc(N,Le,ze),ze.programs=qe.programs,j.capabilities=Re,j.extensions=Le,j.properties=F,j.renderLists=Ye,j.shadowMap=et,j.state=P,j.info=ze}R(),S!==1009&&(ie=new Tc(S,t.width,t.height,o,r,i));let lt=new Ku(j,N);this.xr=lt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,n,r=!0){if(lt.isPresenting){I(`WebGLRenderer: Can't change size while VR device is presenting.`);return}ye=e,be=n,t.width=Math.floor(e*xe),t.height=Math.floor(n*xe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,n,r){ye=e,be=n,xe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009){L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(me)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),P.viewport(me.copy(we).multiplyScalar(xe).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),P.scissor(he.copy(Te).multiplyScalar(xe).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(e){P.setScissorTest(Ee=e)},this.setOpaqueSort=function(e){Se=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=C.has(t)}if(e){let e=M.texture.type,t=w.has(e),n=nt.getClearColor(),r=nt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,N.clearBufferuiv(N.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferiv(N.COLOR,0,E))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),oe=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,ft,!1),nt.dispose(),Ye.dispose(),Ze.dispose(),F.dispose(),He.dispose(),Ge.dispose(),st.dispose(),ct.dispose(),qe.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,yt),lt.removeEventListener(`sessionend`,bt),xt.stop()};function ut(e){e.preventDefault(),Qe(`WebGLRenderer: Context Lost.`),ae=!0}function dt(){Qe(`WebGLRenderer: Context Restored.`),ae=!1;let e=ze.autoReset,t=et.enabled,n=et.autoUpdate,r=et.needsUpdate,i=et.type;R(),ze.autoReset=e,et.enabled=t,et.autoUpdate=n,et.needsUpdate=r,et.type=i}function ft(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pt(e){let t=e.target;t.removeEventListener(`dispose`,pt),mt(t)}function mt(e){ht(e),F.remove(e)}function ht(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;st.setup(i,r,s,n,c);let h,g=it;if(c!==null&&(h=Ue.get(c),g=at,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh)if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,n),e.side=0,e.needsUpdate=!0,Dt(e,t,n),e.side=2):Dt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),k=Ze.get(n),k.init(t),re.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];gt(a,n,e),r.add(a)}else gt(t,n,e),r.add(t)}),k=re.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){F.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new Rs;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,lt.setAnimationLoop(e),e===null?xt.stop():xt.start()},lt.addEventListener(`sessionstart`,yt),lt.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;oe!==null&&oe.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=ie!==null&&(M===null||n)&&ie.begin(j,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,M),k=Ze.get(e,re.length),k.init(t),k.state.textureUnits=Ve.getTextureUnits(),re.push(k),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),De.setFromProjectionMatrix(Ae,Ke,t.reversedDepth),ke=this.localClippingEnabled,Oe=$e.init(this.clippingPlanes,ke),te=Ye.get(e,A.length),te.init(),A.push(te),lt.enabled===!0&&lt.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,j.sortObjects)}St(e,t,0,j.sortObjects),te.finish(),j.sortObjects===!0&&te.sort(Se,Ce,t.reversedDepth),Pe=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Pe&&nt.addToRenderList(te,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Oe===!0&&$e.beginShadows();let i=k.state.shadowsArray;if(et.render(i,e,t),Oe===!0&&$e.endShadows(),(r&&ie.hasRenderPass())===!1){let n=te.opaque,r=te.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];wt(n,r,e,a)}Pe&&nt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(te,e,n,n.viewport)}}else r.length>0&&wt(n,r,e,t),Pe&&nt.render(e),Ct(te,e,t)}M!==null&&de===0&&(Ve.updateMultisampleRenderTarget(M),Ve.updateRenderTargetMipmap(M)),r&&ie.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),st.resetDefaultState(),fe=-1,pe=null,re.pop(),re.length>0?(k=re[re.length-1],Ve.setTextureUnits(k.state.textureUnits),Oe===!0&&$e.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,A.pop(),te=A.length>0?A[A.length-1]:null,oe!==null&&oe.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)k.pushLightProbeGrid(e);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||De.intersectsSprite(e)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let t=Ge.update(e),i=e.material;i.visible&&te.push(e,t,i,n,Me.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||De.intersectsObject(e))){let t=Ge.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Me.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&te.push(e,t,s,n,Me.z,o)}}else i.visible&&te.push(e,t,i,n,Me.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Oe===!0&&$e.setGlobalState(j.clippingPlanes,n),r&&P.viewport(me.copy(r)),i.length>0&&Tt(i,t,n),a.length>0&&Tt(a,t,n),o.length>0&&Tt(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function wt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Xt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||me;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),u=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(_e),ve=j.getClearAlpha(),ve<1&&j.setClearColor(16777215,.5),j.clear(),Pe&&nt.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Oe===!0&&$e.setGlobalState(j.clippingPlanes,r),Tt(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Et(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}j.setRenderTarget(s,u,d),j.setClearColor(_e,ve),p!==void 0&&(r.viewport=p),j.toneMapping=f}function Tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Et(o,t,n,s,l,c)}}function Et(e,t,n,r,i,a){e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function Dt(e,t,n){t.isScene!==!0&&(t=Ne);let r=F.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return kt(e,s),d}else s.uniforms=qe.getUniforms(e),oe!==null&&e.isNodeMaterial&&oe.build(e,n,s),e.onBeforeCompile(s,j),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=$e.uniform),kt(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=k.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Ot(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ml.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function kt(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function z(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function At(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?j.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Lt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=F.get(r),y=k.state.lights;if(Oe===!0&&(ke===!0||e!==pe)){let t=e===pe&&r.id===fe;$e.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==$e.numPlanes||v.numIntersection!==$e.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=k.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Dt(r,t,i),oe&&r.isNodeMaterial&&oe.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(P.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==fe&&(fe=r.id,C=!0),v.needsLights){let e=z(k.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||pe!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(N,`projectionMatrix`,e.projectionMatrix),T.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(N,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&T.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),pe!==e&&(pe=e,C=!0,w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&T.setValue(N,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&T.setValue(N,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&T.setValue(N,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){T.setOptional(N,i,`bindMatrix`),T.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(N,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(T.setOptional(N,i,`batchingTexture`),T.setValue(N,`batchingTexture`,i._matricesTexture,Ve),T.setOptional(N,i,`batchingIdTexture`),T.setValue(N,`batchingIdTexture`,i._indirectTexture,Ve),T.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(N,`batchingColorTexture`,i._colorsTexture,Ve));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&rt.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=$u()),C){if(T.setValue(N,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&jt(E,w),a&&r.fog===!0&&Je.refreshFogUniforms(E,a),Je.refreshMaterialUniforms(E,r,xe,be,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Ml.upload(N,Ot(v),E,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ml.upload(N,Ot(v),E,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(N,`center`,i.center),T.setValue(N,`modelViewMatrix`,i.modelViewMatrix),T.setValue(N,`normalMatrix`,i.normalMatrix),T.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ct.update(n,x),ct.bind(n,x)}}return x}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest,P.viewport(me),P.scissor(he),P.setScissorTest(ge),fe=-1;return}else if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,me.copy(e.viewport),he.copy(e.scissor),ge=e.scissorTest}else me.copy(we).multiplyScalar(xe).floor(),he.copy(Te).multiplyScalar(xe).floor(),ge=Ee;if(n!==0&&(r=se),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(me),P.scissor(he),P.setScissorTest(ge),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}fe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),!Re.textureFormatReadable(c)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Re.textureTypeReadable(l)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,ot.convert(c),ot.convert(l),a)}finally{let e=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),!Re.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Re.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,ot.convert(l),ot.convert(u),0);let f=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,f);let p=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await tt(N,p,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.deleteBuffer(d),N.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ot.convert(t.format),_=ot.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,o,s,f,p,o,s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,ce),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,o,s,f,p,o,s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){ue=0,de=0,M=null,P.reset(),st.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}},td=4.5,K=(e,t)=>({x:(e-420)*td,y:(t-300)*td}),nd=e=>e.map(([e,t])=>K(e,t)),rd=(e,t,n)=>({id:e,fill:t,points:nd(n)}),q=(e,t,n,r)=>({...K(e-n/2,t-r/2),width:n*td,height:r*td}),id=`blaue-adria-weiherstrasse-1`,ad=[rd(`camping`,8759649,[[641,377],[823,392],[832,331],[931,338],[907,559],[614,654],[596,521]]),rd(`arrival-apron`,11052433,[[838,338],[929,343],[924,402],[832,396]]),rd(`beach`,15255943,[[495,388],[532,390],[539,423],[595,458],[561,541],[548,596],[548,650],[492,685],[463,661],[477,618],[457,573],[420,565],[420,536],[482,490]]),rd(`taucherplatz`,8829297,[[598,522],[616,464],[650,469],[633,539],[628,596],[615,646]]),rd(`grosse-zeltwiese`,9943651,[[659,486],[803,499],[801,539],[752,571],[683,590],[640,591]]),rd(`kleine-wiese`,10533232,[[662,469],[682,417],[703,413],[769,426],[759,472]]),rd(`ranch`,11973738,[[824,494],[887,501],[883,553],[821,568]]),rd(`hotel-garden`,7379539,[[493,302],[633,300],[633,374],[602,453],[550,418],[516,366]])],od=[rd(`main-lake`,2190464,[[420,300],[483,300],[481,374],[494,398],[482,490],[457,511],[420,537]]),rd(`south-bay`,2585994,[[420,567],[456,574],[477,619],[460,661],[429,670],[420,679]]),rd(`jaegerweiher`,2580338,[[562,700],[639,669],[912,579],[997.78,553],[997.78,700]])],sd=K(607,494),cd=K(826,438),ld=9*td,ud=K(887,362),dd=K(875,365),fd=K(620,517.6),pd=K(620,531),md=K(617,562);function hd(e,t,...n){return{surface:e,width:t*td,points:nd(n)}}var gd=[hd(`asphalt`,9,[955,300],[943,350],[918,558]),hd(`asphalt`,9,[548,690],[614,665],[916,568],[998,543]),hd(`asphalt`,8,[943,350],[843,347],[834,395],[826,438]),hd(`gravel`,5,[834,394],[904,398]),hd(`gravel`,5,[826,434],[904,440]),hd(`gravel`,6,[826,438],[816,493],[808,542],[786,558],[756,576],[715,590],[682,598],[640,599],[631,595],[631,576],[636,543],[645,502],[652,476],[666,438],[678,415],[685,409],[700,406],[728,411],[774,422],[812,437],[826,438]),hd(`gravel`,5,[652,476],[711,478],[764,482],[816,493]),hd(`gravel`,4,[816,493],[870,497],[894,499],[902,440],[912,399]),hd(`sand`,4,[645,502],[607,494],[565,494],[530,518],[512,546],[420,550]),hd(`sand`,3,[565,494],[553,548],[559,600],[568,648],[567,681]),hd(`sand`,3,[646,501],[628,512],[627,532],[632,550],[631,576]),hd(`sand`,3,[770,483],[775,453],[802,456]),hd(`sand`,2.5,[691,479],[687,512],[712,534]),hd(`gravel`,4,[668,434],[689,447],[736,449]),hd(`gravel`,4,[814,510],[845,516],[854,548])];function _d(e,...t){let n=nd(t);return n.slice(1).map((t,r)=>({id:e+`-`+r,a:n[r],b:t}))}var vd=[..._d(`arrival-west`,[821.5,438],[816,432],[830,328],[935,335],[934,345]),..._d(`arrival-east`,[933,355],[924,444],[830.5,438]),..._d(`driveway`,[934,345],[933,355]),..._d(`strand-nord`,[609,488],[641,377],[821,392]),..._d(`strand-sued`,[605,500],[596,521],[614,654],[907,559],[919,444])],yd={},bd=[];function xd(e,t,n){bd.push({number:e,center:K(t,n)}),[18,21,24,29,33,37,42].includes(e)||(yd[`camper-`+e]=q(t,n,13,7.5))}for(let[e,t]of[25,24,23,22,21,20,19,18].entries())xd(t,648+e*19,612-Math.max(0,e-2)**1.5*2.7);for(let[e,t]of[17,16,15,14].entries())xd(t,823+18*e,573-e*6);for(let[e,t,n]of[[26,675,463],[27,710,462],[28,715,434],[29,701,421],[30,694,435],[31,680,434],[32,744,423],[33,744,437],[34,744,460],[35,844,510],[36,879,515],[37,858,543],[38,878,536],[39,862,454],[40,868,470],[41,888,472],[42,845,483],[43,877,485]])xd(e,t,n);var Sd={...yd,reception:q(852,417,20,14),"arrival-sign":q(912,358,10,2),"arrival-lantern-1":q(840,357,2,2),"arrival-lantern-2":q(839,431,2,2),"parking-tree":q(917,380,14,14),"arrival-flowerbed":q(865,417,5,12),"hotel-darstein":q(566,328,40,47),"hotel-wing":q(556,357,17,17),"beach-kiosk":q(574,637,17,27),"beach-bench":q(538,615,8,2),"beach-table":q(536,623,9,4),"beach-sign":q(575,480,9,2),"beach-rock-1":q(490,485,6,6),"beach-rock-2":q(457,519,5,4),"beach-tree-1":q(538,463,20,18),"beach-tree-2":q(546,568,15,14),"beach-tree-3":q(493,633,19,19),"beach-tree-4":q(567,586,14,17),"beach-tree-5":q(495,583,16,15),"beach-tree-6":q(525,413,16,17),sanitary:q(785,462,13,23),"sanitary-east":q(804,463,12,23),"supply-sign":q(823,515,8,2),"waste-hedge":q(780,570,21,2.4),"north-sign":q(708,391,10,2),"north-tree-1":q(656,402,15,15),"north-tree-2":q(738,394,19,20),"north-tree-3":q(793,404,17,16),"north-tree-4":q(614,459,15,15),"north-tree-5":q(766,438,11,11),"central-sign":q(618,505,11,2),"tent-hedge-west":q(615,539,26,2),"tent-hedge-east":q(612,585,15,2),"home-tent":q(609,551,13,11),"tent-andre":q(623,551,13,11),"tent-rene":q(628,565,11,11),"tent-lars":q(620,578,12,10),"tent-danny":q(607,576,11,10),"central-table":q(606,565,7,3),"central-lantern":q(607,559,2,2),"central-tree":q(619,603,14,14),"central-bench":q(642,580,8,2),"meadow-hedge-west":q(692,489,65,2.5),"meadow-hedge-east":q(778,495,50,2.5),"meadow-tree-1":q(667,508,15,15),"meadow-tree-2":q(735,553,17,16),"meadow-tree-3":q(700,569,18,18),"meadow-tree-4":q(665,572,14,14),"meadow-tree-5":q(797,522,14,14),"meadow-tree-6":q(723,517,13,13),"festival-table-1":q(748,531,13,4),"festival-table-2":q(771,536,11,5),"festival-bench":q(771,542,11,2),party:q(768,514,20,13),"festival-sign":q(701,498,12,2),"festival-lantern":q(756,534,2,2),"ranch-hedge":q(856,520,46,2),"ranch-tree":q(866,528,12,12),"ranch-table":q(841,540,11,5),"ranch-sign":q(833,528,10,2),"row-hedge-1":q(687,450,31,2),"row-hedge-2":q(732,446,34,2),"row-hedge-3":q(881,463,38,2),"row-hedge-4":q(866,550,43,2),"row-hedge-5":q(691,619,56,2),"row-hedge-6":q(867,504,54,2)},Cd=[[589,388],[604,403],[577,375],[618,363],[626,401],[610,431],[590,455],[580,513],[575,546],[589,561],[590,594],[594,622],[653,369],[683,372],[715,368],[753,373],[789,377],[806,359],[809,323],[535,325],[516,357],[541,596],[510,662],[501,449],[517,437],[560,451],[604,514]];for(let e=0;e<20;e++)Cd.push([622+e*14.5,656-e*4.68]);for(let e=0;e<14;e++)Cd.push([964-e*2.35,363+e*14]);for(let[e,[t,n]]of Cd.entries()){let r=13+e*13%11;Sd[`border-tree-`+e]=q(t,n,r,r)}var wd={gundula:K(835,430),uli:K(841,430),olli:K(829,432),manni:K(797,477),ronny:K(761,466),andre:K(623,557),rene:K(627,559),lars:K(618,571),danny:K(609,570),gregor:K(688,542),masl:K(769,531),felix:K(547,638),schubert:K(842,534),schima:K(484,546),susi:K(740,531),jule:K(520,508),kira:K(672,416)},Td={campfire:md,meadowFire:K(712,534),"notice-board":K(870,426),homeTent:K(610,556),sanitary:K(786,477),hedge:K(610,542),flipCup:K(609,562),beerPong:K(748,535),flunkyball:K(510,568)},Ed={trunk:K(887,372),reservationBoard:Td[`notice-board`],gundula:wd.gundula,uli:wd.uli,gateDebate:cd,taucherplatz:K(626,520),powerBox:K(629,529),drinks:K(614,524),tents:K(620,526),cable:K(625,526),firstBeer:K(615,532)},Dd=[[`Blaue Adria`,468,360,!0],[`Jägerweiher`,831,654,!0],[`Strand`,523,535],[`Hotel Darstein`,574,336],[`Kiosk`,558,656],[`Taucherplatz`,624,594],[`Große Zeltwiese`,719,554],[`Kleine Wiese`,710,438],[`Sanitär`,796,453],[`Ranchplatz`,859,531],[`Rezeption`,874,409],[`Parkplatz`,869,336],[`Strandtor`,581,477],[`Weiherstraße`,732,638]].map(([e,t,n,r])=>({text:e,point:K(t,n),water:r}));function Od(e,t,n){if(e.x<n.minX-t||e.x>n.maxX+t||e.z<n.minZ-t||e.z>n.maxZ+t)return!1;let r=n.vertices;if(r){let i=t+(n.thickness??0),a=!1;for(let t=0,n=r.length-1;t<r.length;n=t++){let o=r[n],s=r[t],c=s.x-o.x,l=s.z-o.z,u=jd(((e.x-o.x)*c+(e.z-o.z)*l)/(c*c+l*l||1),0,1),d=e.x-o.x-c*u,f=e.z-o.z-l*u;if(d*d+f*f<i*i)return!0;o.z>e.z!=s.z>e.z&&e.x<o.x+c*(e.z-o.z)/l&&(a=!a)}return a}let i=Math.max(n.minX,Math.min(e.x,n.maxX)),a=Math.max(n.minZ,Math.min(e.z,n.maxZ)),o=e.x-i,s=e.z-a;return o*o+s*s<t*t}function kd(e,t,n,r,i){let a={...e},o={x:jd(e.x+t.x,i.minX+n,i.maxX-n),z:e.z};r.some(e=>Od(o,n,e))||(a.x=o.x);let s={x:a.x,z:jd(e.z+t.z,i.minZ+n,i.maxZ-n)};return r.some(e=>Od(s,n,e))||(a.z=s.z),a}function Ad(e,t,n,r,i,a=1,o=!0){return{id:e,minX:t-r/2,maxX:t+r/2,minZ:n-i/2,maxZ:n+i/2,height:a,cameraBlocking:o}}function jd(e,t,n){return Math.max(t,Math.min(n,e))}var Md=.04,Nd={x:1300,y:900},Pd={minX:(0-Nd.x)*Md,maxX:(2600-Nd.x)*Md,minZ:(0-Nd.y)*Md,maxZ:(1800-Nd.y)*Md};function Fd(e){return{x:(e.x-Nd.x)*Md,z:(e.y-Nd.y)*Md}}function Id(e){return{x:e.x/Md+Nd.x,y:e.z/Md+Nd.y}}var Ld=Sd,Rd=Fd(md),zd=Object.fromEntries([`andre`,`rene`,`lars`,`danny`,`gregor`].map((e,t)=>{let n=(t+.5)*2*Math.PI/5;return[e,Id({x:Rd.x+Math.sin(n)*1.02,z:Rd.z+Math.cos(n)*1.02})]}));function Bd(){let e=Object.entries(Ld).flatMap(([e,t])=>{if(!t.width||!t.height||Wd(e))return[];let n=Hd(e,t),r=Fd({x:t.x+t.width/2,y:t.y+t.height/2});return[Ad(`object:${e}`,r.x,r.z,n.width*Md,n.depth*Md,n.height,n.height>.8)]}),t=vd.map(({id:e,a:t,b:n})=>{let r=Fd(t),i=Fd(n);return{...Ad(`fence:`+e,(r.x+i.x)/2,(r.z+i.z)/2,Math.abs(i.x-r.x)+.12,Math.abs(i.z-r.z)+.12,1.15),vertices:[r,i],thickness:.06}}),n=od.map(({id:e,points:t})=>{let n=t.map(Fd),r=n.map(e=>e.x),i=n.map(e=>e.z);return{id:`water:`+e,vertices:n,minX:Math.min(...r),maxX:Math.max(...r),minZ:Math.min(...i),maxZ:Math.max(...i),height:0,cameraBlocking:!1}}),r=[[`arrival`,ud,1.55,3.54],[`taucher`,fd,3.54,1.55]].map(([e,t,n,r])=>{let i=Fd(t);return Ad(`car:${e}`,i.x,i.z,n,r,1.46)});return[...e,...t,...n,...r]}function Vd(){let e=Fd(cd);return Ad(`story:arrival-gate`,e.x,e.z,ld*Md,.18,1.35)}function Hd(e,t){let n=t.width??30,r=t.height??30;return e.includes(`tree`)?{width:5,depth:5,height:2.6}:e.includes(`lantern`)||e.includes(`sign`)?{width:4,depth:4,height:1.25}:e.includes(`hedge`)?{width:n,depth:Math.max(r,12),height:.8}:e.includes(`tent`)?{width:n*.67,depth:r*.64,height:1.35}:e.includes(`camper`)?{width:n*.9,depth:r*.82,height:1.75}:e.includes(`rock`)?{width:n*.7,depth:r*.7,height:.7}:e.includes(`bench`)||e.includes(`table`)?{width:n*.82,depth:r*.82,height:.72}:e.includes(`dock`)?{width:n*.95,depth:r*.75,height:.25}:{width:n,depth:r,height:Ud(e)?2.2:1.1}}function Ud(e){return[`hotel-`,`reception`,`sanitary`,`clubhouse`,`party`,`lifeguard`,`kiosk`,`workshop`,`wood-shed`,`shelter`,`stage`].some(t=>e.includes(t))}function Wd(e){return e.includes(`flowerbed`)||e.includes(`fence`)||e===`north-fence`}function Gd(e){return()=>(e=e*16807%2147483647)/2147483647}function Kd(){let e=Gd(1741),t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=Math.PI*2;for(let t=0;t<114;t++){let i=t*2.4,a=Math.sqrt(e())*98,o=128+a*Math.cos(i),s=131+a*.88*Math.sin(i),c=39+(210-s)*.34+e()*40;for(let t=0;t<58;t++){let i=e()*r,a=Math.sqrt(e())*24,l=Math.floor(c+t*.96+e()*32);n.fillStyle=`rgb(`+l+`,`+l+`,`+Math.floor(l*.92)+`)`,n.beginPath(),n.ellipse(o+a*Math.cos(i),s+a*Math.sin(i)-t*.17,2+e()*5,1.3+e()*2,i,0,r),n.fill()}}let i=new Bi(t);return i.colorSpace=Be,i}function qd(e,t){let n=new H,r=new Ao({color:5587761,roughness:1}),i=Gd(t+1),a=(e,t,i,a)=>{let o=t.clone().sub(e),s=new W(new qi(a,i,o.length(),7),r);s.position.copy(e).lerp(t,.5),s.quaternion.setFromUnitVectors(new B(0,1,0),o.normalize()),s.castShadow=!0,n.add(s)},o=new B(i()*.24-.12,1.6+e*.62,i()*.22-.11);a(new B,o,.152,.073);for(let t=0;t<7;t++){let n=t*2.4+i()*.63,r=o.clone().multiplyScalar(.57+.063*t),s=r.clone().add(new B(Math.cos(n)*e*.36,.64+i()*.6,Math.sin(n)*e*.36));a(r,s,.064,.029),a(s,s.clone().add(new B(Math.cos(n+.44)*.48,.67,Math.sin(n+.44)*.48)),.031,.008)}return n}function Jd(e){let t=Gd(8842),n=Kd(),r=new si({map:n,side:2,alphaTest:.44}),i=new H,a=new Dn,o=[],s=[],c=(e,n,r,i,c,l,u)=>{let d=t()*Math.PI;for(let f=0;f<u;f++)a.position.set(e,n,r),a.rotation.set(0,d+f*Math.PI/u,0),a.rotateX((t()-.5)*.8),a.rotateZ((t()-.5)*.45),a.scale.set(i,c,1),a.updateMatrix(),s.push(l),o.push(a.matrix.clone())};for(let[n,r]of Object.entries(Ld)){let i=n.includes(`tree`);if(!i&&!n.includes(`hedge`))continue;let{x:a,z:o}=Fd({x:r.x+r.width/2,y:r.y+r.height/2}),s=r.width*Md,l=new U().setHSL(.213+t()*.064,.46+t()*.11,.23+t()*.1);if(!i){let e=Math.ceil(s/.31);for(let n=0;n<e;n++)c(a+s*((n+.5)/e-.5),.49,o+.08*t(),.94,1.24+t()*.29,l,2);continue}let u=2.35+s*.44;for(let n=0;n<(e?13:9);n++){let r=n*2.4,i=n/(e?13:9),d=(.24+t()*.24)*s*(1-i*.77),f=(.7+t()*.35)*s;c(a+Math.cos(r)*d,u+s*i*.54+t()*.43,o+Math.sin(r)*d,f,f*(.85+t()*.43),l.clone().multiplyScalar(.74+i*.8),e?3:2)}}for(let e=0;e<342;e++){let e=t()*Math.PI*2,n=Math.min(56/Math.abs(Math.cos(e)),40/Math.abs(Math.sin(e))),r=Math.cos(e)<-.75||Math.sin(e)>.58,i=(r?78:n)+t()*12,a=3+t()*(r?5:6);c(Math.cos(e)*i,a*.36,Math.sin(e)*i,6+t()*7,a*1.54,new U().setHSL(.22+t()*.1,.42,.18+t()*.13),2)}let l=new Ai(new mo(1,1),r,o.length);for(let e=0;e<o.length;e++)l.setMatrixAt(e,o[e]),l.setColorAt(e,s[e]);i.add(l);let u=new jr,d=[],f=[];for(let e of od)for(let n=1;n<e.points.length;n++){let r=Fd(e.points[n-1]),i=Fd(e.points[n]);if(!(r.x===i.x&&r.x===-52||r.z===i.z&&r.z===-36))for(let e=0;e<Math.hypot(r.x-i.x,r.z-i.z)*.65;e++){let e=t(),n=r.x+(i.x-r.x)*e,a=r.z+(i.z-r.z)*e;if(!(a>-1&&a<17&&n<-37))for(let e=0;e<32;e++){let e=n+t()-.5,r=a+t()-.5,i=.15+t()*.62;d.push(e-.018,.015,r,e+.018,.015,r+.035,e+t()*.24-.12,i,r+t()*.2),f.push(.04,.08,.019,.04,.08,.019,.22,.33,.06)}}}return u.setAttribute(`position`,new yr(d,3)),u.setAttribute(`color`,new yr(f,3)),i.add(new W(u,new Ao({side:2,vertexColors:!0}))),{group:i,leaves:r,map:n}}function Yd(){let t=Gd(72),n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`);r.fillStyle=`#999`,r.fillRect(0,0,256,256);for(let e=0;e<22e3;e++){let n=t()*256,i=t()*256;r.fillStyle=e%2?`#ffffff5a`:`#0d0a0354`,r.fillRect(n,i,.5+t()*1.8,.5+t()*1.2)}for(let e=0;e<2600;e++){let n=t()*256,i=t()*256;r.beginPath(),r.moveTo(n,i),r.lineTo(n+2-t()*4,i+1+t()*4),r.strokeStyle=e%2?`#fffbdd62`:`#26151057`,r.stroke()}let i=new Bi(n);return i.wrapS=i.wrapT=e,i.anisotropy=4,i}function Xd(e,t){let n=Gd(132),r=document.createElement(`canvas`);r.width=e?3072:1536,r.height=Math.round(r.width*1800/2600);let i=r.getContext(`2d`);i.scale(r.width/2600,r.height/1800),i.fillStyle=`#5c763b`,i.fillRect(0,0,2600,1800);for(let e of[...ad,...od]){i.beginPath();for(let t of e.points)i.lineTo(t.x,t.y);i.closePath(),i.fillStyle=e.id===`arrival-apron`?`#868275`:e.id.includes(`beach`)?`#d3bb89`:`#`+e.fill.toString(16).padStart(6,`0`),i.fill()}for(let e=0;e<1750;e++)i.beginPath(),i.ellipse(n()*2600,n()*1800,10+n()*65,6+n()*33,n(),0,Math.PI*2),i.fillStyle=n()>.5?`#f5da780e`:`#1f4b350b`,i.fill();for(let e=0;e<3500;e++){let e=n()*2600,t=n()*1800,r=n()*57+6,a=i.createRadialGradient(e,t,0,e,t,r);a.addColorStop(0,n()<.52?`#34230630`:`#fff4ac2a`),a.addColorStop(1,`#755f2500`),i.fillStyle=a,i.fillRect(e-r,t-r,2*r,2*r)}i.lineCap=`round`,i.lineJoin=`round`;for(let e of bd){let{x:t,y:n}=e.center;i.fillStyle=`#728541`,i.fillRect(t-36,n-25,72,50),i.strokeStyle=`#c6c976`,i.lineWidth=1.6,i.strokeRect(t-36,n-25,72,50),i.fillStyle=`#f9edbd`,i.font=`bold 11px sans-serif`,i.textAlign=`center`,i.fillText(String(e.number),t,n+24)}for(let e of[!0,!1])for(let t of gd){i.beginPath();for(let e of t.points)i.lineTo(e.x,e.y);if(i.strokeStyle=e?`#59492e52`:t.surface===`asphalt`?`#666d72`:t.surface===`sand`?`#f5dba1`:`#c1aa89`,i.lineWidth=t.width+(e?4:0),i.stroke(),!e&&t.surface===`gravel`){i.lineWidth=t.width*.36,i.strokeStyle=`#6b5b3822`,i.stroke();for(let e=1;e<t.points.length;e++){let r=t.points[e-1],a=t.points[e],o=Math.hypot(r.x-a.x,r.y-a.y);for(let e=0;e<o*2;e++){let s=n(),c=(n()*.21+.4)*t.width*(e%2?1:-1),l=r.x+(a.x-r.x)*s+(r.y-a.y)*c/o,u=r.y+(a.y-r.y)*s+(a.x-r.x)*c/o;i.fillStyle=n()<.5?`#77633e55`:`#c3ab8079`,i.fillRect(l,u,1+n()*3,1+n()*2)}}}}i.fillStyle=`#eee6c5`;for(let e=1944;e<=2250;e+=51)i.fillRect(e,252,1.8,66);for(let e=461;e<593;e+=24)i.fillRect(1843-(e-461)*.18,e,2,12);for(let e=0;e<78e3;e++)i.fillStyle=e%2?`#f7e6ac2a`:`#28371f26`,i.fillRect(n()*2600,n()*1800,1+n()*4,1+n()*2);let a=document.createElement(`canvas`);a.width=a.height=256;let o=a.getContext(`2d`);o.drawImage(t,0,0),o.globalCompositeOperation=`source-in`,o.fillStyle=`#13262b`,o.fillRect(0,0,256,256);for(let[e,t]of Object.entries(Ld)){if(!t.width||!t.height)continue;if(e.includes(`tree`)){let e=t.width,n=t.x+e*.5,r=t.y+t.height*.5;i.save(),i.translate(n,r),i.rotate(-.53),i.fillStyle=`#152a223d`,i.fillRect(-e,-1,e,3),i.globalAlpha=.52,i.drawImage(a,-e*2.15,-e*.75,e*2.1,e*1.55),i.globalAlpha=.28,i.drawImage(a,-e*1.75,-e*.83,e*1.66,e*1.49),i.restore()}i.save(),i.translate(t.x+t.width*.56,t.y+t.height*.54),i.scale(t.width*.95,t.height*.96);let n=i.createRadialGradient(0,0,.22,0,0,.88);n.addColorStop(0,`#172c227d`),n.addColorStop(1,`#172c2200`),i.fillStyle=n,i.fillRect(-1,-1,2,2),i.restore()}for(let e of[ud,fd]){i.save(),i.translate(e.x-5,e.y+4),i.rotate(e===ud?Math.PI/2:0),i.scale(82,39);let t=i.createRadialGradient(0,0,.24,0,0,.72);t.addColorStop(0,`#1c1c18cf`),t.addColorStop(1,`#171b1800`),i.fillStyle=t,i.fillRect(-1,-1,2,2),i.restore()}let s=new Bi(r);s.colorSpace=Be,s.anisotropy=e?8:2;let c=new W(new mo(2600*Md,1800*Md),new Ao({map:s,roughness:1})),l=Yd();return c.material.onBeforeCompile=e=>{e.uniforms.detailMap={value:l},e.fragmentShader=`uniform sampler2D detailMap;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
      #include <map_fragment>
      vec2 uvDetail = vMapUv * vec2(52.,36.);
      float grain = texture2D(detailMap,uvDetail).r - .60;
      float fine = texture2D(detailMap,uvDetail*2.87).r - .60;
      float grass = smoothstep(.01,.11,diffuseColor.g - diffuseColor.r);
      diffuseColor.rgb *= (.88 + grain*.85 + fine*.4) * mix(vec3(1.),vec3(.76,.71,.64),grass);
    `)},c.rotation.x=-Math.PI/2,c.receiveShadow=!0,c}function Zd(e,t){let n=new W(new _o(115,32,24),new Oo({side:1,depthWrite:!1,uniforms:{daylight:t},vertexShader:`varying vec3 direction;
      void main(){direction=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 direction; uniform float daylight;
      void main(){
        vec3 d=normalize(direction);
        float sun=max(0.,dot(d,normalize(vec3(.76,.173,-.63))));
        vec3 sky=mix(vec3(.92,.855,.68),vec3(.075,.35,.72),smoothstep(-.04,.43,d.y));
        vec2 uv=d.xz/(max(d.y,.02)+.08);
        float clouds=sin(uv.x*2.4+sin(uv.y*5.))+sin(uv.y*4.2+sin(uv.x))+.36*sin(uv.x*11.+uv.y*8.);
        sky=mix(sky,vec3(1.,.93,.84),.41*smoothstep(.54,1.87,clouds)*smoothstep(.035,.14,d.y));
        vec3 morning=sky+vec3(1.,.72,.28)*(pow(sun,22.)*.53+smoothstep(.9989,.9993,sun));
        vec3 night=mix(vec3(.065,.11,.21),vec3(.008,.014,.055),smoothstep(.0,.45,d.y));
        night+=vec3(.82,.88,1.)*(.13*pow(sun,84.)+smoothstep(.9992,.9994,sun));
        gl_FragColor=vec4(mix(night,morning,daylight),1.);
        #include <colorspace_fragment>
      }`}));n.renderOrder=-10,e.add(n);let r=new W(new mo(240,240),new Ao({color:7378008}));r.position.y=-.05,r.rotation.x=-Math.PI/2,e.add(r);for(let[t,n,r]of[[-51,-10,1],[-56,-22,1.3],[-59,13,.78]]){let i=new H,a=new W(new qi(1,.74,.36,9),new Ao({color:11881258}));a.scale.z=.43,a.position.y=.12;let o=new W(new qi(.024,.033,2.52,6),new Ao({color:6897706}));o.position.y=1.46,i.add(a,o);for(let e of[-1,1]){let t=new Da;t.moveTo(.04*e,.44),t.lineTo(.9*e,.47),t.lineTo(.04*e,e>0?2.59:2.17);let n=new W(new ho(t),new Ao({color:e>0?16773071:16229174,side:2}));i.add(n)}i.position.set(t,0,n),i.rotation.y=-.84,i.scale.setScalar(r),e.add(i)}}function Qd(e,t=!1){e.updateWorldMatrix(!0,!0);let n=e.matrixWorld.clone().invert(),r=new $t,i=new Map,a=new B,o=new V;for(let s of e.children){if(!s.userData.rigid)continue;let e=t?`joint`:Math.floor(s.position.x/7)+`,`+Math.floor(s.position.z/7);s.traverse(t=>{if(!(t instanceof W)||!(t.material instanceof Ao)||t.material.map||t.material.transparent||t.material.emissive.getHex()!==0)return;let s=t.geometry,c=s.getAttribute(`position`),l=s.getAttribute(`normal`);if(!c||!l)return;let u=e+`-`+Number(t.castShadow),d=i.get(u);d||(d={positions:[],normals:[],colors:[],shadow:t.castShadow},i.set(u,d));let f=t.material.color;r.multiplyMatrices(n,t.matrixWorld),o.getNormalMatrix(r);for(let e=0,t=s.index?.count??c.count;e<t;e++){let t=s.index?s.index.getX(e):e;a.fromBufferAttribute(c,t).applyMatrix4(r),d.positions.push(a.x,a.y,a.z),a.fromBufferAttribute(l,t).applyNormalMatrix(o),d.normals.push(a.x,a.y,a.z),d.colors.push(f.r,f.g,f.b)}t.visible=!1})}t&&e.clear();let s=new Ao({vertexColors:!0,roughness:.88,side:2});for(let t of i.values()){let n=new jr;for(let[e,r]of[[`position`,t.positions],[`normal`,t.normals],[`color`,t.colors]])n.setAttribute(e,new yr(r,3));let r=new W(n,s);r.castShadow=t.shadow,r.receiveShadow=!0,e.add(r)}}var $d=[-1,1],ef=16773335,tf=2106417,nf=15578185,rf=(e,t,n)=>new U(e).lerp(new U(t),n).getHex();function af(e,t){let n=[],r=[];e.forEach(([e,i,a,o=0],s)=>{for(let c=0;c<t;c++){let l=c*2*Math.PI/t;n.push(i*Math.sin(l),e,o+a*Math.cos(l));let u=s*t+c,d=s*t+(c+1)%t;s&&r.push(u-t,d-t,u,u,d-t,d)}});let i=t*(e.length-1);for(let e=1;e<t-1;e++)r.push(0,e+1,e,i,i+e,i+e+1);let a=new jr;return a.setAttribute(`position`,new yr(n,3)),a.setIndex(r),a.computeVertexNormals(),a}function of(e){let{name:t,shirt:n}=e,r=t===`Gundula`,i=t.includes(`Ronny`),a=t.startsWith(`Manni`),o=[`Jule`,`Susi`,`Kira`,`Gundula`].includes(t);return{name:t,shirt:n,hair:r?14998989:t===`Jule`?7812640:t===`Susi`?11168044:e.hair,gundula:r,ronny:i,manni:a,female:o,polo:i||[`Felix`,`René`,`Schubert`,`Danny`].includes(t),broad:a||i||t===`Gregor`||t===`Uli`,beard:a||[`Gregor`,`Lars`,`Schubert`].includes(t),glasses:r||[`André`,`Danny`,`Kira`,`Felix`].includes(t),plain:!t,dark:rf(n,tf,.56),light:rf(n,ef,.36),sport:t===`Jule`||t===`Masl`,long:[`Kira`,`Susi`,`Schubert`].includes(t)}}function sf(e,t){let{skin:n,trousers:r}=e,{name:i,shirt:a,hair:o,gundula:s,ronny:c,manni:l,female:u,polo:d,broad:f,beard:p,glasses:m,plain:h,dark:g,light:_,sport:v,long:y}=of(e),b=rf(n,7548710,.42),x=rf(n,9188136,.74),S=rf(o,12486241,.12),C=rf(o,2169891,.38),w=(e=0,t=0,n=0)=>{let r=new H;return r.position.set(e,t,n),r},T=w(),E=w(),D=w(0,1.825,.02),ee=w(0,.009,0),te=[],O=[],ne=[],k=new Map;function A(e,t,n,r=0,i=0,a=0){k.has(n)||k.set(n,new Ao({color:n}));let o=new W(t,k.get(n));return o.position.set(r,i,a),o.castShadow=!0,o.userData.rigid=!0,e.add(o),o}let re=new _o(1,t?12:8,t?8:6),ie=new Wi;function j(e,t,n,r,i,a,o,s){let c=A(e,re,t,n,r,i);return c.scale.set(a,o,s),c}function ae(e,t,n,r,i,a,o,s){let c=A(e,ie,t,n,r,i);return c.scale.set(a,o,s),c}function oe(e,t,n,...r){return A(e,new yo(new oa(r.map(([e,t,n])=>new B(e,t,n))),r.length*2,n,5,!1),t)}let se=(e,t,n,r=10)=>A(e,af(n,r),t);se(D,n,[[-.172,.048,.048,.07],[-.148,f?.116:.095,.103,.044],[-.102,.141,.137,.02],[-.046,.164,.158,.009],[.008,.169,.164],[.05,.171,.171,-.002],[.11,.16,.165,-.007],[.164,.125,.138,-.01],[.192,.075,.09,-.01],[.201,.018,.03]],t?24:16),D.scale.x=f?1.06:u?.94:1;let ce=s?7626838:C,le=u?3564116:c?4680060:6568739;for(let e of $d){j(D,n,.166*e,-.022,0,.033,.052,.025),j(D,b,.18*e,-.02,.016,.014,.028,.01),(u||i===`René`&&e>0)&&j(D,nf,.177*e,-.066,.016,.012,.014,.012);let t=.067*e;j(ee,16774367,t,0,.151,.041,.025,.014).rotation.y=e*.37,j(ee,le,t,0,.164,.021,.024,.009),j(ee,1775390,t,.002,.171,.013,.017,.005),j(ee,16777215,t-.006,.011,.176,.0058,.0058,.003),oe(ee,ce,.004,[.027*e,.003,.162],[.066*e,.023,.16],[.104*e,.006,.134]);let r=c||s;if(oe(D,ce,u?.008:.011,[.025*e,r?.046:.059,.168],[.07*e,r?.065:.071,.157],[.115*e,.053,.125]),m){let n=A(D,new vo(.056,.0065,5,20),tf,t,.006,.185);n.scale.y=.82,n.rotation.y=e*.16,(i===`Felix`||i===`Danny`)&&(j(D,3293782,t,.006,.185,.054,.044,.008).rotation.y=e*.16),oe(D,tf,.005,[.12*e,.013,.174],[.161*e,.017,.1],[.18*e,.02,0])}!p&&u&&(j(D,rf(n,15235168,.45),.098*e,-.032,.136,.028,.011,.004).rotation.y=e*.62)}m&&ae(D,tf,0,.014,.192,.032,.01,.009),j(D,n,0,-.013,.16,.022,.051,.021),j(D,rf(n,13334362,.27),0,-.047,.18,.029,.022,.027);for(let e of $d)j(D,b,.017*e,-.057,.196,.007,.004,.004);let ue=c||s?-.107:-.083;if(j(D,x,0,-.103,.159,.039,.012,.006),oe(D,6368553,.005,[-.052,ue,.15],[0,-.094,.165],[.052,ue+.006,.15]),p||i===`Olli`){p&&se(D,C,[[-.2,.047,.046,.069],[-.17,.117,.113,.044],[-.126,.148,.144,.012],[-.106,.151,.146,.006],[-.042,.162,.109,-.001]],14);for(let e of $d)j(D,o,.036*e,-.076,.164,.044,.016,.015).rotation.z=-e*.32,p&&(j(D,o,.124*e,-.093,.065,.027,.077,.041).rotation.z=-e*.34)}if(i!==`Uli`){j(D,C,0,.04,-.048,.181,.177,.155),j(D,o,0,.135,-.013,.179,.093,.194);for(let e of $d)j(D,C,.154*e,.062,.025,.028,.083,.086).rotation.x=-.3,y&&(j(D,o,.168*e,-.07,-.04,.054,.224,.117).rotation.z=e*.103);if(y&&j(D,C,0,-.095,-.128,.175,.213,.082),(i===`Jule`||s)&&(j(D,o,0,.156,-.177,.102,.107,.105),s||(j(D,o,0,.017,-.244,.065,.204,.063).rotation.x=.31),j(D,a,0,.135,-.142,.092,.057,.086)),l||i===`Lars`){let e=l?12472364:g;se(D,e,[[.089,.194,.196],[.152,.192,.197],[.211,.154,.167],[.25,.073,.081],[.258,.018,.016]],16),se(D,rf(e,tf,.23),[[.065,.199,.202],[.123,.199,.201]],16),l?ae(D,ef,0,.096,.203,.057,.04,.008):j(D,e,0,.082,.182,.162,.019,.115)}else if(i===`René`||s||i===`Schima`||i===`Gregor`)for(let e=0;e<14;e++){let t=e*2.4,n=Math.sqrt(e/14);j(D,e%3?o:S,Math.sin(t)*n*.151,.212-.09*n*n,Math.cos(t)*n*.156,.068,.066,.071)}else if(c)se(D,o,[[.112,.166,.167],[.153,.163,.161],[.186,.129,.125],[.212,.082,.082]],18);else for(let e=0;e<6;e++){let t=(e-2.5)*.045,n=j(D,e%2?o:S,t,.164-.38*Math.abs(t),.127-Math.abs(t)*.25,.052,.108,.059);n.rotation.z=(e===5?1:-1)*.84,n.rotation.x=-.27}}else j(D,C,0,.006,-.074,.167,.112,.105);let de=f?1.09:u?.92:1;se(E,n,[[1.5,.107,.105],[1.61,.086,.084],[1.735,.095,.102]],14);let M=u?.187:f?.237:.211,fe=.25*de;if(se(E,a,[[.926,.208,.136],[.948,.235,.16],[1.013,.228,.151],[1.052,.219,.156],[1.15,M,.155],[1.29,fe*.94,.169],[1.411,fe,.175],[1.505,fe+.016,.149],[1.555,fe-.013,.12],[1.602,.119,.108]],16),se(E,g,[[.924,.215,.149],[.939,.235,.16]],14),se(E,v?ef:g,[[1.588,.135,.119],[1.612,.117,.103]],14),j(E,r,0,.936,0,.227,.098,.141),d||s||l){for(let e of $d)ae(E,d?g:ef,.072*e,1.535,.135,.087,.132,.026).rotation.set(-.34,.31*e,-e*.56),(c||l)&&oe(E,tf,.006,[.109*e,1.578,.063],[.071*e,1.435,.172],[0,1.277,.174]);for(let e=0;e<3;e++)j(E,ef,0,1.495-e*.052,.176,.009,.009,.006);(c||l)&&(ae(E,nf,0,1.244,.185,.049,.062,.025).rotation.z=.22,ae(E,tf,0,1.252,.199,.026,.008,.003))}if(i===`Schima`||i===`Lars`){j(E,g,0,1.458,-.151,.214,.165,.099);for(let e of $d)oe(E,ef,.006,[.06*e,1.591,.101],[.086*e,1.49,.145],[.067*e,1.32,.174])}if(v){for(let e of $d)oe(E,ef,.015,[.14*e,1.585,.049],[.207*e,1.413,.103],[.18*e,1.17,.085],[.19*e,.954,.092]);ae(E,ef,0,1.36,.174,.144,.082,.009);for(let e of $d)ae(E,g,.023*e,1.36,.181,.019,.055,.006).rotation.z=-.2}else{let e=w(-.121,1.384,.154);e.rotation.y=-.36,e.userData.rigid=!0,E.add(e),ae(e,g,0,0,0,.093,.092,.012),ae(e,_,0,.041,.008,.098,.015,.01),j(e,ef,0,.019,.008,.009,.009,.007)}for(let e of $d){let t=w(e*fe,1.49,0),o=w(e*.118,.932,0),s=w(0,-.441,0);t.rotation.z=e*.102,se(t,n,[[-.56,.048,.048,.047],[-.47,.055,.059,.022],[-.38,.074,.071,.009],[-.309,.065,.067],[-.24,.076,.073],[-.118,.084,.085],[.036,.075,.075]]);let c=i===`Uli`?-.045:-.207;se(t,a,[[c,.092,.098],[c+.04,.099,.098],[-.008,.105,.114],[.056,.08,.094],[.09,.035,.042]]),se(t,v||d?ef:g,[[c-.005,.094,.1],[c+.022,.099,.101]]),(e<0||v)&&(se(t,v?ef:tf,[[-.536,.055,.055,.04],[-.497,.057,.058,.032]]),v||j(t,nf,-.055,-.517,.042,.008,.03,.03)),j(t,n,0,-.59,.058,.048,.074,.061);for(let e=0;e<4;e++)j(t,n,0,-.637+.009*Math.abs(2-e),.022+.024*e,.038,.045,.016);j(t,n,-e*.032,-.595,.1,.029,.045,.028).rotation.z=.39*e,se(o,r,[[-.394,.102,.107],[-.315,.112,.116],[-.171,.116,.131],[-.037,.123,.14],[.052,.102,.109]]),se(o,rf(r,ef,.13),[[-.397,.107,.113],[-.359,.111,.117]]),u||(ae(o,rf(r,tf,.34),e*.109,-.234,.014,.028,.129,.143),ae(o,rf(r,ef,.095),e*.122,-.192,.015,.022,.038,.144)),se(s,n,[[-.363,.062,.061],[-.239,.061,.061,-.008],[-.126,.081,.087,-.014],[-.081,.076,.079,-.009],[.002,.081,.087,.01],[.065,.086,.093,.003],[.107,.087,.092]]),se(s,ef,[[-.389,.074,.077],[-.297,.067,.067],[-.256,.07,.07]]),se(s,g,[[-.287,.071,.071],[-.276,.071,.071]]),se(s,ef,[[-.491,.095,.154,.047],[-.474,.102,.163,.047],[-.45,.101,.162,.047]],14),se(s,tf,[[-.45,.102,.16,.047],[-.421,.101,.153,.045],[-.397,.093,.135,.037],[-.366,.089,.092,.003],[-.331,.079,.081]],14);for(let e=0;e<3;e++)ae(s,ef,0,-.355-.013*e,.092+.027*e,.102,.008,.012);ae(s,a,e*.093,-.412,.041,.011,.029,.096).rotation.x=.31,te.push(t),O.push(o),ne.push(s)}if(h||i===`André`){let e=w(0,1.253,-.199);e.userData.rigid=!0,E.add(e),se(e,2379864,[[-.26,.158,.095],[-.231,.219,.134],[.161,.219,.134],[.239,.181,.124],[.266,.136,.096]],16),j(e,4619385,0,.139,-.086,.216,.113,.091),j(e,1457217,0,-.121,-.089,.175,.1,.088),oe(e,nf,.006,[-.135,-.084,-.139],[0,-.075,-.168],[.135,-.084,-.139]),ae(e,ef,0,.132,-.181,.065,.065,.012).rotation.z=Math.PI/4,ae(e,10114861,0,.132,-.19,.042,.042,.012).rotation.z=Math.PI/4;for(let t of $d)oe(E,6766634,.031,[t*.164,1.4,-.157],[t*.17,1.564,-.035],[t*.16,1.539,.098],[t*.15,1.386,.145],[t*.195,1.157,.092],[t*.21,1.137,-.104]),ae(E,nf,t*.154,1.328,.167,.061,.032,.016),ae(e,8472361,t*.13,.046,-.158,.032,.152,.022),ae(e,nf,t*.13,.02,-.173,.05,.043,.018);let t=A(e,new qi(.076,.076,.48,14),12282429,0,.275,-.017);t.rotation.z=Math.PI/2;for(let t of $d)A(e,new qi(.08,.08,.032,14),4928037,t*.139,.275,-.017).rotation.z=Math.PI/2}if(t)for(let e of[E,D,ee,...te,...O,...ne])Qd(e,!0);if(D.add(ee),E.add(D),O.forEach((e,t)=>e.add(ne[t])),T.add(E,...te,...O),t)T.userData={arms:te,legs:O,body:E,head:D,eyes:ee,knees:ne,phase:(i.charCodeAt(0)||0)*.71};else{for(let e of T.children)e.userData.rigid=!0;Qd(T,!0)}let pe=s?.81:i===`André`?.905:c?.89:u?.835:.86;return T.scale.setScalar(pe),T}function cf(e,t){let{head:n,eyes:r,phase:i}=e.userData,a=t+i;n.rotation.set(.035*Math.sin(a*2.7),.085*Math.sin(a*1.14),.027*Math.sin(a*1.71)),r.scale.y=t===0?1:Math.max(.06,Math.min(1,Math.abs(a%3.73-1.4)*14))}var lf={wasser:{id:`wasser`,label:`Wasser`,icon:`💧`,price:3,max:6,description:`Senkt Durst, füllt aber die Blase.`,effects:{thirst:-30,bladder:12,courage:-1}},wuerste:{id:`wuerste`,label:`Würste`,icon:`🌭`,price:6,max:4,description:`Solide Grundlage für schlechte Entscheidungen.`,effects:{hunger:-36,thirst:5}},bier:{id:`bier`,label:`Bier`,icon:`🍺`,price:4,max:8,description:`Mut hoch, Präzision später fragwürdig.`,effects:{thirst:-7,bladder:19,alcohol:18,courage:7}},batida:{id:`batida`,label:`Batida de Coco`,icon:`🥥`,price:10,max:3,description:`Starker sozialer Türöffner mit Folgekosten.`,effects:{bladder:10,alcohol:24,courage:9}},chips:{id:`chips`,label:`Chips`,icon:`🥨`,price:3,max:4,description:`Günstig, salzig, nur bedingt vernünftig.`,effects:{hunger:-18,thirst:8}},kaffee:{id:`kaffee`,label:`Kaffee`,icon:`☕`,price:4,max:4,description:`Kurzfristige Energie gegen mehr Durst.`,effects:{energy:20,thirst:5,bladder:10,hangover:-5}},klopapier:{id:`klopapier`,label:`Klopapier`,icon:`🧻`,price:2,max:2,description:`Unspektakulär, bis es plötzlich alles entscheidet.`},tablette:{id:`tablette`,label:`Kopfschmerztablette`,icon:`💊`,price:4,max:3,description:`Dämpft den Kater. Kein Freifahrtschein.`,effects:{hangover:-38}}},uf={entry:{id:`entry`,title:`Rein in den Wahnsinn`,objective:`Überzeuge Gundula und Uli am Eingang.`,reward:`Freier Zugang zum Campingplatz`},paper:{id:`paper`,title:`Die braune Krise`,objective:`Bring Manni am Sanitärgebäude Klopapier.`,reward:`Manni als Unterstützer`},rival:{id:`rival`,title:`Ronnys ungefragter Vortrag`,objective:`Besiege Rivalen-Ronny im Camping-Duell.`,reward:`Ronny und Zugang zum Strand`},flip:{id:`flip`,title:`Becher, Würde, Boden`,objective:`Gewinne Flip Cup im Südlager.`,reward:`Ruf und Gruppenrespekt`},pong:{id:`pong`,title:`Kunstflug im Plastikbecher`,objective:`Versenke drei Würfe beim Beer Pong im Partyzelt.`,reward:`Susi-Respekt und Ruf`},flunky:{id:`flunky`,title:`Flasche um, Resthirn aus`,objective:`Gewinne die Flunkyball-Staffel am Strand.`,reward:`Strandruhm und Momentum`},reunion:{id:`reunion`,title:`Neun Freunde, null Aufsicht`,objective:`Finde die komplette Freundesgruppe auf dem Platz.`,reward:`Gruppenbonus und ein erstaunlich vollständiges Wochenende`},recovery:{id:`recovery`,title:`Noch ein Mensch werden`,objective:`Stabilisiere Energie, Durst und Kater durch kluge Pausen.`,reward:`Momentum für die nächste Probe`}},df=Object.fromEntries(Object.keys(uf).map(e=>[e,{status:e===`entry`?`active`:`locked`,stage:0}])),ff=[{id:`gundula`,name:`Gundula`,nickname:`Die Platzordnung`,color:`#e57c9d`,portrait:`G`,line:`„Ich sehe dich. Auch wenn ich gerade nicht hinsehe. Das ist Verwaltung.“`,group:`platzteam`},{id:`uli`,name:`Uli`,nickname:`Der Parkplatz`,color:`#61a6d0`,portrait:`U`,line:`„Parkplatz vier. Die Zahl zwischen drei und fünf.“`,group:`platzteam`},{id:`manni`,name:`Manni Mische`,nickname:`Der Versorger`,color:`#63b879`,portrait:`M`,line:`„Mischungsverhältnis ist auch nur angewandte Mathematik.“`,group:`campingplatz`},{id:`ronny`,name:`Rivalen-Ronny`,nickname:`Parkplatz-Philosoph`,color:`#e45f4d`,portrait:`R`,line:`„Ich erkläre dir das kurz.“ Er erklärt nichts jemals kurz.`,group:`campingplatz`},{id:`andre`,name:`André`,nickname:`Der Organisator`,color:`#f0b64f`,portrait:`A`,line:`„Ich hatte einen Ablaufplan. Dann seid ihr angekommen.“`,group:`freunde`},{id:`rene`,name:`René`,nickname:`Der Diplomat`,color:`#4fb7a6`,portrait:`R`,line:`„Lass mich reden. Du kannst so aussehen, als würdest du etwas bereuen.“`,group:`freunde`},{id:`lars`,name:`Lars`,nickname:`Der Pegelmanager`,color:`#5b9be0`,portrait:`L`,line:`„Wasser? Klar. Ist doch im Bier drin.“`,group:`freunde`},{id:`danny`,name:`Danny`,nickname:`Der Frühabreiser`,color:`#dd6e73`,portrait:`D`,line:`„Sonntag früh habe ich einen wichtigen Termin: nicht aufräumen.“`,group:`freunde`},{id:`gregor`,name:`Gregor`,nickname:`Der Grillphilosoph`,color:`#d8793d`,portrait:`G`,line:`„Die Wurst ist nicht verbrannt. Sie hat Charakter entwickelt.“`,group:`freunde`},{id:`felix`,name:`Felix`,nickname:`Der Flirtbeauftragte`,color:`#bd65cf`,portrait:`F`,line:`„Blickkontakt. Gut, sie suchte die Toilette, aber Blickkontakt.“`,group:`freunde`},{id:`masl`,name:`Masl`,nickname:`Der Spielleiter`,color:`#68b86f`,portrait:`M`,line:`„Wenn ich verliere, war die Regel offensichtlich unklar.“`,group:`freunde`},{id:`schubert`,name:`Schubert`,nickname:`Der Botaniker`,color:`#6fa56d`,portrait:`S`,line:`„Das sind keine roten Augen. Das ist botanische Begeisterung.“`,group:`freunde`},{id:`schima`,name:`Schima`,nickname:`Der Nachtmensch`,color:`#596ab8`,portrait:`S`,line:`„Tagsüber Energiesparmodus. Ab Mitternacht gesellschaftliche Abrissbirne.“`,group:`freunde`}],pf=ff.filter(e=>e.group===`freunde`).map(e=>e.id),mf={manni:{id:`manni`,name:`Manni Mische`,role:`Versorger`,level:1,resolve:66,maxResolve:66,loyalty:58,bonuses:{battle:1,social:2,games:2,recovery:5}},ronny:{id:`ronny`,name:`Rivalen-Ronny`,role:`Hartnäckiger Diskutierer`,level:2,resolve:74,maxResolve:74,loyalty:48,bonuses:{battle:6,social:2,games:1,recovery:0}}},hf={"gundula-entry":{id:`gundula-entry`,speaker:`Gundula`,portrait:`G`,intro:`„Name, Gruppe, Platznummer. Und lüg bitte so, dass es wenigstens unterhaltsam ist.“`,options:[{id:`charm`,label:`Die freundliche Verwaltungsoffensive`,hint:`Charme · fair, mit gutem Zustand verlässlich`,challenge:{skill:`charm`,baseChance:60,relation:`gundula`},successText:`Gundula akzeptiert deine erstaunlich vollständige Geschichte.`,failureText:`Die Geschichte klingt höflich, aber auch nach einem Haftpflichtschaden mit Beinen.`,greatText:`Gundula lächelt kurz. Niemand ist sicher, ob das schon einmal passiert ist.`,disasterText:`Du nennst sie versehentlich „Camping-Mama“. Die Luft gefriert.`,success:{flags:{gundulaConvinced:!0},relationships:{gundula:12},metrics:{dignity:3,reputation:2,momentum:5},minutes:5},failure:{relationships:{gundula:-6},metrics:{dignity:-4,chaos:2,momentum:-4},minutes:5}},{id:`direct`,label:`Platznummer, Regeln, klare Ansage`,hint:`Nerven · sachlich und ohne Schleimspur`,challenge:{skill:`nerve`,baseChance:55,relation:`gundula`},successText:`Kurz, korrekt, belastbar. Gundula findet nichts zum Zerlegen.`,failureText:`Die Ansage war klar. Leider auch klar falsch.`,success:{flags:{gundulaConvinced:!0},relationships:{gundula:8},metrics:{dignity:5,momentum:4},minutes:4},failure:{relationships:{gundula:-4},metrics:{dignity:-2,momentum:-3},minutes:4}},{id:`batida`,label:`Batida de Coco erwähnen`,hint:`Teamwork · nur mit Batida im Inventar`,requiredItem:`batida`,consumeItemOnSuccess:`batida`,challenge:{skill:`teamwork`,baseChance:78,relation:`gundula`},successText:`Die Kokosdiplomatie funktioniert. Gundula erklärt das Gespräch für beendet.`,failureText:`Gundula lehnt Bestechung ab und notiert sich trotzdem die Flaschenmarke.`,success:{flags:{gundulaConvinced:!0},relationships:{gundula:15},metrics:{reputation:1,chaos:1,momentum:3},minutes:3},failure:{relationships:{gundula:-8},metrics:{dignity:-5,chaos:3,momentum:-5},minutes:3}}]},"uli-entry":{id:`uli-entry`,speaker:`Uli`,portrait:`U`,intro:`„Parkplatz vier. Nicht drei, nicht fünf. Zeig mir, dass du eine Zahl und ein Lenkrad gleichzeitig verstehst.“`,options:[{id:`observe`,label:`Erst Markierung und Schilder prüfen`,hint:`Fokus · langsam, aber mit wenig Risiko`,challenge:{skill:`focus`,baseChance:65,relation:`uli`},successText:`Das Auto steht exakt. Uli verliert für einen Moment seinen Lebensinhalt.`,failureText:`Du analysierst hervorragend und parkst trotzdem auf Platz fünf.`,greatText:`Uli misst nach. Zweimal. Keine Beanstandung.`,success:{flags:{uliConvinced:!0},relationships:{uli:13},metrics:{dignity:4,momentum:5},minutes:10},failure:{relationships:{uli:-4},metrics:{dignity:-3,momentum:-3},minutes:10}},{id:`direct`,label:`In einem Zug neu einparken`,hint:`Nerven · schneller, aber unbarmherzig`,challenge:{skill:`nerve`,baseChance:52,relation:`uli`},successText:`Ein Zug, sauberer Winkel, keine Diskussion. Uli nickt.`,failureText:`Der Winkel ist geometrisch interessant und praktisch unbrauchbar.`,disasterText:`Du fährst über den Begrenzungskegel. Uli wirkt persönlich verletzt.`,success:{flags:{uliConvinced:!0},relationships:{uli:10},metrics:{dignity:6,reputation:2,momentum:6},minutes:6},failure:{relationships:{uli:-7},metrics:{dignity:-5,chaos:3,momentum:-5},minutes:6}},{id:`chaos`,label:`Behaupten, Platz fünf sei das neue vier`,hint:`Chaos · hohe Ausschläge in beide Richtungen`,challenge:{skill:`chaos`,baseChance:43,relation:`uli`},successText:`Die Absurdität überlastet Ulis Argumentationsroutine. Er winkt dich durch.`,failureText:`Uli holt einen laminierten Lageplan. Du hast verloren.`,success:{flags:{uliConvinced:!0},relationships:{uli:4},metrics:{chaos:5,reputation:4,momentum:7},minutes:4},failure:{relationships:{uli:-10},metrics:{dignity:-6,chaos:7,momentum:-7},minutes:7}}]},"manni-paper":{id:`manni-paper`,speaker:`Manni Mische`,portrait:`M`,intro:`„Kabine drei ist gefallen. Wenn du Klopapier hast, schulde ich dir mein Leben. Oder zumindest den Nachmittag.“`,options:[{id:`help`,label:`Klopapier überreichen`,hint:`Teamwork · benötigt eine Rolle Klopapier`,requiredItem:`klopapier`,consumeItemOnSuccess:`klopapier`,challenge:{skill:`teamwork`,baseChance:95,relation:`manni`},successText:`Manni verschwindet in Kabine drei und kehrt als loyaler Versorger zurück.`,failureText:`Die Rolle fällt in eine Pfütze. Niemand spricht darüber.`,success:{recruit:`manni`,relationships:{manni:24},metrics:{dignity:5,reputation:6,momentum:8},quests:{paper:`completed`},minutes:8},failure:{relationships:{manni:2},metrics:{chaos:2,momentum:-2},minutes:8}},{id:`advice`,label:`Nur moralische Unterstützung anbieten`,hint:`Charme · gratis, aber nicht besonders hilfreich`,challenge:{skill:`charm`,baseChance:28,relation:`manni`},successText:`Manni lacht trotz allem. Die Lage bleibt kritisch, eure Beziehung nicht.`,failureText:`Manni: „Danke für nichts. Sehr poetisch formuliert, aber nichts.“`,success:{relationships:{manni:5},metrics:{reputation:1,momentum:2},minutes:3},failure:{relationships:{manni:-3},metrics:{dignity:-2,momentum:-2},minutes:3}}]}},gf={charmant:`charm`,direkt:`nerve`,chaotisch:`chaos`,hilfsbereit:`teamwork`,beobachtend:`focus`},_f={charm:`social`,nerve:`battle`,focus:`recovery`,chaos:`games`,teamwork:`social`};function vf(e,t){let n=t.baseChance;e.profile&&gf[e.profile.trait]===t.skill&&(n+=13),n+=bf(e.needs,t.skill),n+=Math.round(e.metrics.momentum*.18),n+=Math.round((e.metrics.dignity-50)*.06),t.relation&&(n+=Math.round((e.relationships[t.relation]??0)*.12));let r=e.team.reduce((e,n)=>e+n.bonuses[_f[t.skill]]*Sf(n.loyalty),0);return n+=Math.round(Math.min(12,r)),Cf(Math.round(n),5,95)}function yf(e,t,n=Math.floor(Math.random()*100)+1){let r=vf(e,t),i=Cf(Math.round(n),1,100),a=r-i,o;return o=a>=22?`great`:a>=0?`success`:a<=-25?`disaster`:`failure`,{chance:r,roll:i,outcome:o,margin:a}}function bf(e,t){let n=0;return e.energy<55&&(n-=(55-e.energy)*.22),e.hunger>55&&(n-=(e.hunger-55)*.16),e.thirst>50&&(n-=(e.thirst-50)*.2),e.bladder>68&&(n-=(e.bladder-68)*.2),n-=e.hangover*.13,e.alcohol>=12&&e.alcohol<=34&&(t===`nerve`||t===`charm`)&&(n+=5),e.alcohol>45&&(n-=(e.alcohol-45)*(t===`chaos`?.05:.2)),e.highness>35&&(n+=t===`chaos`?4:-(e.highness-35)*.1),n+=(e.courage-20)*(t===`nerve`?.14:.05),Math.round(n)}function xf(e){let t=Math.max(0,45-e.energy)+Math.max(0,e.hunger-65)+Math.max(0,e.thirst-60)+Math.max(0,e.bladder-72)+e.hangover*.7;return t>=95?`Kurz vorm Kontrollverlust`:t>=55?`Deutlich angeschlagen`:t>=25?`Leicht unter Druck`:e.alcohol>=12&&e.alcohol<=34?`Mutiges Zeitfenster`:`Stabil`}function Sf(e){return Cf(e,20,100)/100}function Cf(e,t,n){return Math.max(t,Math.min(n,e))}var wf=`tales-blaue-adria-save-v1`,Tf={version:3,mode:`intro`,profile:null,prologue:{introSeen:!1,shoppingComplete:!1,spent:0},day:1,minutes:420,money:25,needs:{energy:100,hunger:8,thirst:10,bladder:4,alcohol:0,highness:0,hangover:0,courage:20},metrics:{dignity:60,chaos:0,reputation:0,momentum:0},inventory:Object.fromEntries(Object.keys(lf).map(e=>[e,0])),team:[],relationships:Object.fromEntries(ff.map(e=>[e.id,e.id===`ronny`?-8:0])),quests:structuredClone(df),activeQuest:`entry`,flags:{},encounter:null,chronicle:[],worldPosition:{x:830,y:1030},currentInterior:null,activityResults:{}},Ef=class{storage;state;listeners=new Set;constructor(e=Df()){this.storage=e,this.state=this.load()}subscribe(e){return this.listeners.add(e),e(this.snapshot()),()=>this.listeners.delete(e)}snapshot(){let e=Math.floor(this.state.minutes/60)%24,t=Math.floor(this.state.minutes%60),n=e<6?`Nacht`:e<12?`Morgen`:e<18?`Tag`:`Abend`,r=(this.state.activeQuest?uf[this.state.activeQuest]:null)?.objective??`Erkunde den Campingplatz und stabilisiere die Gruppe.`;return this.state.activeQuest===`entry`&&(r=this.state.flags.gundulaConvinced?`Gundula ist überzeugt. Sprich jetzt mit Uli am geschlossenen Tor.`:`Melde dich zuerst bei Gundula vor der Rezeption.`),this.state.activeQuest===`reunion`&&(r=`Finde die Freundesgruppe auf dem Platz (${pf.filter(e=>this.state.flags[`met-${e}`]).length}/${pf.length}).`),{...structuredClone(this.state),clockLabel:`${String(e).padStart(2,`0`)}:${String(t).padStart(2,`0`)}`,phaseLabel:n,conditionLabel:xf(this.state.needs),currentObjective:r}}completeIntro(){this.state.prologue.introSeen=!0,this.state.mode=this.state.profile?this.state.prologue.shoppingComplete?`world`:`shop`:`creator`,this.emit()}replayIntro(){this.state.prologue.introSeen=!1,this.state.mode=`intro`,this.emit()}setProfile(e){this.state.profile=e,this.state.mode=this.state.prologue.shoppingComplete?`world`:`shop`,this.addChronicle(`${e.name} ist bereit für ein Wochenende mit begrenzter Restvernunft.`,`neutral`),this.emit()}completeShopping(e){let t=Object.fromEntries(Object.entries(lf).map(([t,n])=>{let r=e[t];return[t,zf(Number.isFinite(r)?Math.floor(r):0,0,n.max)]})),n=Object.entries(t).reduce((e,[t,n])=>e+lf[t].price*n,0);return n>25?{ok:!1,total:n,error:`Das 25-Euro-Budget ist überschritten.`}:n<=0?{ok:!1,total:n,error:`Ganz ohne Vorräte beginnt selbst Chaos zu schlecht.`}:(this.state.inventory=t,this.state.money=25-n,this.state.prologue={introSeen:!0,shoppingComplete:!0,spent:n},this.state.mode=`world`,this.state.worldPosition=structuredClone(Tf.worldPosition),this.addChronicle(`Supermarkt abgeschlossen: ${n} € investiert, ${this.state.money} € Reserve.`,`good`),this.emit(),{ok:!0,total:n})}setMode(e){this.state.mode=e,this.emit()}enterInterior(e){this.state.currentInterior=e,this.state.mode=`interior`,this.emit()}leaveInterior(){this.state.currentInterior=null,this.state.mode=`world`,this.emit()}setWorldPosition(e,t){this.state.worldPosition={x:e,y:t},this.persist()}advanceMinutes(e){this.applyTime(e),this.syncProgress(),this.emit()}rest(e=60){let t=this.state.needs.energy;this.applyTime(e);let n=e/60;this.state.needs.energy=this.clamp(this.state.needs.energy+n*43),this.state.needs.courage=this.clamp(this.state.needs.courage+n*4),this.state.metrics.momentum=this.metricClamp(this.state.metrics.momentum+(this.state.needs.energy-t)*.18,`momentum`),this.addChronicle(`${e} Minuten Pause: Energie zurückgewonnen, Zeit verloren.`,`neutral`),this.syncProgress(),this.emit()}relieve(){let e=this.state.needs.bladder>=88;this.applyTime(5),this.state.needs.bladder=0,e&&(this.state.metrics.dignity=this.metricClamp(this.state.metrics.dignity+2,`dignity`),this.state.metrics.momentum=this.metricClamp(this.state.metrics.momentum+3,`momentum`)),this.addChronicle(e?`Sanitärgebäude in letzter Sekunde erreicht.`:`Kurzer, strategischer Toilettenstopp.`,e?`good`:`neutral`),this.syncProgress(),this.emit()}useItem(e){let t=lf[e];if(!t?.effects||!this.state.inventory[e])return!1;--this.state.inventory[e];for(let[e,n]of Object.entries(t.effects)){let t=e;this.state.needs[t]=this.clamp(this.state.needs[t]+(n??0))}return(e===`bier`||e===`batida`)&&(this.state.metrics.chaos=this.metricClamp(this.state.metrics.chaos+(e===`batida`?2:1),`chaos`)),this.state.metrics.momentum=this.metricClamp(this.state.metrics.momentum+1,`momentum`),this.addChronicle(`${t.label} benutzt.`,`neutral`),this.syncProgress(),this.emit(),!0}openEncounter(e){if(!hf[e]||e===`uli-entry`&&!this.state.flags.gundulaConvinced||e===`manni-paper`&&!this.state.flags.gateOpen)return!1;let t=hf[e].speaker.toLocaleLowerCase(`de`),n=ff.find(e=>t.includes(e.name.toLocaleLowerCase(`de`).split(` `)[0]));return n&&(this.state.flags[`met-${n.id}`]=!0),this.state.encounter={id:e,result:null},this.emit(),!0}resolveEncounter(e,t){let n=this.state.encounter;if(!n||n.result)return!1;let r=hf[n.id],i=r?.options.find(t=>t.id===e);if(!i||i.requiredItem&&!this.state.inventory[i.requiredItem])return!1;let a=yf(this.state,i.challenge,t),o=a.outcome===`great`||a.outcome===`success`;this.applyEffects(o?i.success:i.failure),o&&i.consumeItemOnSuccess&&(this.state.inventory[i.consumeItemOnSuccess]=Math.max(0,(this.state.inventory[i.consumeItemOnSuccess]??0)-1)),a.outcome===`great`&&(this.state.metrics.momentum=this.metricClamp(this.state.metrics.momentum+3,`momentum`),this.state.metrics.dignity=this.metricClamp(this.state.metrics.dignity+1,`dignity`)),a.outcome===`disaster`&&(this.state.metrics.momentum=this.metricClamp(this.state.metrics.momentum-4,`momentum`),this.state.metrics.dignity=this.metricClamp(this.state.metrics.dignity-2,`dignity`),this.state.metrics.chaos=this.metricClamp(this.state.metrics.chaos+2,`chaos`));let s=a.outcome===`great`?i.greatText??i.successText:a.outcome===`disaster`?i.disasterText??i.failureText:o?i.successText:i.failureText;return n.result={optionId:e,outcome:a.outcome,chance:a.chance,roll:a.roll,text:s},this.addChronicle(`${r.speaker}: ${s}`,o?`good`:a.outcome===`disaster`?`bad`:`warn`),this.syncProgress(),this.emit(),!0}closeEncounter(){this.state.encounter=null,this.emit()}recruit(e){this.state.team.some(t=>t.id===e.id)||(this.state.team.push(structuredClone(e)),this.addChronicle(`${e.name} schließt sich als ${e.role} an.`,`good`),this.emit())}socialize(e){let t=ff.find(t=>t.id===e);if(!t)return!1;let n=!this.state.flags[`met-${e}`];return this.state.flags[`met-${e}`]=!0,n&&(this.adjustRelationship(e,t.group===`freunde`?8:3),this.adjustMetrics({reputation:+(t.group===`freunde`),momentum:2}),this.addChronicle(`${t.name} gefunden: ${t.nickname}.`,`good`),this.syncProgress(),this.emit()),n}recordActivity(e,t,n=`solid`,r=0){if(t&&e===`battle`&&this.state.flags.firstBattleWon||t&&e===`flipCup`&&this.state.flags.flipCupWon||t&&e===`beerPong`&&this.state.flags.beerPongWon||t&&e===`flunkyball`&&this.state.flags.flunkyballWon)return;let i=this.state.activityResults[e]??{attempts:0,completed:!1,best:0};this.state.activityResults[e]={attempts:i.attempts+1,completed:i.completed||t,best:Math.max(i.best,r)},e===`battle`&&(this.applyTime(t?25:18),this.state.flags.battleTried=!0,t?(this.state.flags.firstBattleWon=!0,this.setQuestStatus(`rival`,`completed`),this.addTeamMember(`ronny`),this.adjustRelationship(`ronny`,20),this.adjustMetrics({dignity:6,reputation:8,momentum:7}),this.addChronicle(`Rivalen-Ronny wurde im Camping-Duell überzeugt.`,`good`)):(this.adjustRelationship(`ronny`,-4),this.adjustMetrics({dignity:-5,chaos:3,momentum:-7}),this.addChronicle(`Rückzug aus dem Camping-Duell. Ronny redet immer noch.`,`bad`))),e===`flipCup`&&(this.applyTime(15),this.state.flags.flipCupTried=!0,t?(this.state.flags.flipCupWon=!0,this.setQuestStatus(`flip`,`completed`),this.adjustMetrics({dignity:n===`perfect`?6:3,reputation:n===`perfect`?10:6,momentum:n===`perfect`?10:6}),this.addChronicle(`Flip Cup gewonnen${n===`perfect`?` – nahezu beleidigend sauber`:``}.`,`good`)):(this.adjustMetrics({dignity:-3,chaos:2,momentum:-4}),this.addChronicle(`Flip Cup verloren. Der Becher hat gewonnen.`,`warn`))),e===`beerPong`&&(this.applyTime(18),this.state.flags.beerPongTried=!0,t?(this.state.flags.beerPongWon=!0,this.setQuestStatus(`pong`,`completed`),this.adjustRelationship(`felix`,n===`perfect`?10:6),this.adjustMetrics({dignity:n===`perfect`?5:2,reputation:n===`perfect`?9:5,momentum:n===`perfect`?9:5}),this.addChronicle(`Beer Pong gewonnen – ${r} versenkte Becher sprechen gegen Zufall.`,`good`)):(this.adjustMetrics({dignity:-2,chaos:2,momentum:-3}),this.addChronicle(`Beer Pong verloren. Der Tisch war eindeutig nicht eben.`,`warn`))),e===`flunkyball`&&(this.applyTime(22),this.state.flags.flunkyballTried=!0,t?(this.state.flags.flunkyballWon=!0,this.setQuestStatus(`flunky`,`completed`),this.adjustRelationship(`lars`,n===`perfect`?12:7),this.adjustMetrics({dignity:n===`perfect`?4:2,reputation:n===`perfect`?10:6,momentum:n===`perfect`?10:6,chaos:2}),this.addChronicle(`Flunkyball gewonnen – Staffelwert ${r}. Der Strand hat einen neuen Maßstab.`,`good`)):(this.state.needs.energy=this.clamp(this.state.needs.energy-8),this.adjustMetrics({dignity:-3,chaos:3,momentum:-4}),this.addChronicle(`Flunkyball verloren. Rennen, trinken und denken waren zusammen zu viel.`,`warn`))),this.syncProgress(),this.emit()}setFlag(e,t=!0){this.state.flags[e]=t,this.syncProgress(),this.emit()}reset(){this.storage.removeItem(wf),this.state=structuredClone(Tf),this.emit()}applyEffects(e){if(e.needs)for(let[t,n]of Object.entries(e.needs)){let e=t;this.state.needs[e]=this.clamp(this.state.needs[e]+(n??0))}if(e.metrics&&this.adjustMetrics(e.metrics),e.relationships)for(let[t,n]of Object.entries(e.relationships))this.adjustRelationship(t,n);if(e.flags&&Object.assign(this.state.flags,e.flags),e.quests)for(let[t,n]of Object.entries(e.quests))this.setQuestStatus(t,n);if(e.items)for(let[t,n]of Object.entries(e.items))this.state.inventory[t]=Math.max(0,(this.state.inventory[t]??0)+n);e.recruit&&this.addTeamMember(e.recruit),e.minutes&&this.applyTime(e.minutes)}applyTime(e){let t=Math.max(0,e);for(this.state.minutes+=t;this.state.minutes>=1440;)this.state.minutes-=1440,this.state.day+=1;let n=t/60,r=this.state.needs.alcohol,i=Math.min(r,n*4.5);this.state.needs.energy=this.clamp(this.state.needs.energy-n*5),this.state.needs.hunger=this.clamp(this.state.needs.hunger+n*7),this.state.needs.thirst=this.clamp(this.state.needs.thirst+n*9),this.state.needs.bladder=this.clamp(this.state.needs.bladder+n*5+r*n*.025),this.state.needs.alcohol=this.clamp(r-i),this.state.needs.highness=this.clamp(this.state.needs.highness-n*3),this.state.needs.hangover=this.clamp(this.state.needs.hangover+i*.18-n*.8),this.state.needs.courage=this.clamp(this.state.needs.courage-n*1.8),this.state.metrics.momentum=this.metricClamp(this.state.metrics.momentum-n*1.2,`momentum`)}syncProgress(){if(this.state.flags.gundulaConvinced&&!this.state.flags.uliConvinced&&(this.state.quests.entry={status:`active`,stage:1}),this.state.flags.gundulaConvinced&&this.state.flags.uliConvinced){this.state.quests.entry.status!==`completed`&&(this.state.quests.entry={status:`completed`,stage:99},this.state.flags.gateOpen=!0,this.addChronicle(`Einlass geschafft. Das Wochenende ist offiziell entgleist.`,`good`));for(let e of[`paper`,`rival`,`flip`,`pong`,`flunky`,`reunion`])this.state.quests[e].status===`locked`&&(this.state.quests[e]={status:`active`,stage:0})}let e=pf.filter(e=>this.state.flags[`met-${e}`]).length;this.state.quests.reunion?.status===`active`&&(this.state.quests.reunion.stage=e,e===pf.length&&(this.state.quests.reunion={status:`completed`,stage:99},this.adjustMetrics({reputation:8,momentum:10}),this.addChronicle(`Alle neun Freunde gefunden. Die Aufsichtslage bleibt dennoch unverändert.`,`good`))),(this.state.day>=2||this.state.needs.hangover>=30||this.state.needs.energy<=35)&&this.state.quests.recovery.status===`locked`&&(this.state.quests.recovery={status:`active`,stage:0}),this.state.quests.recovery.status===`active`&&this.state.needs.energy>=65&&this.state.needs.thirst<=45&&this.state.needs.hangover<=25&&(this.state.quests.recovery={status:`completed`,stage:99},this.state.metrics.momentum=this.metricClamp(this.state.metrics.momentum+8,`momentum`),this.addChronicle(`Körper halbwegs stabilisiert. Das zählt bereits als Erfolg.`,`good`));let t=[`entry`,`reunion`,`paper`,`rival`,`flip`,`pong`,`flunky`,`recovery`];this.state.activeQuest=t.find(e=>this.state.quests[e]?.status===`active`)??null}setQuestStatus(e,t){let n=this.state.quests[e]??{status:`locked`,stage:0};this.state.quests[e]={...n,status:t,stage:t===`completed`?99:n.stage}}addTeamMember(e){let t=mf[e];!t||this.state.team.some(t=>t.id===e)||(this.state.team.push(structuredClone(t)),this.addChronicle(`${t.name} verstärkt die Gruppe als ${t.role}.`,`good`))}adjustMetrics(e){for(let[t,n]of Object.entries(e)){let e=t;this.state.metrics[e]=this.metricClamp(this.state.metrics[e]+(n??0),e)}}adjustRelationship(e,t){this.state.relationships[e]=zf((this.state.relationships[e]??0)+t,-100,100)}addChronicle(e,t){let n=this.state.chronicle.at(-1)?.id??0;this.state.chronicle.push({id:n+1,day:this.state.day,minutes:this.state.minutes,text:e,tone:t}),this.state.chronicle.length>40&&this.state.chronicle.splice(0,this.state.chronicle.length-40)}emit(){this.persist();let e=this.snapshot();this.listeners.forEach(t=>t(e))}persist(){this.storage.setItem(wf,JSON.stringify(this.state))}load(){try{let e=this.storage.getItem(wf);if(!e)return structuredClone(Tf);let t=JSON.parse(e);if(t.version!==1&&t.version!==2&&t.version!==3)return structuredClone(Tf);let n=t.version===3?t:this.migrateLegacy(t),r={...structuredClone(Tf),...n,version:3,day:Mf(n.day,1),minutes:Nf(n.minutes,Tf.minutes),profile:Of(n.profile),prologue:{introSeen:!!(n.prologue?.introSeen??n.profile),shoppingComplete:!!n.prologue?.shoppingComplete,spent:Nf(n.prologue?.spent,0)},needs:Ff(n.needs,Tf.needs,0,100),metrics:If(n.metrics,Tf.metrics),inventory:Ff(n.inventory,Tf.inventory,0,99),team:Af(n.team),relationships:Ff(n.relationships,Tf.relationships,-100,100),quests:jf(n.quests),activeQuest:typeof n.activeQuest==`string`?n.activeQuest:`entry`,flags:Lf(n.flags),encounter:kf(n.encounter)?n.encounter:null,chronicle:Array.isArray(n.chronicle)?n.chronicle.slice(-40):[],worldPosition:{x:Pf(n.worldPosition?.x,Tf.worldPosition.x),y:Pf(n.worldPosition?.y,Tf.worldPosition.y)},currentInterior:typeof n.currentInterior==`string`?n.currentInterior:null,activityResults:Rf(n.activityResults)};return t.version<3&&!r.flags.gateOpen&&(r.worldPosition=structuredClone(Tf.worldPosition)),this.state=r,this.syncProgress(),this.state}catch{return structuredClone(Tf)}}migrateLegacy(e){let t=!!e.prologue?.shoppingComplete;return{...e,version:3,mode:e.profile?t||e.version===1?`world`:`shop`:`intro`,prologue:{introSeen:!!e.profile,shoppingComplete:t||!!(e.version===1&&e.profile),spent:e.prologue?.spent??25-(e.money??0)},metrics:e.metrics??structuredClone(Tf.metrics),relationships:{...structuredClone(Tf.relationships),...e.relationships??{}},quests:e.quests??structuredClone(Tf.quests),activeQuest:e.activeQuest??`entry`,encounter:null,chronicle:e.chronicle??[],currentInterior:null,activityResults:{}}}clamp(e){return zf(Math.round(e*10)/10,0,100)}metricClamp(e,t){return zf(Math.round(e*10)/10,t===`momentum`?-50:0,100)}};new Ef;function Df(){if(typeof window<`u`&&window.localStorage)return window.localStorage;let e=new Map;return{getItem:t=>e.get(t)??null,setItem:(t,n)=>e.set(t,n),removeItem:t=>e.delete(t)}}function Of(e){return!e||typeof e.name!=`string`||typeof e.skinTone!=`string`||typeof e.hair!=`string`||typeof e.shirt!=`string`?null:{name:e.name.slice(0,18),skinTone:e.skinTone,hair:e.hair,shirt:e.shirt,shorts:typeof e.shorts==`string`?e.shorts:`#263b47`,hairStyle:[`kurz`,`welle`,`buzz`,`cap`].includes(e.hairStyle)?e.hairStyle:`kurz`,bodyType:[`schmal`,`normal`,`breit`].includes(e.bodyType)?e.bodyType:`normal`,accessory:[`keins`,`brille`,`bart`,`ohrring`].includes(e.accessory)?e.accessory:`keins`,trait:[`charmant`,`direkt`,`chaotisch`,`hilfsbereit`,`beobachtend`].includes(e.trait)?e.trait:`charmant`}}function kf(e){return e===null||!!(e&&typeof e==`object`&&typeof e.id==`string`)}function Af(e){return Array.isArray(e)?e.filter(e=>!!(e&&typeof e==`object`&&typeof e.id==`string`&&typeof e.name==`string`&&e.bonuses&&typeof e.bonuses.battle==`number`)):[]}function jf(e){let t=structuredClone(df);if(!e||typeof e!=`object`||Array.isArray(e))return t;for(let[n,r]of Object.entries(e)){if(!r||typeof r!=`object`)continue;let e=r.status,i=r.stage;[`locked`,`active`,`completed`,`failed`].includes(String(e))&&(t[n]={status:e,stage:typeof i==`number`&&Number.isFinite(i)?i:0})}return t}function Mf(e,t){return typeof e==`number`&&Number.isInteger(e)&&e>0?e:t}function Nf(e,t){return typeof e==`number`&&Number.isFinite(e)&&e>=0?e:t}function Pf(e,t){return typeof e==`number`&&Number.isFinite(e)?e:t}function Ff(e,t,n,r){let i={...t};if(!e||typeof e!=`object`||Array.isArray(e))return i;for(let[t,a]of Object.entries(e))typeof a==`number`&&Number.isFinite(a)&&(i[t]=zf(a,n,r));return i}function If(e,t){let n=Ff(e,t,-50,100);return n.dignity=zf(n.dignity,0,100),n.chaos=zf(n.chaos,0,100),n.reputation=zf(n.reputation,0,100),n}function Lf(e){return!e||typeof e!=`object`||Array.isArray(e)?{}:Object.fromEntries(Object.entries(e).filter(e=>typeof e[1]==`boolean`))}function Rf(e){if(!e||typeof e!=`object`||Array.isArray(e))return{};let t={};for(let[n,r]of Object.entries(e)){if(!r||typeof r!=`object`)continue;let e=r;t[n]={attempts:Mf(e.attempts,0),completed:!!e.completed,best:Nf(e.best,0)}}return t}function zf(e,t,n){return Math.max(t,Math.min(n,e))}var Bf=[[`Batida de Coco`,12,`Ein Gastgeschenk für Gundula und Olli`],[`Bierkasten`,16,`Sechs Flaschen zum Teilen oder Anstoßen`],[`Alkoholfreies Bier`,12,`Sechs Flaschen, volle Olympiapunkte`],[`Wasser`,4,`Drei Portionen, etwas Energie, Blase +10`],[`Kaffee`,5,`90 Minuten wacher, Pegel unverändert`],[`Energydrink`,2,`Hype +38, Blase +12`],[`Grillfleisch`,9,`Mit Kohle grillen, Hunger −45`],[`Brötchen`,3,`Hunger −18, mit Kaffee gemeinsam frühstücken`],[`Chips`,2,`Hunger −10, auch zum Teilen`],[`Wassermelone`,5,`Hunger −20 für dich, gute Laune für alle`],[`Grillkohle`,6,`Für eine Runde am Grill`],[`Klopapier`,3,`Rettet einen Sanitärbesuch`],[`Kühlbox`,15,`Hält Fleisch bis Samstagabend frisch`],[`Sonnencreme`,5,`Vier Stunden Sonnenschutz`],[`Ohrstöpsel`,3,`Mehr Erholung in beiden Nächten`],[`Taschenlampe`,7,`Zelt im Dunkeln reparieren, leichter zu sehen`],[`Müllsäcke`,3,`Sonntags 30 Minuten schneller fertig`],[`Ersatzheringe`,4,`Reparatur bei Wind`],[`Campingstuhl`,10,`Doppelte Erholung bei Pausen`],[`Panzerband`,5,`Drei Reparaturen pro Rolle`]],Vf=[`Getränke`,`Grill & Snacks`,`Camping`,`Ausrüstung`,`Kasse`],Hf=[[0,1,2,3,4,5],[6,7,8,9,10],[11,12,13,14,15],[16,17,18,19]],Uf=2500,Wf=e=>(e/100).toFixed(2).replace(`.`,`,`)+` €`,J=e=>Math.max(0,Math.min(100,e)),Gf=e=>[Math.floor(e/60)%24,e%60].map(e=>String(e).padStart(2,`0`)).join(`:`),Kf=e=>([`Fr`,`Sa`,`So`][Math.floor(e/1440)]??`So`)+` `+Gf(e);function qf(e){let t=e%1440;return t>=1380||t<420?`Nachtruhe`:t>=780&&t<900?`Mittagsruhe`:``}function Jf(e){let t=e%1440;return qf(e)?e-t+(t<420?420:t<900?900:1860):e}function Yf(e){let t=e%1440;return qf(e)?0:(t<780?780:1380)-t}var Xf=[`Du`,`Ronny`,`Susi`,`Jule`,`René`,`Lars`,`André`,`Masl`],Zf=[[`Winterspiele`,`Bierkasten-Curling`,675,725,`beerPong`],[`Winterspiele`,`Tisch-Skispringen`,725,780,`flipCup`],[`Sommerspiele`,`Beer Pong`,900,990,`beerPong`],[`Sommerspiele`,`Flunkyball`,990,1080,`flunkyball`],[`Paralympische Spiele`,`Synchron-Zeltaufbau`,1140,1200,`homeTent`],[`Paralympische Spiele`,`Stille Post XXL`,1200,1260,`campfire`],[`Finale`,`Adria-Zehnkampf`,1260,1320,`beerPong`]],Qf=e=>[`home`,`drive`,`cart`,`shop`,`pack`].includes(e.phase),$f=e=>e.phase===`won`||e.phase===`ban`,ep=[`Du`,`Ronny`,`André`,`René`,`Lars`,`Masl`];function tp(){return{version:1,phase:`home`,now:540,cash:1e4,paid:!1,cart:Bf.map(()=>0),bag:Bf.map(()=>0),expiry:0,alcohol:0,high:0,bladder:12,hunger:14,hype:18,energy:92,buffs:{},flags:{},friends:{},respect:45,attention:0,warnings:[],incidents:[],visits:0,sleep:0,log:[`André · Bringt bitte selbst Verpflegung mit.`,`Manni · Ich hab alles organisiert.`,`René · Was genau?`,`Manni · Musikbox.`],photos:[],ballot:null,results:[],partner:0,beer:!1,last:``,chores:0,debt:0,detour:``,run:[],runStart:0}}function np(e,t){let n=tp();n.phase=e.campfireComplete?`secret`:`camp`,n.paid=e.questIndex>=3,n.now=Math.max(e.campfireComplete?1140:n.paid?900:660,Math.min(1310,t.minutes)),n.cash=Math.max(n.paid?0:Uf,Math.round(t.money*100)),n.friends={...t.relationships},n.energy=J(t.needs.energy),n.alcohol=J(t.needs.alcohol),n.high=J(t.needs.highness),n.bladder=J(t.needs.bladder);for(let[e,r]of Object.entries({bier:1,wasser:3,kaffee:4,wuerste:6,chips:8,klopapier:11}))n.bag[r]=t.inventory[e]??0;return n.expiry=1350,rp(n,`Fortgesetzt am See. Deine Platzrunde und Bestwerte bleiben erhalten.`),n}function rp(e,t){e.last=t,e.log.push(Kf(e.now)+` · `+t)}function ip(e,t,n){e.friends[t]=J((e.friends[t]??40)+n)}function ap(e){return e.cart.reduce((e,t,n)=>e+t*Bf[n][1]*100,0)}function op(e,t,n=1){e.bag[t]+=n*({1:6,2:6,3:3,19:3}[t]??1),t===6&&(e.expiry=e.now+720)}function sp(e){let t=ap(e);return e.phase!==`shop`||t+2500>e.cash?!1:(e.cash-=t,e.cart.forEach((t,n)=>{t&&op(e,n,t)}),e.phase=`pack`,Y(e,10),rp(e,`Einkauf für `+Wf(t)+`. Die Platzgebühr ist reserviert.`),!0)}function cp(e,t){if(e.paid||e.cash<2500||t===`gift`&&!e.bag[0])return!1;t===`gift`&&(e.bag[0]--,e.flags.gift=!0);let n=t===`gift`?24:t===`ronny`?-12:6;return e.respect=J(e.respect+n),ip(e,`gundula`,n),ip(e,`olli`,n),t===`andre`&&ip(e,`andre`,12),t===`ronny`&&(e.attention=45,ip(e,`ronny`,8)),e.paid=!0,e.cash-=Uf,Y(e,lp[t]),rp(e,(t===`gift`?`Gundula stellt die Batida unter den Tresen. Olli findet sofort den Schlüssel.`:t===`ronny`?`Ronny hat „geschäftlich“ angekreuzt. Olli merkt sich dein Gesicht.`:`Gundula hakt die Reservierung ab.`)+(qf(e.now)?` Auto bleibt bis `+Gf(Jf(e.now))+` draußen. Zu Fuß geht’s weiter.`:` Schranke frei.`)),e.flags.outside=!!qf(e.now),!0}var lp={gift:2,list:12,ronny:18,andre:7},up=e=>Math.round(e.alcohol*.15+e.high*.12+(e.bladder>=85?8:0)+(e.hunger>=75?5:0)+(e.energy<25&&!e.buffs.Kaffee?6:0)),dp=e=>[`nüchtern`,`angeheitert`,`betrunken`,`stark betrunken`,`absturzgefährdet`,`betreut`][[10,30,55,75,90,100].findIndex(t=>e.alcohol<=t)];function fp(e,t,n){e.incidents.includes(t)||$f(e)||(e.incidents.push(t),e.warnings.push(n),e.attention=100,e.respect=J(e.respect-14),rp(e,`Verwarnung `+e.warnings.length+` · `+n+(e.warnings.length>=3?` · Letzte Aussprache!`:` · Ansehen −14`)),e.warnings.length>=3&&(e.flags.hearing=!0))}function pp(e,t){e.flags.hearing&&(e.flags.hearing=!1,t&&!e.flags.pardon&&(e.respect>=20||e.flags.help||e.flags.gift||(e.friends.rene??0)>=55)?(e.flags.pardon=!0,e.attention=10,Y(e,35),rp(e,`Olli nimmt die Entschuldigung an. Noch ein Verstoß und ihr packt.`)):(e.phase=`ban`,rp(e,`Hausverbot an der Blauen Adria. Zuletzt: `+e.warnings.at(-1))))}function Y(e,t,n=!1){if(!$f(e))for(let r=0;r<t;r++){e.now++,e.hunger=J(e.hunger+(n?2:e.high>10?8:5)/60),e.bladder=J(e.bladder+(n?1.5:3)/60),e.energy=J(e.energy+(n?(e.bag[14]?11:9)-(e.flags.loose?4:0):e.buffs.Kaffee?0:e.hunger>75?-6:-3)/60),e.hype=J(e.hype-8/60),e.alcohol=J(e.alcohol-9/60),e.high=J(e.high-14/60),e.attention=J(e.attention-.45);for(let[t,n]of Object.entries(e.buffs))e.now>=n&&delete e.buffs[t];if(e.bag[6]&&e.now>=e.expiry+(e.bag[12]?1440:0)&&(e.bag[6]=0,rp(e,`Gregor · Das Fleisch winkt schon. Ich hab’s entsorgt.`)),(e.now%1440==765||e.now%1440==1365)&&rp(e,`Olli · Noch 15 Minuten bis zur Ruhe.`),e.now===775&&!e.paid&&rp(e,`André · Fünf Minuten bis die Schranke runtergeht!`),e.now===1140&&rp(e,`Masl · Alle mit Koffer zum Feuer. Auch die ohne.`),e.now===2070&&rp(e,`Lars · Mannschaften eintragen. Anpfiff um elf!`),e.now===2460&&!e.buffs.Sonnencreme&&(e.energy=J(e.energy-7),rp(e,`Sonnenbrand. Jule bietet dir einen Schattenplatz an.`)),(e.now%1440==900||e.now%1440==420)&&rp(e,`Die Ruhezeit endet. Wege und Wettkämpfe sind wieder frei.`),(e.now%1440==780||e.now%1440==1380)&&rp(e,qf(e.now)+` · Musik aus, Autos bleiben stehen.`),e.flags.outside&&!qf(e.now)&&(e.flags.outside=!1,rp(e,`Olli · Der Wagen darf jetzt rein.`)),e.phase===`sport`)for(;e.results.length<7&&e.now>=1440+Zf[e.results.length][3];)wp(e,null)}}function mp(e,t){if(!e.bag[t]||![1,2,3,4,5,6,7,8,9,13].includes(t)||t===6&&!e.bag[10])return!1;switch(e.bag[t]--,t){case 1:e.alcohol=J(e.alcohol+22),e.bladder=J(e.bladder+18);break;case 2:e.bladder=J(e.bladder+16);break;case 3:e.energy=J(e.energy+4),e.bladder=J(e.bladder+10);break;case 4:e.buffs.Kaffee=e.now+90,e.bladder=J(e.bladder+8);break;case 5:e.hype=J(e.hype+38),e.bladder=J(e.bladder+12);break;case 6:e.bag[10]--,e.hunger=J(e.hunger-45),ip(e,`gregor`,12),Y(e,25);break;case 7:e.hunger=J(e.hunger-18);break;case 8:e.hunger=J(e.hunger-10);break;case 9:e.hunger=J(e.hunger-20),ip(e,`lars`,8);break;case 13:e.buffs.Sonnencreme=e.now+240;break}return[1,2,6,9].includes(t)&&(e.hype=J(e.hype+8)),rp(e,Bf[t][0]+(t===6?` mit Gregor gegrillt.`:` benutzt.`)),e.alcohol>90&&(Y(e,120,!0),rp(e,`Ausfall. René bleibt zwei Stunden bei dir.`)),!0}function hp(e){let t=e.bag[11]?5:e.visits===1?15:5;e.visits===1&&e.bag[11]&&e.bag[11]--,Y(e,t),e.bladder=0,e.visits++,rp(e,`Sanitärstopp Nr. `+e.visits+` · `+t+` Minuten.`)}function gp(e){let t=e.phase===`night1`?1860:3300;e.sleep=Math.max(0,t-e.now),Y(e,e.sleep,!0),e.phase=t===1860?`morning`:`sunday`,e.flags.loose=!1,rp(e,`Geschlafen `+Math.floor(e.sleep/60)+` h `+e.sleep%60+` min · Energie `+Math.round(e.energy)+` % · Hunger `+Math.round(e.hunger)+` % · Blase `+Math.round(e.bladder)+` %`)}function _p(e=Math.floor(Math.random()*6)){return{holder:e,witnesses:[e%2?[1,3,5]:[0,2,4],[e-e%2,e-e%2+1]],asked:[],allies:[],votes:[],runoff:[],accused:-1,planted:!1,won:!1}}function vp(e){return[e.holder%2?`Blaues Schild · Ronny, René oder Masl`:`Rotes Schild · du, André oder Lars`,[`Ein Schloss · du oder Ronny`,`Zwei Schlösser · André oder René`,`Drei Schlösser · Lars oder Masl`][Math.floor(e.holder/2)]]}function yp(e,t){return[vp(e)[0],vp(e)[1],`Ich hab Ronny am Stapel gesehen. Er sagt, er war nie da.`,`André hatte zwei Koffer. Einen hat er für mich getragen.`,`René und ich haben die Koffer zusammen sortiert.`][t-1]}function bp(e,t,n,r){return[r,...e.map((e,r)=>{let i=n=>e[n]+(n===0?(40-t[r])/12:0)+(n*7+r*3)%11/14;return n.filter(e=>e!==r+1).sort((e,t)=>i(t)-i(e))[0]})]}function xp(e,t){let n=e.ballot,r=n.runoff.length?n.runoff:ep.map((e,t)=>t);if(n.accused>=0||!r.includes(t))return;let i=n.witnesses??_p(n.holder).witnesses;n.votes=bp(ep.slice(1).map((e,r)=>ep.map((e,a)=>{let o=e=>e.includes(a),s=r===0||n.asked.includes(1),c=r===1||n.asked.includes(2);return(s&&o(i[0])?2:0)+(c&&o(i[1])?2:0)+(n.asked.includes(3)&&a===1?1:0)+(n.allies.includes(r+1)&&a===t?5:0)+(n.planted&&r===0&&a===2?7:0)+(a===0&&n.planted&&r===2?3:0)})),[`ronny`,`andre`,`rene`,`lars`,`masl`].map(t=>e.friends[t]??40),r,t);let a=ep.map((e,t)=>n.votes.filter(e=>e===t).length),o=r.filter(e=>a[e]===Math.max(...a));if(o.length>1&&!n.runoff.length){n.runoff=o,rp(e,`Stichwahl · `+o.map(e=>ep[e]).join(` oder `));return}n.accused=o.includes(t)?t:o[0],n.won=n.holder===0!=(n.holder===n.accused),e.flags.betrayed=n.votes[3]===0,ip(e,`rene`,e.flags.betrayed?-15:8),ip(e,`ronny`,t===1?-20:5),e.hype=J(e.hype+(n.won?30:8)),rp(e,`Millionenkoffer bei `+(n.holder?ep[n.holder]:`dir`)+`. `+(n.won?`Du gewinnst!`:`Diesmal verloren.`)+(e.flags.betrayed?` René hat gegen dich gestimmt.`:``))}function Sp(e){return Xf.map((t,n)=>({name:t,i:n,total:e.results.reduce((e,t)=>e+t.points[n],0),wins:e.results.filter(e=>e.points[n]===10).length,final:e.results[6]?.points[n]??0})).sort((e,t)=>t.total-e.total||t.wins-e.wins||t.final-e.final||e.i-t.i)}function Cp(e){let t=Sp(e),n=[0,e.partner,...Xf.map((e,t)=>t).filter(t=>t&&t!==e.partner)];return[0,2,4,6].map(e=>{let r=n.slice(e,e+2);return{name:r.map(e=>Xf[e]).join(` & `),average:t.filter(e=>r.includes(e.i)).reduce((e,t)=>e+t.total,0)/r.length}}).sort((e,t)=>t.average-e.average)}function wp(e,t,n=e.results.length,r=Math.random){if(e.phase!==`sport`||n!==e.results.length||n>=Zf.length)return;let i=t===null,a=(e.flags.cheer?8:0)+(e.ballot?.won?3:0)+(e.flags.reconciled&&e.partner===4?4:0),o=Xf.map((o,s)=>s?Math.round(43+r()*32+((s+n)%3==0?13:0)+(s===1?3:0)):i?-1:J(Math.round(t-up(e)+a))),s=Xf.map((e,t)=>t).sort((e,t)=>o[t]-o[e]||e-t),c=o.map((e,t)=>e<0?0:[10,8,6,5,4,3,2,1][s.indexOf(t)]);e.results.push({raw:o,points:c,rank:s.indexOf(0)+1,missed:i}),i||(e.flags.cheer=!1,e.energy=J(e.energy-8),e.hunger=J(e.hunger+4),e.hype=J(e.hype+(c[0]===10?15:6)),e.beer&&e.bag[1]?mp(e,1):e.bag[2]?mp(e,2):e.bladder=J(e.bladder+8)),rp(e,Zf[n][1]+` · `+(i?`verpasst`:o[0]+`/100 · Platz `+(s.indexOf(0)+1))+` · `+c[0]+(c[0]===1?` Punkt`:` Punkte`))}var Tp=[[`homeTent`,`Aus dem Zelt`],[`tents`,`Schuhe finden`],[`drinks`,`Kühlbox tragen`],[`flunkyball`,`Slalom am Strand`],[`flipCup`,`Flip Cup`],[`beerPong`,`Zielwurf`],[`campfire`,`Partner abholen`],[`gundula`,`Gundulas Frage`],[`powerBox`,`Kabel aufrollen`],[`beerPong`,`Ziel auf der Wiese`]];function Ep(e){if(e.phase===`ban`)return[`Hausverbot an der Blauen Adria`];let t=e.results.length===7&&Sp(e)[0].i===0,n=Object.values(e.friends).filter(e=>e>=55).length>=3;return[t&&n&&`Legende der Blauen Adria`,t&&`Olympiasieger`,n&&`Held der Gruppe`,e.flags.reconciled&&`Der Diplomat`,e.ballot?.won&&e.ballot.holder===0&&`Der geheime Millionär`,!e.warnings.length&&e.chores>=3&&`Vorzeigecamper`,e.visits>=6&&`König der Sanitäranlagen`,e.flags.fog&&`Gedächtnislücke`,`Der Überlebende`].filter(Boolean)}function Dp(e,t){let n=(t,n,r,i=t)=>({title:t,targetId:n,kicker:r,text:i,id:`week-`+e.phase+t});if(Qf(e))return n(e.phase===`shop`?`Einkaufen`:`Zum Supermarkt`,null,`FREITAG`);if($f(e))return n(Ep(e)[0],null,`AUSWERTUNG`);if(e.detour)return n(e.detour===`sanitary`?`Zur Toilette`:`Zur Hecke`,e.detour,`ZWISCHENSTOPP`);if(e.phase===`camp`||t.kicker.startsWith(`PLATZRUNDE`)&&t.id!==`free-roam`)return t;if(e.phase===`secret`&&e.flags.walkRound&&e.ballot){let t=ep.findIndex((t,n)=>n>0&&!e.ballot.asked.includes(n));if(t>0)return n(`Frag `+ep[t],[``,`ronny`,`andre`,`rene`,`lars`,`masl`][t],`SECRET MILLIONÄR`)}if(e.phase===`secret`)return n(`Secret Millionär`,`campfire`,`FREITAG · 19 UHR`,`Triff Masl am Feuer. Dort kannst du bis zur Kofferausgabe vorspulen.`);if(e.phase===`night1`||e.phase===`night2`)return n(`Eine Nacht im Zelt`,`homeTent`,`NACHTRUHE`,`Am Zelt entscheidest du, wie lange du wach bleibst.`);if(e.phase===`morning`)return n(`Frühstück & Teams`,`campfire`,`SAMSTAG · 10:30`);if(e.phase===`sport`&&e.results.length<7){let t=e.results.length,[r,i,a,,o]=Zf[t];if(t===6&&e.flags.running){let[t,r]=Tp[e.run.length];return n(r,t,`FINALE · `+(e.run.length+1)+`/10`)}return n(i,o,r+` · `+Gf(a),`Geh zur Station. Vor Ort kannst du bis zum Start vorspulen.`)}return e.phase===`sport`||e.phase===`ceremony`?n(`Siegerehrung`,`campfire`,`SAMSTAG · 22 UHR`):e.phase===`depart`?n(`Abreise bei Olli`,`gundula`,`SONNTAG`):n([`Müll und Pfand`,`Zelt abbauen`,`Wagen beladen`][e.chores],[`campfire`,`homeTent`,`taucherplatz`][e.chores],`SONNTAG · `+(e.chores+1)+`/3`)}var Op=`tales-blaue-adria-third-person-progress-v1`,kp=[`andre`,`rene`,`lars`,`danny`,`gregor`],Ap=[{id:`trunk`,targetId:`trunk`,kicker:`ANKUNFT · 1/9`,title:`Kofferraum öffnen`,text:`Geh zum blauen Wagen auf dem Parkplatz.`},{id:`reservationBoard`,targetId:`reservationBoard`,kicker:`ANKUNFT · 2/9`,title:`Reservierung finden`,text:`Prüfe die Reservierung am Schwarzen Brett vor der Rezeption.`},{id:`gundula`,targetId:`gundula`,kicker:`ANKUNFT · 3/9`,title:`Mit Gundula und Olli reden`,text:`Sprich mit Gundula und Olli. Danach kann sich die Schranke widerwillig öffnen.`},{id:`taucherplatz`,targetId:`taucherplatz`,kicker:`ANKUNFT · 4/9`,title:`Zum Taucherplatz`,text:`Durch die Schranke, dann rechts auf den Rundweg. Der Taucherplatz liegt am Strandtor.`},{id:`powerBox`,targetId:`powerBox`,kicker:`ANKUNFT · 5/9`,title:`Strom anschließen`,text:`Verbinde den Stromkasten neben dem Zeltplatz.`},{id:`drinks`,targetId:`drinks`,kicker:`ANKUNFT · 6/9`,title:`Getränke ausladen`,text:`Lade die Getränkekisten aus dem Wagen.`},{id:`tents`,targetId:`tents`,kicker:`ANKUNFT · 7/9`,title:`Zelte aufbauen`,text:`Nimm die Zeltsäcke aus dem Wagen.`},{id:`cable`,targetId:`cable`,kicker:`ANKUNFT · 8/9`,title:`Kabel verlegen`,text:`Platziere die Kabeltrommel zwischen Wagen und Stromkasten.`},{id:`firstBeer`,targetId:`firstBeer`,kicker:`ANKUNFT · 9/9`,title:`Gemeinsam anstoßen`,text:`Stoßt am Zeltkreis an. Wasser zählt auch.`}];function jp(e=Date.now()){return{version:1,siteId:id,questIndex:0,completedInteractions:[],metFriends:[],campfireComplete:!1,circuit:`off`,activityResults:{},player:null,updatedAt:e}}function Mp(e,t=Date.now()){try{let n=e.getItem(Op);return n?Np(JSON.parse(n),t):jp(t)}catch{return jp(t)}}function Np(e,t=Date.now()){let n=e&&typeof e==`object`?e:{},r=Array.isArray(n.completedInteractions)?[...new Set(n.completedInteractions.filter(e=>typeof e==`string`))]:[],i=Array.isArray(n.metFriends)?[...new Set(n.metFriends.filter(e=>kp.includes(e)))]:[],a=n.siteId===`blaue-adria-weiherstrasse-1`&&Kp(n.player)?{x:n.player.x,z:n.player.z,yaw:n.player.yaw}:null,o={};if(n.activityResults&&typeof n.activityResults==`object`)for(let[e,t]of Object.entries(n.activityResults)){if(!t||typeof t!=`object`)continue;let n=t;o[e]={attempts:qp(n.attempts,0,999),best:Jp(n.best,0,100),completed:!!n.completed}}return{version:1,siteId:id,...n.weekend?.version===1&&Array.isArray(n.weekend.bag)&&Array.isArray(n.weekend.results)&&Number.isFinite(n.weekend.now)?{weekend:n.weekend}:{},questIndex:qp(n.questIndex,0,Ap.length),completedInteractions:r,metFriends:i,campfireComplete:!!n.campfireComplete,circuit:n.campfireComplete&&(n.circuit===`active`||n.circuit===`finished`)?n.circuit:`off`,activityResults:o,player:a,updatedAt:Number.isFinite(n.updatedAt)?Number(n.updatedAt):t}}function Pp(e,t,n=Date.now()){t.updatedAt=n,e.setItem(Op,JSON.stringify(t))}var Fp=[[`flipCup`,`Flip Cup am Zeltkreis`],[`hedge`,`In die Hecke brunsen`],[`ronnyBattle`,`Frustduell gegen Ronny`],[`beerPong`,`Beer Pong auf der großen Zeltwiese`],[`maslHole`,`Komm ans Loch bei Masl`],[`flunkyball`,`Flunkyball am Strand`]];function Ip(e){return Fp.reduce((t,[n])=>t+(e.activityResults[n]?.best??0),0)}function Lp(e){return!e.campfireComplete||e.circuit!==`active`||!Fp.every(([t])=>e.activityResults[t]?.completed)?!1:(e.circuit=`finished`,!0)}function Rp(e){let t=zp(e);return e.weekend?Dp(e.weekend,t):t}function zp(e){let t=Ap[e.questIndex];if(t)return t;let n=kp.find(t=>!e.metFriends.includes(t));if(n){let t=e.metFriends.length+1;return{id:`meet-${n}`,targetId:n,kicker:`WIEDERSEHEN · ${t}/${kp.length}`,title:`Finde ${Gp(n)}`,text:`Lade die Freunde zum Lagerfeuer ein.`}}if(!e.campfireComplete)return{id:`campfire`,targetId:`campfire`,kicker:`WIEDERSEHEN · FINALE`,title:`Alle ans Feuer`,text:`Trefft euch an der Feuerstelle im Zeltkreis und gründet das aktive Team.`};if(e.circuit===`active`){let t=Fp.filter(([t])=>!e.activityResults[t]?.completed),n=t[0],r=`PLATZRUNDE · `+(Fp.length-t.length)+`/`+Fp.length;return n?{id:`play-`+n[0],targetId:n[0],kicker:r,title:n[1],text:`Schaffe mindestens 58 Punkte an jeder Station. Die Reihenfolge bestimmst du.`}:{id:`circuit-finish`,targetId:`campfire`,kicker:r,title:`Zurück ans Lagerfeuer`,text:`Alle sechs Stationen geschafft. Am Feuer wartet die Siegerehrung.`}}return e.circuit===`finished`?{id:`free-roam`,targetId:null,kicker:`PLATZRUNDE · 6/6`,title:`Meister der Blauen Adria`,text:`Deine Bestwerte ergeben `+Ip(e)+` von 600 Punkten. Du kannst jede Station erneut spielen.`}:{id:`free-roam`,targetId:null,kicker:`FREIES WOCHENENDE`,title:`Die Blaue Adria gehört euch`,text:`Erkunde den See oder starte am Lagerfeuer die Platzrunde mit sechs Stationen.`}}function Bp(e,t){let n=Ap[e.questIndex];return!n||n.id!==t?!1:(e.completedInteractions.includes(t)||e.completedInteractions.push(t),e.questIndex+=1,!0)}function Vp(e,t){return!kp.includes(t)||e.metFriends.includes(t)?!1:(e.metFriends.push(t),!0)}function Hp(e){return e.metFriends.length<kp.length||e.campfireComplete?!1:(e.campfireComplete=!0,!0)}function Up(e,t,n){let r=e.activityResults[t]??{attempts:0,best:0,completed:!1},i={attempts:r.attempts+1,best:Math.max(r.best,Jp(n,0,100)),completed:r.completed||n>=58};return e.activityResults[t]=i,i}function Wp(e){return e.questIndex>Ap.findIndex(e=>e.id===`gundula`)}function Gp(e){return{andre:`André`,rene:`René`,lars:`Lars`,danny:`Danny`,gregor:`Gregor`}[e]}function Kp(e){return!!(e&&Number.isFinite(e.x)&&Number.isFinite(e.z)&&Number.isFinite(e.yaw))}function qp(e,t,n){let r=Number(e);return Number.isFinite(r)?Math.max(t,Math.min(n,Math.floor(r))):t}function Jp(e,t,n){let r=Number(e);return Number.isFinite(r)?Math.max(t,Math.min(n,r)):t}function Yp(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new jr,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Xp(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Xp(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Xp(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new gr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Zp=new B;function Qp(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Zp.copy(t),Zp[r]=0,Zp.normalize();let l=.5*o/(o+s),u=1-Zp.angleTo(e)/c;return Math.sign(Zp[n])===1?u*l:s/(o+s)+l+l*(1-u)}var $p=class e extends Wi{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new B,c=new B,l=new B(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new B,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Qp(m,c,`z`,`y`,i,n),f[a+1]=1-Qp(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Qp(m,c,`z`,`y`,i,n),f[a+1]=1-Qp(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Qp(m,c,`x`,`z`,i,e),f[a+1]=Qp(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Qp(m,c,`x`,`z`,i,e),f[a+1]=1-Qp(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Qp(m,c,`x`,`y`,i,e),f[a+1]=1-Qp(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Qp(m,c,`x`,`y`,i,e),f[a+1]=1-Qp(m,c,`y`,`x`,i,t);break}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function em(e,t,n,r,i,a){let o=new W(t,new Ao({color:n,roughness:.72}));return o.position.set(r,i,a),o.castShadow=!0,e.add(o),o}function tm(e,t,n,r,i,a,o,s,c=0){return em(e,c?new $p(n,r,i,1,c):new Wi(n,r,i),t,a,o,s)}function nm(e,t,n,r){em(e,new yo(new oa(t),t.length*2,r,5,!1),n,0,0,0)}function rm(e,t,n){let r=new H,i=[12477999,5861718,4481393,14329164,3829361][n%5],a=1.02+n%4*.06;em(r,new _o(1,24,10,0,Math.PI*2,0,Math.PI/2),i,0,.045,0).scale.set(.55*e,a,.57*t),em(r,new qi(.996,1,.145,24),2701110,0,.085,0).scale.set(.55*e,1,.57*t);for(let n of[-1,1]){nm(r,Array.from({length:13},(r,i)=>{let o=i/12*Math.PI;return new B(Math.cos(o)*e*.395,.05+Math.sin(o)*(a+.01),Math.cos(o)*t*.41*n)}),3224363,.018);for(let i of[-1,1]){let o=new B(n*e*.54,.04,i*t*.54);nm(r,[o,new B(n*e*.327,a*.59,i*t*.35)],14992777,.006),em(r,new qi(.015,.017,.1,5),9868429,o.x,.05,o.z)}}let o=(n,r)=>{let i=n*.48,o=.11+Math.sqrt(1-n*n)*r*.65;return new B(i*e*.55,.045+o*a,Math.sqrt(1-i*i-o*o)*t*.575)},s=[],c=[];for(let e=0;e<=16;e++)for(let t=0;t<=5;t++){s.push(o((e-8)/8,t/5));let n=e*6+t;e>0&&t>0&&c.push(n-7,n-6,n,n-7,n,n-1)}let l=new jr().setFromPoints(s);return l.setIndex(c),l.computeVertexNormals(),em(r,l,1648170,0,0,.008),nm(r,s.filter((e,t)=>t%6==5),15977328,.015),tm(r,4014395,.8,.025,.42,0,.02,t*.55),em(r,new _o(1,16,5,0,Math.PI*2,0,Math.PI*.5),4016453,0,a-.014,0).scale.set(e*.236,.15,t*.23),r}function im(e,t,n,r){for(let[i,a,o]of[[1,.165,1450019],[.63,.18,12632249],[.48,.19,4739161],[.28,.2,13159366]]){let s=em(e,new qi(r*i,r*i,a,18),o,t,r,n);s.rotation.x=Math.PI/2}}function am(e,t,n){let r=new H,i=[4680037,9851712,3623785][n%3];tm(r,14802896,e,1.51,t,0,.99,0,.14),tm(r,15527906,.45,.08,.42,-.22,1.768,0);for(let n of[-1,1]){let a=t*.5*n;tm(r,i,e-.07,.122,.022,0,.8,a),tm(r,5590338,e-.1,.036,.03,0,.65,a),im(r,-.18,a-.05*n,.224),tm(r,4540743,e*.39,.51,.04,-e*.16,1.21,a),tm(r,4286073,e*.35,.43,.048,-e*.16,1.21,a),tm(r,6061700,.026,.43,t*.55,e*.5*n,1.21,0)}return tm(r,10722957,.51,1.32,.04,e*.243,.95,t*.51),tm(r,15131091,.458,1.276,.05,e*.243,.95,t*.516),tm(r,3889509,.33,.365,.06,e*.243,1.32,t*.519),tm(r,4603447,.07,.07,.07,e*.243-.15,.89,t*.52),r}function om(e,t){let n=new H,r=2107689,i=2507341,a=12174009;tm(n,e,3.54,.63,1.53,0,.598,0,.15),tm(n,r,3.45,.17,1.54,0,.365,0,.065),tm(n,e,2.54,.61,1.44,-.386,1.099,0,.165),tm(n,e,1.02,.16,1.48,1.209,.85,0,.063),tm(n,i,.066,.656,1.318,.982,1.129,0).rotation.z=.62,tm(n,e,2.358,.106,1.395,-.435,1.385,0,.046);for(let t of[-1,1]){for(let e of[-1.128,1.13]){im(n,e,t*.73,.314);let i=em(n,new vo(.343,.029,5,20,Math.PI),r,e,.314,t*.774);i.scale.y=1.02}let o=.718*t;for(let e of[-1.19,-.45,.305])tm(n,1253157,.723,.461,.041,e,1.141,o),tm(n,i,.649,.379,.042,e,1.151,o*1.004),tm(n,5403261,.649,.067,.042,e,1.295,o*1.009),e>-1&&(tm(n,a,.156,.036,.045,e-.19,.826,.76*t),tm(n,2504506,.012,.43,.024,e-.36,.653,.765*t));tm(n,r,2.45,.04,.05,-.42,.915,.743*t),tm(n,e,.196,.12,.199,.657,1.012,.829*t,.039),tm(n,14802107,.126,.159,.405,1.716,.705,t*.524,.042),tm(n,12466217,.116,.237,.338,-1.726,.73,t*.58,.033),tm(n,a,2.13,.052,.045,-.384,1.477,.535*t),tm(n,1911596,1.412,.058,.081,-.365,1.526,.42*t),tm(n,r,.082,.347,.9,-.35+t*.424,1.696,0,.032);for(let e of[-1.21,.42])tm(n,r,.135,.091,.07,e,1.445,.535*t);tm(n,r,.084,.173,1.46,t*1.74,.423,0,.035)}tm(n,12084530,1.324,.335,.864,-.35,1.695,0,.08),tm(n,r,.047,.208,.866,1.764,.656,0);for(let e of[.6,.665,.73])tm(n,a,.021,.015,.78,1.797,e,0);tm(n,14606290,.024,.111,.478,1.805,.449,0),tm(n,i,.035,.418,1.26,-1.644,1.124,0).rotation.z=-.143;let o=t??new H;return o.position.set(-1.782,.926,0),tm(o,e,.061,.469,1.05,0,-.238,0,.029),tm(o,16116684,.018,.112,.474,-.04,-.245,0),tm(o,a,.034,.028,.561,-.04,-.121,0),t||n.add(o),n}function sm(e){function t(t,n,r,i,a){let o=new W(t,new Ao({color:n}));return o.position.set(r,i,a),o.castShadow=!0,o.userData.rigid=!0,e.add(o),o}let n=(e,n,r,i,a,o,s)=>t(new Wi(a,o,s),e,n,r,i),r=(e,n,r,i,a,o)=>t(new qi(a,a,o,12),e,n,r,i);function i(e,t){let n=6043161;r(n,e,.18,t,.045,.3),r(n,e,.36,t,.023,.104),r(16302919,e,.413,t,.026,.014),r(16770721,e,.228,t,.046,.09)}return{add:t,box:n,cylinder:r,bottle:i}}function cm(e){let t=new H,{add:n,box:r,cylinder:i,bottle:a}=sm(t);switch(e){case`powerBox`:r(4345430,0,.26,0,.13,.52,.13),r(9214365,0,.69,0,.55,.57,.23),r(4083283,0,.99,0,.6,.05,.28);for(let e of[-1,1]){r(2571072,0,.74,.12*e,.398,.17,.025);for(let t of[-.115,0,.115])r(14994566,t,.74,.14*e,.066,.094,.035);i(2704756,0,.54,.128*e,.076,.085).rotation.x=Math.PI/2}break;case`drinks`:r(14981164,0,.098,0,.53,.19,.41);for(let e=0;e<4;e++)for(let t=0;t<3;t++)a((e-1.5)*.117,(t-1)*.12);for(let e of[-1,1])r(10241565,0,.151,.208*e,.54,.038,.023);break;case`tents`:for(let e=0;e<3;e++){let t=e===2?.328:.115,n=e===2?0:e===0?-.122:.122;i([4682339,13200183,16168788][e],0,t,n,.114,.62).rotation.z=Math.PI/2;for(let e of[-.19,.19])i(3484713,e,t,n,.118,.04).rotation.z=Math.PI/2}break;case`firstBeer`:a(0,0);break;case`cable`:r(2698292,0,.03,0,.46,.06,.36);for(let e=-3;e<=3;e++)n(new vo(.164,.019,6,20),16019749,0,.24,e*.032);for(let e of[-1,1])i(3950420,0,.24,e*.13,.204,.03).rotation.x=Math.PI/2,i(15111737,0,.24,e*.15,.074,.025).rotation.x=Math.PI/2;break}return Qd(t,!0),t}function lm(){let e=Fd(Ed.cable),t=Fd(Ed.powerBox);return new W(new yo(new oa([new B(e.x,.22,e.z+.16),new B(e.x+.16,.038,e.z+.21),new B(t.x-.27,.032,t.z+.28),new B(t.x,.071,t.z+.22),new B(t.x,.54,t.z+.16)]),28,.018,6,!1),new Ao({color:15161886}))}var um=.047,dm=1.055,fm=.74,pm=9.81,mm=.145-um;function hm(e,t){let n=(e-.5)*.66,r=(.5-t)*.66,i=Math.hypot(n,r),a=i<=mm,o=Math.max(0,Math.round(100-i/mm*42));return{x:n,z:r,hit:a,score:a?o:Math.min(57,o)}}function gm(e,t,n){let{x:r,z:i}=hm(e,t),a=n/fm;return{x:r*a,y:1.22+(dm-1.22)*a+pm*n*(fm-n)/2,z:1.07+(i-1.91)*a}}var _m=[[`„Dein Zelt steht auf meinem Platz!“`,[`Die Platznummer zeigen`,`Einen Hering versetzen`,`Das Zelt abbauen`],[`Ronny liest seine eigene Nummer falsch herum.`,`Er misst jetzt in Heringen.`,`Er bestellt schon den Umzugswagen.`]],[`„Ich erklär dir das ganz kurz.“`,[`Eine Stoppuhr anbieten`,`Eine Frage erlauben`,`Ganz von vorn, bitte!`],[`Schon die Einleitung dauert acht Minuten.`,`Die Frage hat drei Unterpunkte.`,`Er holt den zweiten Ordner.`]],[`„Hier war schon immer Nachtruhe!“`,[`Flüstern lassen`,`Die Musik leiser drehen`,`Lauter widersprechen`],[`Ronny schreit „Pssst!“ und weckt den Platz.`,`Er hört jetzt nur noch die Grillen.`,`Gundula hat euch beide gehört.`]],[`„Das steht in der Platzordnung!“`,[`Den Absatz vorlesen lassen`,`Gemeinsam nachsehen`,`Einfach unterschreiben`],[`Er hat die Speisekarte dabei.`,`Die Suche dauert bis zur Pommespause.`,`Du hast den Spüldienst übernommen.`]],[`„Alle hier sind meiner Meinung!“`,[`Handzeichen erbitten`,`Einen Zeugen fragen`,`Selbst die Hand heben`],[`Nur Ronny hebt die Hand. Zweimal.`,`Ein Zeuge liegt schon im Zelt.`,`Jetzt sind sie zu zweit.`]],[`„Über die Linie zählt der Wurf nie!“`,[`Seine Fußspuren zeigen`,`Die Linie nachziehen`,`Die Niederlage zugeben`],[`Zwei Sandalenabdrücke. Beide von Ronny.`,`Die Linie ist jetzt ein Graben.`,`Er improvisiert eine Siegerehrung.`]],[`„Mein Grill ist der einzige erlaubte!“`,[`Gundulas Grill zeigen`,`Würstchen teilen`,`Den Rost abgeben`],[`Gundula reicht ihm wortlos die Zange.`,`Er diskutiert nur noch über Senf.`,`Er nimmt auch die Kohle mit.`]],[`„Wer zuerst da war, hat recht!“`,[`Das Ankunftsfoto zeigen`,`Die Uhrzeiten vergleichen`,`Seine Uhr entscheiden lassen`],[`Auf dem Foto parkt er gerade ein.`,`Ronny beantragt die Sommerzeit.`,`Seine Uhr geht seit Freitag falsch.`]],[`„Ich habe nie widersprochen!“`,[`Seinen ersten Satz zitieren`,`Einen Vergleich anbieten`,`„Stimmt, Ronny.“`],[`Ronny widerspricht sich beim Widersprechen.`,`Er nennt es einen halben Sieg.`,`Er schreibt ein Protokoll.`]]],vm=class{topic=0;choice=-1;enemy=0;player=0;order=[0,1,2];get line(){return _m[this.topic][0]}get options(){return this.order.map(e=>_m[this.topic][1][e])}deal(e,t){this.topic=e*3+(e===0?Math.floor(t()*3):(this.topic+this.order[this.choice]+1)%3),this.choice=-1,this.order=[0,1,2];for(let e=2;e>0;e--){let n=Math.floor(t()*(e+1));[this.order[e],this.order[n]]=[this.order[n],this.order[e]]}}respond(e){this.choice=e;let t=this.order[e],n=[100,55,5][t];return this.enemy=Math.min(100,this.enemy+[46,21,0][t]),this.player=Math.min(100,this.player+[0,17,40][t]),{points:n,message:_m[this.topic][2][t]}}},ym={flipCup:[`Flip Cup`,`Zeltkreis`,`Wisch vom Becher nach oben. Richtung und Länge bestimmen Flug und Drehung. Lande kopfüber im goldenen Ring.`],beerPong:[`Beer Pong`,`Große Zeltwiese`,`Tippe auf den markierten Becher und dann auf „Werfen“. Bei Wind gegensteuern oder den Ball aufsetzen lassen.`],flunkyball:[`Flunkyball`,`Sandstrand`,`Tippe auf die Flasche und dann auf „Werfen“. Lenke danach Jule zwischen den Kühlboxen durch drei Tore ins Ziel.`],hedge:[`In die Hecke brunsen`,`Zelthecke`,`Halte auf der Hecke und lenke den Strahl zu den leuchtenden Blättern. Lass los, bevor Olli oder Gundula herschaut.`],maslHole:[`Komm ans Loch`,`Bei Masl`,`Masl formt mit den Händen ein Loch. Der Joint steckt zwischen seinen kleinen Fingern. Zieh am Loch und folge mit dem Finger seinen Händen.`],ronnyBattle:[`Ronnys Frustduell`,`Kleine Wiese`,`Kontere Ronnys Sprüche. Deine Antworten bestimmen, worüber er sich als Nächstes aufregt. Wer nach drei Runden mehr Frust hat, verliert.`]},bm=[{x:0,z:-.28},{x:-.2,z:-.67},{x:.2,z:-.67},{x:-.4,z:-1.06},{x:0,z:-1.06},{x:.4,z:-1.06}],xm=[{x:-.46,z:-.12},{x:-.15,z:-.35},{x:.715,z:.025}],Sm=[`Olli`,`Gundula`],Cm=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),wm=e=>Math.round(Cm(e,0,100)),Tm=[.23,.54,.84],Em=[.27,1.58,.91],Dm=class{id;random;phase=`ready`;elapsed=0;clock=0;stage=0;scores=[];message=``;held=!1;hit=!1;lastPoints=0;x=0;y=0;touched=!1;wind=0;bank=!1;cups=[0,1,5];landings=[];tries=0;bottle=.45;runner=0;lane=0;gates=[-.95,.95,0];passed=[];crossings=[];relieved=0;inspection=0;clearFor=2.1;caught=!1;drawn=0;cough=0;follow=0;duel=new vm;constructor(e,t=Math.random){if(this.id=e,this.random=t,e===`flunkyball`){let e=t()<.5?1:-1;this.gates=[-e*.95,e*.95,t()<.5?0:-e*.95],this.bottle=e*(.39+t()*.38)}}get score(){if(this.id===`hedge`)return this.caught?Math.floor(50*this.relieved):this.relieved===1?Math.max(58,wm(100-2*Math.max(0,this.clock-12))):0;if(this.id===`flunkyball`)return(this.scores[0]??0)+22*this.passed.filter(Boolean).length;if(this.id===`ronnyBattle`){let e=this.duel.enemy-this.duel.player;return e>0?Math.max(58,wm(50+e*.5)):wm(50+e*.5)}return wm(this.scores.reduce((e,t)=>e+t,0)/3)}get cup(){return bm[this.cups[this.stage]]}get drift(){return this.wind*(this.bank?.38:1)}get impactX(){return this.x+this.drift}get flipStart(){return(this.stage-1)*.62}get flipGoal(){return xm[this.stage]}get flipError(){return Math.hypot(this.x-this.flipGoal.x,this.y-this.flipGoal.z)}get angle(){return Math.PI*(3+Cm((this.flipGoal.z-this.y)*2.1,-.94,.94))}get guard(){return Sm[this.inspection%2]}get turn(){return this.caught?1:Cm((this.elapsed-this.clearFor)/.82)}get beam(){return this.caught?`danger`:this.phase!==`relieve`||this.elapsed<this.clearFor?`safe`:this.elapsed<this.clearFor+.82?`warn`:`danger`}get patch(){return Math.min(2,Math.floor(this.relieved*3))}get spot(){return Em[this.patch]}get holeX(){return(.112+.035*this.stage)*Math.sin(this.follow*(1.97+this.stage*.25))}get holeY(){return .032*Math.sin(3.2*this.follow)+.014*this.stage*Math.sin(this.follow*2.7)}get aligned(){return this.id===`hedge`?Math.abs(this.x-this.spot)<.255:this.id===`maslHole`?Math.hypot(this.x-this.holeX,this.y-this.holeY)<.086:this.id===`flipCup`?this.flipError<.132:this.id===`flunkyball`?Math.abs(this.x-this.bottle)<.25&&this.y>=.135&&this.y<=.92:Math.hypot(this.impactX-this.cup.x,this.y-this.cup.z)<=.098}get correction(){if(!this.touched||this.aligned||this.phase!==`aim`)return``;let e=this.id===`flunkyball`,t=e?this.bottle-this.x:this.cup.x-this.impactX,n=e?Cm(this.y,.135,.92)-this.y:this.y-this.cup.z;return Math.abs(n)>Math.abs(t)||e&&Math.abs(t)<.25?n>0?`↑ Höher zielen`:`↓ Tiefer zielen`:t>0?`Nach rechts ziehen →`:`← Nach links ziehen`}enter(e){this.phase=e,this.elapsed=0,this.held=!1}newStage(){switch(this.message=``,this.hit=this.touched=!1,this.x=this.y=0,this.id){case`flipCup`:this.x=this.flipStart,this.y=.37,this.enter(`flip`);break;case`beerPong`:this.bank=!1,this.stage===0&&(this.cups=[0,this.random()<.5?1:2,this.random()<.5?3:5]),this.wind=this.stage===0?0:(this.random()<.5?-1:1)*(.07+.064*this.stage),this.y=-.12,this.enter(`aim`);break;case`flunkyball`:this.y=.44,this.enter(`aim`);break;case`hedge`:this.clock=0,this.x=.84,this.enter(`relieve`);break;case`maslHole`:this.drawn=this.cough=this.follow=0,this.enter(`draw`);break;case`ronnyBattle`:this.duel.deal(this.stage,this.random),this.enter(`answer`);break}}aim(e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){if(this.phase===`flip`)this.x=Cm(e,this.flipStart-.39,this.flipStart+.39),this.y=Cm(t,-.51,.49);else if(this.phase===`aim`&&this.id===`beerPong`)this.x=Cm(e,-.77,.77),this.y=Cm(t,-1.34,.53);else if(this.phase===`aim`)this.x=Cm(e,-1.53,1.53),this.y=Cm(t,.04,1.65);else if(this.phase===`sprint`||this.phase===`race`)this.lane=Cm(e,-1.15,1.15);else if(this.phase===`relieve`)this.x=Cm(e,-.02,1.94);else if(this.phase===`draw`)this.x=Cm(e,-.31,.31),this.y=Cm(t,-.18,.18);else return;this.touched=!0}}nudge(e,t){let n=this.phase===`draw`?.025:this.phase===`flip`?.04:this.phase===`relieve`?.12:this.id===`flunkyball`?.1:.045;this.phase===`race`||this.phase===`sprint`?this.aim(this.lane+e*.22,0):this.aim(this.x+e*n,this.y+t*n*(this.phase===`flip`||this.id===`beerPong`?-1:1))}toggleBank(){this.id===`beerPong`&&this.phase===`aim`&&(this.bank=!this.bank)}press(e=-1){switch(this.phase){case`ready`:this.newStage();break;case`relieve`:this.beam===`danger`?this.caughtInAct():this.held=!0;break;case`draw`:this.held=!0;break;case`flip`:if(!this.touched)return;this.hit=this.aligned,this.lastPoints=this.hit?wm(100-145*this.flipError):wm(58-70*this.flipError),this.landings.push({x:this.x,z:this.y,angle:this.angle}),this.enter(`flight`);break;case`aim`:if(!this.touched)return;if(this.id===`flunkyball`)this.tries++,this.hit=this.aligned;else{let e=hm(.5+(this.impactX-this.cup.x)/.66,.5-(this.y-this.cup.z)/.66);this.hit=e.hit,this.lastPoints=this.hit?wm(75+e.score*.21+(this.bank?4:0)):Math.round(e.score*.62)}this.enter(`flight`);break;case`race`:this.enter(`sprint`);break;case`answer`:if(!Number.isInteger(e)||e<0||e>2)return;let t=this.duel.respond(e);this.finishStage(t.points,t.message);break;case`feedback`:this.id===`ronnyBattle`&&this.advance();break}}release(){this.held=!1}cancelHold(){this.release()}finishStage(e,t){this.scores.push(e),this.message=t,this.lastPoints=e,this.hit=e>=58,this.enter(`feedback`)}advance(){this.stage===2?this.enter(`done`):(this.stage++,this.newStage())}land(){if(this.id===`flunkyball`)this.hit?(this.scores.push(34-(this.tries-1)*5),this.stage=1,this.enter(`race`)):this.tries===3?(this.message=`Dreimal vorbei. Ziel auf das Etikett der Flasche.`,this.enter(`done`)):this.newStage();else if(this.id===`flipCup`){let e=Math.abs(this.x-this.flipGoal.x)>Math.abs(this.y-this.flipGoal.z);this.finishStage(this.lastPoints,this.hit?`Kopfüber gelandet!`:e?`Am Ring vorbei.`:this.y>this.flipGoal.z?`Zu kurz gewischt.`:`Zu viel Schwung.`)}else{let e=this.impactX-this.cup.x,t=this.y-this.cup.z;this.finishStage(this.lastPoints,this.hit?this.bank?`Aufsetzer versenkt!`:`Volltreffer!`:Math.abs(e)>Math.abs(t)?e>0?`Zu weit rechts.`:`Zu weit links.`:t>0?`Zu kurz.`:`Zu weit geworfen.`)}}caughtInAct(){this.caught=!0,this.message=this.guard+` hat dich beim Brunsen erwischt!`,this.enter(`done`)}relieve(e){let t=this.clearFor+.82,n=t+1.12;if(this.held&&this.aligned&&(this.relieved=Math.min((this.patch+1)/3,this.relieved+Math.min(e,t-this.elapsed)/5.65),this.relieved===1)){this.message=`Blase leer. Olli und Gundula haben nichts gemerkt.`,this.enter(`done`);return}if(this.elapsed+=e,this.held&&this.elapsed>=t){this.caughtInAct();return}this.elapsed>=n&&(this.inspection++,this.elapsed-=n,this.clearFor=1.72+this.random()*.83)}run(e){this.runner+=Cm(this.lane-this.runner,-e*2.7,e*2.7);let t=this.passed.length;t<3&&this.elapsed>=Tm[t]*6&&(this.crossings.push(this.runner),this.passed.push(Math.abs(this.runner-this.gates[t])<.47),t===2&&(this.stage=2,this.scores.push(this.passed.filter(Boolean).length*22))),this.elapsed>=6&&(this.message=this.passed.filter(Boolean).length+` von 3 Toren geschafft!`,this.enter(`done`))}draw(e){if(!this.held)return;let t=this.aligned;this.follow+=e,t?this.drawn=Math.min(1,this.drawn+e/2.65):this.cough+=e/1.82,this.cough>=1?this.finishStage(0,`Hustenanfall! Das Loch war zu weit weg.`):this.drawn===1&&this.finishStage(wm(100-39*this.cough),`Masl nickt. „Genau so!“`)}tick(e){if(!(!Number.isFinite(e)||e<=0||this.phase===`done`)){if(this.phase===`relieve`||this.phase===`draw`||this.phase===`sprint`){let t=this.phase;for(let n=e;n>0&&this.phase===t;){let e=Math.min(n,1/90);n-=e,this.clock+=e,t===`relieve`?this.relieve(e):(this.elapsed+=e,t===`draw`?this.draw(e):this.run(e))}return}this.clock+=e,this.elapsed+=e,this.phase===`flight`&&this.elapsed>=1.15&&this.land(),this.phase===`feedback`&&this.id!==`ronnyBattle`&&this.elapsed>=1.18&&this.advance()}}},Om=[{id:`olli`,name:`Olli`,role:`Platzwart`,dialogue:`Ich höre die Box schon, bevor ihr auf Verbinden drückt.`,color:`#54836a`},{id:`susi`,name:`Susi`,role:`Becherstrategin`,dialogue:`Ein guter Wurf ist noch keine Persönlichkeit. Aber er hilft beim Einstieg.`,color:`#c45f79`},{id:`jule`,name:`Jule`,role:`Strandläuferin`,dialogue:`Erst Wasser, dann Heldengeschichte. Die Reihenfolge ist nicht verhandelbar.`,color:`#3d8c82`},{id:`kira`,name:`Kira`,role:`Nachtfotografin`,dialogue:`Das Licht hier ist besser als die Gespräche. Noch.`,color:`#4e4b82`}],km=[...ff.map(e=>({id:e.id,name:e.name,role:e.nickname,dialogue:e.line,color:e.color})),...Om].flatMap((e,t)=>{let n=wd[e.id];return n?[{...e,...n,shirt:Mm(e.color,5603184),trousers:[2504777,3683389,2703161][t%3],skin:[14853240,14130032,13208675,15250827][t%4],hair:[3746079,6043685,2237222,7166020][t%4]}]:[]}),Am=Object.fromEntries(km.map(e=>[e.id,e])),jm=[Nm(`trunk`,`Kofferraum öffnen`,`story`,Ed.trunk,30),Nm(`reservationBoard`,`Liste prüfen`,`story`,Ed.reservationBoard,29),Nm(`gundula`,`Mit Gundula und Olli reden`,`story`,Ed.gundula,32),Nm(`taucherplatz`,`Wagen abstellen`,`story`,Ed.taucherplatz,33,!0),Nm(`powerBox`,`Stromkasten verbinden`,`story`,Ed.powerBox,30,!0),Nm(`drinks`,`Getränke ausladen`,`story`,Ed.drinks,26,!0),Nm(`tents`,`Zeltsäcke ausladen`,`story`,Ed.tents,26,!0),Nm(`cable`,`Kabeltrommel platzieren`,`story`,Ed.cable,26,!0),Nm(`firstBeer`,`Gemeinsam anstoßen`,`story`,Ed.firstBeer,26,!0),Nm(`homeTent`,`Im eigenen Zelt ruhen`,`service`,Td.homeTent,27,!0),Nm(`sanitary`,`Sanitärgebäude`,`service`,Td.sanitary,29,!0),Nm(`hedge`,`In die Hecke brunsen`,`minigame`,Td.hedge,34,!0),Nm(`campfire`,`Feuerstelle und Team`,`landmark`,Td.campfire,33,!0),Nm(`noticeBoard`,`Schwarzes Brett`,`landmark`,Td[`notice-board`],29),Nm(`flipCup`,`Flip Cup am Zeltkreis`,`minigame`,Td.flipCup,32,!0),Nm(`beerPong`,`Beer Pong auf der großen Zeltwiese`,`minigame`,Td.beerPong,33,!0),Nm(`flunkyball`,`Flunkyball am Strand`,`minigame`,Td.flunkyball,36,!0),Nm(`maslHole`,`Masls „Komm ans Loch“`,`minigame`,wd.masl,33,!0),Nm(`ronnyBattle`,`Frustduell gegen Ronny`,`minigame`,wd.ronny,31,!0)];function Mm(e,t){let n=e.startsWith(`#`)?e.slice(1):e,r=Number.parseInt(n,16);return Number.isFinite(r)?r:t}function Nm(e,t,n,r,i,a=!1){return{id:e,label:t,kind:n,...r,radius:i,requiresGate:a}}var Pm={wood:new Ao({color:7621421,roughness:.92}),darkWood:new Ao({color:4074786,roughness:1}),metal:new Ao({color:8358539,roughness:.55,metalness:.3}),stone:new Ao({color:7829103,roughness:1}),hedge:new Ao({color:2967071,roughness:1})},Fm=class{scene;quality;root=new H;cameraBlockers=[];npcObjects=new Map;interactionObjects=new Map;interactionById=new Map;playerShadow;trail=new Ai(new Ki(.075,10).rotateX(-Math.PI/2),new si({color:16764216,toneMapped:!1}),48);trailMatrix=new $t;labels=[];labelPoint=new B;animated=[];targetBeacon=new H;daylight={value:1};sun=new hs(16773060);ambient=new Xo(14085631,3424549);shades;hatch=new H;cable=lm();powerLamp=new W(new _o(.052,10,6),new si({color:16733238}));gatePivot=new H;markerMaterial=new si({color:14269793,transparent:!0,opacity:.52,depthWrite:!1});activeTargetId=null;patrol=!1;get onPatrol(){return this.patrol}set onPatrol(e){if(e===this.patrol)return;this.patrol=e;let t=this.npcObjects.get(`olli`);e||$m(t,km.find(e=>e.id===`olli`)),this.patrolBeam.visible=e,this.updateOlliShadow(t)}patrolBeam=new W(new Ji(.68,3.8,14,1,!0),new si({color:16770465,transparent:!0,opacity:.2,depthWrite:!1,side:2}));olliIndex=km.findIndex(e=>e.id===`olli`);shadowTransform=new $t().makeRotationX(-Math.PI/2);updateOlliShadow(e){this.shades.setMatrixAt(this.olliIndex,this.shadowTransform.setPosition(e.position.x,.019,e.position.z)),this.shades.instanceMatrix.needsUpdate=!0}constructor(e,t){this.scene=e,this.quality=t,this.root.name=`adria-3d-world`,this.trail.count=0,this.trail.frustumCulled=!1,this.scene.add(this.root,this.trail),this.playerShadow=new W(new Ki(.34,24),new si({color:528910,transparent:!0,opacity:.21,depthWrite:!1})),this.playerShadow.rotation.x=-Math.PI/2,this.playerShadow.position.y=.025,this.root.add(this.playerShadow),this.shades=new Ai(this.playerShadow.geometry,this.playerShadow.material,km.length),this.root.add(this.shades),this.build(),this.patrolBeam.visible=!1,this.patrolBeam.position.set(.32,.89,2.1),this.patrolBeam.rotation.x=-1.24,this.npcObjects.get(`olli`).add(this.patrolBeam),Qd(this.root),this.root.traverse(e=>{e instanceof Zr&&this.labels.push(e)}),this.root.updateMatrixWorld(!0)}update(e,t,n,r){this.targetBeacon.visible=r&&!!this.activeTargetId;for(let[e,t]of this.interactionObjects)t.visible=r&&(e===this.activeTargetId||t.userData.kind!==`story`);for(let e of this.labels){this.labelPoint.setFromMatrixPosition(e.matrixWorld);let t=Math.hypot(this.labelPoint.x-n.x,this.labelPoint.z-n.z),i=e.parent?.name===`npc:`+this.activeTargetId||e.parent?.name===`quest-prop:`+this.activeTargetId,a=e.parent?.name.startsWith(`quest-prop:`),o=e.parent?.userData.atFire?1.65:e.parent?.userData.kind===`minigame`?3.8:6.4;e.visible=r&&(i||!a&&t<o),e.material.opacity=i?1:Math.min(1,Math.max(0,(o-t)*(o<4?2.4:.55)))}for(let n of this.animated)n(e,t);if(r&&this.patrol){let t=this.npcObjects.get(`olli`),n=Fd(md);t.position.set(n.x+2.6*Math.sin(e*.4),0,n.z-2.9),t.rotation.y=.72*Math.cos(e*.4),this.updateOlliShadow(t)}if(this.targetBeacon.visible){let n=1+Math.sin(e*3.2)*.05;this.targetBeacon.scale.setScalar(n),this.targetBeacon.rotation.y+=t*.75}}showTrail(e,t){let n=0,r=e,i=.42;for(let e of t){let t=e.x-r.x,a=e.z-r.z,o=Math.hypot(t,a);for(;o>0&&i<=o&&n<48;)this.trail.setMatrixAt(n++,this.trailMatrix.makeTranslation(r.x+t*i/o,.044,r.z+a*i/o)),i+=.32;if(r=e,i-=o,n===48)break}this.trail.count=n,this.trail.visible=n>0,n&&(this.trail.instanceMatrix.needsUpdate=!0)}setActiveTarget(e,t){this.activeTargetId=e;let n=e?this.interactionById.get(e):void 0,r=e?this.npcObjects.get(e):void 0;if(!n&&!r)this.targetBeacon.visible=!1;else{let e=n?Fd(n):r.position;this.targetBeacon.position.set(e.x,.12,`z`in e?e.z:0),this.targetBeacon.visible=!0}for(let[n,r]of this.interactionObjects){let i=r.userData.ring;if(!(i?.material instanceof si))continue;let a=n===e;i.material.opacity=a?0:r.userData.kind===`minigame`?.42:.18;let o=t[n]?.completed??!1;i.material.color.setHex(a||o?16767343:r.userData.kind===`minigame`?6674116:11971193);let s=r.userData.sign;s&&s.material.color.setHex(o?16767859:7992528),r.visible=a||r.userData.kind===`minigame`||r.userData.kind===`service`}}applyProgress(e,t){this.gatePivot.userData.open=t;for(let t of e.metFriends){let e=this.npcObjects.get(t);if(!e||!zd[t])continue;$m(e,zd[t]),e.userData.atFire=!0;let{x:n,z:r}=Fd(md);e.rotation.y=Math.atan2(n-e.position.x,r-e.position.z),this.shades.setMatrixAt(km.findIndex(e=>e.id===t),new $t().makeRotationX(-Math.PI/2).setPosition(e.position.x,.019,e.position.z)),this.shades.instanceMatrix.needsUpdate=!0}let n=t=>e.completedInteractions.includes(t);this.hatch.userData.open=n(`trunk`),this.cable.visible=n(`cable`),this.powerLamp.material.color.setHex(n(`powerBox`)?6422408:16537145);for(let e of[`tents`,`drinks`,`firstBeer`]){let t=this.root.getObjectByName(`quest-prop:`+e);t&&(t.visible=!n(e))}}interactionTargetPosition(e){if(!e)return null;let t=this.interactionById.get(e);if(t){let e=Fd(t);return new B(e.x,0,e.z)}let n=this.npcObjects.get(e);return n?n.position.clone():null}build(){this.buildLighting(),Zd(this.scene,this.daylight);let e=Jd(this.quality===`high`);this.root.add(e.group,Xd(this.quality===`high`,e.map.image)),this.animated.push(()=>e.leaves.color.setScalar(.21+this.daylight.value*.92)),this.buildWater(),this.buildObjects(),this.buildArrivalProps(),this.buildCampfire();let t=new H;for(let e=0;e<14;e++){let n=new W(new Xi(.15),Pm.stone);n.position.set(Math.sin(e*Math.PI/7)*.56,.09,Math.cos(e*Math.PI/7)*.56),t.add(n)}let n=new W(new qi(.54,.54,.04,24),Pm.darkWood);n.position.y=.025,t.add(n),t.userData.rigid=!0,$m(t,Td.meadowFire),this.root.add(t),this.buildGate(),this.buildFences(),this.buildNpcs(),this.buildInteractions(),this.buildTargetBeacon()}gateAccess(e){this.gatePivot.userData.open=e}setTime(e){let t=e/60,n=kt.smoothstep(t,4.75,7)*(1-kt.smoothstep(t,18,21));this.daylight.value=n,this.ambient.intensity=.92+n*.94,this.sun.intensity=.65+n*(this.quality===`high`?2.55:1.95),this.sun.color.setHex(10403327).lerp(new U(16773060),n),this.scene.fog?.color.setHex(2111059).lerp(new U(10072243),n)}buildLighting(){this.scene.add(this.ambient);let e=this.sun;this.setTime(420),e.position.set(33,39,-19),e.castShadow=this.quality===`high`,e.shadow&&(e.shadow.mapSize.set(1536,1536),e.shadow.camera.left=-54,e.shadow.camera.right=54,e.shadow.camera.top=46,e.shadow.camera.bottom=-46,e.shadow.camera.near=1,e.shadow.camera.far=118,e.shadow.normalBias=.032,e.shadow.bias=-8e-4),this.scene.add(e)}buildWater(){for(let e of od){let t=new Oo({uniforms:{seconds:{value:0},daylight:this.daylight},vertexShader:`varying vec3 p;
          void main(){
            p=(modelMatrix*vec4(position,1.)).xyz;
            gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
          }`,fragmentShader:`varying vec3 p;
          uniform float seconds, daylight;
          void main(){
            float shift = .82*sin(p.z*5.+seconds)+1.2*sin(p.x*4.4+p.z*2.7-seconds);
            float wave = sin(7.7*p.x + 8.2*p.z + seconds*1.35 + shift)
                       + .46*sin(p.z*22.+p.x*18.-seconds*.91+shift*2.7);
            vec3 eye = normalize(p-cameraPosition);
            float light = max(0.,dot(eye,normalize(vec3(.76,-.21,-.63))));
            float depth = smoothstep(27.,48.,max(-p.x,p.z*1.1)+.18*wave);
            vec3 color=mix(vec3(.06,.52,.52),vec3(.025,.20,.37),depth);
            color=mix(color,vec3(.26,.65,.79),.37*pow(1.-abs(eye.y),4.));
            float horizon=smoothstep(.0,.13,abs(eye.y)+.015*wave);
            color=mix(vec3(.06,.13,.106)+vec3(.02)*sin(eye.x*67.+wave*1.7),color,horizon);
            color+=vec3(.013,.032,.036)*wave;
            color+=vec3(1.,.79,.45)*pow(light,30.)*(.14+.65*smoothstep(.97,1.41,wave));
            color=mix(color,vec3(.12,.29,.39),smoothstep(14.,52.,distance(p,cameraPosition))*.53);
            gl_FragColor=vec4(color * mix(vec3(.095,.12,.25),vec3(1.),daylight),1.);
            #include <colorspace_fragment>
          }`}),n=[...e.points];e.id===`main-lake`&&n.push({x:-1300,y:1066.5},{x:-1300,y:-800},{x:283.5,y:-800}),e.id===`south-bay`&&n.push({x:-1300,y:1705.5},{x:-1300,y:1201.5}),e.id===`jaegerweiher`&&n.push({x:2600,y:2850},{x:639,y:2850});let r=Xm(n,t,.025);r.name=`water:${e.id}`,this.root.add(r);let i=e.id===`main-lake`?e.points.slice(1):e.id===`jaegerweiher`?e.points.slice(0,-1):e.points,a=new Ai(new mo(1,1),new si({color:11662059,transparent:!0,opacity:.48}),92),o=new Dn;o.rotation.x=-Math.PI/2;for(let t=0;t<a.count;t++){let n=t%(i.length-1),r=i[n],s=i[n+1],c=t*37%91/91,l=6+t*23%54,u=Fd({x:r.x+(s.x-r.x)*c-(e.id===`jaegerweiher`?0:l),y:r.y+(s.y-r.y)*c+(e.id===`jaegerweiher`?l:0)});o.position.set(u.x,.06,u.z),o.scale.set(.05+t%9*.026,.018,1),o.updateMatrix(),a.setMatrixAt(t,o.matrix)}this.root.add(a),this.animated.push(e=>{t.uniforms.seconds.value=e,a.position.z=.065*Math.sin(e*.67),a.material.opacity=.42+.13*Math.sin(e*1.52)})}}buildObjects(){for(let[e,t]of Object.entries(Ld)){if(!t.width||!t.height)continue;let n=Lm(e,t,this.quality);n&&(n.name=`object:${e}`,n.userData.rigid=!0,this.root.add(n),th(e)&&this.cameraBlockers.push(n))}}buildArrivalProps(){this.addCar(ud,3500166,`arrival-car`,Math.PI/2),this.addCar(fd,7221558,`taucher-car`,0);let e={powerBox:`STROM`,drinks:`GETRÄNKE`,tents:`ZELTE`,cable:`KABEL`,firstBeer:`ERSTES BIER`};for(let t of Object.keys(e)){let n=cm(t),r=Zm(e[t],`#fff3c7`,`rgba(20,28,23,.82)`,48);r.position.y=t===`powerBox`?1.36:.78,r.scale.set(1.2,.3,1),n.add(r),$m(n,Ed[t]),n.name=`quest-prop:`+t,this.root.add(n)}$m(this.powerLamp,Ed.powerBox,1.08),this.root.add(this.cable,this.powerLamp);let t=Hm(`RESERVIERUNG`,1.15,.7,5979945);$m(t,Ed.reservationBoard),this.root.add(t)}addCar(e,t,n,r){let i=om(t,n===`arrival-car`?this.hatch:void 0),a=Fd(e);if(i.position.set(a.x,0,a.z),i.rotation.y=r,i.name=n,i.userData.rigid=!0,this.root.add(i),this.cameraBlockers.push(i),n===`arrival-car`){let e=new H;e.position.copy(i.position),e.rotation.y=r,e.add(this.hatch),this.root.add(e),this.animated.push((e,t)=>{this.hatch.rotation.z=kt.damp(this.hatch.rotation.z,this.hatch.userData.open?-1.82:0,7,t)})}}buildCampfire(){let e=new H,t=new Ao({color:7828333,roughness:1});for(let n=0;n<10;n+=1){let r=n/10*Math.PI*2,i=new W(new Xi(.12,0),t);i.scale.set(1.2,.65,.9),i.position.set(Math.cos(r)*.42,.09,Math.sin(r)*.42),i.castShadow=!0,e.add(i)}for(let t of[-.62,.62]){let n=new W(new qi(.09,.1,.7,10),Pm.darkWood);n.rotation.z=Math.PI/2,n.rotation.y=t,n.position.y=.16,e.add(n)}let n=new si({color:16751160,transparent:!0,opacity:.9}),r=new W(new Ji(.22,.72,10),n);r.position.y=.55,e.add(r);let i=new W(new Ji(.148,.57,9),new si({color:16772235}));i.position.set(.079,.45,.086),e.add(i);let a=new Ai(new po(.016),new si({color:16759383}),22),o=new $t;e.add(a),this.animated.push(e=>{for(let t=0;t<a.count;t++){let n=(e*(.54+t*.012)+t*.618)%1,r=.11+n*.26;o.makeScale(1-n,2*(1-n),1-n),o.setPosition(Math.sin(t*15+n)*r,.36+1.23*n,Math.cos(t+n*2)*r),a.setMatrixAt(t,o)}a.instanceMatrix.needsUpdate=!0});let s=new fs(16742959,this.quality===`high`?2.1:1.25,5.5,2);s.position.y=.72,e.add(s),$m(e,md),e.name=`landmark:campfire`,this.root.add(e),this.animated.push(e=>{let t=.88+Math.sin(e*9.5)*.09+Math.sin(e*16.2)*.04;i.scale.y=.84+Math.cos(e*12.7)*.21,r.scale.set(t,.9+Math.sin(e*12.7)*.12,t),s.intensity=((this.quality===`high`?2:1.2)+(1-this.daylight.value)*4.5)*t})}buildGate(){let e=Fd(cd),t=ld*Md,n=new Ao({color:4344646,roughness:.65,metalness:.35}),r=new W(new Wi(.22,1.45,.22),n);r.position.set(e.x-t/2,.72,e.z),r.castShadow=!0,this.root.add(r);let i=new W(new Wi(t,.13,.14),new Ao({color:15525068,roughness:.7}));i.position.set(t/2,0,0),i.castShadow=!0;for(let e=0;e<5;e+=1){let n=new W(new Wi(.16,.138,.145),new si({color:12074549}));n.position.set(t*(.12+e*.19),0,.003),this.gatePivot.add(n)}this.gatePivot.add(i),this.gatePivot.position.set(e.x-t/2,1.22,e.z),this.root.add(this.gatePivot),this.cameraBlockers.push(r,i),this.animated.push((e,t)=>{let n=this.gatePivot.userData.open?Math.PI/2:0;this.gatePivot.rotation.z=kt.damp(this.gatePivot.rotation.z,n,5.5,t)})}buildFences(){let e=new Ao({color:6706495,roughness:.9});for(let t of vd){let n=Fd(t.a),r=Fd(t.b),i={x:(n.x+r.x)/2,z:(n.z+r.z)/2},a=new H,o=Math.hypot(r.x-n.x,r.z-n.z);a.rotation.y=Math.atan2(r.x-n.x,r.z-n.z);for(let t=-o/2;t<=o/2;t+=1.25){let n=new W(new Wi(.11,1.15,.11),e);n.position.set(0,.58,t),n.castShadow=!0,a.add(n)}let s=t.id.startsWith(`driveway`);for(let t of s?[.8]:[.38,.83]){let n=new W(new Wi(.09,.09,o),s?new Ao({color:16116682}):e);if(n.position.y=t,a.add(n),s)for(let e=0;e<5;e++){let n=new W(new Wi(.102,.102,o/10),new Ao({color:12074549}));n.position.set(0,t,o*((e+.5)/5-.5)),a.add(n)}}a.position.set(i.x,0,i.z),a.userData.rigid=!0,this.root.add(a),this.cameraBlockers.push(a)}let t=Fd(sd),n=Zm(`STRANDTOR`,`#fff5cc`,`rgba(48,38,25,.84)`,44);n.position.set(t.x,1.55,t.z),n.scale.set(1.45,.35,1),this.root.add(n)}buildNpcs(){let e=new Map(ff.map(e=>[e.id,e]));for(let t of km){let n=e.get(t.id),r=sf({skin:t.skin,shirt:t.shirt,trousers:t.trousers,hair:t.hair,name:t.name,role:n?.nickname??t.role},!1),i=Zm(t.name,`#fff3ce`,`rgba(11,35,34,.86)`,60);i.position.y=2.59,i.scale.set(1.73,.405,1),r.add(i);let a=Fd(t);r.position.set(a.x,0,a.z);let o=new $t().makeRotationX(-Math.PI/2);o.setPosition(a.x,.019,a.z),this.shades.setMatrixAt(this.npcObjects.size,o),r.rotation.y=(ih(t.id)-.5)*1.35,r.name=`npc:${t.id}`,this.root.add(r),this.npcObjects.set(t.id,r);let s=ih(t.id)*Math.PI;this.animated.push((e,t)=>{r.scale.y=r.scale.x+Math.sin(e*1.45+s)*.004;let n=this.playerShadow.position.x-r.position.x,i=this.playerShadow.position.z-r.position.z;if(n*n+i*i<5){let e=Math.atan2(n,i)-r.rotation.y;r.rotation.y+=Math.atan2(Math.sin(e),Math.cos(e))*(1-Math.exp(-t*5))}})}}buildInteractions(){for(let e of jm){this.interactionById.set(e.id,e);let t=new H,n=this.markerMaterial.clone(),r=new W(new vo(.43,.045,8,32),n);r.rotation.x=Math.PI/2,r.position.y=.055,t.add(r);let i=Fd(e);if(t.position.set(i.x,0,i.z),t.userData.ring=r,t.userData.kind=e.kind,t.name=`interaction:${e.id}`,this.root.add(t),this.interactionObjects.set(e.id,t),e.kind===`minigame`){let n=Zm(ym[e.id][0],`#ffffff`,`rgba(5,32,34,.91)`,49);n.position.y=e.id===`flipCup`||e.id===`beerPong`?1.22:.86,n.scale.set(1.63,.357,1),t.userData.sign=n,t.add(n)}}}buildTargetBeacon(){let e=new si({color:16767343,transparent:!0,opacity:.92,depthWrite:!1}),t=new W(new vo(.58,.021,8,40),e);t.rotation.x=Math.PI/2;let n=new W(new Ji(.14,.29,6),new si({color:16768892}));n.position.y=2.12,n.rotation.x=Math.PI,this.targetBeacon.add(t,n),this.targetBeacon.visible=!1,this.root.add(this.targetBeacon)}};function Im(){let e=sf({skin:14853240,shirt:15183949,trousers:2374733,hair:3811615,name:``,role:``},!0);return e.name=`player`,e}function Lm(e,t,n){let r={x:t.x+(t.width??0)/2,y:t.y+(t.height??0)/2},i=Math.max(.2,(t.width??30)*Md),a=Math.max(.2,(t.height??30)*Md),o;if(e.includes(`tree`))o=qd(Math.max(i,a),Math.abs(rh(e))%9e4);else if(e.includes(`hedge`))o=Gm(i,a);else if(e.includes(`tent`))o=rm(i*.86,a*.88,Math.abs(rh(e)));else if(e.includes(`camper`))o=am(i*.96,a*.94,Math.abs(rh(e)));else if(e.includes(`bench`))o=zm(i,a);else if(e.includes(`table`))o=Bm(i,a);else if(e.includes(`lantern`))o=Vm();else if(e.includes(`sign`))o=Hm(nh(e),Math.max(.7,i),.52,5980458);else if(e.includes(`rock`))o=Um(i,a);else if(e.includes(`dock`))o=Wm(i,a);else if(e.includes(`flowerbed`))o=Km(i,a,n);else if(e.includes(`stage`))o=qm(i,a);else if(e===`party`)o=Jm(i,a);else if(eh(e))o=Rm(e,i,a);else if(e.includes(`fence`))return null;else o=Ym(i,a);return(e.startsWith(`tent-`)&&!e.includes(`hedge`)||e===`home-tent`)&&(o.rotation.y=Math.atan2(md.x-r.x,md.y-r.y)),$m(o,r),o}function Rm(e,t,n){let r=new H,i=e.startsWith(`hotel-`)?6.1:e===`clubhouse`?2.65:e.includes(`lifeguard`)?2.15:2.52,a=e===`reception`?14076063:e===`sanitary`?13161414:e.includes(`kiosk`)?10446925:12164472,o=new W(new Wi(t,i,n),new Ao({color:a,roughness:.88}));o.position.y=i/2,o.castShadow=!0,o.receiveShadow=!0,r.add(o);let s=new W(new Ji(Math.max(t,n)*.73,.62,4),new Ao({color:e.startsWith(`hotel-`)?9977657:6308924,roughness:.92}));s.rotation.y=Math.PI/4,s.scale.set(t/Math.max(t,n),1,n/Math.max(t,n)),s.position.y=i+.31,s.castShadow=!0,r.add(s);let c=new W(new Wi(Math.min(.89,t*.29),1.95,.06),new Ao({color:4864044,roughness:1}));c.position.set(0,.978,n/2+.035),r.add(c);for(let e of[-1,1]){let i=new W(new mo(Math.min(.62,t*.2),.55),new Ao({color:10077647,emissive:1059376,emissiveIntensity:.25,roughness:.2}));i.position.set(e*t*.27,1.2,n/2+.036),r.add(i)}if(e.startsWith(`hotel-`)){let e=new Ao({color:6064017});for(let i of[1.32,4.32]){for(let a=0;a<Math.floor(t);a++){let o=new W(new Wi(.58,.88,.09),e);if(o.position.set((a-(Math.floor(t)-1)/2)*.94,i,-n/2),r.add(o),i>2){let e=o.clone();e.position.z=n/2,r.add(e)}}for(let a=0;a<Math.floor(n);a++){let o=new W(new Wi(.09,.88,.55),e);o.position.set(t/2,i,(a-(Math.floor(n)-1)/2)*.94),r.add(o)}}}let l=new Ao({color:15918527});for(let e of[-1,1]){let a=new W(new Wi(.065,.19,n+.07),Pm.darkWood);a.position.set(e*t/2,.095,0),r.add(a);let o=new W(new Wi(.14,.125,n+.2),Pm.wood);o.position.set(e*t/2,i,0),r.add(o);let s=new W(new Wi(.075,.72,n*.53),new Ao({color:4092288}));s.position.set(e*t/2,1.12,0),r.add(s);for(let i of[.75,1.48]){let a=new W(new Wi(.127,.062,n*.61),l);a.position.set(e*t/2,i,0),r.add(a)}for(let i of[-.27,0,.27]){let a=new W(new Wi(.1,.74,.046),l);a.position.set(e*t/2,1.12,i*n),r.add(a)}}let u=Zm(nh(e),`#fff3cf`,`rgba(34,34,27,.83)`,44);return u.position.set(0,i+.82,0),u.scale.set(Math.min(2.6,Math.max(1.25,t*.8)),.36,1),r.add(u),r}function zm(e,t){let n=new H,r=new W(new Wi(e,.12,Math.max(.28,t)),Pm.wood);r.position.y=.48,r.castShadow=!0,n.add(r);for(let t of[-e*.36,e*.36]){let e=new W(new Wi(.12,.48,.12),Pm.darkWood);e.position.set(t,.24,0),n.add(e)}return n}function Bm(e,t){let n=zm(e,Math.max(.38,t));n.children[0].position.y=.78;for(let e of n.children.slice(1))e.scale.y=1.55,e.position.y=.37;return n}function Vm(){let e=new H,t=new W(new qi(.035,.05,1.55,8),Pm.metal);t.position.y=.77;let n=new W(new _o(.13,10,8),new Ao({color:16769953,emissive:16754748,emissiveIntensity:1.4}));return n.position.y=1.52,e.add(t,n),e}function Hm(e,t,n,r){let i=new H,a=new W(new Wi(t,n,.1),new Ao({color:r,roughness:.9}));a.position.y=1.05,a.castShadow=!0;let o=new W(new Wi(.1,1.1,.1),Pm.darkWood);o.position.y=.55;let s=Zm(e,`#fff1c5`,`rgba(55,37,24,.92)`,46);i.add(o,a);for(let e of[-1,1]){let r=new W(new mo(t*.97,n*.64),new si({map:s.material.map,transparent:!0}));r.rotation.y=e>0?0:Math.PI,r.position.set(0,1.05,.055*e),i.add(r)}return i}function Um(e,t){let n=new H,r=new W(new Xi(Math.max(e,t)*.42,0),Pm.stone);return r.scale.set(e/Math.max(e,t),.65,t/Math.max(e,t)),r.position.y=Math.max(e,t)*.25,r.castShadow=!0,n.add(r),n}function Wm(e,t){let n=new H,r=new W(new Wi(e,.18,t),Pm.wood);return r.position.y=.14,r.castShadow=!0,r.receiveShadow=!0,n.add(r),n}function Gm(e,t){let n=new H,r=Math.max(3,Math.ceil(e/.48));for(let i=0;i<r;i+=1){let a=new W(new fo(.36,1),Pm.hedge);a.scale.set(1,.78+i%2*.13,Math.max(.75,t/.65)),a.position.set(-e/2+(i+.5)*e/r,.38,0),a.castShadow=!0,n.add(a)}return n}function Km(e,t,n){let r=new H,i=new W(new Wi(e,.08,t),new Ao({color:4929577,roughness:1}));i.position.y=.04,r.add(i);let a=n===`high`?11:5;for(let n=0;n<a;n+=1){let i=new W(new _o(.055,7,5),new si({color:[15304075,15914095,11044565][n%3]}));i.position.set(-e/2+n*41%100/100*e,.18,-t/2+n*67%100/100*t),r.add(i)}return r}function qm(e,t){let n=new H,r=new W(new Wi(e,.45,t),Pm.darkWood);r.position.y=.22,r.castShadow=!0,n.add(r);for(let r of[-e/2+.12,e/2-.12])for(let e of[-t/2+.12,t/2-.12]){let t=new W(new Wi(.1,2.1,.1),Pm.metal);t.position.set(r,1.25,e),n.add(t)}return n}function Jm(e,t){let n=new H,r=new W(new Ji(Math.max(e,t)*.72,.72,4),new Ao({color:15063228,roughness:.92,side:2}));r.rotation.y=Math.PI/4,r.scale.z=t/Math.max(e,t),r.position.y=2.05,r.castShadow=!0,n.add(r);for(let r of[-e/2*.82,e/2*.82])for(let e of[-t/2*.82,t/2*.82]){let t=new W(new qi(.04,.04,2,8),Pm.metal);t.position.set(r,1,e),n.add(t)}return n}function Ym(e,t){let n=new H,r=new W(new Wi(e,Math.min(.8,Math.max(.25,t)),t),Pm.wood);return r.position.y=Math.min(.8,Math.max(.25,t))/2,r.castShadow=!0,n.add(r),n}function Xm(e,t,n){let r=new Da;e.forEach((e,t)=>{let n=Fd(e);t===0?r.moveTo(n.x,-n.z):r.lineTo(n.x,-n.z)}),r.closePath();let i=new ho(r);i.rotateX(-Math.PI/2);let a=new W(i,t);return a.position.y=n,a}function Zm(e,t,n,r){let i=e.split(`
`),a=document.createElement(`canvas`);a.width=512,a.height=i.length>1?160:112;let s=a.getContext(`2d`);if(!s)throw Error(`Canvas 2D context unavailable for labels.`);s.fillStyle=n,Qm(s,8,8,a.width-16,a.height-16,26),s.fill(),s.textAlign=`center`,s.textBaseline=`middle`,i.forEach((e,n)=>{s.font=`${n===0?700:600} ${n===0?r:Math.round(r*.64)}px system-ui, sans-serif`,s.fillStyle=n===0?t:`#bed4c6`,s.fillText(e,a.width/2,i.length===1?a.height/2:56+n*56,a.width-45)});let c=new Bi(a);return c.colorSpace=Be,c.minFilter=o,new Zr(new Lr({map:c,transparent:!0,depthTest:!0,depthWrite:!1}))}function Qm(e,t,n,r,i,a){let o=Math.min(a,r/2,i/2);e.beginPath(),e.moveTo(t+o,n),e.arcTo(t+r,n,t+r,n+i,o),e.arcTo(t+r,n+i,t,n+i,o),e.arcTo(t,n+i,t,n,o),e.arcTo(t,n,t+r,n,o),e.closePath()}function $m(e,t,n=0){let r=Fd(t);e.position.set(r.x,n,r.z)}function eh(e){return[`hotel-`,`reception`,`sanitary`,`clubhouse`,`lifeguard`,`kiosk`,`workshop`,`wood-shed`,`shelter`].some(t=>e.includes(t))}function th(e){return eh(e)||e.includes(`camper`)||e.includes(`tree`)||e.includes(`tent`)||e===`party`}function nh(e){return{"hotel-darstein":`HOTEL DARSTEIN`,"hotel-wing":`DARSTEIN`,"sanitary-east":`DAMEN · DUSCHE`,"ranch-sign":`RANCHPLATZ`,"supply-sign":`VERSORGUNG`,reception:`REZEPTION`,sanitary:`HERREN · WC`,clubhouse:`ADRIA-KLAUSE`,party:`PARTYZELT`,lifeguard:`STRANDWACHE`,workshop:`WERKSTATT`,"wood-shed":`HOLZLAGER`,"festival-kiosk":`FESTKIOSK`,"beach-kiosk":`STRANDKIOSK`,"arrival-sign":`BLAUE ADRIA`,"central-sign":`TAUCHERPLATZ`,"north-sign":`DAUERCAMPER`,"festival-sign":`GROSSE ZELTWIESE`,"beach-sign":`STRAND`,"woodland-sign":`SERVICEHOF`,"cove-sign":`BUCHT`}[e]??e.replaceAll(`-`,` `).toUpperCase()}function rh(e){let t=0;for(let n=0;n<e.length;n+=1)t=(t<<5)-t+e.charCodeAt(n)|0;return t}function ih(e){return Math.abs(rh(e))%1e3/1e3}var ah=[[-2,3.8],[2,3.8],[-2,-1],[2,-1],[0,-5.7]],oh=1587523,sh=14897973,ch=16772548,lh=16760643,uh=new Wi,dh=new Map;function X(e,t,n,r,i,a,o,s){dh.has(s)||dh.set(s,new Ao({color:s,roughness:.8}));let c=new W(uh,dh.get(s));return c.scale.set(i,a,o),c.position.set(t,n,r),e.add(c),c}function fh(e,t,n,r,i,a,o=`#11454a`){let s=document.createElement(`canvas`);s.width=640,s.height=112;let c=s.getContext(`2d`);c.fillStyle=o,c.fillRect(0,0,640,112),c.fillStyle=`#ffcf61`,c.fillRect(0,102,640,10),c.fillStyle=`#fff9df`,c.textAlign=`center`,c.font=`900 62px Arial`,c.fillText(t,320,77,595);let l=new Bi(s);l.colorSpace=Be;let u=new W(new mo(a,a*.175),new si({map:l,toneMapped:!1}));return u.position.set(n,r,i),e.add(u),u}function ph(e){for(let t of dh.values()){let n=e.children.filter(e=>e instanceof W&&e.geometry===uh&&e.material===t);if(!n.length)continue;let r=n.map(t=>(t.updateMatrix(),e.remove(t),uh.clone().applyMatrix4(t.matrix)));e.add(new W(Yp(r),t)),r.forEach(e=>e.dispose())}}function mh(){let e=new H,t=om(2194084);return t.rotation.y=Math.PI/2,t.scale.setScalar(1.16),t.userData.rigid=!0,e.add(t),Qd(e,!0),X(e,0,.032,0,1.96,.008,4.1,4278603),e}function hh(){let e=new H;X(e,0,-.17,0,180,.3,180,9614695),X(e,0,0,20,10,.04,52,5857384),X(e,15,0,0,36,.05,11,5857384);for(let t=0;t<10;t++){X(e,0,.04,7+t*4,.14,.02,1.85,ch);for(let n of[-1,1]){let r=8+t*4;X(e,5*n,.1,r,.35,.2,4,13945260),X(e,7*n,1,r,.36,2,.36,8671280);for(let i=0;i<3;i++)X(e,7*n,2.4+i*.91,r,2.5-i*.5,1.5,2.5-i*.5,i===2?7971406:4356681).rotation.y=t*.4+i;t%2==0&&(X(e,14*n,2,r,7,4,6,t%4?ch:15177824),X(e,14*n,4,r,8,.65,7,10568754),X(e,10.48*n,2,r,.05,1.8,3,oh))}}for(let t of[-1,4,9,14,19,24,29])X(e,t,1,-7,.42,2,.42,7357485),X(e,t,3.1,-7,3.5,3.5,3.5,4685644).rotation.y=t;fh(e,`MARKT   →`,1.8,2.5,-4,6),X(e,1.8,1.1,-4.1,.2,2.2,.2,oh);for(let t=0;t<6;t++)X(e,6+t*3,.05,0,1.6,.02,.1,ch);X(e,36,3,0,7,6,24,ch),X(e,32.4,2,0,.2,4,14,oh),X(e,32,4,0,2,.42,24,sh);for(let t=-6;t<=6;t+=2)X(e,32.2,1.8,t,.2,3.5,.12,ch);fh(e,`ADRIA  MARKT`,32.25,5.08,0,10,`#b33a29`).rotation.y=-Math.PI/2;for(let t of[-4.6,-1.3,2,5.3])X(e,25,.05,t,6,.02,.13,ch);return X(e,25,.056,.35,5.9,.015,3.15,14721325),fh(e,`P   ·   HIER PARKEN`,29,2.1,.35,5).rotation.y=-Math.PI/2,ph(e),e}function gh(){let e=new H;X(e,0,-.17,0,24,.32,28,14209723);for(let t=-10;t<=10;t++)X(e,t,0,0,.016,.01,24,11577493),X(e,0,0,t,20,.01,.016,11577493);for(let t of[-8,8]){X(e,t,2,0,.3,5,21,12640206),X(e,t*.97,2.7,0,.2,.4,21,2585204);for(let n=-9;n<10;n+=3)X(e,t*.94,1.25,n,.2,2.4,2.8,5474712)}X(e,0,2.5,-9,24,5,.3,9287596),X(e,0,3,-8.8,24,.48,.1,oh),fh(e,`ADRIA  MARKT`,0,4,-8.75,7,`#ad3925`);for(let t of[-4,0,4])X(e,t,.58,-7,2.85,1.16,1.1,sh),X(e,t,1.2,-7,3,.1,1.15,oh),X(e,t+.78,1.55,-7,.69,.65,.35,oh),fh(e,t?`GESCHLOSSEN`:`05   KASSE`,t,2.18,-6.8,2.9);for(let t=0;t<4;t++){let[n,r]=ah[t],i=n*1.94;X(e,i,1,r,1.4,2,3.9,oh),fh(e,`0`+(t+1)+`   `+Vf[t],i,2.46,r+1.97,3.4);for(let n=0;n<4;n++){let a=.18+n*.48;X(e,i,a,r,1.87,.09,4.6,ch);for(let o=-5;o<=5;o++){let s=[lh,sh,6526805,5288647,14251160,ch][(Math.floor((o+5)/3)+n+t)%6];X(e,i-Math.sign(i)*.8,a+.23,r+o*.39,.27,.39,.32,s),X(e,i+o*.13,a+.22,r+2.09,.12,.35,.29,s),t||X(e,i+o*.13,a+.42,r+2.09,.07,.076,.08,ch)}}X(e,i,2.06,r,1.84,.12,4.6,sh)}return ph(e),e}var _h=class{scene=new Ln;camera=new cs(54,1,.08,130);vehicle=mh();shopper=Im();outside=hh();inside=gh();goal=-1;near=-1;assist=!1;parked=!1;yaw=0;pitch=.46;distance=5.6;phase=``;stride=0;cargo=new H;constructor(){this.scene.background=new U(10148842),this.scene.fog=new In(13166038,24,72);let e=new hs(16773078,2.15);e.position.set(6,9,4),this.scene.add(e,new Xo(16776698,12040625,1.8),this.outside,this.inside,this.vehicle,this.shopper),this.vehicle.position.set(2,0,34),this.shopper.position.set(0,0,7),this.shopper.rotation.y=Math.PI;let t=new H;X(t,0,.39,.69,.66,.055,.83,7902875);for(let e of[-.32,.32]){X(t,e,.81,.69,.045,.045,.86,14018267);for(let n=0;n<=7;n++)X(t,e,.59,.27+n*.12,.022,.43,.022,9218731)}for(let e of[.27,1.11])for(let n=0;n<=6;n++)X(t,-.32+n*.106,.59,e,.022,.43,.022,9218731);X(t,0,.81,1.11,.7,.045,.045,14018267);for(let e=0;e<6;e++)X(this.cargo,(e%3-1)*.178,.55+e%2*.07,e<3?.54:.86,.16,.28+e%2*.15,.22,[lh,sh,4760451][e%3]);t.add(this.cargo),X(t,0,.9,.28,.7,.085,.07,sh);for(let e of[-.25,.25])for(let n of[.38,.91])X(t,e,.19,n,.1,.29,.12,oh);this.shopper.add(t)}get hint(){let e=this.vehicle.position;return this.parked?`Im goldenen Feld · jetzt parken`:e.z>4?`Geradeaus bis zum Schild`:e.x<6?`Rechts abbiegen →`:`Bis zum goldenen Parkplatz`}draw(e,t,n,r,i){let a=n.phase===`shop`,o=r.movement(),s=r.consumeLook(i);if(this.inside.visible=this.shopper.visible=a,a){let e=n.cart.reduce((e,t)=>e+t,0);this.cargo.children.forEach((t,n)=>t.visible=n<e)}this.outside.visible=this.vehicle.visible=!a,this.phase!==n.phase&&(this.phase=n.phase,(n.phase===`pack`||n.phase===`cart`)&&(this.vehicle.position.set(25,0,.35),this.vehicle.rotation.y=-Math.PI/2),this.yaw=a?0:this.vehicle.rotation.y);let c=a?this.shopper:this.vehicle,l=c.position;if(Math.abs(o.x)+Math.abs(o.forward)>.12&&(this.assist=!1,this.goal=-1),n.phase===`drive`){if(this.assist){let e=l.z>3&&l.x<5?[2,0]:[25,.35],t=Math.atan2(l.x-e[0],l.z-e[1])-c.rotation.y;c.rotation.y+=Math.atan2(Math.sin(t),Math.cos(t))*Math.min(1,i*6)}else c.rotation.y-=o.x*i*1.85;let e=(this.assist?1:o.forward)*i*9,t=l.x-Math.sin(c.rotation.y)*e,n=l.z-Math.cos(c.rotation.y)*e;n>=-3.8&&n<40&&(t>=-3.6&&t<3.6||n<=4&&t>=0&&t<30)&&(l.x=t,l.z=n),this.parked=Math.abs(l.x-25)<2.2&&Math.abs(l.z-.35)<1.45,this.parked&&(this.assist=!1),this.yaw=c.rotation.y}else if(a){this.yaw-=s.x,this.pitch=kt.clamp(this.pitch-s.y,.2,1.14),this.distance=kt.clamp(this.distance+s.zoom,3,7);let e=o.x*Math.cos(this.yaw)-o.forward*Math.sin(this.yaw),t=-o.x*Math.sin(this.yaw)-o.forward*Math.cos(this.yaw);if(this.goal>=0){let[n,r]=ah[this.goal];e=n-l.x,t=r-l.z;let a=Math.hypot(e,t)||1;e/=a,t/=a,this.yaw=kt.damp(this.yaw,0,6,i)}if(e||t){let n=Math.atan2(e,t)-c.rotation.y;c.rotation.y+=Math.atan2(Math.sin(n),Math.cos(n))*Math.min(1,i*14),l.x=kt.clamp(l.x+e*i*4,-2.26,2.26),l.z=kt.clamp(l.z+t*i*4,-5.9,7),this.stride+=i*10,this.shopper.userData.legs.forEach((e,t)=>e.rotation.x=.45*Math.sin(this.stride+Math.PI*t))}this.near=ah.findIndex(([e,t])=>Math.hypot(e-l.x,t-l.z)<1.45)}let u=this.camera,d=this.yaw,f=a?this.distance*Math.cos(this.pitch):t<.8?8:6;u.aspect=t,u.updateProjectionMatrix(),u.position.set(l.x+Math.sin(d)*f,a?1+this.distance*Math.sin(this.pitch):4.5,l.z+Math.cos(d)*f),u.lookAt(l.x-Math.sin(d)*(a?0:3),a?1:1.1,l.z-Math.cos(d)*(a?0:3)),e.render(this.scene,u)}dispose(){let e=new Set;this.scene.traverse(t=>{if(t instanceof W){t.geometry.dispose();for(let n of[t.material].flat())e.add(n)}});for(let t of e)t instanceof si&&t.map?.dispose(),t.dispose()}},vh=e=>document.getElementById(e),yh=(e,t)=>Kf(e.now+t),bh=(e,t)=>Kf(Math.max(t,e.now)),xh=`adria-album-v1`,Sh=()=>{try{return JSON.parse(localStorage.getItem(xh)||`[]`)}catch{return[]}};function Z(e,t,n=``,r=!1){return{label:e,action:t,detail:n,tone:r?`primary`:`neutral`}}var Ch=class{ui;p;save;startGame;restart;picture;outing;active=!0;lastHint=``;w;constructor(e,t,n,r,i,a){this.ui=e,this.p=t,this.save=n,this.startGame=r,this.restart=i,this.picture=a,this.w=t.weekend,vh(`phone`).onclick=()=>this.phone(),vh(`week-status`).onclick=()=>this.w.bladder>=50?this.relief():this.phone(),vh(`dialog-close`).addEventListener(`click`,()=>{this.active=!1})}begin(){let e=this.w;document.body.dataset.trip=String(Qf(e)),Qf(e)?(this.outing=new _h,this.tripHud(),(e.phase===`home`||e.phase===`pack`||e.phase===`cart`)&&this.action()):$f(e)?this.end():this.check()}show(e,t,n,r,i=``){this.active=!0,this.ui.showDialogue(e,t,n,r),i&&vh(`dialog-overlay`).classList.add(i)}insert(){let e=document.createElement(`div`);return e.className=`insert`,vh(`dialog-choices`).before(e),e}close(){this.active=!1,this.ui.hideDialog(),this.save(),Qf(this.w)&&this.tripHud(),this.check()}done(e=``){e&&rp(this.w,e),this.close(),this.ui.showToast(this.w.last)}tripHud(){let e=this.w,t=e.phase===`shop`,n=e.phase===`drive`;if(document.body.dataset.store=String(t),vh(`road-help`).replaceChildren(),vh(`mobile-action`).hidden=!1,vh(`objective-title`).textContent=t?`Adria Markt`:n?`Zum Supermarkt`:`Freitagmorgen`,vh(`interaction-label`).textContent=t?`Regal wählen`:n?`Fahrhilfe`:e.phase===`pack`?`Einladen`:e.phase===`cart`?`Wagen holen`:`Einsteigen`,t){let t=ap(e);vh(`objective-kicker`).textContent=`Wagen `+Wf(t)+` · Gebühr 25 €`,vh(`objective-title`).textContent=Wf(e.cash-Uf-t)+` frei`;let n=vh(`road-help`);Vf.forEach((e,t)=>{let r=document.createElement(`button`);r.textContent=e,r.onclick=()=>{this.outing.goal=t},n.append(r)})}this.lastHint=``}draw(e,t,n,r){let i=this.outing;if(!i)return;let a=this.w;if(i.draw(e,t,a,n,r),this.ui.isModalOpen)return;if(a.phase===`shop`&&i.goal!==-1&&i.near===i.goal){i.goal=-1,this.shelf(i.near);return}let o=a.phase===`drive`?i.parked?`Einparken`:i.assist?`Selbst fahren`:`Fahrhilfe`:a.phase===`shop`?Vf[i.near]??`Regal wählen`:``,s=a.phase===`drive`?i.hint:o;o&&this.lastHint!==s+o&&(this.lastHint=s+o,vh(`interaction-label`).textContent=o,a.phase===`drive`&&(vh(`objective-title`).textContent=s,vh(`road-help`).textContent=`Stick oder WASD · vorwärts und lenken`))}action(){let e=this.w,t=this.outing;if(e.phase===`home`&&this.show(`Gruppenchat · Freitag 09:00`,`Alle haben alles dabei?`,e.log.slice(0,4).join(`
`),[Z(`Ins Auto steigen`,()=>{e.phase=`drive`,this.close()},`Zum Supermarkt · Ankunft 09:20`,!0)]),e.phase===`drive`)t.parked?(Y(e,20),e.phase=`cart`,this.save(),this.tripHud(),this.action()):t.assist=!t.assist;else if(e.phase===`cart`)this.show(`Parkplatz · `+Kf(e.now),`Adria Markt`,`100 € fürs Wochenende. 25 € gehen an der Schranke drauf. Wähle im Markt einen Gang oder laufe selbst zum Regal.`,[Z(`Einkaufswagen holen`,()=>{Y(e,5),e.phase=`shop`,this.close()},`Vier Regale und eine Kasse`,!0)]);else if(e.phase===`shop`)t.near===-1?this.show(`Adria Markt`,`Wohin zuerst?`,`Du kannst die Waren bis zur Kasse zurückstellen.`,Vf.map((e,n)=>Z(e,()=>{t.goal=n,this.close()}))):this.shelf(t.near);else if(e.phase===`pack`){let n=n=>{Y(e,n),e.phase=`camp`,document.body.dataset.trip=`false`,document.body.dataset.store=`false`,t.dispose(),this.outing=void 0,this.done(`Parkplatz · `+Kf(e.now)+`. Um 13 Uhr schließt die Schranke.`)};this.show(`Kofferraum · `+Kf(e.now),`Alles rein. Aber wie?`,`André will direkt los. Manni besteht auf der „landschaftlich korrekten“ Strecke. Die führt an drei Bäckern vorbei.`,[Z(`Einladen und direkt los`,()=>n(90),`Ankunft `+yh(e,90),!0),Z(`Mit Manni über Land`,()=>{ip(e,`manni`,15),n(195)},`Ankunft `+yh(e,195)+` · kurz vor der Mittagsruhe`)])}}shelf(e){let t=this.w,n=e===4,r=Z(`Bezahlen`,()=>{sp(t)&&(this.save(),this.tripHud(),this.action())},`Einmalig · bis `+yh(t,10),!0);this.show(`Adria Markt  /  0`+(e+1),Vf[e],``,[...n?[r]:[],Z(n?`Weiter einkaufen`:`Zurück in den Gang`,()=>this.close()),...n?[]:[Z(`Zur Kasse gehen`,()=>{this.outing.goal=4,this.close()},``,!0)]],`market`);let i=this.insert(),a=()=>{let e=ap(t),r=t.cash-e-Uf;if(vh(`dialog-text`).textContent=`Wagen `+Wf(e)+`   ·   Platz 25 €   ·   `+Wf(r)+` frei`,vh(`dialog-text`).dataset.over=String(r<0),n){let t=vh(`dialog-choices`).querySelector(`button`);t.disabled=r<0,t.querySelector(`strong`).textContent=r<0?`Budget überschritten`:e?Wf(e)+` bezahlen`:`Ohne Einkauf gehen`,e||(i.textContent=`Der Wagen ist leer. Leitungswasser gibt es am Platz.`)}this.save(),this.tripHud()};(n?t.cart.flatMap((e,t)=>e?[t]:[]):Hf[e]).forEach(e=>{let[r,o,s]=Bf[e],c=document.createElement(`div`);c.className=`product`,c.innerHTML=`<div><b>`+r+` · `+o+` €</b><small>`+s+`</small></div><button aria-label="`+r+` zurückstellen">−</button><strong></strong><button aria-label="`+r+` hinzufügen">+</button>`;let[l,u]=c.querySelectorAll(`button`),d=()=>{l.disabled=!t.cart[e],c.querySelector(`strong`).textContent=String(t.cart[e])};l.onclick=()=>{t.cart[e]&&t.cart[e]--,d(),n&&!t.cart[e]&&c.remove(),a()},u.onclick=()=>{t.cart[e]++,d(),a()},d(),i.append(c)}),a()}check(){let e=this.w;if(!(this.ui.isModalOpen||Qf(e))){if($f(e)){this.end();return}if(e.flags.hearing){this.show(`Gundula & Olli`,`Letzte Aussprache`,e.warnings.join(`
`)+`
Dein Ansehen liegt bei `+e.respect+`. Frühere Hilfe zählt.`,[Z(`Entschuldigen und aufräumen`,()=>{pp(e,!0),this.done()},`Bis `+yh(e,35),!0),Z(`„War doch gar nicht so laut!“`,()=>{pp(e,!1),this.close()})]);return}if(e.bladder>=95&&!e.flags.urgent){e.flags.urgent=!0,this.relief();return}if(e.bladder<95&&(e.flags.urgent=!1),e.now>=775&&!e.paid&&!e.flags.gateHint){e.flags.gateHint=!0,this.show(`Olli · Schranke`,`Gleich ist Mittag`,`Ab 13 Uhr bleibt das Auto draußen. Zu Fuß kommt ihr nach der Anmeldung weiter.`,[Z(`Anmeldung versuchen`,()=>this.close()),Z(`Draußen parken und warten`,()=>{Y(e,Math.max(0,900-e.now)),this.done(`15 Uhr. Olli winkt den Wagen durch.`)})]);return}if(e.hunger>=80&&!e.flags.snack&&!e.bag[7]&&!e.bag[8]){e.flags.snack=!0,this.show(`Gregor · Notfallküche`,`Dein Bauch übertönt die Box.`,`Gregor hat ein letztes Brötchen. Für Freunde geht’s aufs Haus.`,[Z(`Annehmen`,()=>{e.hunger=J(e.hunger-35),(e.friends.gregor??40)<50&&(e.debt+=200),this.done(e.debt?`Gregor bekommt am Sonntag 2 €.`:`Gregor teilt mit dir.`)}),Z(`Zum Kiosk`,()=>this.kiosk()),Z(`Später`,()=>this.close())]);return}e.phase===`sport`&&e.results.length===7&&(e.phase=`ceremony`,this.save())}}relief(){let e=this.w;this.show(Kf(e.now)+` · Blase `+Math.round(e.bladder)+` %`,`Wohin jetzt?`,e.flags.running?`Die Uhr im Finale läuft weiter.`:`Die Hecke ist nah. Olli manchmal auch.`,[Z(`Toilettengang`,()=>{hp(e),e.detour=``,this.done()},`Mit Weg und Wartezeit bis `+yh(e,e.visits===1&&!e.bag[11]?15:5),!0),...e.paid?[`sanitary`,`hedge`].map((t,n)=>Z(n?`Zur Hecke navigieren`:`Toilette auf der Karte markieren`,()=>{e.detour=t,this.close()})):[],Z(`Noch warten`,()=>{e.flags.urgent=!0,this.close()},`Ab 85 % weniger Konzentration`)])}use(e){let t=this.w;if(!(!t.bag[e]||$f(t))){if([1,2,8,6].includes(e)){this.ui.toggleBag(),this.show(`Vorräte`,Bf[e][0],Bf[e][2],[...e===6&&!t.bag[10]?[Z(`Kohle von Gregor leihen`,()=>{t.bag[10]++,t.debt+=300,this.done(`Kohle geliehen. 3 € offen.`)})]:[Z(e===6?`Grillen bis `+yh(t,25):`Selbst nehmen`,()=>{mp(t,e),this.done()},``,!0)],...e===6?[]:[Z(`Mit René teilen`,()=>{t.bag[e]--,ip(t,`rene`,12),t.hype=J(t.hype+14),this.done(`René · Das vergesse ich dir bis mindestens morgen nicht.`)})]]);return}mp(t,e)?(this.save(),this.ui.showToast(t.last)):this.ui.showToast(Bf[e][2])}}phone(){let e=this.w,t=Wf(e.cash)+` · Ansehen `+e.respect+` · `+e.warnings.length+` Verwarnungen`,n=(t,n)=>this.show(`Handy · `+Kf(e.now),t,n,[Z(`Zurück zum Handy`,()=>this.phone())]),r=[Z(`Gruppenchat`,()=>n(`Adria oder nie`,e.log.slice().reverse().join(`

`))),Z(`Kalender`,()=>n(`Wochenende`,`Fr 19:00 · Secret Millionär
Sa 10:30 · Teams
Sa 11:00 · Eröffnung
`+this.schedule()+`
22:00 · Siegerehrung
So 07:00 · Abbau

Ruhe von 13–15 und 23–07 Uhr.`)),Z(`Platzplan`,()=>{this.close(),this.ui.isModalOpen||this.ui.toggleMap()}),Z(`Kontakte`,()=>n(`Freundschaften`,km.map(t=>t.name+` · `+(e.friends[t.id]??40)+` / 100`).join(`
`))),Z(`Konto`,()=>n(`Konto`,Wf(e.cash)+` · `+(e.paid?`Platz bezahlt`:`25 € reserviert`)+`
Schulden `+Wf(e.debt)+`
`+e.log.filter(e=>e.includes(`€`)).join(`
`))),Z(`Olympia`,()=>this.ranking()),Z(`Album`,()=>this.album()),Z(`Gesundheit`,()=>{this.close(),this.ui.isModalOpen||this.ui.toggleBag()}),Z(`Notizen`,()=>n(`Merkliste`,Rp(this.p).text+`
`+(e.ballot?.asked.map(t=>ep[t]+` · `+yp(e.ballot,t)).join(`
`)??``)+`
`+e.warnings.join(`
`))),Z(`WC / Hecke`,()=>this.relief()),Z(`Kiosk`,()=>this.kiosk()),Z(`Freizeit`,()=>this.free())];this.show(`Handy · `+Kf(e.now),`Blaue Adria`,t+`
`+e.last,r,`phone-view`)}free(){let e=this.w;this.show(`Freizeit · `+Kf(e.now),`Noch kurz was machen?`,qf(e.now)||`Nächste Ruhe in `+Yf(e.now)+` Minuten`,[Z(`Pause bis `+yh(e,20),()=>{Y(e,20),e.energy=J(e.energy+(e.bag[18]?16:8)),this.done(`Kurz die Füße hochgelegt.`)}),...qf(e.now)?[Z(`Warten bis `+Kf(Jf(e.now)),()=>{Y(e,Jf(e.now)-e.now),this.done(`Ruhezeit vorbei.`)})]:[],Z(`Musikbox aufdrehen`,()=>{let t=!!qf(e.now);e.hype=J(e.hype+25),e.attention=J(e.attention+35),t?fp(e,`box-`+e.now,`Musik in der `+qf(e.now)):rp(e,`Manni dreht auf. Die Nachbarn kennen den Refrain inzwischen.`),Y(e,5),this.done()},qf(e.now)?`Olli hört mit · Verwarnung`:`Hype +25 · Blicke +35`),...e.flags.help?[]:[Z(`Olli beim Müll helfen`,()=>{Y(e,20),e.flags.help=!0,e.respect=J(e.respect+18),ip(e,`olli`,18),this.done(`Olli · Ich sag dir Bescheid, bevor die Runde losgeht.`)},`Bis `+yh(e,20))],...e.hype>=99.5?[Z(`Alle anfeuern`,()=>{e.flags.cheer=!0,e.hype=40,this.done(`Teambonus +8 für den nächsten Start.`)})]:[],Z(`Foto aufnehmen`,()=>{this.photo(),this.album()}),...this.p.campfireComplete&&this.p.circuit!==`finished`&&!e.flags.running?[Z(this.p.circuit===`active`?`Zurück zur Story`:`Platzrunde starten`,()=>{this.p.circuit=this.p.circuit===`active`?`off`:`active`,this.close()},`Sechs Stationen · Erfolge bleiben erhalten`)]:[],Z(`Zurück zum Handy`,()=>this.phone())])}kiosk(){let e=this.w;this.show(`Kiosk · `+Wf(e.cash),`Nachschub`,`Manni bringt dir den Einkauf. Je Packung 2 € Aufpreis. Lieferung bis `+yh(e,10)+`.`,[Z(`Zurück zum Handy`,()=>this.phone()),...Bf.flatMap(([t,n,r],i)=>{let a=(n+2)*100;return e.cash-a<(e.paid?0:2500)?[]:[Z(t+` · `+Wf(a),()=>{e.cash-=a,Y(e,10),op(e,i),this.done(`Kiosk · `+t+` für `+Wf(a))},r)]})])}at(e){let t=this.w;if(t.detour&&t.detour===e)return t.detour=``,this.save(),e===`sanitary`?(hp(t),this.done(),!0):!1;let n=Rp(this.p);if(n.targetId!==e||!n.id.startsWith(`week-`))return!1;switch(t.phase){case`secret`:{let n=t.ballot;if(n&&t.flags.walkRound){let r=[``,`ronny`,`andre`,`rene`,`lars`,`masl`].indexOf(e);t.flags.walkRound=!1,r>0&&!n.asked.includes(r)&&(n.asked.push(r),Y(t,8),rp(t,ep[r]+` · `+yp(n,r)),ip(t,e,6)),this.save()}this.secret();break}case`night1`:case`night2`:this.night();break;case`morning`:this.morning();break;case`sport`:t.results.length<7?this.contest():this.ceremony();break;case`ceremony`:this.ceremony();break;case`sunday`:this.cleanup();break;case`depart`:this.depart();break;default:return!1}return!0}secret(){let e=this.w,t=e.ballot;if(!t){if(e.now>=1380){this.show(`Masl`,`Koffer schon wieder zu`,`Du hast die Runde verpasst.`,[Z(`Zum Zelt`,()=>{e.phase=`night1`,this.done(`Secret Millionär verpasst.`)})]);return}this.show(`Freitag · `+Kf(e.now),`Secret Millionär`,`Masl stellt sechs Koffer auf den Tisch. „Nur einer davon enthält Geld. Und das auch nur sehr theoretisch.“`,[Z(`Koffer ziehen · `+bh(e,1140),()=>{Y(e,Math.max(0,1140-e.now)),e.ballot=_p(),this.save(),this.secret()},`Dein Koffer bleibt geheim.`,!0),Z(`Vorher noch etwas essen`,()=>{this.close(),this.ui.isModalOpen||this.ui.toggleBag()})]);return}let n=t.votes.map((e,t)=>ep[t]+` → `+ep[e]).join(`  ·  `);if(t.accused>=0){this.show(`Secret Millionär · `+(t.won?`Sieg`:`Niederlage`),t.holder?`Der Koffer geht an `+ep[t.holder]:`Du hast die Million`,`Die meisten Stimmen für `+(t.accused?ep[t.accused]:`dich`)+`.
`+n+`

`+vp(t).join(`
`)+`
`+(e.flags.betrayed?`René hat dich verraten. Das klärt ihr morgen.`:`René bleibt dir treu.`)+(t.won?` +3 bei Olympia.`:``),[Z(`Abend ausklingen lassen`,()=>{Y(e,Math.max(0,1350-e.now)),e.phase=`night1`,this.done(`22 Uhr vorbei. Am Zelt wartet die Nacht.`)},`Bis `+bh(e,1350),!0)]);return}if(e.flags.voting||t.runoff.length||e.now>=1370){let r=t.runoff.length?t.runoff:[0,1,2,3,4,5];this.show(`Secret Millionär`,t.runoff.length?`Stichwahl`:`Wem gehört die Million?`,(t.runoff.length?n+`
Bei erneutem Gleichstand entscheidest du.
`:``)+t.asked.map(e=>yp(t,e)).join(`
`),r.map(t=>Z(ep[t],()=>{xp(e,t),this.save(),this.secret()})));return}let r=t.holder?`Dein Koffer ist leer. Finde den Millionär.`:`Du hast die Million. Bleib unentdeckt!`,i=[];for(let n of[1,2,3,4,5])t.asked.includes(n)?!t.allies.includes(n)&&t.allies.length<2&&i.push(Z(ep[n]+` ins Boot holen`,()=>{t.allies.push(n),Y(e,10),this.save(),this.secret()},`Stimmt möglichst mit dir · bis `+yh(e,10))):i.push(Z(ep[n]+` befragen`,()=>{t.asked.push(n),Y(e,12),this.save(),this.secret()},`Bis `+yh(e,12)));!t.planted&&t.asked.includes(1)&&i.push(Z(`Ronny auf André ansetzen`,()=>{t.planted=!0,ip(e,`ronny`,8),this.save(),this.secret()},`Geheimauftrag · André könnte dich durchschauen`)),t.asked.length<5&&i.unshift(Z(`Persönlich nachfragen`,()=>{e.flags.walkRound=!0,this.close()},`Zum nächsten Zeugen laufen · Freundschaft +6`)),i.unshift(Z(`Zur Abstimmung`,()=>{e.flags.voting=!0,this.save(),this.secret()},`Alle befragten Zeugen sagen öffentlich aus.`,!0)),this.show(`Secret Millionär · `+Kf(e.now),r,(t.planted?`✓ Ronny verdächtigt André.`:`Auftrag · Bring Ronny dazu, André zu verdächtigen.`)+`
Bündnis · `+(t.allies.map(e=>ep[e]).join(`, `)||`Keines`)+`
`+t.asked.map(e=>ep[e]+` · `+yp(t,e)).join(`
`),i)}night(){let e=this.w,t=e.phase===`night1`,n=t?1380:2820,r=t?`firstBox`:`lastBox`,i=[Z(`Schlafen bis `+bh(e,n+480),()=>{gp(e),this.save(),this.show(`Morgenbericht · `+Kf(e.now),t?`Der Morgen danach`:`Sonntag am See`,e.log.slice(-4).join(`
`)+`
`+e.warnings.length+` Verwarnungen · `+Wf(e.cash),[Z(`Aufstehen`,()=>this.close(),``,!0)])},`Ohrstöpsel verbessern den Schlaf.`,!0)];if(e.hype>=75&&!e.flags[r]&&i.push(Z(`Mit Lars noch einmal jubeln`,()=>{e.flags[r]=!0,Y(e,Math.max(0,n-e.now)+5),e.attention>=35||e.bag[15]?fp(e,r,`Nächtlicher Jubel im Lichtkegel`):(e.attention=65,rp(e,`Olli · Beim nächsten Mal schreibe ich mit.`)),this.done()},`Ollis Runde beginnt um 23 Uhr. Lärm und Licht fallen auf.`)),!e.flags[r])for(let t of[!1,!0])i.push(Z(t?`Noch ein Lied`:`Box ausschalten`,()=>{e.flags[r]=!0,Y(e,Math.max(0,n-e.now)+10),t?fp(e,r,`Musik nach 23 Uhr`):(e.respect=J(e.respect+6),rp(e,`Olli nickt. Manni sucht die Fernbedienung.`)),this.done()},t?`Verwarnung · bis `+bh(e,n+10):`Olli merkt sich das.`));if(t&&!e.flags.wind&&i.push(Z(`Nach dem Zelt sehen`,()=>{e.flags.wind=!0,e.flags.loose=!0,Y(e,Math.max(0,n-e.now)+25),this.save(),this.night()},`Wind am See · bis `+bh(e,n+25))),e.flags.loose){let t=e.bag[17]?17:19;e.bag[t]&&e.bag[15]&&i.push(Z(`Mit Taschenlampe reparieren`,()=>{e.bag[t]--,e.flags.loose=!1,e.attention=J(e.attention+18),Y(e,10),this.done(`Zelt steht wieder. Olli hat das Licht gesehen.`)},Bf[t][0]+` · bis `+yh(e,10))),i.push(Z(`René um Material bitten`,()=>{e.flags.loose=!1,(e.friends.rene??40)<45&&(e.debt+=300),Y(e,25),this.done(`René rettet das Zelt. Offener Betrag `+Wf(e.debt))},`Bis `+yh(e,25)))}e.flags.fog||i.push(Z(`Mit Masl länger wach bleiben`,()=>{Y(e,100),e.high=J(e.high+68),e.flags.fog=!0,this.done(`Bekifft. Du erinnerst dich an eine sehr gute Idee. Mehr leider nicht.`)},`Heißhunger und weniger Schlaf · bis `+yh(e,100))),this.show(Kf(e.now)+` · `+(t?`Erste`:`Zweite`)+` Nacht`,`Im Zeltkreis`,e.flags.loose?`Ein Hering fehlt. Ohne Reparatur schläfst du schlechter.`:e.flags[r]?`Es ist ruhig. Erstaunlich ruhig.`:(e.flags.help?`Olli warnt dich vor seiner Runde. `:``)+`Mannis Box verbindet sich um 23 Uhr neu. Beim Schlafengehen ziehst du den Stecker.`,i)}schedule(){return Zf.map(([e,t,n])=>Gf(n)+` · `+e+` / `+t).join(`
`)}morning(){let e=this.w,t=[Z(`Teams anmelden · `+bh(e,2070),()=>{Y(e,Math.max(0,2070-e.now)),this.save(),this.teamsPage()},`Alle Getränke zählen gleich.`,!0)];e.flags.breakfast||t.push(Z(`Gemeinsam frühstücken`,()=>{e.flags.breakfast=!0,e.bag[4]&&e.bag[7]?(mp(e,4),mp(e,7),ip(e,`gregor`,15),e.energy=J(e.energy+18)):e.hunger=J(e.hunger-8),Y(e,20),this.done(`Gregor hat das Frühstück gerettet.`)},(e.bag[4]&&e.bag[7]?`Kaffee & Brötchen`:`Ein Stück von Gregors Brot`)+` · bis `+yh(e,20))),e.flags.betrayed&&!e.flags.reconciled&&t.push(Z(`René auf gestern ansprechen`,()=>{e.flags.reconciled=!0,ip(e,`rene`,30),Y(e,15),this.done(`René · War taktisch. Als Wiedergutmachung +4 im gemeinsamen Team.`)},`Bis `+yh(e,15))),t.push(Z(`Sanitärstopp`,()=>this.relief())),this.show(`Samstag · `+Kf(e.now),`Sauf-Olympiade`,this.schedule()+`
22:00 · Siegerehrung`,t)}teamsPage(){let e=this.w;this.show(`Anmeldung · `+Kf(e.now),`Wen nimmst du mit?`,`Die Teamwertung nutzt euren Punkteschnitt. `+(e.ballot?.won?`Dein Koffersieg bringt +3 je Start.`:``)+`
Getränk · `+(e.beer?`Bier, danach alkoholfrei`:`Alkoholfrei, zur Not Leitungswasser`),[...e.bag[1]?[Z(`Getränk wechseln`,()=>{e.beer=!e.beer,this.save(),this.teamsPage()})]:[],...Xf.slice(1).map((t,n)=>Z(t,()=>{e.partner=n+1,e.phase=`sport`,Y(e,Math.max(1,2100-e.now)),this.done(`Lars eröffnet die Spiele. Du trittst mit `+t+` an.`)},`Eröffnung · `+bh(e,2100)+(n===3&&e.flags.reconciled?` · Teamvorteil +4`:``)))])}contest(){let e=this.w,t=e.results.length,[n,r,i,a]=Zf[t];if(e.flags.running&&t===6){this.leg();return}let o=Math.max(e.now,1440+i),s=[Z(`Start um `+Kf(o),()=>{if(Y(e,o-e.now),e.results.length!==t||qf(e.now)){this.close();return}if(t===6){e.flags.running=!0,e.runStart=e.now,this.done(`Zehnkampf · Start am Zelt. Die Zeit läuft!`);return}this.save();let n=n=>{if(e.results.length!==t)return;wp(e,n,t);let r=e.last;Y(e,Math.min(25,1440+a-e.now)),this.save(),this.ui.showToast(r),t!==2&&t!==3&&this.close()};t===2||t===3?(this.ui.hideDialog(),this.startGame(t===2?`beerPong`:`flunkyball`,n)):t===5?this.whisper(n):this.timing(r,t,n)},t===6?`Zehn Stationen bis 22 Uhr`:`Ende `+Kf(Math.min(o+25,1440+a)),!0),Z(`Diesen Start auslassen`,()=>{wp(e,null,t),this.done()},`0 Punkte`),Z(`Vorher erholen oder essen`,()=>this.phone())],c=e.now<2340&&t===2?`Mittagspause bis 15 Uhr. `:e.now<2580&&t===4?`Grillpause bis 19 Uhr. `:``;this.show(n+` · `+Kf(e.now),r,c+`Startfenster `+Gf(i)+`–`+Gf(a)+` Uhr
`+(e.beer&&e.bag[1]?`Bier`:`Alkoholfrei`)+` · Zustand −`+up(e)+` Punkte · `+Xf[e.partner]+` ist bereit.
`+e.last,s)}timing(e,t,n){let r=this.w,i=t===0?`Kiste schieben`:t===1?`Abspringen`:t===4?`Hering setzen`:`Aufrollen`,a=t===0?`Dosiere die Kraft. Triff die goldene Zone, damit die Kiste am Ziel hält.`:t===1?`Spring an der goldenen Kante ab.`:t===4?`Folge den drei Handzeichen von `+Xf[r.partner]+`.`:`Stoppe die Trommel im goldenen Bereich.`,o=[],s=Z(i,()=>g(),``,!0);this.show(`Geschick · 1 / 3`,e,a,[s],`challenge`);let c=this.insert();c.innerHTML=`<div class="lane"><b></b><i></i></div><strong>3 Versuche · Ziel zwischen den Strichen</strong>`;let l=c.querySelector(`b`),u=c.querySelector(`i`),d=vh(`dialog-choices`).querySelector(`button`),f=performance.now(),p=()=>[.72,.35,.58][(o.length+t)%3],m=0,h=e=>{!c.isConnected||!this.active||vh(`dialog-overlay`).hidden||o.length>=3||(m=.5-.48*Math.cos((e-f)*(.0027+t*17e-5)),u.style.left=100*m+`%`,l.style.left=100*p()+`%`,requestAnimationFrame(h))},g=()=>{if(!(o.length>=3)){if(o.push(J(Math.round(100-Math.abs(m-p())*165))),o.length===3){n(Math.round(o.reduce((e,t)=>e+t)/3));return}vh(`dialog-kicker`).textContent=`Geschick · `+(o.length+1)+` / 3`,c.querySelector(`strong`).textContent=o.join(`  ·  `)+` Punkte`,d.addEventListener(`click`,g,{once:!0})}};requestAnimationFrame(h)}whisper(e){let t=[`Kohle`,`Hering`,`Kabel`,`Kiste`],n=Array.from({length:5},()=>Math.floor(Math.random()*4)),r=0,i=0,a=()=>this.show(`Stille Post · `+(r+1)+` / 5`,`Was hat `+Xf[this.w.partner]+` gesagt?`,`Ronny ruft „Kiste“. Das tut er immer.`,t.map((t,o)=>Z(t,()=>{n[r]===o&&i++,++r===5?e(i*20):a()})));this.show(`Stille Post XXL`,`Präg dir die Reihenfolge ein`,n.map(e=>t[e]).join(` → `),[Z(`Weiterflüstern`,a,``,!0)])}leg(){let e=this.w,t=e.run.length,[n,r]=Tp[t],i=n=>{if(e.run.length===t){if(e.run.push(n),t===9){let t=e.run.reduce((e,t)=>e+t)/10-Math.max(0,e.now-e.runStart-20);wp(e,t,6),e.phase=`ceremony`}else rp(e,`✓ `+r+` · Weiter zu „`+Tp[t+1][1]+`“`);this.save(),t!==4&&t!==5&&this.close(),this.ui.showToast(e.last)}};if(t===3){let e=Array.from({length:3},()=>Math.floor(Math.random()*3)),t=0,n=0,r=()=>{this.show(`Slalom · Tor `+(t+1)+` / 3`,`Zwischen den Kühlboxen`,`Nimm die freie Bahn. Die anderen beiden sind blockiert.`,[`Links`,`Mitte`,`Rechts`].map((a,o)=>Z(a,()=>{e[t]===o&&n++,++t===3?i(Math.round(n*100/3)):r()})));let a=this.insert();a.className+=` slalom`;for(let n of[0,1,2]){let r=document.createElement(`span`);r.textContent=n===e[t]?`↑`:`×`,r.className=n===e[t]?`open`:`box`,a.append(r)}};r();return}if(t===4||t===5){this.startGame(n,i);return}if(t===8){this.timing(r,8,i);return}let a=t===7?[`13–15 Uhr`,`14–16 Uhr`,`Nie`].map((e,t)=>Z(e,()=>i(t?0:100))):[Z(r,()=>i(100),``,!0)];this.show(`Adria-Zehnkampf · `+(t+1)+` / 10`,r,t===7?`Gundula · Wann ist Mittagsruhe?`:`Seit dem Start `+(e.now-e.runStart)+` Minuten. Ab Minute 21 kostet jede Minute einen Punkt.`,a)}ranking(){let e=this.w;this.show(`Sauf-Olympiade · `+e.results.length+` / 7`,`Zwischenstand`,this.board()+`

`+e.results.map((e,t)=>Zf[t][1]+` · `+(e.missed?`verpasst`:`Platz `+e.rank+` · `+e.raw[0]+`/100`)+` · +`+e.points[0]).join(`
`),[Z(`Zurück`,()=>this.phone())])}board(){let e=this.w;return e.results.length?Sp(e).map((e,t)=>t+1+`. `+e.name+`   ·   `+e.total+` Punkte   ·   `+e.wins+` Siege`).join(`
`)+`

Teams · Durchschnitt
`+Cp(e).map(e=>e.name+` · `+e.average).join(`
`):`Noch keine Ergebnisse.`}ceremony(){let e=this.w,t=Sp(e);if(e.now<2760){this.show(`Samstag · `+Kf(e.now),`Alle ans Feuer`,`Masl schleppt drei Bierkästen an. „Das Podest ist leer. In jeder Hinsicht.“`,[Z(`Siegerehrung um 22 Uhr`,()=>{Y(e,2760-e.now),this.save(),this.ceremony()},``,!0)]);return}let n=t[0],r=t.find(e=>!e.i);e.flags.podium||(e.flags.podium=!0,e.photos.push(this.picture(!0)),e.photos=e.photos.slice(-5),this.save());let i=n.i?`Gold für `+n.name:`Gold für dich`;this.show(`Siegerehrung · `+Kf(e.now),i+`!`,`Mit `+n.total+` Punkten und `+n.wins+` Siegen. Du holst `+r.total+` Punkte, `+e.warnings.length+` Verwarnungen und `+e.visits+` Sanitärbesuche.
Sonderpreis · `+(e.visits>=4?`Sanitärdienst`:e.flags.help?`Gundulas Liebling`:e.warnings.length?`Beste Ausrede`:`Fairplay`)+`

`+this.board(),[Z(`Gruppenfoto & Ausklang`,()=>{e.phase=`night2`,this.done(i+`. `+r.total+` Punkte für dich.`)},`Im Album gespeichert`,!0)]);let a=this.insert(),o=new Image;o.alt=`Gruppenfoto auf dem Bierkastenpodest`;let s=e.photos.at(-1);s?.startsWith(`data:image/jpeg;base64,`)&&(o.src=s),a.append(o),vh(`dialog-text`).before(a)}cleanup(){let e=this.w,t=e.chores,n=[e.bag[16]?10:40,e.bag[19]?15:25,20][t];this.show(`Sonntag · `+Kf(e.now),Rp(this.p).title,[`Zwischen zwei Stühlen liegen noch vier Pfandflaschen.`,`Unter der Plane liegt Dannys Schlüssel. Danny steht schon am Auto.`,`René zählt durch. Diesmal auch die Menschen.`][t],[Z([`Pfand einsammeln`,`Abbauen & Schlüssel zurückgeben`,`Alle wecken und einladen`][t],()=>{t||(e.cash+=100,e.respect=J(e.respect+10),e.bag[16]&&e.bag[16]--),t===1&&(ip(e,`danny`,12),e.bag[19]&&e.bag[19]--),Y(e,n),++e.chores===3&&(e.phase=`depart`),this.done([`Pfand +1 € · Platz sauber.`,`Danny hat seinen Schlüssel.`,`Alles verstaut. Ab zur Schranke.`][t])},`Bis `+yh(e,n),!0)])}depart(){let e=this.w,t=e.alcohol>10||e.high>0?`Danny übernimmt. Du sitzt hinten.`:`Du kannst fahren.`,n=e.cash>=e.debt;this.show(`Olli & Gundula · `+Kf(e.now),`Habt ihr alles?`,t+`
`+(e.debt?`Noch offen · `+Wf(e.debt):`Keine Schulden.`)+`
Ansehen `+e.respect+` · `+e.warnings.length+` Verwarnungen.`,[Z(e.debt?n?`Bezahlen und abreisen`:`Abwasch übernehmen & abreisen`:`Abreisen`,()=>{n?e.cash-=e.debt:Y(e,30),e.debt=0,Y(e,Jf(e.now)-e.now),e.phase=`won`,rp(e,`Regulär abgereist. `+t),this.close()},qf(e.now)?`Schranke öffnet um `+Gf(Jf(e.now)):``,!0)])}photo(){let e=this.w;e.photos.push(this.picture()),e.photos=e.photos.slice(-5),this.save()}album(){let e=this.w;this.show(`Erinnerungen`,`Album`,Sh().join(` · `)+`
`+e.log.slice(-8).join(`
`),[Z($f(e)?`Zur Auswertung`:`Zum Handy`,()=>$f(e)?this.end():this.phone())]);let t=this.insert();for(let n of e.photos){if(!n.startsWith(`data:image/jpeg;base64,`))continue;let e=new Image;e.src=n,e.alt=`Foto vom Wochenende`,t.append(e)}}end(){let e=this.w,t=Ep(e);localStorage.setItem(xh,JSON.stringify([...new Set([...Sh(),...t])])),this.show(`Wochenende · `+Kf(e.now),t[0],e.last+`
`+t.slice(1).join(` · `)+`

`+Wf(e.cash)+` übrig · `+e.visits+` Toilettengänge · `+e.warnings.length+` Verwarnungen
`+e.warnings.join(`
`)+`

`+this.board(),[Z(`Neues Wochenende`,this.restart,`Titel und Trainingsrekorde bleiben.`,!0),Z(`Album ansehen`,()=>this.album())])}},wh=class{ctx;noise;next=0;step=0;enabled=localStorage.getItem(`adria-nature`)!==`off`;constructor(){let e=document.createElement(`button`),t=()=>{e.textContent=`Umgebungsgeräusche · `+(this.enabled?`An`:`Aus`)};t(),e.className=`dialog-choice`,e.onclick=()=>{this.enabled=!this.enabled,t(),localStorage.setItem(`adria-nature`,this.enabled?`on`:`off`),this.enabled?this.start():this.ctx?.suspend().catch(()=>{})},document.getElementById(`menu-reset`).before(e)}start(){if(!(!this.enabled||!window.AudioContext))try{this.ctx??=new AudioContext,this.ctx.resume().catch(()=>{}),this.noise??=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate);let e=this.noise.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}catch{this.enabled=!1}}update(e,t,n){let r=this.ctx;if(!r||!this.enabled||!this.noise||r.state!==`running`)return;let i=r.currentTime,a=(e,t,n,i,a)=>{let o=r.createBufferSource(),s=r.createBiquadFilter(),c=r.createGain();o.buffer=this.noise,s.type=`bandpass`,s.frequency.value=n,s.Q.value=a,s.frequency.exponentialRampToValueAtTime(n*.73,e+t),c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(i,e+t*.24),c.gain.exponentialRampToValueAtTime(1e-4,e+t),o.connect(s).connect(c).connect(r.destination),o.start(e,0,t)};if((t||n)&&i>this.step&&(this.step=i+(t?.37:.64),a(i,.18,n?850:470,.048,.8)),!(i<this.next))if(this.next=i+2.6+Math.random()*3,a(i,1.9,360,.026,.64),e<420||e>=1260)for(let e=0;e<4;e++)a(i+e*.14,.12,5500,.022,36);else(e<720||Math.random()<.42)&&(a(i,.24,3100+Math.random()*1e3,.065,54),a(i+.25,.13,3550,.045,40))}};function Th(e,t){let n=new Ln,r=new cs(36,1.6,.1,40);n.background=new U(1060418),r.position.set(0,2.1,7.3),r.lookAt(0,1.46,0);let i=new hs(16770758,2.5);i.position.set(-5,7,5),n.add(i,new Xo(13168127,10913913,1.9));function a(e,t,r,i,a,o,s){let c=new W(new Wi(i,a,o),new Ao({color:s}));return c.position.set(e,t,r),n.add(c),c}a(0,-.07,0,20,.14,18,3499091);let o=Sp(t),s=[``,`ronny`,`susi`,`jule`,`rene`,`lars`,`andre`,`masl`],c=[16764230,13887469,15109191];for(let e=0;e<8;e++){let t=o[e].i,r=sf(Am[s[t]]??{skin:14853240,shirt:15183949,trousers:2374733,hair:3811615,name:``,role:``},!1),i=[0,-1.23,1.23,-2.36,2.36,-3.24,3.24,0][e],l=[.87,.58,.29][e]??0,u=e<3?0:e===7?-2:-.55;if(r.position.set(i,l,u),r.rotation.y=-i*.125,n.add(r),e===7&&r.position.set(2.94,0,-1.8),e>2)continue;for(let t=0;t<3-e;t++){let e=.29*t;a(i,e+.14,u,1.18,.27,.87,10368292),a(i,e+.26,u,1.22,.045,.93,14705461);for(let t=-4;t<=4;t++)a(i+t*.12,e+.12,u+.44,.028,.22,.025,14177333);a(i,e+.14,u+.46,.27,.086,.02,4726297)}let d=new W(new qi(.124,.124,.05,30),new Ao({color:c[e]}));d.rotation.x=Math.PI/2,d.position.set(i,l+1.01,.26),n.add(d);for(let e of[-1,1])a(i+e*.06,l+1.16,.22,.045,.29,.04,2337964).rotation.z=-e*.44;for(let t=0;t<=e;t++)a(i+(t-e/2)*.105,l/2,.51,.063,.2,.04,c[e])}for(let e=-14;e<=14;e++){let t=e*.34,r=3.12+t*t*.046;a(t,r,-1.6,.37,.025,.02,397591).rotation.z=t*.09;let i=new W(new _o(.062,10,8),new si({color:[16766039,16750194,7536614][(e+15)%3]}));i.position.set(t,r-.07,-1.6),n.add(i)}for(let e=0;e<93;e++){let t=Math.sin(e*31.7)*4.7;a(t,1.8+1.8*Math.sin(e*24),-1.6-Math.cos(e)*.45,.04,.11,.015,c[e%3]).rotation.z=e}let l=e.getSize(new z),u=e.getPixelRatio(),d=document.createElement(`canvas`);d.width=800,d.height=500;try{e.setPixelRatio(1),e.setSize(800,500,!1),e.render(n,r);let t=d.getContext(`2d`);t.drawImage(e.domElement,0,0),t.fillStyle=`#ffde88`,t.font=`bold 30px Fraunces, Georgia`,t.textAlign=`center`,t.fillText(`Blaue Adria   ·   Sauf-Olympiade`,400,53),t.fillStyle=`#fff7da`,t.font=`bold 21px "DM Sans", sans-serif`;for(let[e,n]of[400,270,530].entries())t.fillText(o[e].name,n,454);return d.toDataURL(`image/jpeg`,.84)}finally{e.setPixelRatio(u),e.setSize(l.x,l.y,!1),n.traverse(e=>{if(e instanceof W){e.geometry.dispose();for(let t of[e.material].flat())t.dispose()}})}}var Eh=.27,Dh=Md*5,Oh=Math.round((Pd.maxX-Pd.minX)/Dh),kh=Math.round((Pd.maxZ-Pd.minZ)/Dh);function Ah(e){return e===void 0?1.25:Math.max(.92,e*Md)}function jh(e){return{x:Pd.minX+(e%Oh+.5)*Dh,z:Pd.minZ+(Math.floor(e/Oh)+.5)*Dh}}function Mh(e){return Math.floor((e.z-Pd.minZ)/Dh)*Oh+Math.floor((e.x-Pd.minX)/Dh)}var Nh=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Ph=-2,Fh=-1,Ih=class{obstacles;gate;field=new Int32Array(Oh*kh);queue=new Int32Array(Oh*kh);blocked=new Uint8Array(Oh*kh);target=null;range=0;gateClosed=!1;constructor(e,t){this.obstacles=e,this.gate=t;let n=.29500000000000004;for(let e=0;e<this.field.length;e++){let t=jh(e);(t.x<Pd.minX+n||t.x>Pd.maxX-n||t.z<Pd.minZ+n||t.z>Pd.maxZ-n)&&(this.blocked[e]=1)}for(let t of e){let e=Math.max(0,Math.floor((t.minX-n-Pd.minX)/Dh)),r=Math.min(Oh-1,Math.floor((t.maxX+n-Pd.minX)/Dh)),i=Math.max(0,Math.floor((t.minZ-n-Pd.minZ)/Dh)),a=Math.min(kh-1,Math.floor((t.maxZ+n-Pd.minZ)/Dh));for(let o=i;o<=a;o++)for(let i=e;i<=r;i++){let e=o*Oh+i;Od(jh(e),n,t)&&(this.blocked[e]=1)}}}setTarget(e,t,n){if(this.target=e,this.range=t,this.gateClosed=n,!e)return;let r=0;for(let i=0;i<this.field.length;i++){let a=jh(i);this.blocked[i]||n&&Od(a,.28200000000000003,this.gate)?this.field[i]=Ph:Nh(a,e)<t-.045?(this.field[i]=i,this.queue[r++]=i):this.field[i]=Fh}let i=[1,-1,Oh,-Oh];for(let e=0;e<r;e++){let t=this.queue[e];for(let e of i){let n=t+e;this.field[n]===Fh&&(this.field[n]=t,this.queue[r++]=n)}}}clear(e,t){let n=Math.ceil(Nh(e,t)/.06),r={x:e.x,z:e.z};for(let i=1;i<=n;i++){if(r.x=e.x+(t.x-e.x)*i/n,r.z=e.z+(t.z-e.z)*i/n,this.gateClosed&&Od(r,.27,this.gate))return!1;for(let e of this.obstacles)if(Od(r,.276,e))return!1}return!0}route(e){if(!this.target||Nh(e,this.target)<=this.range)return[];let t=Mh(e);if(!(this.field[t]>=0)){let n=1/0,r=t;for(let i=-2;i<=2;i++)for(let a=-2;a<=2;a++){let o=r+i+a*Oh;if(!(this.field[o]>=0))continue;let s=jh(o),c=Nh(e,s);c<n&&this.clear(e,s)&&(t=o,n=c)}if(!Number.isFinite(n))return[]}let n=[],r=0;for(;this.field[t]!==t;){let e=this.field[t]-t;r&&r!==e&&n.push(jh(t)),r=e,t=this.field[t]}n.push(jh(t));let i=[],a=e;for(let e=0;e<n.length;e++){let t=n.length-1;for(;t>e&&!this.clear(a,n[t]);)t--;a=n[t],i.push(a),e=t}return i}},Lh=class{remaining=[];stalled=0;get active(){return this.remaining.length>0}start(e){this.remaining=[...e],this.stalled=0}stop(){this.remaining=[]}advance(e,t,n){let r={x:e.x,z:e.z};for(;t>0&&this.active;){let e=this.remaining[0],i=Nh(r,e);if(i<.001){this.remaining.shift();continue}let a=Math.min(i,t,.025),o=kd(r,{x:(e.x-r.x)*a/i,z:(e.z-r.z)*a/i},Eh,n,Pd),s=Nh(o,e);this.stalled=s>i-a*.05?this.stalled+a:0,r=o,t-=a,s<.001&&this.remaining.shift(),this.stalled>.45&&this.stop()}return r}},Rh=class{canvas;joystick;joystickKnob;sprintButton;keys=new Set;movePointer=null;clearGesture;joystickX=0;joystickY=0;lookX=0;lookY=0;zoomDelta=0;sprintTouch=!1;enabled=!0;constructor(e,t,n,r,i,a,o,s,c){this.canvas=e,this.joystick=t,this.joystickKnob=n,this.sprintButton=r,window.addEventListener(`keydown`,e=>{if(e.code===`Escape`&&!e.repeat){a();return}!this.enabled||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLButtonElement&&[`Enter`,`Space`].includes(e.code)||(zh(e.code)&&e.preventDefault(),!e.repeat&&(this.keys.add(e.code),(e.code===`KeyE`||e.code===`Enter`)&&i(),e.code===`KeyR`&&o(),e.code===`KeyF`&&s(),e.code===`KeyM`&&c()))}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>this.reset()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.reset()}),this.clearGesture=Bh(this.canvas,()=>this.enabled,(e,t,n)=>{this.lookX+=e,this.lookY+=t,this.zoomDelta+=n}),this.joystick.addEventListener(`pointerdown`,e=>{!this.enabled||this.movePointer!==null||(e.preventDefault(),this.movePointer=e.pointerId,this.joystick.setPointerCapture(e.pointerId),this.updateJoystick(e))}),this.joystick.addEventListener(`pointermove`,e=>{this.movePointer===e.pointerId&&this.updateJoystick(e)});let l=e=>{this.movePointer===e.pointerId&&(this.movePointer=null,this.joystickX=0,this.joystickY=0,this.joystickKnob.style.transform=`translate(0px, 0px)`)};this.joystick.addEventListener(`pointerup`,l),this.joystick.addEventListener(`pointercancel`,l),this.joystick.addEventListener(`lostpointercapture`,l);let u=e=>{e.preventDefault(),this.enabled&&(this.sprintTouch=!0,this.sprintButton.classList.add(`pressed`),this.sprintButton.setPointerCapture(e.pointerId))},d=()=>{this.sprintTouch=!1,this.sprintButton.classList.remove(`pressed`)};this.sprintButton.addEventListener(`pointerdown`,u),this.sprintButton.addEventListener(`pointerup`,d),this.sprintButton.addEventListener(`pointercancel`,d),this.sprintButton.addEventListener(`lostpointercapture`,d)}setEnabled(e){this.enabled=e,e||this.reset()}movement(){if(!this.enabled)return{x:0,forward:0,sprint:!1};let e=Number(this.keys.has(`KeyD`))-Number(this.keys.has(`KeyA`))+this.joystickX,t=Number(this.keys.has(`KeyW`))-Number(this.keys.has(`KeyS`))-this.joystickY,n=Math.hypot(e,t);return{x:n>1?e/n:e,forward:n>1?t/n:t,sprint:this.sprintTouch||this.keys.has(`ShiftLeft`)||this.keys.has(`ShiftRight`)}}consumeLook(e){let t={x:this.lookX+(Number(this.keys.has(`ArrowRight`))-Number(this.keys.has(`ArrowLeft`)))*e*2.45,y:this.lookY+(Number(this.keys.has(`ArrowUp`))-Number(this.keys.has(`ArrowDown`)))*e*1.3,zoom:this.zoomDelta};return this.zoomDelta=0,this.lookX=0,this.lookY=0,t}updateJoystick(e){let t=this.joystick.getBoundingClientRect(),n=t.width*.34,r=e.clientX-(t.left+t.width/2),i=e.clientY-(t.top+t.height/2),a=Math.hypot(r,i);a>n&&(r=r/a*n,i=i/a*n);let o=Math.min(1,a/n),s=o<=.1?0:(o-.1)/(.9*o);this.joystickX=r/n*s,this.joystickY=i/n*s,this.joystickKnob.style.transform=`translate(${r}px, ${i}px)`}reset(){this.keys.clear(),this.joystickX=0,this.joystickY=0,this.lookX=0,this.lookY=0,this.movePointer=null,this.clearGesture(),this.zoomDelta=0,this.sprintTouch=!1,this.joystickKnob.style.transform=`translate(0px, 0px)`,this.sprintButton.classList.remove(`pressed`),this.canvas.classList.remove(`camera-dragging`)}};function zh(e){return[`KeyW`,`KeyA`,`KeyS`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`].includes(e)}function Bh(e,t,n){let r=new Map,i=()=>{let[e,t]=[...r.values()];return Math.hypot(e.x-t.x,e.y-t.y)};e.addEventListener(`pointerdown`,n=>{!t()||n.button!==0||r.size>=2||n.target.closest(`button`)||(e.setPointerCapture(n.pointerId),r.set(n.pointerId,{x:n.clientX,y:n.clientY}),e.classList.add(`camera-dragging`))}),e.addEventListener(`pointermove`,a=>{let o=r.get(a.pointerId);if(!o||!t())return;let s=r.size===2?i():0,c=a.clientX-o.x,l=a.clientY-o.y;if(o.x=a.clientX,o.y=a.clientY,r.size===2)n(0,0,(s-i())*.022);else{let t=a.pointerType===`touch`;n(c*(t?3.8/Math.min(780,e.clientWidth):.0055),l*(t?.005:.0037),0)}});let a=t=>{r.delete(t.pointerId),r.size||e.classList.remove(`camera-dragging`)};for(let t of[`pointerup`,`pointercancel`,`lostpointercapture`])e.addEventListener(t,a);return()=>{r.clear(),e.classList.remove(`camera-dragging`)}}var Vh={phone:`M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2 M10 5h4 M11 19h2`,map:`M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3z M9 2v17 M15 5v17`,bag:`M9 5V4a3 2 0 0 1 6 0v1 M4 12a8 7 0 0 1 16 0v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z M8 21v-6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6 M11 9h2`,pause:`M8 5v14 M16 5v14`,route:`M4 20l5-5 M3 15v6h6 M10 7a5 5 0 1 1 10 0c0 3-5 8-5 8S10 10 10 7Z M15 7v.1`,pin:`M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z M15 10a3 3 0 1 1-6 0a3 3 0 0 1 6 0Z`,play:`M7 4l12 8-12 8Z`,game:`M7 5h10q4 0 5 10c.6 5-2 6-5 3l-2-2H9l-2 2c-3 3-5.6 2-5-3Q3 5 7 5Z M6 11h4m-2-2v4 M17 9v.3 M15 12v.3`,arrow:`M4 12h16 M14 6l6 6-6 6`,close:`M6 6l12 12 M18 6L6 18`,next:`M4 8h14l-3-3 M20 16H6l3 3`,sprint:`M5 18l7-6 7 6 M5 11l7-6 7 6`,clock:`M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0Z M12 6v6l4 2`,bolt:`M13 2L4 14h7l-1 8 10-13h-8Z`,water:`M12 2C10 6 5 10 5 15a7 7 0 0 0 14 0C19 10 14 6 12 2Z M9 15q0 2 2 3`,wc:`M12 2v20 M3 6h5v12H3Z M16 6h5v12h-5Z`,drink:`M4 5h12v16H4z M16 8h3q2 0 2 2v5q0 2-2 2h-3 M8 9v8m4-8v8`,cloud:`M6 18a4 4 0 1 1 0-8A6 6 0 0 1 18 9a4.5 4.5 0 1 1 0 9Z`,check:`M5 12l5 5L20 6`,stop:`M6 6h12v12H6z`};function Hh(e){return`<svg class="icon ${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${Vh[e]}"/></svg>`}var Uh=`<svg class="patch" viewBox="0 0 132 76" aria-hidden="true">
  <g stroke="#ffda82" stroke-width="2.5" stroke-linecap="round" fill="none">
    <path d="M66 2v6m-15-2 2 5M40 14l4 4M82 6l-3 6m14 2-5 5M27 27l8 3m71-3-7 3"/>
    <path fill="#ffc365" stroke="none" d="M40 42a26 26 0 0 1 52 0h-8L66 21 47 42z"/>
    <path stroke="#fff4cc" stroke-width="3" stroke-linejoin="round" d="M43 52 70 21M89 52 62 21M30 52h72M57 52l9-13 9 13M21 52V36m-9 10 9-17 9 17M105 52V31m-11 13 11-22 11 22M6 52h29m61 0h30"/>
    <path stroke="#94e0ce" stroke-width="3.5" d="M22 60h18m8 0h36m8 0h14m-68 7h15m8 0h32m-41 6h19"/>
  </g></svg>`;function Wh(e,t,n){return`<div class="need-row" data-meter="${e}">${Hh(n)}<span>${t}</span><i><b></b></i><strong>0 %</strong></div>`}function Gh(){return`
    <main class="third-person-shell">
      <canvas id="third-person-canvas" tabindex="0" aria-label="3D-Spielwelt"></canvas>
      <div class="world-vignette" aria-hidden="true"></div>
      <div id="hud">
        <header class="top-hud">
          <section class="objective-card" aria-labelledby="objective-title">
            <div class="task">
              <span class="eyebrow" id="objective-kicker"></span>
              <h1 id="objective-title"></h1>
            </div>
            <button type="button" id="face-objective" aria-label="Kamera zum Ziel drehen und Weg zeigen" title="Weg zeigen (F)">
              <i id="bearing">${Hh(`arrow`)}</i><b id="objective-distance"></b>
            </button>
          </section>
          <div class="tools">
            <button type="button" class="round" id="phone" aria-label="Handy öffnen">${Hh(`phone`)}</button>
            <div id="time">${Hh(`clock`)}<strong id="hud-clock"></strong></div>
            <button class="round" id="open-map" type="button" aria-label="Platzplan öffnen" title="Platzplan (M)">${Hh(`map`)}</button>
            <button class="round" id="open-bag" type="button" aria-label="Rucksack und Körperzustand" title="Rucksack (B)">${Hh(`bag`)}</button>
            <button class="round" id="open-menu" type="button" aria-label="Pause und Einstellungen" title="Pause (Esc)">${Hh(`pause`)}</button>
          </div>
        </header>
        <button id="week-status" type="button"></button>
        <div id="road-help"></div>
        <div class="mobile-controls" aria-label="Mobile Spielsteuerung">
          <div id="mobile-joystick" class="mobile-joystick"><i id="mobile-joystick-knob"></i></div>
          <button id="mobile-sprint" type="button" title="Zum Sprinten gedrückt halten">${Hh(`sprint`)}Sprint</button>
        </div>
        <div class="action-dock">
          <div class="other-actions">
            <button id="cycle-action" type="button" hidden>${Hh(`next`)}Wechseln <kbd>R</kbd></button>
            <button id="go-instead" type="button" hidden>${Hh(`route`)}Zum Ziel</button>
          </div>
          <button id="mobile-action" class="primary" type="button" hidden>
            <i id="action-icon"></i><span id="interaction-label"></span><kbd>E</kbd>
          </button>
        </div>
        <div class="desktop-help"><kbd>WASD</kbd> Laufen <kbd>Shift</kbd> Sprint <kbd>↔ ↕</kbd> Kamera <kbd>F</kbd> Weg</div>
        <div class="touch-help" hidden>Wischen zum Drehen · Zwei Finger zum Zoomen</div>
      </div>

      <section id="start-overlay" class="modal-backdrop start-overlay" role="dialog" aria-modal="true" aria-labelledby="game-title">
        <article class="start-panel">
          <div class="wordmark">
            ${Uh}
            <h2 id="game-title"><span>Tales of the</span>Blaue Adria</h2>
            <div class="subtitle">WOCHENENDE AM SEE</div>
          </div>
          <p id="start-copy"></p>
          <div class="start-actions">
            <button id="start-3d" class="primary" type="button">${Hh(`play`)}<span>Wochenende starten</span>${Hh(`arrow`)}</button>
            <button id="start-games" type="button">${Hh(`game`)}Minispiele</button>
            <button id="start-map" type="button">${Hh(`map`)}Platzplan</button>
          </div>
          <button id="start-reset" class="danger-link" type="button" hidden>Von vorn beginnen</button>
        </article>
        <div class="orbit-tip">${Hh(`next`)} Ziehen zum Drehen</div>
      </section>

      <aside class="minimap-card" aria-label="Platzplan">
        <article class="map-panel">
          <div class="map-head"><h2>Platzplan</h2><button id="map-close" class="round" aria-label="Platzplan schließen">${Hh(`close`)}</button></div>
          <canvas id="minimap" width="1040" height="720" tabindex="0" role="button" aria-label="Karte des Campingplatzes vergrößern"></canvas>
          <div class="map-caption">${Hh(`map`)} Platzplan <kbd>M</kbd></div>
          <div class="map-legend"><span>Du</span><span class="goal">Ziel</span><span class="games">Minispiel</span><span class="won">Geschafft</span></div>
          <div class="map-task">
            <div><strong id="map-title"></strong><p id="objective-text"></p></div>
            <button id="map-go" class="primary" type="button">${Hh(`route`)}Zum Ziel laufen</button>
          </div>
        </article>
      </aside>

      <section id="bag-overlay" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="bag-title" hidden>
        <article class="bag-panel panel">
          <button id="bag-close" class="modal-close round" type="button" aria-label="Rucksack schließen">${Hh(`close`)}</button>
          <p id="hud-condition" class="eyebrow"></p>
          <h2 id="bag-title">Rucksack</h2>
          <section class="needs-card" aria-label="Körperzustand">
            ${Wh(`energy`,`Energie`,`bolt`)}
            ${Wh(`hunger`,`Hunger`,`water`)}
            ${Wh(`hype`,`Hype`,`bolt`)}
            ${Wh(`bladder`,`Blase`,`wc`)}
            ${Wh(`alcohol`,`Pegel`,`drink`)}
            ${Wh(`highness`,`Breit`,`cloud`)}
          </section>
          <p class="bag-help">Zum Benutzen auswählen</p>
          <div id="quick-inventory" class="quick-inventory" aria-label="Vorräte"></div>
          <p class="empty">Keine Vorräte mehr im Rucksack.</p>
        </article>
      </section>

      <section id="dialog-overlay" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="dialog-title" hidden>
        <article class="dialog-panel panel">
          <button id="dialog-close" class="modal-close round" type="button" aria-label="Dialog schließen">${Hh(`close`)}</button>
          <p id="dialog-kicker" class="eyebrow"></p>
          <h2 id="dialog-title"></h2>
          <p id="dialog-text" class="dialog-copy"></p>
          <div id="dialog-choices" class="dialog-choices"></div>
        </article>
      </section>

      <section id="activity-overlay" role="dialog" aria-modal="true" aria-label="Minispiele" hidden></section>
      <section id="menu-overlay" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="pause-title" hidden>
        <article class="menu-panel panel">
          <p class="eyebrow">Blaue Adria</p>
          <h2 id="pause-title">Spielpause</h2>
          <p>Dein Spielstand wird auf diesem Gerät gespeichert.</p>
          <button id="menu-resume" class="primary" type="button">${Hh(`play`)}Weiterspielen</button>
          <button id="menu-games" type="button">${Hh(`game`)}Minispiele trainieren</button>
          <details>
            <summary>Wie spiele ich?</summary>
            <p class="on-phone">Zieh links am Stick zum Laufen. Wisch auf der Spielfläche zum Drehen und Neigen. Zieh zwei Finger auseinander zum Heranzoomen. Halte Sprint gedrückt, um zu rennen.</p>
            <p class="on-computer">Laufe mit WASD. Halte Shift zum Sprinten. Drehe die Kamera mit der Maus oder den Pfeiltasten und zoome mit dem Mausrad.</p>
            <p>„Zum Ziel laufen“ folgt dem goldenen Weg. Sobald du selbst läufst, übernimmst du wieder. Am Ziel erscheint die passende Aktion.</p>
            <p class="on-computer">E für die Aktion, R zum Wechseln, F für die Blickrichtung, M für die Karte und B für den Rucksack.</p>
          </details>
          <label>Grafik beim Neuladen
            <select id="quality"><option value="auto">Automatisch</option><option value="high">Hohe Qualität</option><option value="low">Sparsam</option></select>
          </label>
          <button id="menu-reset" class="danger-link" type="button">Von vorn beginnen</button>
        </article>
      </section>
      <div id="toast" class="toast"></div>
      <div id="aria-live" class="sr-only" aria-live="polite"></div>
    </main>`}var Kh=16759873,qh=1485207,Jh=16772548,Yh=14699832,Xh=1191735;function Q(e,t,n,r,i,a){let o=new W(t,new Ao({color:n,roughness:.72}));return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,e.add(o),o}function Zh(e,t,n,r,i,a,o,s){return Q(e,new Wi(n,r,i),t,a,o,s)}function Qh(e,t,n,r,i,a,o){return Q(e,new qi(n,n,r,18),t,i,a,o)}function $h(e,t,n,r,i,a,o){let s=Q(e,new vo(n,r,6,40),t,i,a,o);return s.rotation.x=Math.PI/2,s}function eg(e,t=.6){return e.material.emissive.copy(e.material.color),e.material.emissiveIntensity=t,e}function tg(e,t,n,r,i){let a=new W(new Ki(t,24),new si({color:1057060,transparent:!0,opacity:.31,depthWrite:!1}));return a.position.set(n,r,i),a.rotation.x=-Math.PI/2,e.add(a),a}function ng(e,t,n,r){let i=Am[t],a=sf(i??{skin:14853240,shirt:15183949,trousers:2374733,hair:3811615,name:``,role:``},!0);return a.position.set(n,0,r),tg(a,.41,0,.014,0),e.add(a),a}function rg(e,t,n,r=0,i=0){cf(e,t);let{arms:a,legs:o,body:s,knees:c}=e.userData,l=Math.sin(t*10)*n;s.position.y=.008*Math.sin(t*2)+Math.abs(l)*.045;for(let e=0;e<2;e++)c[e].rotation.x=Math.max(0,Math.sin(t*10+e*Math.PI-1.1))*n*.82,o[e].rotation.x=(e===0?-1:1)*l*.69,a[e].rotation.x=(e===0?1:-1)*l*.68-(e===0?r:i)}function ig(e,t){let n=new H;e.add(n);let r=Q(n,new qi(.145,.097,.285,36,1,!0),t,0,0,0);r.material.side=2,r.material.roughness=.38;let i=Q(n,new Ki(.039,22),Jh,0,.003,.124);i.rotation.x=-.165;let a=Q(n,new Ki(.021,20),t,0,.003,.126);a.rotation.x=-.165,Zh(n,t,.07,.009,.006,0,-.006,.126),Qh(n,5383976,.095,.01,0,-.139,0),$h(n,Jh,.145,.011,0,.1425,0);for(let e of[-.09,-.07,.079,.098])$h(n,t,.121+.168*e,.0045,0,e,0);return $h(n,Jh,.098,.005,0,-.133,0),n}function ag(e,t,n,r){Zh(e,7488556,t+.075,.115,n+.07,0,r-.075,0),Zh(e,1201493,t,.035,n,0,r-.0175,0);let i=new H;e.add(i),i.position.set(0,r+.001,n>2?.38:.148);let a=n>2?.23:.126;for(let e=0;e<32;e++){let t=2*Math.PI*e/32,n=Zh(i,e%4?3703420:15315550,.009,.001,a*(e%2?.28:.49),1.2*a*Math.sin(t),0,1.2*a*Math.cos(t));n.rotation.y=t}for(let e of[.63,.79,.9])$h(i,4625801,a*e,.003,0,0,0);for(let e of i.children)e.userData.rigid=!0;Qd(i,!0),Zh(e,Kh,t+.079,.014,n+.074,0,r-.067,0);for(let i=0;i<9;i++){let a=Q(e,new _o(.012,8,6),Kh,(i-4)*t*.116,r-.099,n/2+.039);a.scale.z=.52}for(let i of[-1,1]){Zh(e,Jh,.014,.003,n-.08,(t/2-.044)*i,r,0),Zh(e,Jh,t-.08,.003,.014,0,r,(n/2-.044)*i);for(let a of[-1,1])Zh(e,Xh,.115,r-.11,.115,(t/2-.14)*i,(r-.11)/2,(n/2-.14)*a)}}function og(e,t,n,r){let i=new H;i.position.set(t,.04,n),i.scale.setScalar(r),i.rotation.y=-.5,e.add(i),Q(i,new qi(1,.74,.36,9),Yh,0,.13,0).scale.z=.45,Qh(i,Xh,.026,2.52,0,1.48,0);for(let e of[-1,1]){let t=new Da;t.moveTo(e*.04,.44),t.lineTo(e*.92,.47),t.lineTo(.04*e,e>0?2.59:2.16);let n=Q(i,new ho(t),e===1?Jh:Kh,0,0,0);n.material.side=2}}function sg(e,t,n){let r=t===`hedge`||t===`ronnyBattle`,i=t===`flipCup`||t===`maslHole`,a={value:0},o=new H;e.add(o);let s=new W(new _o(64,24,16),new Oo({side:1,depthWrite:!1,uniforms:{dusk:{value:+!!r},time:a,top:{value:new U(r?1384524:i?5470127:3643865)},base:{value:new U(r?13662621:i?16759408:16770750)}},vertexShader:`varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 dir;uniform vec3 top,base;uniform float dusk,time;
      float hash(vec2 p) {return fract(sin(dot(mod(p,91.),vec2(23.41,77.13)))*3456.7);}
      float noise(vec2 p) {
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 n=normalize(dir);float sun=dot(n,normalize(vec3(.32,.134,-1.)));
        vec3 color=mix(base,top,smoothstep(-.06,.32,n.y));
        vec2 uv=n.xy/max(.4,-n.z);
        vec2 p=uv*vec2(4.,22.) + vec2(time*.013,5.);
        float cloud=noise(p)*.65+noise(p*2.7)*.23+noise(p*5.7)*.12;
        color=mix(color,mix(vec3(1.,.85,.68),vec3(.28,.19,.38),dusk),smoothstep(.52,.81,cloud)*smoothstep(.035,.18,n.y)*.45);
        vec2 grid=uv*78.;
        float star=hash(floor(grid));
        float twinkle=.74+.25*sin(2.*time+star*350.);
        color+=dusk*step(.91,star)*(1.-smoothstep(.018,.11,length(fract(grid)-.5)))*twinkle*smoothstep(.04,.31,n.y);
        color+=mix(vec3(1.,.62,.25),vec3(.21,.32,.6),dusk)*pow(max(0.,sun),88.)*.76+vec3(1.)*smoothstep(.9984,.9989,sun);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`}));e.add(s);let c=new W(new mo(90,80),new Oo({uniforms:{uTime:a,deep:{value:new U(r?2306905:i?4223618:1341839)},light:{value:new U(r?10846381:i?16761476:10479084)}},vertexShader:`varying vec2 p;
      void main(){ p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 p;uniform vec3 deep,light;uniform float uTime;
      void main(){
        float shift=sin(p.x*3.1+uTime+p.y*.8)+cos(p.x*6.7-p.y*1.9+uTime);
        float wave=sin(p.y*6.+shift+uTime)*.58+cos(p.y*16.+p.x*3.4-uTime+shift)*.42;
        float glare=exp(-pow(abs(p.x-.28*p.y),2.)/8.);
        vec3 c=mix(deep,light,.13+wave*.06+.29*smoothstep(5.,29.,p.y)+glare*(.15+.66*smoothstep(.75,.99,wave)));
        float spark=sin(p.x*12.+p.y*4.+uTime*2.)*cos(p.y*18.-shift);
        c+=vec3(1.,.88,.59)*smoothstep(.68,.995,spark)*(.18+.82*glare);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}));c.rotation.x=-Math.PI/2,c.position.y=-.13,e.add(c),e.fog=new Fn(r?6775181:i?16764061:10867673,.036),e.add(new Xo(r?10994687:16775398,7168890,r?1.52:1.75));let l=new hs(r?16758664:16771002,r?1.9:2.72);l.position.set(-4,7,3),l.castShadow=n,Object.assign(l.shadow.camera,{left:-7,right:7,bottom:-6,top:6,near:.5,far:23}),l.shadow.mapSize.set(1024,1024),l.shadow.normalBias=.018,l.shadow.bias=-32e-5,e.add(l);let u=new hs(16764044,1.62);u.position.set(1,3,-4),e.add(u);let d=127,f=()=>(d=d*16807%2147483647)/2147483647;for(let e=-6;e<=6;e++)Q(o,new fo(1,1),e%2?4284017:5010541,e*5,-1,-27+f()*6).scale.set(8,2.35+f()*3.64,6);for(let e of[-1,1])for(let t=0;t<19;t++){let n=e*(4.7+f()*14),r=-12-f()*7,i=1.3+2.35*f();Q(o,new fo(1,1),t%2?3759175:5403725,n,-.32,r).scale.set(2.45,.49+f()*.16,1.33),Q(o,new Ji(i*.28,i,7),t%2?2118467:3567706,n,i*.45,r)}if(og(o,t===`flipCup`?-1.31:-3.15,-7,.67),og(o,5.25,-11,.93),t===`flunkyball`||t===`hedge`){let e=t===`flunkyball`;if(Zh(o,e?15385224:4745032,32,.24,16,0,-.12,3),e)for(let e of[-3.45,3.45]){Qh(o,Jh,.04,1.86,e,.93,-2.62);for(let t=0;t<10;t++){let n=Q(o,new qi(.065,1.04,.42,2,1,!0,t*Math.PI/5,Math.PI/5),t%2?Jh:e<0?Yh:qh,e,1.75,-2.62);n.material.side=2}Qh(o,Kh,.067,.11,e,1.99,-2.62);let t=Zh(o,e<0?qh:Yh,.89,.013,1.64,e,.013,-1.7);t.rotation.y=e<0?.43:-.43}for(let t=0;t<145;t++){let t=(f()-.5)*16,n=f()*8-4.8;if(Math.abs(t)<.68&&e)continue;let r=Q(o,new fo(.02+f()*.043,0),e?16375722:9023060,t,.004,n);r.scale.y=.35}}else{for(let e=0;e<23;e++)Zh(o,[10247744,12089424,12354652][e%3],7,.13,.36,0,-.066,4.9-e*.367);for(let e of[-1,1]){let t=e*2.4;for(let e of[-2.84,-.7,1.4]){Qh(o,7751214,.095,.82,t,.38,e);for(let n=0;n<3;n++)$h(o,Jh,.1,.016,t,.525+.033*n,e)}Q(o,new yo(new oa([-2.84,-1.82,-.7,.34,1.4].map((e,n)=>new B(t,n%2?.28:.56,e))),24,.024,5,!1),Jh,0,0,0)}}if(t!==`hedge`&&t!==`flunkyball`)for(let e of[-1,1]){let t=e*2.4;for(let e of[-2.84,-.7,1.4]){Qh(o,Xh,.124,.05,t,.803,e);let n=eg(Q(o,new _o(.121,12,8),16760166,t,.953,e),1.32);n.scale.y=1.27,Qh(o,Xh,.082,.041,t,1.096,e);for(let n of[.887,.954,1.02])$h(o,12281644,.117,.006,t,n,e)}}if(t!==`maslHole`){let e=t===`beerPong`?1.91:t===`hedge`?2.78:t===`flipCup`?1.75:t===`flunkyball`?2.02:2.47,n=[];for(let t=-11;t<=11;t++){let a=t*.42,s=e+a*a*.035;n.push(new B(a,s,-3.5));let c=new Da;c.moveTo(-.154,0),c.lineTo(.14,0),c.lineTo(0,-.235);let l=Q(o,new ho(c),[Yh,Kh,qh,Jh][(t+12)%4],a,s,-3.5);l.rotation.z=a*.07,(r||i)&&eg(Q(o,new _o(.044,8,6),Kh,a+.185,s-.035,-3.48),2)}Q(o,new yo(new oa(n),30,.012,5,!1),Xh,0,0,0);for(let t of[-1,1])Qh(o,6373942,.06,e+.95,t*4.62,(e+.95)/2-.08,-3.5)}for(let e of o.children)e.userData.rigid=!0;return Qd(o),a}function cg(e){let t=new H;e.add(t);let n=[2316350,4618050,3499332,5609043,8628546];for(let e=-16;e<=16;e++){let r=e*.28,i=.34+Math.cos(e*13.8)*.047,a=Q(t,new fo(.45,1),n[Math.abs(e)%3],r,i,-.69);a.scale.set(1,1.1,.94),a.rotation.z=e;for(let a=0;a<7;a++){let o=Math.PI*a/7,s=i+.48*Math.cos(o),c=-.69+.41*Math.sin(o);Q(t,new fo(.135,0),n[Math.abs(e*9+a*3)%5],r+.08*Math.sin(e+a),s,c).scale.set(1.05,.8,.93),(a+3*e)%9==0&&Q(t,new _o(.035,6,5),16748132,r,s+.05,c+.126)}}for(let e of t.children)e.userData.rigid=!0;Qd(t,!0)}function lg(e){let t=sf({name:`Olli`,role:`Kontrollgang`,shirt:4822211,skin:14986368,hair:5387049,trousers:Xh},!0);return tg(t,.41,0,.014,0),e.add(t),t}function ug(e,t,n){cg(e);let r=ng(e,``,-.56,.73);r.rotation.y=2.26;for(let e=0;e<2;e++){let t=r.userData.arms[e];t.rotation.z=e===0?.48:-.48,r.userData.legs[e].rotation.z=e===0?-.044:.044}let i=[lg(e),ng(e,`gundula`,0,0)],a=i.map(e=>{let t=new H;return e.add(t),Qh(t,Xh,.065,.28,0,0,0).rotation.x=Math.PI/2,Qh(t,4608603,.093,.076,0,0,.13).rotation.x=Math.PI/2,eg(Qh(t,Kh,.078,.01,0,0,.172),1.2)}),o=new B,s=new B,c=new B(0,1,0),l=new us(Kh,11,6,.37,.45);e.add(l,l.target);let u=new W(new Ji(.54,1,30,1,!0),new si({transparent:!0,opacity:.2,depthWrite:!1,side:2}));e.add(u);let d=$h(e,Kh,.54,.016,0,.021,0),f=new Sa(new B(0,.715,.62),new B(.5,1.05,.21),new B(1,.46,-.2)),p=eg(Q(e,new yo(f,22,.009,7,!1),16767603,-.43,0,0),.57),m=Em.map(t=>{let n=new H;n.position.set(t,.46,-.038),e.add(n);let r=Array.from({length:6},(e,t)=>{let r=t/6*Math.PI*2,i=eg(Q(n,new _o(.062,8,6),9616970,.09*Math.cos(r),.09*Math.sin(r),0),.07);return i.scale.set(1.46,.65,.29),i.rotation.z=r,i}),i=eg($h(n,Kh,.214,.011,0,0,.02),.58);return i.rotation.x=0,{bush:n,leaves:r,rim:i}}),h=eg($h(e,Jh,.079,.011,0,.46,.085));h.rotation.x=0;let g=new Ai(new _o(.011,5,4),new si({color:16770950}),28);g.frustumCulled=!1,e.add(g);let _=new Ai(new _o(.014,6,4),new si({color:16770715}),24);_.frustumCulled=!1,e.add(_);let v=new Dn,y=new fs(16764803,1.8,3.8);return y.position.set(.9,1.65,1.54),e.add(y),e=>{let y=t?0:e.clock,b=e.phase===`relieve`&&e.held,x=e.inspection%2,S=e.caught?1:e.phase===`relieve`?kt.smoothstep(e.turn,0,1):0,C=e.beam===`danger`?Yh:e.beam===`warn`?Kh:qh;rg(r,y,0,b?.52:.18,b?.52:.18),r.userData.body.rotation.x=b?.065:0,m.forEach(({bush:t,leaves:n,rim:r},i)=>{let a=e.relieved>=(i+1)/3,o=e.patch===i&&!a;t.rotation.z=o?y*.41:0,r.visible=o,n.forEach(e=>{e.material.color.setHex(a?qh:o?Kh:4686915),e.material.emissiveIntensity=o?.65:a?.14:0})}),h.position.x=e.x,h.visible=e.phase===`relieve`,h.material.color.setHex(e.aligned?qh:Jh);for(let e=0;e<28;e++)v.position.set(3.2*Math.sin(e*12.3)+.12*Math.cos(y*.8+e),.43+Math.cos(e*15)*.71+.65+.12*Math.sin(y+e),-.56+Math.cos(e*7)*.98),v.scale.setScalar(.6+.42*Math.sin(y*1.52+e)),v.updateMatrix(),g.setMatrixAt(e,v.matrix);if(g.instanceMatrix.needsUpdate=!0,p.scale.x=.43+e.x,r.rotation.y=2.58-.38*e.x,p.visible=_.visible=b,b){for(let t=0;t<24;t++){let n=(y*2.7+t*.618)%1;t<11?(f.getPoint(n,v.position),v.position.x=v.position.x*p.scale.x-.43):v.position.set(e.x+.13*Math.cos(t*1.35)*n,.51+.55*n-.78*n*n,-.19+.23*n*Math.abs(Math.sin(t))),v.scale.setScalar(t<11?1.12:1-n*.65),v.updateMatrix(),_.setMatrixAt(t,v.matrix)}_.instanceMatrix.needsUpdate=!0}i.forEach((e,r)=>{let i=r===0?-1:1,s=x===r?S:0,c=y*1.4+r*2.38;e.position.set(i*(1.9+.3*Math.sin(c)-.22*s),0,-1.53),e.rotation.y=kt.lerp(i*(1.42+.26*Math.cos(c)),Math.atan2(-.56-e.position.x,2.26),s),rg(e,y,t?0:.48*(1-s),r===0?1.1+.44*s:0,r===1?1.1+.44*s:0),n[r].copy(e.position),n[r].y=1.79;let l=e.userData.arms[r],u=a[r];u.parent.position.set(0,-.592,.064).applyEuler(l.rotation).add(l.position),u.material.emissive.setHex(x===r?C:Kh),u.parent.rotation.x=.35,x===r&&u.getWorldPosition(o)}),l.color.setHex(C),l.position.copy(o);let w=l.target.position;w.set(kt.lerp((x?1:-1)*3.05,-.56,S),.025,.73),d.position.copy(w),d.material.color.setHex(C),u.material.color.setHex(C),u.material.opacity=.065+.16*S,s.subVectors(o,w),u.position.copy(w).addScaledVector(s,.5),u.scale.y=s.length(),u.quaternion.setFromUnitVectors(c,s.normalize()),l.visible=u.visible=d.visible=e.phase===`relieve`||e.caught}}var dg=B,fg=new dg(0,1,0),pg=Am.masl.skin,mg=Am.masl.shirt,hg=new U(pg).lerp(new U(16768964),.48).getHex();function gg(e,t,n,r){let i=Q(e,new qi(r,n,1,18),t,0,0,0),a=new dg;return(e,t)=>{a.subVectors(t,e),i.position.copy(e).addScaledVector(a,.5),i.scale.y=a.length(),i.quaternion.setFromUnitVectors(fg,a.normalize())}}function _g(e,t){let n=new H;e.add(n);let r=Q(n,new _o(1,24,16),pg,.153,-.044,-.035);r.scale.set(.108,.151,.117),r.rotation.z=-.42,Q(n,new _o(1,18,12),pg,.218,-.122,-.074).scale.set(.088,.09,.089);function i(e,t,r=!1){let i=e.map(([e,t,n])=>new dg(e,t,n)),a=new oa(i),o=i[i.length-1];Q(n,new yo(a,19,t,12,!1),pg,0,0,0),Q(n,new _o(t,16,10),pg,o.x,o.y,o.z);let s=Q(n,new _o(1,14,9),hg,o.x+.009,o.y+.002,o.z+t*.986);s.scale.set(t*.76,t*.56,t*.15),s.rotation.z=r?-.18:.07,s.rotation.y=-.09;for(let e of[.4,.68]){let r=a.getPoint(e),i=Q(n,new _o(1,8,7),new U(pg).multiplyScalar(.69).getHex(),r.x,r.y,r.z);i.scale.set(.0016,t*.42,.001),i.position.z+=t*.98}}i([[.18,-.03,.024],[.137,.042,.063],[.095,.084,.093],[.041,.095,.102]],.044,!0),i([[.195,.017,-.011],[.157,.015,.062],[.103,-.026,.108],[.031,-.04,.107]],.034),i([[.22,-.029,-.014],[.178,-.049,.069],[.113,-.092,.106],[.029,-.105,.109]],.033),i([[.235,-.077,-.029],[.184,-.108,.049],[.112,-.149,.092],[.03,-.163,.095]],.03),i([[.236,-.126,-.047],[.184,-.164,.02],[.113,-.2,.063],[.039,-.212,.077]],.026);for(let e of n.children)e.userData.rigid=!0;return Qd(n,!0),n.scale.x=t,n}function vg(e){let t=new mo(1,1),n=Array.from({length:24},()=>{let n=new Oo({transparent:!0,depthWrite:!1,uniforms:{density:{value:0}},vertexShader:`varying vec2 p;
        void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float density; varying vec2 p;
        void main(){
          float a=max(0.,1.-dot(p,p));
          gl_FragColor=vec4(.87,.94,1.,density*a*a);
          #include <colorspace_fragment>
        }`}),r=new W(t,n);return e.add(r),r});return(e,t,r)=>{for(let i=0;i<n.length;i++){let a=n[i],o=i<12,s=(e*(o?.47:1.04)+i/12)%1,c=o?.045+.141*s:.08+s*(.24+.4*r);o?a.position.set(.298+s*.069+.072*Math.sin(11*s-e*2.15)*Math.sin(s*2.4),-.181+.59*s,.422+.046*s):a.position.set(Math.sin(7*s+e*2)*s*(.049+r*.26),.023+.06*s+.19*r*s,.15+.66*s),a.scale.set(c,c*(o?1.86:1.38),1),a.material.uniforms.density.value=(o?.35*(1-.68*t):.18*t+.32*r)*Math.sin(Math.PI*s),a.visible=a.material.uniforms.density.value>.003}}}function yg(e,t){let n=ng(e,`masl`,0,0);n.scale.setScalar(.9);for(let e of n.userData.arms)e.visible=!1;let r=new H;e.add(r),Q(r,new _o(1,28,16),6108455,0,.026,-.036).scale.set(.13,.118,.053),Q(r,new _o(1,24,14),2299672,0,.026,-.003).scale.set(.104,.086,.036),Q(r,new _o(1,20,12),9656373,0,-.116,-.021).scale.set(.145,.116,.066);let i=[-1,1].map(t=>{let n=new dg(t*.27,1.36,0),i=new dg(t*.397,1.075,.26),a=new dg;Q(e,new _o(.111,16,12),mg,n.x,n.y,n.z),gg(e,mg,.115,.095)(n,i),Q(e,new _o(.093,16,12),pg,i.x,i.y,i.z);let o=gg(e,pg,.091,.069),s=gg(e,t===1?qh:4341319,.088,.087),c=new dg,l=new dg;return _g(r,t),()=>{a.set(t*.218,-.122,-.074).add(r.position),o(i,a),s(c.lerpVectors(i,a,.56),l.lerpVectors(i,a,.73))}}),a=new H;r.add(a);let o=new dg(-.016,-.212,.053),s=new dg(.298,-.181,.422),c=s.clone().sub(o).normalize();a.position.copy(o),a.quaternion.setFromUnitVectors(fg,c);let l=s.distanceTo(o);Q(a,new qi(.026,.015,l,18),16774105,0,l*.5,0),Qh(a,12882267,.018,.064,0,.033,0),Qh(a,6832177,.027,.029,0,l-.027,0);let u=eg(Qh(a,16733219,.027,.019,0,l-.009,0)),d=Q(a,new fo(.025,1),7498083,0,l+.003,0);d.scale.y=.36;let f=new fs(16741929,.06,.37);f.position.copy(s),r.add(f);let p=vg(r),m=eg($h(r,Kh,.074,.003,0,.024,.153),.52),h=eg($h(r,Jh,.074,.0026,0,.024,.159),.42);m.rotation.x=h.rotation.x=0;let g=eg($h(e,16777215,.052,.004,0,0,.78));g.rotation.x=0;let _=new fs(16772556,1.1,3);return _.position.set(.72,2.13,1.5),e.add(_),e=>{let a=t?0:e.clock;cf(n,a);let o=e.phase===`draw`&&e.held,s=e.phase===`feedback`,c=o&&e.aligned?1:s&&e.hit?Math.max(0,1-e.elapsed*3):0,l=s&&!e.hit?Math.sin(Math.PI*Math.min(1,e.elapsed)):0,d=t||e.phase===`draw`?0:.008*Math.sin(1.63*a);r.position.set(e.holeX,1.408+d-.06*l+e.holeY,.613+(t?0:.026*c));for(let e of i)e();n.userData.body.rotation.x=!t&&s&&e.hit?.048*Math.sin(Math.min(1,e.elapsed*1.5)*Math.PI):0,u.material.emissiveIntensity=1+c*3,f.intensity=.025+c*.14,p(a,c,t?0:l),m.visible=h.visible=g.visible=e.phase===`draw`,g.position.set(e.x,1.432+e.y,.81),h.scale.setScalar(1.08+.08*Math.sin(4*a));let _=e.aligned?qh:e.held?Yh:Jh;g.material.color.setHex(_),g.material.emissive.setHex(_),h.material.color.setHex(_),h.material.emissive.setHex(_)}}var bg=kt.lerp,xg=e=>kt.clamp(e,0,1),Sg=[16742745,5491385,16104775];function Cg(e){let t=new Ai(new _o(.011,8,6),new si({color:Jh}),24),n=new $t;return t.frustumCulled=!1,e.add(t),(e,r,i)=>{if(t.visible=e,e){t.material.color.setHex(r?6356961:16774335);for(let e=0;e<24;e++){let r=i((e+1)/24);t.setMatrixAt(e,n.makeTranslation(r.x,r.y,r.z))}t.instanceMatrix.needsUpdate=!0}}}var wg=class{id;reduced;scene=new Ln;camera=new cs(42,1,.05,95);time;paint;headPositions=[new B,new B];screenPoint=new B;sparks=new Ai(new po(.034),new si({color:16777215}),32);transform=new Dn;focal=new B;eye=new B;aspect=0;racing=!1;span=3;fov=40;constructor(e,t,n){this.id=e,this.reduced=n,this.time=sg(this.scene,e,t),this.scene.add(this.sparks),this.sparks.frustumCulled=!1;for(let e=0;e<32;e++)this.sparks.setColorAt(e,new U([Jh,Kh,qh,Yh][e%4]));let r=new H;this.scene.add(r),this.paint=this[e](r)}frame(e,t,n,r){this.eye.copy(e),this.camera.position.copy(e),this.camera.lookAt(t),this.focal.copy(t),this.span=r,this.fov=n}verticalShift(e,t){switch(this.id){case`beerPong`:return e<.9?-.025:-.012;case`flipCup`:return e<.9?.018:.049;case`ronnyBattle`:return-.09;case`maslHole`:return e<.8?-.14:-.082;case`hedge`:return-.006;case`flunkyball`:if(!t)return-.065}return e>1.8?.136:.105}draw(e,t,n){let r=e.id===`flunkyball`&&e.hit&&e.phase!==`flight`;if(this.aspect!==n||this.racing!==r){this.racing=r,this.aspect=n;let e=this.camera,t=r?Math.hypot(5.8,5.15):this.eye.distanceTo(this.focal),i=2*Math.atan((r?4.27:this.span)/(2*t*n))*180/Math.PI;e.fov=Math.max((r?38:this.fov)+(n>1.8?4:0),i),e.aspect=n,e.updateProjectionMatrix(),e.projectionMatrix.elements[9]+=this.verticalShift(n,r),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}this.time.value=this.reduced?0:e.clock,this.sparks.visible=!1,this.paint(e),t.render(this.scene,this.camera)}screen(e,t,n){let r=this.screenPoint.set(e,t,n).project(this.camera);return{x:(1+r.x)/2,y:(1-r.y)/2}}placeTarget(e,t,n){let r=e.id===`flunkyball`,i=e.id===`flipCup`,{x:a,z:o}=r?{x:e.bottle,z:-1.085}:i?e.flipGoal:e.cup,s=r?.43:i?.8:1.055,c=r?.235:i?.215:.172,l=this.screen(a,s,o),u=this.screen(a+c,s,o),d=r?this.screen(a,.93,o):this.screen(a,s,o-c);if(t.style.left=100*l.x+`%`,t.style.top=100*l.y+`%`,t.style.width=200*(u.x-l.x)+`%`,t.style.height=200*(l.y-d.y)+`%`,!n.hidden){let t=r?this.screen(e.x,e.y,o):this.screen(e.impactX,s,e.y);n.style.left=100*t.x+`%`,n.style.top=100*t.y+`%`}}placeOrigin(e,t){let n=this.screen(e.flipStart,.94,.54),r=this.screen(e.flipStart+.197,.94,.54);t.style.left=100*n.x+`%`,t.style.top=100*n.y+`%`,t.style.width=200*(r.x-n.x)+`%`}flipPoint(e,t,n){let r=this.screen(e.flipStart,.94,.54);this.ray.setFromCamera(new z((r.x+t)*2-1,1-(r.y+n)*2),this.camera),this.plane.setComponents(0,1,0,-.8),this.ray.ray.intersectPlane(this.plane,this.world)&&e.aim(this.world.x,this.world.z)}placeLabels(e,t){for(let n=0;n<2;n++){let r=n===0?e:t,i=this.screenPoint.copy(this.headPositions[n]).project(this.camera);r.style.left=50+50*i.x+`%`,r.style.top=50-50*i.y+`%`}}burst(e,t,n,r){if(this.reduced||r<0||r>1)return;let i=this.transform;for(let a=0;a<32;a++){let o=a*2.39,s=(.54+a%7*.1)*r;i.position.set(e+Math.cos(o)*s,t+(.5+a%5*.19)*4*r*(1-r),n+Math.sin(o)*s),i.scale.set(1-r,2*(1-r),.54*(1-r)),i.rotation.set(a+r*7,o,r*11),i.updateMatrix(),this.sparks.setMatrixAt(a,i.matrix)}this.sparks.instanceMatrix.needsUpdate=!0,this.sparks.visible=!0}ray=new Ns;plane=new Pi;world=new B;point(e,t,n){this.ray.setFromCamera(new z(t*2-1,1-n*2),this.camera);let r=this.world;if(e.id===`beerPong`){this.plane.setComponents(0,1,0,-1.055),this.ray.ray.intersectPlane(this.plane,r)&&e.aim(r.x,r.z);return}let i=e.phase===`sprint`||e.phase===`race`,a=e.id===`hedge`?-.12:e.id===`maslHole`?.78:i?-1.91+xg(e.elapsed/6)*4.37:-1.085;this.plane.setComponents(0,0,1,-a),this.ray.ray.intersectPlane(this.plane,r)&&(e.id===`maslHole`?e.aim(r.x,r.y-1.432):e.aim(r.x,r.y))}beerPong(e){this.frame(new B(0,3.8,2.52),new B(0,1.055,.02),49,2.24),ag(e,1.68,2.82,.77);let t=bm.map(({x:t,z:n},r)=>{let i=ig(e,Yh);i.position.set(t,.9125,n),$h(e,Jh,.171,.005,t,.778,n);let a=eg($h(e,Kh,.17,.011,t,1.057,n),1.2),o=Qh(i,14584632,.122,.009,0,.041,0);return o.material.roughness=.15,{m:i,halo:a,i:r}}),n=[ng(e,`andre`,-1.015,-1.69),ng(e,`jule`,1.015,-1.69)];for(let t of[-1,1])Zh(e,Kh,.02,.006,.42,.68*t,.772,.95),Zh(e,Kh,.02,.006,.15,.61*t,.772,.95);let r=Q(e,new _o(.047,24,16),16765519,0,1,0);r.material.roughness=.22;let i=tg(e,.066,0,.779,0),a=eg($h(e,Jh,.058,.009,0,1.071,0)),o=$h(e,qh,.09,.009,0,.782,0),s=Cg(e),c=new H;e.add(c),Qh(e,Jh,.013,.51,.813,1.025,.04),c.position.set(.813,1.22,.04);let l=Q(c,new Ji(.062,.231,3),Yh,0,0,0);l.rotation.z=-Math.PI/2;let u=(e,t)=>{let n=gm(.5+e.impactX/.66,.5-(e.y+.84)/.66,t*.74);if(n.x-=e.drift*t*(1-t),e.bank){let e=t<.42?t/.42:(t-.42)/.58;n.y=t<.42?bg(1.22,.817,e)+.55*e*(1-e):bg(.817,1.055,e)+1.55*e*(1-e)}return n};return e=>{let d=e.phase===`aim`||e.phase===`ready`,f=e.phase===`flight`?e.elapsed:d?0:1.16,p=e.wind||.01;l.position.x=.115*Math.sign(p),l.rotation.z=p>0?-Math.PI/2:Math.PI/2,c.rotation.y=this.reduced?0:Math.sin(e.clock*6)*.25,c.rotation.z=e.wind===0?-1.39:0;for(let n of t){let t=e.cups.indexOf(n.i),r=t===e.stage,i=t>=0&&(t<e.stage&&e.scores[t]>=58||r&&e.hit&&f>.74);n.halo.visible=r&&!i,n.m.children[0].material.color.setHex(i?qh:r?Kh:Yh),n.m.position.y=.9125,i&&r&&(n.m.position.y+=.05*Math.sin(Math.PI*xg((f-.74)*4)))}let m=u(e,xg(f/.74));if(f>.74){let t=f-.74;if(e.hit)m.y=Math.max(.992,m.y-4*t);else{let n=Math.max(0,t-.056);m.y=Math.max(.818,1.055-4.1*t,.818+1.57*n-4.905*n*n),m.x+=Math.sign(e.impactX-e.cup.x||.01)*t*.36,m.z+=t*.8}}r.position.set(m.x,m.y,m.z),i.position.set(m.x,.78,m.z),i.visible=!e.hit||f<.74,a.visible=d&&e.touched,a.position.set(e.impactX,1.077,e.y),a.material.color.setHex(e.aligned?qh:Jh),a.material.emissive.setHex(e.aligned?qh:Jh),o.visible=d&&e.bank;let h=u(e,.42);o.position.set(h.x,.782,h.z),s(d&&e.touched,e.aligned,t=>u(e,t)),e.hit&&f>=.74&&this.burst(e.impactX,1.04,e.y,(f-.74)*1.7),n.forEach((t,n)=>{t.rotation.y=n?-.56:.56,rg(t,this.reduced?0:e.clock,0,e.hit?2.54:.16,e.hit?2.36:.44)})}}flipCup(e){this.frame(new B(0,3.72,2.6),new B(0,.84,0),46,2.35),ag(e,2.5,1.4,.79);let t=[0,1,2].map(t=>{let n=(t-1)*.62,r=ig(e,Sg[t]),i=xm[t],a=$h(e,Jh,.207,.012,i.x,.799,i.z);$h(e,Jh,.153,.003,i.x,.798,i.z);let o=tg(e,.15,n,.803,.495);for(let t of[-1,1]){let r=Zh(e,Jh,.012,.003,.198,n+t*.254,.792,.28);r.rotation.y=t*.12}return{m:r,x:n,mark:a,shadow:o}}),n=eg($h(e,Kh,.191,.012,0,.802,.54)),r=eg($h(e,Jh,.114,.009,0,.808,0)),i=Cg(e),a=[ng(e,`andre`,-1.005,-1.49),ng(e,`rene`,1.005,-1.49)];return e=>{let o=e.phase===`flip`||e.phase===`ready`,s=.39+.46*(.54-e.y);for(let[n,{m:r,x:i,mark:a,shadow:c}]of t.entries()){let t=n===e.stage,l=n<e.stage||t&&[`feedback`,`done`].includes(e.phase),u=l?1:t&&e.phase===`flight`?xg(e.elapsed/.82):0,d=t?e.hit:e.scores[n]>=58,f=4*u*(1-u),p=e.landings[n],m=p?.angle??0,h=bg(m,d?Math.PI*3:Math.PI*(m<Math.PI*3?2.5:3.5),kt.smoothstep(u,.86,1)),g=bg(.54,p?.z??.54,u);r.rotation.x=-h*u+(t&&o&&e.touched?(.54-e.y)*.24:0),r.rotation.z=Math.sin(Math.PI*u)*((p?.x??i)-i);let _=d&&u===1&&t&&e.phase===`flight`?.047*Math.abs(Math.sin((e.elapsed-.82)*18))*(1-xg((e.elapsed-.82)/.33)):0;r.position.set(bg(i,p?.x??i,u),.94+f*s+_,g),a.material.color.setHex(l?d?qh:Yh:t?Kh:Jh),a.material.emissive.setHex(t?10183202:0),c.position.set(r.position.x,.803,g),c.scale.setScalar(1-.55*f),t&&d&&e.phase===`flight`&&this.burst(r.position.x,1,g,(e.elapsed-.82)*2)}n.position.x=e.flipStart,n.visible=o,n.scale.setScalar(this.reduced?1:1+.07*Math.sin(e.clock*4)),r.visible=o&&e.touched,r.position.set(e.x,.81,e.y),r.material.color.setHex(e.aligned?qh:Jh),r.material.emissive.setHex(e.aligned?qh:Jh),i(r.visible,e.aligned,t=>({x:bg(e.flipStart,e.x,t),y:.94+4*t*(1-t)*s,z:bg(.54,e.y,t)})),a.forEach((t,n)=>{t.rotation.y=n?-.42:.42,rg(t,this.reduced?0:e.clock,0,e.hit?2.3:.36,e.hit?2.4:.24+n*.15)})}}flunkyball(e){this.frame(new B(0,2.65,5.48),new B(0,.55,.45),34,3.1);let t=new H;e.add(t),t.position.z=-1.24,Qh(t,2580551,.132,.52,0,.26,0),Q(t,new qi(.055,.132,.144,20),2580551,0,.586,0),Qh(t,2315577,.055,.23,0,.736,0),Qh(t,Kh,.064,.043,0,.848,0),Qh(t,Jh,.136,.21,0,.29,0),Qh(t,Yh,.138,.059,0,.294,0);let n=$h(e,Jh,.422,.024,0,.015,-1.24);for(let t of[-1,1]){Zh(e,Jh,.046,.015,4.87,t*1.63,.011,.43);for(let n of[-1.94,2.8])Q(e,new Ji(.15,.43,10),15954476,1.64*t,.211,n),Qh(e,Jh,.1,.057,1.64*t,.198,n)}let r=ng(e,`jule`,1,-1.91),i=Q(e,new _o(.135,24,16),15949106,0,.47,1.75);for(let e of[0,1,2])$h(i,Jh,.134,.009,0,0,0).rotation.set(e===0?0:Math.PI/2,0,e===2?Math.PI/2:0);let a=tg(e,.12,0,.015,0),o=eg($h(e,Kh,.184,.023,0,.4,-1.09));o.rotation.x=0;let s=Cg(e),c=new H;e.add(c);let l=Tm.map((e,t)=>{let n=new H;c.add(n),n.position.z=-1.91+e*4.37;let r=eg(Zh(n,Kh,.94,.03,.19,0,.025,0),.35),i=[-1,1].map(e=>{let r=new H;n.add(r),Zh(r,t===1?163474:13584436,.69,.32,.41,0,.18,0),Zh(r,Jh,.726,.078,.445,0,.362,0),Zh(r,Xh,.228,.045,.02,0,.29,.218);for(let e of[-.21,.21])Zh(r,Jh,.036,.105,.025,e,.283,.218);return r});for(let e of[-.38,.38]){let t=Zh(r,Xh,.03,.008,.127,e,.017,0);t.rotation.y=e<0?.35:-.35}return{gate:r,blockers:i,shards:Array.from({length:7},()=>Zh(n,12053750,.072,.077,.068,0,0,0))}});for(let e=0;e<14;e++)for(let t=0;t<2;t++)Zh(c,(e+t)%2?Xh:Jh,.23,.015,.11,(e-6.5)*.23,.019,2.51+t*.11);let u=eg($h(c,qh,.29,.032,0,.04,0)),d=new Ai(new fo(.04,0),new Ao({color:16770728}),18),f=new Dn;return d.frustumCulled=!1,c.add(d),e=>{let p=e.phase===`flight`,m=e.phase===`ready`||e.phase===`aim`,h=!p&&!m&&e.hit;c.visible=h,t.visible=n.visible=!h,t.position.x=n.position.x=e.bottle;let g=m?0:p?xg(e.elapsed/.68):1;o.visible=m&&e.touched,o.position.set(e.x,e.y,-1.085),o.material.emissive.setHex(e.aligned?qh:Kh),o.material.color.setHex(e.aligned?qh:Kh);let _=p?Math.max(0,e.elapsed-.68):0,v=t=>({x:e.x*t,y:bg(.66,e.y,t)+2.27*t*(1-t),z:bg(2.16,-1.085,t)});s(m&&e.touched,e.aligned,v);let y=v(g);i.visible=p||m,i.position.set(y.x,Math.max(.135,y.y-4*_*_),y.z-_*2),i.rotation.x=-g*8,a.visible=i.visible,a.position.set(i.position.x,.014,i.position.z),t.rotation.x=e.hit?-Math.PI*.49*(p?xg((e.elapsed-.68)*4):1):0,t.position.y=.129*Math.abs(Math.sin(t.rotation.x)),e.hit&&p&&this.burst(e.bottle,.13,-1.24,(e.elapsed-.68)*1.85);let b=e.phase===`sprint`?xg(e.elapsed/6):e.phase===`done`&&h?1:0,x=this.camera;if(h?(x.position.set(0,5.8,5.91),x.lookAt(0,0,.76)):(x.position.copy(this.eye),x.lookAt(this.focal)),r.position.z=-1.91+b*4.37,r.position.x=h?e.runner:e.bottle>0?-1.03:1.03,r.rotation.y=h?xg(e.lane-e.runner+.5)-.5:0,rg(r,this.reduced?0:e.clock,+(e.phase===`sprint`),b===1?2.45:.08,b===1?2.5:.12),h&&(u.position.set(e.lane,.055,r.position.z+.25),u.visible=b<1,r.userData.body.rotation.z=0,l.forEach(({gate:t,blockers:n,shards:i},a)=>{t.position.x=e.gates[a];let o=e.passed[a]===void 0?Kh:e.passed[a]?qh:Yh;t.material.color.setHex(o),t.material.emissive.setHex(o);let s=[-.95,0,.95].filter(t=>t!==e.gates[a]),c=e.passed[a]===!1,l=Math.abs(e.crossings[a]-s[0])<Math.abs(e.crossings[a]-s[1])?0:1,u=xg(Math.max(0,(b-Tm[a])*6)/.55);n.forEach((e,t)=>{let n=c&&t===l?1-(1-u)**3:0;e.position.set(s[t]+(t===0?-1:1)*.34*n,.15*n,.45*n),e.rotation.set(n*1.72,n*.48,0)}),c&&u<1&&(r.userData.body.rotation.z=Math.sin(u*Math.PI)*.34),i.forEach((e,t)=>{e.visible=c&&u<1&&!this.reduced,e.visible&&(e.position.set(s[l]+Math.cos(t*2.39)*u*.67,.35+3.6*u*(1-u),.14+u*.49*Math.sin(t)),e.rotation.set(u*9,t,5*u),e.scale.setScalar(1-u))})}),d.visible=!this.reduced&&e.phase===`sprint`,d.visible)){for(let t=0;t<18;t++){let n=(e.elapsed*2+t/18)%1;f.position.set(e.runner+Math.sin(t*37)*(.13+.16*n),.03+.49*n*(1-n),r.position.z-.53*n),f.scale.setScalar(1-n),f.updateMatrix(),d.setMatrixAt(t,f.matrix)}d.instanceMatrix.needsUpdate=!0}}}hedge(e){return this.frame(new B(0,2.14,5.36),new B(0,.84,0),37,4.65),ug(e,this.reduced,this.headPositions)}maslHole(e){return this.frame(new B(0,1.5,2.62),new B(0,1.41,0),38,1.87),yg(e,this.reduced)}ronnyBattle(e){this.frame(new B(0,1.38,2.84),new B(0,1.08,0),37,1.72);let t=ng(e,`ronny`,0,-.17);t.scale.setScalar(.87);let n=[ng(e,`manni`,-.97,-1.71),ng(e,`susi`,.97,-1.71)],r=[-1,1].map(t=>{let n=t===-1?4254428:16740426,r=new H;return e.add(r),r.position.set(1.14*t,0,.03),Qh(r,Xh,.135,.21,0,.11,0),Qh(r,Xh,.041,1.66,0,.84,0),Array.from({length:10},(e,t)=>eg(Zh(r,n,.165,.099,.085,0,.31+.131*t,0),.18))}),i=new fs(16727332,1.8,3);i.position.set(0,1.26,-.79),e.add(i);let a=new H;e.add(a),Qh(a,Xh,.165,.07,0,.064,.39),Qh(a,10841921,.024,1.05,0,.54,.39);let o=Q(a,new Gi(.048,.15,4,10),Xh,0,1.119,.35);o.rotation.x=1.3,Q(a,new _o(.073,12,8),6977921,0,1.154,.248),$h(a,Kh,.06,.008,0,1.132,.307).rotation.x=.26,a.position.x=-.19;let s=Array.from({length:24},(t,n)=>{let r=n/24*Math.PI*2;return eg(Qh(e,n%2?Kh:Jh,.037,.04,Math.cos(r)*1.24,.052,Math.sin(r)*1.24-.11))}),c=new fs(Jh,1,4);c.position.set(0,1.14,1.1),e.add(c);let l=Qh(e,9715011,1.35,.038,0,.021,-.11);return $h(e,Kh,1.245,.02,0,.042,-.11),l.receiveShadow=!0,e=>{let a=e.phase===`feedback`||e.phase===`done`,o=a&&(e.phase===`done`?e.score>=58:e.hit),l=this.reduced?0:e.clock,u=e.duel.enemy/100;s.forEach((e,t)=>e.material.emissiveIntensity=.33+.52*(1+Math.cos(t*.785-l*4))),r.forEach((t,n)=>t.forEach((t,r)=>{let i=r*10<(n?e.duel.enemy:e.duel.player);t.material.emissiveIntensity=i?1.45:.016,t.material.color.setHex(i?n?Yh:qh:n?7420728:3041382)})),c.color.setHex(a?o?4849629:16742226:Jh),i.intensity=1+u*2;let d=Math.sin(l*4+e.duel.topic);t.rotation.y=.23*Math.sin(l*1.6),t.userData.body.rotation.z=o?d*.048:.016*d,t.position.y=o?.085*Math.abs(d):0,rg(t,l,0,o?2.45:.78+.63*d,o?2.37:1.04-.67*d),n.forEach((e,t)=>{e.rotation.y=t?-.66:.66,rg(e,l,0,o?2.47:.29,o?2.21:.14)}),o&&e.phase===`feedback`&&this.burst(0,.83,.5,e.elapsed)}}dispose(){let e=new Set,t=new Set;this.scene.traverse(n=>{if(n instanceof W){e.add(n.geometry);for(let e of Array.isArray(n.material)?n.material:[n.material])t.add(e);n instanceof Ai&&n.dispose()}n instanceof Yo&&`shadow`in n&&n.shadow?.dispose()}),e.forEach(e=>e.dispose()),t.forEach(e=>e.dispose()),this.scene.clear()}},Tg=[`KeyA`,`ArrowLeft`,`KeyD`,`ArrowRight`,`KeyW`,`ArrowUp`,`KeyS`,`ArrowDown`],Eg=[`Space`,`Enter`,`KeyE`],Dg=class{surface;action;current;arena;refresh;gesture=null;keys=new Set;repeat=0;suppressClick=!1;constructor(e,t,n,r,i){this.surface=e,this.action=t,this.current=n,this.arena=r,this.refresh=i,e.addEventListener(`pointerdown`,r=>{this.suppressClick=!1;let i=n();if(!i||r.button!==0||this.gesture||!r.isPrimary)return;let a=i.phase===`draw`||i.phase===`relieve`,o=r.target===t;if(o&&!a||!o&&r.target!==e||!a&&![`aim`,`flip`,`race`,`sprint`].includes(i.phase))return;this.suppressClick=!0;let s=e.getBoundingClientRect(),c=s.top+s.height*(s.width<s.height*.8?.43:.459),l=0,u=i.phase===`draw`&&r.clientY>c+.12*this.unit?r.clientY-c:0;if(i.phase===`aim`){let t=e.querySelector(`#arc-target`),n=t.getBoundingClientRect(),i=r.clientX-n.left-n.width/2,a=r.clientY-n.top-n.height/2,o=t.firstElementChild.getBoundingClientRect(),s=r.clientX>=o.left&&r.clientX<=o.right&&r.clientY>=o.top&&r.clientY<n.top;!t.hidden&&(s||Math.hypot(i/Math.max(22,n.width/2),a/Math.max(22,n.height/2))<=1)&&(l=i,u=a)}if(this.gesture={id:r.pointerId,x:r.clientX,y:r.clientY,flip:i.phase===`flip`,offsetX:l,offsetY:u},this.gesture.flip){let t=e.querySelector(`#arc-origin`),n=t.getBoundingClientRect();!t.hidden&&r.clientX>=n.left-6&&r.clientX<=n.right+6&&r.clientY>=n.top-6&&r.clientY<=n.bottom+28&&(this.gesture.x=n.left+n.width/2,this.gesture.y=n.top+n.height/2)}e.setPointerCapture(r.pointerId),!o&&!this.gesture.flip&&this.point(i,r),a&&i.press(),this.refresh()},!0);let a=null;t.addEventListener(`pointerdown`,e=>{let r=n()?.phase;e.isPrimary&&e.pointerType===`touch`&&(r===`aim`||r===`flip`)&&!t.disabled&&(a=e.pointerId)}),t.addEventListener(`pointercancel`,()=>{a=null}),t.addEventListener(`pointerup`,e=>{e.pointerId===a&&(a=null,!(document.elementFromPoint(e.clientX,e.clientY)!==t||t.disabled)&&(this.suppressClick=!0,t.click()))}),e.addEventListener(`pointermove`,e=>{let t=n(),r=this.gesture;!t||!r||r.id!==e.pointerId||(this.point(t,e),this.refresh())}),e.addEventListener(`pointerup`,e=>{let t=n(),r=this.gesture;!r||e.pointerId!==r.id||(this.gesture=null,t&&(r.flip&&t.phase===`flip`&&r.y-e.clientY>this.unit*.06&&(this.gesture=r,this.point(t,e),this.gesture=null,t.press()),t.release(),this.refresh()))});let o=e=>{e.pointerId===this.gesture?.id&&(this.reset(),this.refresh())};e.addEventListener(`pointercancel`,o),e.addEventListener(`lostpointercapture`,o),e.addEventListener(`click`,e=>{!this.suppressClick||!e.detail||(this.suppressClick=!1,e.stopPropagation(),e.preventDefault())},!0)}get unit(){return Math.min(this.surface.clientWidth,this.surface.clientHeight)}point(e,t){let n=this.gesture;if(n.flip){this.arena()?.flipPoint(e,(t.clientX-n.x)/this.surface.clientWidth,(t.clientY-n.y)/this.surface.clientHeight);return}let r=this.surface.getBoundingClientRect();this.arena()?.point(e,(t.clientX-n.offsetX-r.left)/r.width,(t.clientY-n.offsetY-r.top)/r.height)}reset(){this.keys.clear(),this.repeat=0,this.current()?.cancelHold();let e=this.gesture?.id;this.gesture=null,e!==void 0&&this.surface.hasPointerCapture(e)&&this.surface.releasePointerCapture(e)}move(e,t){let n=e=>Number(this.keys.has(Tg[e])||this.keys.has(Tg[e+1]));e.nudge((n(2)-n(0))*t,(n(4)-n(6))*t)}tick(e){let t=this.current();!t||!this.keys.size||(this.repeat+=e,this.repeat>.14&&this.move(t,e*22))}key(e,t,n,r,i,a){let o=this.current();if(e.metaKey||e.altKey||e.ctrlKey)return;let s=e.code;if([...Eg,...Tg,`KeyP`,`KeyR`,`KeyB`,`Digit1`,`Digit2`,`Digit3`].includes(s)&&!(s===`Enter`&&e.target instanceof HTMLButtonElement&&e.target!==this.action&&this.surface.contains(e.target))&&(e.stopImmediatePropagation(),e.preventDefault(),!e.repeat)){if(t&&s===`KeyP`){r(!n);return}if(n){t&&Eg.includes(s)&&r(!1);return}o&&(Tg.includes(s)?t?(this.keys.add(s),this.repeat=0,this.move(o,1)):this.keys.delete(s):t&&s===`KeyB`?o.toggleBank():t&&s===`KeyR`&&o.phase===`done`?a():Eg.includes(s)?t?i():o.release():t&&o.phase===`answer`&&s.startsWith(`Digit`)&&i(Number(s.slice(-1))-1),this.refresh())}}},Og={flipCup:`<path d="M17 25h23l-3 23H21z M15 25h27 M22 39h14 M11 20a18 18 0 0 1 32-6l3 5 M47 10l-1 9-9-2"/>`,beerPong:`<path d="M8 28h19l-2 20H11z M32 28h18l-3 20H35z M6 28h23m1 0h22 M19 22l1-7h17l2 7"/><circle cx="45" cy="8" r="5"/>`,flunkyball:`<circle cx="17" cy="36" r="12"/><path d="M7 30q12 2 14 17M16 24q-2 9 13 13 M35 47h13V24l-4-7V8h-6v9l-4 7v7 M36 9h10m-9 19h11m-11 9h11"/>`,hedge:`<path d="M23 45H11a8 8 0 0 1-3-15 10 10 0 0 1 11-14c3-12 21-10 21 3a10 10 0 0 1 9 15 M19 45V28m0 8-6-5m6 8 6-7 M39 26c-4 6-9 12-9 16a9 9 0 0 0 18 0c0-4-5-10-9-16Z"/>`,maslHole:`<path d="m7 39 33-14 4 9-35 9z M35 28l3 8 M44 24l4 9 M43 19c-10-6 10-8-1-15 M35 21c-9-5 5-7-2-12"/>`,ronnyBattle:`<path d="M6 9h43v27H28L15 47V36H6z M16 20h22M16 27h13"/>`},kg=e=>`<svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`+Og[e]+`</svg>`,Ag=`tales-adria-3d-training-v1`,jg=Object.keys(ym),Mg=e=>e*100+`%`,Ng=class{modal;root;gallery;play;action;choices;replay;labels;round=null;arena=null;onScore=null;tournament=!1;resultText=``;best=0;recordImproved=!1;saved=!1;previous=0;lastDraw=0;lastSize=0;input;records={};practice={};lastLayout=``;focusBack=null;paused=!1;constructor(e,t){this.modal=t,this.root=e,e.innerHTML=`
      <article class="arc-gallery" hidden>
        <div class="arc-caption">BLAUE ADRIA &nbsp; / &nbsp; TRAINING</div>
        <h2>Minispiele</h2>
        <p>Wähle eine Station. Trainingsrekorde zählen getrennt von deiner Platzrunde.</p>
        <div class="arc-grid">
        ${jg.map((e,t)=>`<button data-station="${e}" type="button">${kg(e)}<span><small>0${t+1} · ${ym[e][1]}</small><b>${ym[e][0]}</b><em></em></span></button>`).join(``)}
        </div>
      </article>
      <section class="arc-play" hidden>
        <header class="arc-top">
          <div class="arc-name"><span id="arc-icon"></span><div><small id="arc-mode"></small><h2 id="activity-title"></h2></div></div>
          <div id="arc-progress"></div>
          <div class="arc-record"><small>BESTWERT</small><b id="arc-best"></b></div>
        </header>
        <div class="arc-guards" hidden><span id="arc-olli">Olli</span><span id="arc-gundula">Gundula</span></div>
        <div id="arc-target" hidden aria-hidden="true"><span id="arc-target-tag"></span></div>
        <div id="arc-origin" hidden aria-hidden="true"><span>Start</span></div>
        <div id="arc-landing" hidden aria-hidden="true"></div>
        <div class="arc-console">
          <div class="arc-message" aria-live="polite">
            <div id="arc-step" class="arc-caption"></div>
            <strong id="activity-result"></strong>
            <p id="activity-text"></p>
          </div>
          <div class="arc-controls">
            <div id="arc-track" class="timing-track" hidden><i id="arc-risk"></i></div>
            <div class="arc-row">
              <button id="arc-retry" type="button" hidden>Noch mal</button>
              <button id="activity-action" type="button"></button>
              ${[1,2,3].map(e=>`<button class="arc-choice" id="arc-key-${e}" type="button" hidden></button>`).join(``)}
            </div>
          </div>
        </div>
      </section>
      <button id="arc-pause" type="button" aria-label="Minispiel pausieren" hidden>Ⅱ</button>
      <button id="activity-close" type="button" aria-label="Zurück">×</button>`,this.gallery=e.querySelector(`.arc-gallery`),this.play=e.querySelector(`.arc-play`),this.action=e.querySelector(`#activity-action`),this.replay=e.querySelector(`#arc-retry`),this.choices=Array.from(e.querySelectorAll(`.arc-choice`)),this.labels=Object.fromEntries(Array.from(e.querySelectorAll(`[id]`)).map(e=>[e.id,e]));try{let e=JSON.parse(localStorage.getItem(Ag)??`{}`);for(let t of jg)Number.isFinite(e?.[t])&&(this.practice[t]=Math.max(0,Math.min(100,Math.round(e[t]))))}catch{}this.gallery.querySelectorAll(`[data-station]`).forEach(e=>{let t=e.dataset.station;e.addEventListener(`click`,()=>this.open(t,this.practice[t]??0,null))}),this.labels[`activity-close`].addEventListener(`click`,()=>this.close()),this.labels[`arc-pause`].addEventListener(`click`,()=>this.pause(!this.paused)),this.input=new Dg(this.play,this.action,()=>this.paused?null:this.round,()=>this.arena,()=>this.sync()),this.replay.addEventListener(`click`,()=>{this.round?.phase===`aim`?(this.round.toggleBank(),this.sync()):this.restart()}),this.action.addEventListener(`click`,()=>this.press()),this.choices.forEach((e,t)=>e.addEventListener(`click`,()=>this.press(t))),window.addEventListener(`keydown`,e=>this.keyboard(e,!0)),window.addEventListener(`keyup`,e=>this.keyboard(e,!1)),document.addEventListener(`visibilitychange`,()=>{document.hidden&&this.pause(!0)}),window.addEventListener(`blur`,()=>this.pause(!0))}get openNow(){return!this.root.hidden}get state(){let e=this.round;return e?{id:e.id,phase:e.phase,stage:e.stage,held:e.held,x:e.x,y:e.y,aligned:e.aligned,bank:e.bank,beam:e.beam,relieved:e.relieved,guard:e.guard,caught:e.caught,drawn:e.drawn,cough:e.cough,impactX:e.impactX,drift:e.drift,cup:e.cup,flipGoal:e.flipGoal,bottle:e.bottle,runner:e.runner,lane:e.lane,gates:e.gates,passed:e.passed,spot:e.spot,holeX:e.holeX,holeY:e.holeY,topic:e.duel.topic,options:e.duel.options,score:e.score,scores:e.scores,paused:this.paused}:null}training(e){this.focusBack=e,this.root.hidden=!1,this.modal(!0),this.gallery.hidden=!1,this.play.hidden=!0,this.gallery.querySelectorAll(`[data-station]`).forEach(e=>{let t=e.dataset.station,n=this.practice[t],r=this.records[t]?.best;e.querySelector(`em`).textContent=(n===void 0?`Training  –`:`Training  `+n+` / 100`)+`    ·    Platz  `+(r??`–`),e.dataset.won=String((n??0)>=58)}),this.gallery.querySelector(`button`)?.focus({preventScroll:!0})}open(e,t,n,r=!1){this.tournament=r,this.resultText=``,this.labels[`arc-best`].parentElement.hidden=r,this.onScore=n,this.best=t,this.root.hidden=!1,this.gallery.hidden=!0,this.play.hidden=!1,this.root.dataset.game=e,this.modal(!0),this.labels[`arc-olli`].parentElement.hidden=e!==`hedge`,this.labels[`arc-icon`].innerHTML=kg(e),this.labels[`arc-mode`].textContent=(r?`Olympiade`:n?`Platzrunde`:`Training`)+`  /  `+ym[e][1],this.labels[`activity-title`].textContent=ym[e][0],this.restart(e)}close(){if(!this.openNow)return;let e=this.round&&!this.onScore;if(this.arena?.dispose(),this.arena=null,this.round=null,this.input.reset(),this.onScore=null,this.paused=!1,this.labels[`arc-pause`].hidden=!0,e&&this.focusBack){this.training(this.focusBack);return}this.root.hidden=!0,this.modal(!1),this.focusBack?.focus({preventScroll:!0}),this.focusBack=null}restart(e=this.round?.id){!arguments.length&&this.onScore&&this.saved||e&&(this.recordImproved=!1,this.round=new Dm(e),this.paused=this.saved=!1,this.input.reset(),this.previous=this.lastDraw=0,this.lastLayout=``,this.sync(),this.action.focus({preventScroll:!0}))}pause(e){let t=this.round;!t||t.phase===`done`||t.phase===`ready`||(this.input.reset(),this.paused=e,t.cancelHold(),this.previous=0,this.sync(),e&&this.action.focus())}press(e=-1){if(this.round){if(this.paused){this.pause(!1);return}if(this.round.phase===`done`){this.close();return}this.round.press(e),this.lastDraw=0,this.sync()}}keyboard(e,t){this.round&&this.input.key(e,t,this.paused,e=>this.pause(e),e=>this.press(e),()=>this.restart())}draw(e,t,n,r){let i=this.round;if(!i)return!1;this.arena||=new wg(i.id,t.shadowMap.enabled,r);let a=t.domElement.width+t.domElement.height*1e4;if(this.lastSize===a&&this.lastDraw>0&&(this.paused||i.phase===`done`&&this.saved||i.phase===`ready`&&e-this.lastDraw<50))return!0;this.lastSize=a,this.lastDraw=e;let o=this.previous?Math.max(0,Math.min(.1,(e-this.previous)*.001)):0;this.previous=e,this.paused||(this.input.tick(o),i.tick(o),this.sync()),this.arena.draw(i,t,n);let s=this.labels[`arc-target`];s.hidden||this.arena.placeTarget(i,s,this.labels[`arc-landing`]);let c=this.labels[`arc-origin`];return c.hidden||this.arena.placeOrigin(i,c),i.id===`hedge`&&this.arena.placeLabels(this.labels[`arc-olli`],this.labels[`arc-gundula`]),!0}sync(){let e=this.round;if(!e)return;if(e.phase===`done`&&!this.saved){this.saved=!0;let t=e.score;if(this.onScore)this.resultText=this.onScore(e)||``;else{this.practice[e.id]=Math.max(t,this.practice[e.id]??0);try{localStorage.setItem(Ag,JSON.stringify(this.practice))}catch{}}this.recordImproved=t>this.best,this.best=Math.max(this.best,t)}let t=e.phase,n=t===`done`,r=e.id===`ronnyBattle`,i=t===`relieve`||t===`draw`||t===`sprint`,a=t===`relieve`?e.relieved:t===`sprint`?e.elapsed/6:e.drawn;i&&(this.labels[`arc-track`].style.setProperty(`--amount`,Mg(a)),this.labels[`arc-risk`].style.width=Mg(Math.min(1,e.cough)));let o=this.labels[`arc-progress`];if(e.id===`hedge`||e.id===`flunkyball`&&[`race`,`sprint`,`done`].includes(t)){let t=e.id===`hedge`?`Entleert · `+Math.floor(100*e.relieved)+` %`:`Tore · `+e.passed.filter(Boolean).length+` / 3`;o.textContent!==t&&(o.textContent=t)}let s=[t,e.stage,e.correction,e.aligned,e.touched,e.beam,e.guard,e.patch,e.held,e.tries,this.paused,e.hit,e.bank,e.passed.length,e.id===`hedge`&&e.x<e.spot].join(`/`);if(this.lastLayout===s)return;this.lastLayout=s;let c=!this.paused&&(t===`aim`||t===`flip`||t===`ready`&&[`beerPong`,`flunkyball`,`flipCup`].includes(e.id));this.labels[`arc-target`].hidden=!c,this.labels[`arc-origin`].hidden=!c||e.id!==`flipCup`||e.touched,this.labels[`arc-target-tag`].textContent=e.aligned&&e.touched?`✓ Passt`:`Ziel`,this.labels[`arc-landing`].hidden=!c||!e.touched||e.aligned||t!==`aim`,this.root.dataset.phase=t,this.root.dataset.beam=e.beam,this.root.dataset.guard=e.guard,this.root.dataset.locked=String(e.aligned),this.root.dataset.medal=!n||e.score<58?``:e.score>=86?`gold`:e.score>=73?`silver`:`bronze`,this.root.dataset.paused=String(this.paused),this.labels[`arc-pause`].hidden=t===`ready`||n||this.paused,this.labels[`arc-track`].hidden=!i||this.paused,this.labels[`arc-risk`].hidden=t!==`draw`,this.labels[`arc-best`].textContent=this.best+` / 100`,r?o.innerHTML=`<span>Du <b>`+e.duel.player+`</b></span><i>Frust</i><span>Ronny <b>`+e.duel.enemy+`</b></span>`:e.id!==`hedge`&&!(e.id===`flunkyball`&&[`race`,`sprint`,`done`].includes(t))&&(o.innerHTML=[0,1,2].map(t=>{let n=e.id===`flunkyball`,r=n?e.tries>t:e.scores[t]!==void 0,i=n?e.hit&&e.tries===t+1:(e.scores[t]??0)>=58;return`<b class="`+(r?i?`won`:`miss`:(n?e.tries:e.stage)===t?`current`:``)+`">`+(r?i?`✓`:`×`:t+1)+`</b>`}).join(``));let l=``,u=``,d=``,f=``,p=``,m=matchMedia(`(pointer:coarse)`).matches;switch(t){case`ready`:l=r?`Drei Wortwechsel`:e.id===`hedge`?`Blase leeren · Ungesehen bleiben`:`Spielregeln · Ab 58 Punkten gewonnen`,u=ym[e.id][2],d=`Runde starten`;break;case`flip`:l=`Flip `+(e.stage+1)+` / 3 · `+(e.aligned?`Im Ring`:`Zielring treffen`),u=m?e.aligned?`Jetzt loslassen!`:`Wisch vom Becher zum Zielring. Wenn er grün wird, lass los.`:`Nach oben ziehen und loslassen. Oder mit Pfeiltasten zielen und mit Leertaste flippen.`,d=m?``:`Flippen`;break;case`aim`:e.id===`beerPong`?(l=`Wurf `+(e.stage+1)+` / 3 · `+(e.wind===0?`Windstill`:e.wind>0?`Seitenwind →`:`← Seitenwind`),e.bank&&(l+=` · Aufsetzer`)):l=`Flasche treffen · Versuch `+(e.tries+1)+` / 3`,d=`Werfen`,u=e.aligned?`Ziel erfasst. Jetzt werfen!`:e.correction||(m?`Tippe auf `:`Klicke auf `)+(e.id===`beerPong`?`den markierten Becher.`:`die markierte Flasche.`);break;case`flight`:l=e.id===`flipCup`?`In der Luft`:e.bank?`Aufsetzer`:`Wurf`;break;case`race`:l=`Treffer! · Slalom`,u=`Lenke Jule durch die drei goldenen Tore. `+(m?`Zieh nach links und rechts.`:`Zieh seitlich oder nutze A und D.`),d=`Loslaufen`;break;case`sprint`:l=`Slalom · `+(e.passed.length===3?`Zielgerade`:`Tor `+(e.passed.length+1)+` / 3`),f=e.passed.length===3?`Ins Ziel!`:e.gates[e.passed.length]<0?`← Links`:e.gates[e.passed.length]>0?`Rechts →`:`Mitte`,u=e.passed.at(-1)===!1?`Kühlbox erwischt! `+(m?`Seitlich ziehen.`:`A / D zum Lenken.`):m?`Zum Lenken seitlich ziehen.`:`A / D oder seitlich ziehen.`;break;case`relieve`:l=e.beam===`safe`?`Blätter `+(e.patch+1)+` / 3 · Beide schauen weg`:e.guard+(e.beam===`warn`?` dreht sich um`:` schaut her`),f=e.beam===`safe`?e.held&&e.aligned?`Läuft …`:e.held?e.x<e.spot?`Weiter rechts →`:`← Weiter links`:`Auf die Blätter zielen`:e.beam===`warn`?`Loslassen!`:`Warten!`,p=e.beam===`safe`?`good`:`warn`,u=m?`Halten und den Strahl seitlich lenken.`:`Mit der Maus ziehen oder Leertaste halten und mit A / D lenken.`;break;case`draw`:l=`Zug `+(e.stage+1)+` / 3 · `+(e.held&&!e.aligned?`Hustenreiz`:`Masls Hände`),f=e.held?e.aligned?`Dranbleiben …`:`Zurück in den Ring!`:`Am Loch ziehen`,p=e.held&&!e.aligned?`warn`:e.held?`good`:``,u=m?`Dem Ring folgen. Du kannst auch darunter ziehen.`:`Mit der Maus folgen oder Leertaste halten und mit Pfeilen lenken.`;break;case`answer`:l=`Ronny · Wortwechsel `+(e.stage+1)+` / 3`,f=e.duel.line;break;case`feedback`:l=r?`Dein Konter · `+e.duel.options[e.duel.choice]:e.lastPoints+` Punkte`,f=e.message,p=e.hit?`good`:`warn`,r&&(d=e.stage===2?`Ergebnis`:`Weiter`);break;case`done`:l=e.score>=86?`Gold`:e.score>=73?`Silber`:e.score>=58?`Bronze`:`Ziel · 58 Punkte`,this.recordImproved&&(l+=` · Neuer Bestwert`),f=e.score+` / 100 Punkte`,u=r?e.score>=58?`Ronny ist sprachlos. Zum ersten Mal.`:`Ronny holt zum nächsten Monolog aus.`:e.id===`flunkyball`||e.id===`hedge`?e.message:`Einzelwertungen  `+e.scores.join(`  ·  `),e.id===`hedge`&&e.caught&&(l=`Erwischt · `+e.guard),this.tournament&&(l=`Olympiade · Rohwert`,u=this.resultText),p=e.score>=58?`good`:`warn`,d=this.onScore?`Zum Platz`:`Spieleauswahl`;break}this.paused&&(l=`Pause`,f=`Durchatmen`,u=`Deine Runde wartet.`,d=`Weiter`,p=``),this.labels[`arc-step`].textContent=l,this.labels[`activity-text`].textContent=u,this.labels[`activity-result`].textContent=f,this.labels[`activity-result`].dataset.tone=p,this.action.textContent=d,this.action.hidden=!d,this.action.disabled=!this.paused&&(t===`aim`||t===`flip`)&&!e.touched,this.replay.hidden=!!this.onScore&&n||!n&&!(t===`aim`&&e.id===`beerPong`)||this.paused,this.replay.textContent=n?`Noch mal`:e.bank?`Direktwurf`:`Aufsetzer`,this.choices.forEach((n,r)=>{n.hidden=this.paused||t!==`answer`,n.hidden||(n.textContent=(m?``:r+1+` · `)+e.duel.options[r])})}},Pg=class{events;canvas;joystick;joystickKnob;cover;actionButton;sprintButton;menuButton;objectiveKicker;objectiveTitle;objectiveText;objectiveDistance;bearing;terrain=document.createElement(`canvas`);clock;condition;bag;mapCard;hud;walking=!1;objective=null;interaction=null;choiceCount=0;interactionLabel;toast;live;minimap;minimapContext;meters;inventory;startCopy;dialog;dialogKicker;dialogTitle;dialogText;dialogChoices;arcade;menu;toastTimer=0;constructor(e,t){this.events=t,e.innerHTML=Gh(),this.canvas=$(e,`#third-person-canvas`,HTMLCanvasElement),this.joystick=$(e,`#mobile-joystick`,HTMLElement),this.joystickKnob=$(e,`#mobile-joystick-knob`,HTMLElement),this.cover=$(e,`#start-overlay`,HTMLElement),this.actionButton=$(e,`#mobile-action`,HTMLButtonElement),this.sprintButton=$(e,`#mobile-sprint`,HTMLButtonElement),this.menuButton=$(e,`#open-menu`,HTMLButtonElement),this.objectiveKicker=$(e,`#objective-kicker`,HTMLElement),this.objectiveTitle=$(e,`#objective-title`,HTMLElement),this.objectiveText=$(e,`#objective-text`,HTMLElement),this.objectiveDistance=$(e,`#objective-distance`,HTMLElement),this.bearing=$(e,`#bearing`,HTMLElement),this.clock=$(e,`#hud-clock`,HTMLElement),this.condition=$(e,`#hud-condition`,HTMLElement),this.bag=$(e,`#bag-overlay`,HTMLElement),this.mapCard=$(e,`.minimap-card`,HTMLElement),this.hud=$(e,`#hud`,HTMLElement),this.interactionLabel=$(e,`#interaction-label`,HTMLElement),this.toast=$(e,`#toast`,HTMLElement),this.live=$(e,`#aria-live`,HTMLElement),this.minimap=$(e,`#minimap`,HTMLCanvasElement);let n=this.minimap.getContext(`2d`);if(!n)throw Error(`Minimap canvas context unavailable.`);this.minimapContext=n,this.inventory=$(e,`#quick-inventory`,HTMLElement),this.startCopy=$(e,`#start-copy`,HTMLElement),this.dialog=$(e,`#dialog-overlay`,HTMLElement),this.dialogKicker=$(e,`#dialog-kicker`,HTMLElement),this.dialogTitle=$(e,`#dialog-title`,HTMLElement),this.dialogText=$(e,`#dialog-text`,HTMLElement),this.dialogChoices=$(e,`#dialog-choices`,HTMLElement),this.arcade=new Ng($(e,`#activity-overlay`,HTMLElement),e=>{t.modalChange(e||this.isModalOpen),!e&&!this.isModalOpen&&this.canvas.focus()});for(let t of[`#start-games`,`#menu-games`]){let n=$(e,t,HTMLButtonElement);n.addEventListener(`click`,()=>this.arcade.training(n))}this.menu=$(e,`#menu-overlay`,HTMLElement),this.meters=Object.fromEntries([`energy`,`hunger`,`hype`,`bladder`,`alcohol`,`highness`].map(t=>[t,$(e,`[data-meter="${t}"]`,HTMLElement)])),this.menuButton.addEventListener(`click`,t.menu),this.actionButton.addEventListener(`click`,t.action),$(e,`#start-3d`,HTMLButtonElement).addEventListener(`click`,t.start),$(e,`#start-reset`,HTMLButtonElement).addEventListener(`click`,t.reset),$(e,`#menu-resume`,HTMLButtonElement).addEventListener(`click`,()=>this.hideMenu()),$(e,`#menu-reset`,HTMLButtonElement).addEventListener(`click`,t.reset),$(e,`#dialog-close`,HTMLButtonElement).addEventListener(`click`,()=>this.hideDialog());for(let t of[`#minimap`,`#start-map`,`#open-map`,`#map-close`])$(e,t,HTMLElement).addEventListener(`click`,()=>this.toggleMap());this.minimap.addEventListener(`keydown`,e=>{[`Enter`,`Space`].includes(e.code)&&(e.preventDefault(),e.stopPropagation(),this.toggleMap())}),this.mapCard.addEventListener(`click`,e=>{e.target===this.mapCard&&this.mapOpen&&this.toggleMap()}),$(e,`#map-go`,HTMLButtonElement).addEventListener(`click`,()=>{this.toggleMap(),t.walk()}),$(e,`#go-instead`,HTMLButtonElement).addEventListener(`click`,t.walk);for(let t of[`#open-bag`,`#bag-close`])$(e,t,HTMLButtonElement).addEventListener(`click`,()=>this.toggleBag());this.bag.addEventListener(`click`,e=>{e.target===this.bag&&this.toggleBag()}),window.addEventListener(`keydown`,e=>{e.repeat||e.ctrlKey||e.altKey||e.metaKey||(e.code===`KeyB`&&(this.bagOpen||!this.isModalOpen)&&this.toggleBag(),e.code===`KeyM`&&(this.mapOpen||!this.cover.hidden&&this.dialog.hidden&&!this.arcade.openNow)&&(e.stopImmediatePropagation(),this.toggleMap()))}),window.addEventListener(`resize`,()=>{this.mapOpen&&this.events.refreshMap()}),$(e,`#cycle-action`,HTMLButtonElement).addEventListener(`click`,t.cycle),$(e,`#face-objective`,HTMLButtonElement).addEventListener(`click`,t.face);let r=$(e,`#quality`,HTMLSelectElement);r.value=new URLSearchParams(location.search).get(`quality`)||`auto`,r.addEventListener(`change`,()=>{let e=new URL(location.href);r.value===`auto`?e.searchParams.delete(`quality`):e.searchParams.set(`quality`,r.value),location.replace(e.href)}),this.renderInventory()}get isModalOpen(){return this.mapOpen||this.bagOpen||!this.dialog.hidden||this.arcade.openNow||!this.menu.hidden||!this.cover.hidden}get mapOpen(){return this.mapCard.classList.contains(`expanded`)}get bagOpen(){return!this.bag.hidden}toggleBag(){document.body.dataset.trip!==`true`&&(this.bag.hidden=!this.bag.hidden,this.events.modalChange(this.isModalOpen),(this.bagOpen?$(this.bag,`#bag-close`,HTMLButtonElement):this.canvas).focus())}toggleMap(){document.body.dataset.trip!==`true`&&(!this.mapOpen&&this.cover.hidden&&this.isModalOpen||(this.mapCard.classList.toggle(`expanded`),this.mapCard.setAttribute(`role`,this.mapOpen?`dialog`:`complementary`),this.mapCard.setAttribute(`aria-modal`,String(this.mapOpen)),this.minimap.setAttribute(`aria-label`,this.mapOpen?`Platzplan schließen`:`Platzplan vergrößern`),this.events.modalChange(this.isModalOpen),this.events.refreshMap(),this.mapOpen?$(this.mapCard,`#map-close`,HTMLButtonElement).focus():this.cover.hidden?this.canvas.focus():$(this.cover,`#start-map`,HTMLButtonElement).focus()))}syncLayers(){let e=[this.dialog,document.getElementById(`activity-overlay`),this.bag,this.menu,...this.mapOpen?[this.mapCard]:[],this.cover].find(e=>!e.hidden);for(let t of[this.hud,this.mapCard,this.cover,this.menu,this.bag,this.canvas])t.inert=!!e&&e!==t}handleEscape(){return this.arcade.openNow?(this.arcade.close(),!0):this.dialog.hidden?this.bagOpen?(this.toggleBag(),!0):this.mapOpen?(this.toggleMap(),!0):this.menu.hidden?!1:(this.hideMenu(),!0):(this.hud.hidden||this.hideDialog(),!0)}showStart(e){this.startCopy.textContent=e?`Weiter mit „`+this.objectiveTitle.textContent+`“`:`100 Euro, drei Tage und eine Musikbox. Erst zum Markt, dann an den See.`,$(this.cover,`#start-3d span`,HTMLElement).textContent=e?`Weiterspielen`:`Wochenende starten`,$(this.hud,`.touch-help`,HTMLElement).hidden=e,$(this.cover,`#start-reset`,HTMLButtonElement).hidden=!e,this.cover.hidden=!1,this.events.modalChange(!0),$(this.cover,`#start-3d`,HTMLButtonElement).focus({preventScroll:!0})}hideStart(){this.cover.hidden=!0,window.setTimeout(()=>{$(this.hud,`.touch-help`,HTMLElement).hidden=!0},5400),this.events.modalChange(this.isModalOpen),this.canvas.focus()}updateHud(e,t,n){this.arcade.records=t.activityResults;let r=t.metFriends.join(`,`);this.terrain.dataset.friends!==r&&(this.drawTerrain(t),this.terrain.dataset.friends=r),this.objective?.id!==n.id&&(this.objective=n,this.live.textContent=n.title,this.renderActions()),this.objectiveKicker.textContent=n.kicker,$(this.mapCard,`#map-title`,HTMLElement).textContent=n.title,this.objectiveTitle.textContent=n.title,this.mapOpen||(this.objectiveText.textContent=n.text),this.clock.textContent=Kf(e.now),this.condition.textContent=Kf(e.now)+` · `+dp(e)+` · `+Wf(e.cash);for(let[t,n]of Object.entries(this.meters)){let r=t===`highness`?e.high:e[t];Fg(n,r,Math.round(r)+` %`,t!==`energy`),t===`hype`&&(n.dataset.warning=`false`)}let i=e.bladder>=85?`Dringend zum WC`:e.bladder>=50?`WC suchen`:e.hunger>=75?`Hunger`:e.energy<=25?`Erschöpft`:``,a=qf(e.now)||(Yf(e.now)<=20?`Ruhe in `+Yf(e.now)+` min`:``),o=$(this.hud,`#week-status`,HTMLElement);o.dataset.urgent=String(!!i),o.textContent=[Kf(e.now),a,i||`Blicke `+Math.round(e.attention)+` · `+e.warnings.length+`/3 ⚑`].filter(Boolean).join(`  ·  `),$(this.hud,`#open-bag`,HTMLElement).classList.toggle(`warning`,!!i),this.renderInventoryCounts(e),Qf(e)&&(this.objectiveKicker.textContent=Kf(e.now)+(e.phase===`drive`?` · ANFAHRT`:` · EINKAUF`)),document.documentElement.dataset.gateOpen=t.questIndex>=3&&!qf(e.now)?`true`:`false`}setInteraction(e,t=0){this.interaction=e,this.choiceCount=t,this.renderActions()}setWalking(e){e!==this.walking&&(this.walking=e,this.renderActions())}renderActions(){let e=this.objective?.targetId,t=this.interaction,n=t&&t.id===e;$(this.hud,`#cycle-action`,HTMLButtonElement).hidden=this.walking||this.choiceCount<2,$(this.hud,`#go-instead`,HTMLButtonElement).hidden=this.walking||!t||!e||!!n,this.actionButton.hidden=!this.walking&&!t&&!e,this.actionButton.classList.toggle(`walking`,this.walking),this.interactionLabel.textContent=this.walking?`Anhalten`:t?.label??`Zum Ziel laufen`,$(this.actionButton,`#action-icon`,HTMLElement).innerHTML=Hh(this.walking?`stop`:t?`arrow`:`route`),$(this.hud,`#face-objective`,HTMLButtonElement).hidden=!e}showToast(e,t=`neutral`){window.clearTimeout(this.toastTimer),this.toast.textContent=e,this.toast.dataset.tone=t,this.toast.classList.add(`visible`),this.live.textContent=e,this.toastTimer=window.setTimeout(()=>this.toast.classList.remove(`visible`),3200)}showDialogue(e,t,n,r){this.dialog.classList.remove(`market`,`challenge`,`phone-view`),this.dialog.querySelector(`.insert`)?.remove(),this.dialog.scrollTop=0,this.dialogText.removeAttribute(`data-over`),this.dialogTitle.parentElement.scrollTop=0,this.dialogKicker.textContent=e,this.dialogTitle.textContent=t,this.dialogText.textContent=n,this.dialogChoices.replaceChildren();for(let e of r){let t=document.createElement(`button`);t.type=`button`,t.className=`dialog-choice ${e.tone??`neutral`}`;let n=document.createElement(`strong`);if(n.textContent=e.label,t.append(n),e.detail){let n=document.createElement(`small`);n.textContent=e.detail,t.append(n)}t.addEventListener(`click`,()=>e.action(),{once:!0}),this.dialogChoices.append(t)}this.dialog.hidden=!1,this.events.modalChange(!0),this.dialogChoices.querySelector(`button`)?.focus({preventScroll:!0})}hideDialog(){this.dialog.hidden=!0,this.events.modalChange(this.isModalOpen),this.menu.hidden?this.cover.hidden?this.canvas.focus():$(this.cover,`#start-3d`,HTMLButtonElement).focus():$(this.menu,`#menu-resume`,HTMLButtonElement).focus()}showMenu(){this.menu.hidden=!1,this.events.modalChange(!0),window.setTimeout(()=>$(this.menu,`#menu-resume`,HTMLButtonElement).focus(),0)}hideMenu(){this.menu.hidden=!0,this.events.modalChange(this.isModalOpen),this.canvas.focus()}showActivity(e,t,n,r=!1){this.arcade.open(e,t,n,r)}updateMinimap(e,t,n,r,i){let a=r[0]??n,o=a?a.x-e.x:0,s=a?a.z-e.z:0,c=Math.hypot(o,s);for(let e=1;e<r.length;e++)c+=Math.hypot(r[e].x-r[e-1].x,r[e].z-r[e-1].z);let l=this.bearing;l.style.transform=`rotate(`+(Math.atan2(o,-s)+t)+`rad)`,l.hidden=!n||i,this.objectiveDistance.textContent=n?i?`Am Ziel`:c.toFixed(1).replace(`.`,`,`)+` m`:`Freie Tour`;let u=this.minimapContext,d=this.mapOpen;d&&(this.objectiveText.textContent=i&&this.cover.hidden?`Du bist am Ziel. Schließe die Karte, um die Aktion auszuführen.`:this.objective?.text??``,$(this.mapCard,`#map-go`,HTMLButtonElement).hidden=!this.cover.hidden||!n||i,this.mapCard.classList.toggle(`no-target`,!n));let f=this.minimap.width/(d?this.minimap.clientWidth<500?345:450:240),p=e=>({x:e.x/2600*this.minimap.width,y:e.y/1800*this.minimap.height});if(u.drawImage(this.terrain,0,0),d){u.save(),u.textAlign=`center`,u.textBaseline=`middle`;let e=this.minimap.clientWidth<540?29:21;for(let{point:t,text:n,water:r}of Dd){let i=p(t);u.font=(r?`italic 600 `:`bold `)+e+`px DM Sans, sans-serif`,u.lineJoin=`round`,u.strokeStyle=r?`#1e6381`:`#19382c`,u.fillStyle=r?`#cff2f6`:`#fff9e6`,u.lineWidth=6,u.strokeText(n,i.x,i.y),u.fillText(n,i.x,i.y)}u.restore()}let m=p(cd);if(u.fillStyle=document.documentElement.dataset.gateOpen===`true`?`#65f0ba`:`#f7734d`,u.fillRect(m.x-10,m.y-3,20,6),u.lineWidth=1.25*f,document.documentElement.dataset.gateOpen===`true`)for(let e of jm){if(e.kind!==`minigame`)continue;let t=p(e),n=this.arcade.records[e.id]?.completed;u.fillStyle=n?`#ffdc76`:`#73eed4`,u.strokeStyle=`#104340`,u.beginPath(),u.arc(t.x,t.y,(n?4:3)*f,0,Math.PI*2),u.fill(),u.stroke(),n&&(u.beginPath(),u.moveTo(t.x-2.7*f,t.y),u.lineTo(t.x-.6*f,t.y+2*f),u.lineTo(t.x+2.7*f,t.y-2.1*f),u.stroke())}this.drawRoute(u,p,e,t,n,r)}drawTerrain(e){this.terrain.width=this.minimap.width,this.terrain.height=this.minimap.height;let t=this.terrain.getContext(`2d`),n=this.minimap.width,r=this.minimap.height;t.clearRect(0,0,n,r),t.fillStyle=`#476644`,t.fillRect(0,0,n,r);let i=e=>({x:e.x/2600*n,y:e.y/1800*r});for(let e of ad)t.beginPath(),e.points.forEach((e,n)=>{let r=i(e);n===0?t.moveTo(r.x,r.y):t.lineTo(r.x,r.y)}),t.closePath(),t.fillStyle=`#`+e.fill.toString(16).padStart(6,`0`),t.fill();for(let e of od)t.beginPath(),e.points.forEach((e,n)=>{let r=i(e);n===0?t.moveTo(r.x,r.y):t.lineTo(r.x,r.y)}),t.closePath(),t.fillStyle=`#2c7187`,t.fill();t.lineCap=`round`,t.lineJoin=`round`;for(let e of gd){t.beginPath();for(let n of e.points){let e=i(n);t.lineTo(e.x,e.y)}t.strokeStyle=e.surface===`asphalt`?`#646e75`:e.surface===`sand`?`#f4d89b`:`#f4e3ba`,t.lineWidth=Math.max(2,e.width/2600*n),t.stroke()}for(let e of bd){let n=i(e.center);t.fillStyle=`#739356`,t.fillRect(n.x-11,n.y-7,22,14)}for(let[e,a]of Object.entries(Ld)){if(a.width<18&&a.height<18)continue;let o=i(a),s=a.width/2600*n,c=a.height/1800*r;t.fillStyle=e.includes(`tree`)||e.includes(`hedge`)?`#30573d`:e.includes(`tent`)?`#b55931`:e.includes(`camper`)?`#f3edda`:`#8c5440`,e.includes(`tree`)?(t.beginPath(),t.arc(o.x+s/2,o.y+c/2,s/2,0,Math.PI*2),t.fill()):t.fillRect(o.x,o.y,s,c)}for(let e of vd){let n=i(e.a),r=i(e.b);t.strokeStyle=e.id.startsWith(`driveway`)?`#f7d190`:`#4b4330`,t.lineWidth=2,t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(r.x,r.y),t.stroke()}t.fillStyle=`rgba(255,255,255,.72)`;let a=new Set(e.metFriends);for(let[e,n]of Object.entries(wd)){let r=i(a.has(e)?zd[e]??n:n);t.beginPath(),t.arc(r.x,r.y,3.2,0,Math.PI*2),t.fill()}}drawRoute(e,t,n,r,i,a){let o=this.minimap.width/(this.minimap.closest(`.expanded`)?440:280),s=t(Id(n));if(i){let n=t(Id(i));e.save(),e.setLineDash([3*o,3*o]),e.strokeStyle=`#fff39a`,e.shadowColor=`#362106`,e.shadowBlur=4,e.lineWidth=1.6*o,e.beginPath(),e.moveTo(s.x,s.y);for(let n of a){let r=t(Id(n));e.lineTo(r.x,r.y)}e.lineTo(n.x,n.y),e.stroke(),e.restore(),e.fillStyle=`#ffcd53`,e.strokeStyle=`#563916`,e.beginPath(),e.arc(n.x,n.y,7*o,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle=`#ffdc73`,e.lineWidth=2.5*o,e.beginPath(),e.arc(n.x,n.y,6*o,0,Math.PI*2),e.stroke()}let c=s;e.save(),e.translate(c.x,c.y),e.rotate(-r),e.scale(o,o),e.strokeStyle=`#073448`,e.lineWidth=3,e.fillStyle=`#fffefa`,e.beginPath(),e.moveTo(0,-6),e.lineTo(4.3,4.5),e.lineTo(-4.3,4.5),e.closePath(),e.stroke(),e.fill(),e.restore()}showWebGlFailure(e){this.cover.hidden=!0,this.hud.hidden=!0,this.mapCard.hidden=!0,$(this.dialog,`#dialog-close`,HTMLButtonElement).hidden=!0,this.showDialogue(`TECHNISCHER HINWEIS`,`3D braucht WebGL 2`,`Öffne das Spiel in einem aktuellen Browser mit eingeschalteter Grafikbeschleunigung. `+(e.includes(`verloren`)?e:``),[{label:`Mit reduzierter Grafik neu laden`,tone:`primary`,action:()=>{let e=new URL(location.href);e.searchParams.set(`quality`,`low`),location.href=e.href,location.reload()}}])}renderInventory(){this.inventory.replaceChildren(),Bf.forEach(([e,,t],n)=>{let r=document.createElement(`button`);r.dataset.item=String(n),r.innerHTML=`<span>·</span><span>`+e+`<small>`+t+`</small></span><b></b>`,r.onclick=()=>this.events.useItem(String(n)),this.inventory.append(r)})}renderInventoryCounts(e){this.inventory.querySelectorAll(`[data-item]`).forEach((t,n)=>{t.disabled=!e.bag[n],t.querySelector(`b`).textContent=e.bag[n]+`×`}),this.bag.querySelector(`.bag-help`).textContent=Object.entries(e.buffs).map(([e,t])=>e+` bis `+Kf(t)).join(` · `)||`Zum Benutzen oder Prüfen antippen`}};function Fg(e,t,n,r=!1){let i=Math.max(0,Math.min(100,t)),a=e.querySelector(`i b`),o=e.querySelector(`strong`);a&&(a.style.width=`${i}%`),o&&(o.textContent=n),e.dataset.warning=String(r?i>=72:i<=28)}function $(e,t,n){let r=e.querySelector(t);if(!(r instanceof n))throw Error(`Required UI element missing: ${t}`);return r}var Ig=`tales-blaue-adria-third-person-state-v1`,Lg=1.5,Rg=.09,zg=class{ui;scene=new Ln;camera=new cs(55,1,.08,130);renderer;world;player=Im();input;raycaster=new Ns;staticColliders=Bd();gate=Vd();closedColliders=[...this.staticColliders,this.gate];navigation=new Ih(this.staticColliders,this.gate);trailUntil=0;walk=new Lh;followView=!1;store=new Ef(new Bg);ambient=new wh;week;story;progress;playerYaw=Math.PI;cameraYaw=0;cameraPitch=.32;desiredYaw=0;desiredPitch=.32;zoom=5.1;coverYaw=.83;coverPitch=.57;coverRadius=16.8;coverMoved=!1;stride=0;cameraTarget=new B;cameraRay=new B;hits=[];blockers=[];reducedMotion=matchMedia(`(prefers-reduced-motion: reduce)`).matches;needsRender=!0;nearbyChoices=[];selectedId=null;lastNearbyX=NaN;lastNearbyZ=NaN;cameraDistance=5.1;started=!1;modalOpen=!0;nearby=null;lastTime=performance.now();saveAccumulator=0;timeAccumulator=0;minimapAccumulator=0;movementBlend=0;frame=0;constructor(e){this.ui=e,this.progress=Mp(localStorage);let t=localStorage.getItem(Op);this.week=this.progress.weekend??(t?np(this.progress,this.store.snapshot()):tp()),this.progress.weekend=this.week,this.story=new Ch(e,this.progress,()=>this.commitWeek(),(e,t)=>{this.ui.showActivity(e,0,e=>(t(e.score),this.week.last),!0)},()=>this.requestReset(),e=>e?Th(this.renderer,this.week):this.capture());let n=Ug();this.scene.background=new U(8959427),this.scene.fog=new Fn(8365476,n===`high`?.012:.016),this.renderer=new ed({canvas:e.canvas,antialias:n===`high`,powerPreference:`high-performance`}),this.renderer.outputColorSpace=Be,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1.06,this.renderer.shadowMap.enabled=n===`high`,this.renderer.shadowMap.type=2;let r=kt.clamp(Math.sqrt(77e4/(innerWidth*innerHeight)),1.15,1.55);this.renderer.setPixelRatio(Math.min(devicePixelRatio,n===`high`?1.65:r)),this.world=new Fm(this.scene,n);for(let e of this.world.cameraBlockers)e.traverse(e=>{e instanceof W&&this.blockers.push(e)});this.scene.add(this.player);let i=this.safeSpawn(this.progress.player??this.defaultSpawn());this.player.position.set(i.x,0,i.z),this.playerYaw=i.yaw,this.player.rotation.y=i.yaw,this.desiredYaw=this.cameraYaw=i.yaw+Math.PI+(this.progress.player?0:-.31),this.world.playerShadow.position.set(i.x,.025,i.z),this.world.applyProgress(this.progress,Wp(this.progress)),this.setObjectiveTarget(),this.input=new Rh(e.canvas,e.joystick,e.joystickKnob,e.sprintButton,()=>this.contextAction(),()=>this.toggleMenu(),()=>this.cycleAction(),()=>this.faceObjective(),()=>e.toggleMap()),this.input.setEnabled(!1);let a=(t,n,r)=>{this.coverMoved=!0,e.cover.classList.add(`explored`),this.coverYaw-=t,this.coverPitch=kt.clamp(this.coverPitch-n,.3,1.23),this.coverRadius=kt.clamp(this.coverRadius+r*2,8,25),this.needsRender=!0},o=()=>!this.started&&!e.cover.inert&&!e.arcade.openNow;Bh(e.cover,o,a),e.cover.addEventListener(`keydown`,e=>{if(!o()||e.altKey||e.metaKey||e.ctrlKey)return;let t=Number(e.code===`ArrowRight`)-Number(e.code===`ArrowLeft`),n=Number(e.code===`ArrowUp`)-Number(e.code===`ArrowDown`);!t&&!n||(e.preventDefault(),a(t*.1,n*.065,0))}),e.cover.addEventListener(`wheel`,t=>{o()&&e.cover.scrollHeight<=e.cover.clientHeight&&a(0,0,kt.clamp(t.deltaY*.006,-.8,.8))},{passive:!0}),this.ui.canvas.addEventListener(`wheel`,e=>{this.modalOpen||(this.zoom=kt.clamp(this.zoom+kt.clamp(e.deltaY*.006,-.8,.8),2.2,8))},{passive:!0}),this.ui.canvas.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.setModalOpen(!0),this.ui.showWebGlFailure(`Der Browser hat den WebGL-Kontext verloren. Lade die Seite neu mit reduzierter Grafik.`)}),window.addEventListener(`resize`,()=>this.resize()),window.visualViewport?.addEventListener(`resize`,()=>this.resize()),window.addEventListener(`pagehide`,()=>this.persist()),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(this.persist(),this.started&&!this.modalOpen&&this.ui.showMenu())}),this.resize(),this.refreshHud(),this.ui.showStart(!!localStorage.getItem(Op)),this.frame=requestAnimationFrame(e=>this.loop(e))}start(){this.started=!0,this.ui.hideStart(),this.ambient.start(),this.trailUntil=performance.now()+12e3,this.clearCoverFraming(),this.setModalOpen(!1),this.needsRender=!0,this.updateNearby(),this.minimapAccumulator=Rg,this.persist(),this.story.begin()}setModalOpen(e){e&&this.stopWalk(),this.modalOpen=e,this.input?.setEnabled(this.started&&!e)}toggleMenu(){this.ui.handleEscape()||!this.started||(this.persist(),this.ui.showMenu())}requestReset(){this.ui.showDialogue(`3D-SPIELSTAND`,`Wirklich von vorn beginnen?`,`Dein Fortschritt und deine Bestwerte auf diesem Gerät werden gelöscht.`,[{label:`Abbrechen`,action:()=>this.ui.hideDialog()},{label:`3D-Spielstand löschen`,tone:`danger`,action:()=>{this.started=!1,localStorage.removeItem(Op),localStorage.removeItem(Ig),window.location.reload()}}])}useItem(e){!this.started||!this.ui.bagOpen||this.story.use(Number(e))}debugSnapshot(){return{site:id,weekend:{...this.week,photos:this.week.photos.length},started:this.started,walking:this.walk.active,nearby:this.nearby?.id??null,activity:this.ui.arcade.state,modalOpen:this.modalOpen,objective:Rp(this.progress).id,objectiveTarget:Rp(this.progress).targetId,questIndex:this.progress.questIndex,gateOpen:Wp(this.progress),player:{x:this.player.position.x,z:this.player.position.z},npcCount:this.world.npcObjects.size,interactionCount:this.world.interactionObjects.size,coverYaw:this.coverYaw,zoom:this.zoom,camera:{yaw:this.cameraYaw,pitch:this.cameraPitch,distance:this.cameraDistance},renderCalls:this.renderer.info.render.calls,triangles:this.renderer.info.render.triangles,contextLost:this.renderer.getContext().isContextLost(),startVisible:!document.getElementById(`start-overlay`)?.hidden,progressSaved:!!localStorage.getItem(Op),gameSaved:!!localStorage.getItem(Ig),legacySaveTouched:!!localStorage.getItem(`tales-blaue-adria-save-v1`)}}debugTeleportToObjective(){let e=this.world.interactionTargetPosition(Rp(this.progress).targetId);return e?(this.player.position.set(e.x,0,e.z),this.world.playerShadow.position.set(e.x,.025,e.z),this.updateNearby(),!0):!1}debugTeleportToPlan(e,t){let n=Fd({x:e,y:t});this.player.position.set(n.x,0,n.z),this.world.playerShadow.position.set(n.x,.025,n.z),this.updateNearby()}debugPersist(){this.persist()}debugStep(e=1){let t=Math.max(1,Math.min(120,Math.floor(e)));for(let e=0;e<t;e+=1){let n=1/60;this.started&&!this.modalOpen&&(this.updateCameraInput(n),this.updateMovement(n),this.updateGameTime(n),this.updateNearby()),this.updateCamera(n),this.world.update(performance.now()/1e3,n,this.player.position,this.started),e===t-1&&this.renderer.render(this.scene,this.camera)}}contextAction(){if(!(!this.started||this.modalOpen)){if(this.story.outing){this.story.action();return}this.walk.active?this.stopWalk():this.nearby?this.interact():this.walkToObjective()}}walkToObjective(){if(!this.started||this.modalOpen)return;let e=Rp(this.progress).targetId;if(e){if(this.selectedId=null,this.lastNearbyX=NaN,this.updateNearby(),this.nearby?.id===e){this.faceObjective();return}if(this.walk.start(this.navigation.route(this.player.position)),this.followView=!this.reducedMotion,!this.walk.active){this.ui.showToast(`Geh einen Schritt ins Freie und versuch es noch einmal.`,`warn`);return}this.faceObjective(),this.ui.setWalking(!0)}}stopWalk(){this.walk.stop(),this.followView=!1,this.ui.setWalking(!1)}interact(){!this.started||this.modalOpen||!this.nearby||this.story.at(this.nearby.id)||(this.nearby.type===`npc`?this.handleNpc(this.nearby.id):this.nearby.interaction?.kind===`story`?this.handleStory(this.nearby.interaction):this.nearby.interaction?.kind===`minigame`?this.handleActivity(this.nearby.interaction):this.nearby.interaction&&this.handleService(this.nearby.interaction))}loop(e){if(this.frame=requestAnimationFrame(e=>this.loop(e)),document.hidden)return;if(this.ui.arcade.draw(e,this.renderer,this.camera.aspect,this.reducedMotion)){this.lastTime=e,this.needsRender=!0;return}if(this.started&&this.story.outing){let t=Math.max(0,Math.min(.08,(e-this.lastTime)/1e3));this.lastTime=e,(!this.modalOpen||this.needsRender)&&(this.story.draw(this.renderer,this.camera.aspect,this.input,this.modalOpen?0:t),this.needsRender=!1);return}if(this.started&&!this.modalOpen&&this.story.check(),!this.needsRender&&this.modalOpen&&(this.started||this.reducedMotion||e-this.lastTime<50))return;this.needsRender=!1;let t=Math.min(.05,Math.max(0,(e-this.lastTime)/1e3));if(this.lastTime=e,this.started&&!this.modalOpen&&(this.updateCameraInput(t),this.updateMovement(t),this.updateGameTime(t),this.updateNearby(),this.saveAccumulator+=t,this.saveAccumulator>=Lg)){this.saveAccumulator=0;let e=this.progress.player;(!e||e.x!==this.player.position.x||e.z!==this.player.position.z||e.yaw!==this.playerYaw)&&this.persist()}if(this.updateCamera(t),this.world.update(e/1e3,t,this.player.position,this.started),this.started&&!this.modalOpen){let e=this.world.onPatrol&&this.world.npcObjects.get(`olli`).position.distanceTo(this.player.position)<4;this.ambient.update(this.week.now%1440,this.movementBlend>.4,e),e&&this.week.attention>65&&!this.week.flags.patrolNotice&&(this.week.flags.patrolNotice=!0,this.ui.showToast(`Ollis Lichtkegel · Jetzt lieber leise bleiben.`,`warn`))}this.minimapAccumulator+=t,this.started&&this.minimapAccumulator>=Rg&&(this.minimapAccumulator=0,this.updateMap(e)),this.renderer.render(this.scene,this.camera)}updateMap(e){let t=Rp(this.progress).targetId,n=this.world.interactionTargetPosition(t),r=this.navigation.route(this.player.position);this.world.showTrail(this.player.position,this.started&&(this.walk.active||e<this.trailUntil)?r:[]),this.ui.updateMinimap(this.player.position,this.cameraYaw,n,r,this.nearby?.id===t)}refreshMap(){this.updateMap(performance.now())}faceObjective(){if(this.modalOpen)return;let e=this.player.position,t=this.navigation.route(e),n=t.find(t=>Math.hypot(e.x-t.x,e.z-t.z)>.15)??this.world.interactionTargetPosition(Rp(this.progress).targetId);this.trailUntil=performance.now()+8500,this.minimapAccumulator=Rg;let r=n&&Math.hypot(e.x-n.x,e.z-n.z)>.1?Math.atan2(e.x-n.x,e.z-n.z):this.playerYaw+Math.PI;this.desiredYaw=this.cameraYaw+Math.atan2(Math.sin(r-this.cameraYaw),Math.cos(r-this.cameraYaw)),this.desiredPitch=t.length>1?.57:.32}updateCameraInput(e){let t=this.input.consumeLook(e);(t.x||t.y)&&(this.followView=!1),this.desiredYaw-=t.x,this.zoom=kt.clamp(this.zoom+t.zoom,2.2,8),this.desiredPitch=kt.clamp(this.desiredPitch-t.y,-.095,1.22),this.cameraYaw=kt.damp(this.cameraYaw,this.desiredYaw,24,e),this.cameraPitch=kt.damp(this.cameraPitch,this.desiredPitch,24,e)}updateMovement(e){let t=this.input.movement();this.week.energy<20&&!this.week.buffs.Kaffee&&(t.sprint=!1);let n=Math.min(1,Math.hypot(t.x,t.forward)),r=Wp(this.progress)?this.staticColliders:this.closedColliders;if(this.walk.active&&n&&this.stopWalk(),this.walk.active){let n=this.player.position,i=this.walk.advance(n,e*(t.sprint?4.65:3.55),r),a=i.x-n.x,o=i.z-n.z;if(Math.hypot(a,o)>1e-4&&(this.playerYaw=Hg(this.playerYaw,Math.atan2(a,o),13,e),this.player.rotation.y=this.playerYaw,this.followView&&(this.desiredYaw=Hg(this.desiredYaw,this.playerYaw+Math.PI,4,e))),this.player.position.set(i.x,0,i.z),this.world.playerShadow.position.set(i.x,.025,i.z),this.movementBlend=kt.damp(this.movementBlend,1,10,e),this.animatePlayer(e,t.sprint),this.updateNearby(),!this.walk.active||this.nearby?.id===Rp(this.progress).targetId){let e=this.nearby?.id===Rp(this.progress).targetId;e&&this.followView&&this.faceObjective(),this.stopWalk(),e||this.ui.showToast(`Der Weg ist blockiert. Geh kurz selbst weiter.`,`warn`)}return}if(!n){this.movementBlend=kt.damp(this.movementBlend,0,15,e),this.animatePlayer(e,!1);return}let i=-Math.sin(this.cameraYaw),a=-Math.cos(this.cameraYaw),o=Math.cos(this.cameraYaw),s=-Math.sin(this.cameraYaw),c=o*t.x+i*t.forward,l=s*t.x+a*t.forward,u=(t.sprint?4.65:2.95)*(1-this.week.alcohol*.003-this.week.high*.0015),d=kd({x:this.player.position.x,z:this.player.position.z},{x:c*u*e,z:l*u*e},Eh,r,Pd),f=Math.hypot(d.x-this.player.position.x,d.z-this.player.position.z)>1e-4;if(this.player.position.x=d.x,this.player.position.z=d.z,this.world.playerShadow.position.x=d.x,this.world.playerShadow.position.z=d.z,this.movementBlend=kt.damp(this.movementBlend,f?n:0,10,e),f){let t=Math.atan2(c,l);this.playerYaw=Hg(this.playerYaw,t,13,e),this.player.rotation.y=this.playerYaw}this.animatePlayer(e,t.sprint&&f)}animatePlayer(e,t){cf(this.player,this.reducedMotion?0:performance.now()*.001);let n=this.player.userData.knees,r=this.player.userData.arms,i=this.player.userData.legs,a=this.player.userData.body,o=t?12.5:8.2,s=performance.now()/1e3;a.rotation.z=this.reducedMotion?0:Math.sin(s*2.7)*this.week.alcohol*.0016,a.rotation.x=this.week.hunger*9e-4+this.week.high*.001,!this.reducedMotion&&this.week.bladder>=70&&(this.stride+=e*4),this.stride+=e*o*this.movementBlend;let c=this.movementBlend*(t?.72:.52);r.forEach((t,n)=>{t.rotation.x=kt.damp(t.rotation.x,Math.sin(this.stride+n*Math.PI)*c,18,e)}),i.forEach((t,n)=>{t.rotation.x=kt.damp(t.rotation.x,Math.sin(this.stride+(n+1)*Math.PI)*c,18,e)}),n.forEach((e,t)=>{e.rotation.x=Math.max(0,Math.sin(this.stride+t*Math.PI-1.1))*c*1.2}),a.position.y=Math.abs(Math.sin(this.stride))*this.movementBlend*.035}updateCamera(e){if(!this.started){let e=this.coverYaw+(this.coverMoved||this.reducedMotion?0:Math.sin(performance.now()/10500)*.065),t=this.coverRadius*Math.cos(this.coverPitch);this.camera.position.set(-16.5+t*Math.sin(e),1.2+this.coverRadius*Math.sin(this.coverPitch),10.8+t*Math.cos(e)),this.camera.lookAt(-16.5,1.2,10.8);return}let t=this.cameraTarget.copy(this.player.position);t.y=1.16;let n=Math.cos(this.cameraPitch),r=this.cameraRay.set(Math.sin(this.cameraYaw)*n,Math.sin(this.cameraPitch),Math.cos(this.cameraYaw)*n);this.raycaster.set(t,r),this.raycaster.far=Math.max(this.zoom,this.cameraDistance)+.25,this.hits.length=0,this.raycaster.intersectObjects(this.blockers,!1,this.hits);let i=this.hits.length?Math.max(.18,this.hits[0].distance-.24):1/0;this.cameraDistance=Math.min(i,kt.damp(this.cameraDistance,this.zoom,9,e)),this.player.visible=this.cameraDistance>.82,this.camera.position.copy(t).addScaledVector(r,this.cameraDistance),this.camera.lookAt(t)}updateGameTime(e){if(this.timeAccumulator+=e,this.timeAccumulator>=5){let e=Rp(this.progress).id,t=Math.floor(this.timeAccumulator/5);this.timeAccumulator-=5*t;let n=this.week.last;Y(this.week,t),e===Rp(this.progress).id?this.refreshHud():this.setObjectiveTarget(),this.persist(),this.week.last!==n&&this.ui.showToast(this.week.last)}}cycleAction(){if(this.modalOpen||this.walk.active||this.nearbyChoices.length<2)return;let e=this.nearbyChoices.findIndex(e=>e.id===this.nearby?.id);this.nearby=this.nearbyChoices[(e+1)%this.nearbyChoices.length],this.selectedId=this.nearby.id,this.ui.setInteraction(this.nearby,this.nearbyChoices.length)}updateNearby(){let{x:e,z:t}=this.player.position;if(e===this.lastNearbyX&&t===this.lastNearbyZ)return;this.lastNearbyX=e,this.lastNearbyZ=t;let n=Rp(this.progress),r=Wp(this.progress),i=[];for(let e of jm){if(e.requiresGate&&!r||e.kind===`story`&&e.id!==n.targetId)continue;let t=Fd(e),a=Math.hypot(t.x-this.player.position.x,t.z-this.player.position.z);a<=Ah(e.radius)&&i.push({id:e.id,label:n.id.startsWith(`week-`)&&e.id===n.targetId?n.title:e.label,distance:a,type:`interaction`,interaction:e})}for(let e of km){if(i.some(t=>t.id===e.id))continue;let t=this.world.npcObjects.get(e.id);if(!t)continue;let n=t.position.distanceTo(this.player.position);n<=Ah()&&i.push({id:e.id,label:`Mit ${e.name} sprechen`,distance:n,type:`npc`})}i.sort((e,t)=>(e.id===n.targetId?-1:0)-(t.id===n.targetId?-1:0)||e.distance-t.distance);let a=this.selectedId&&i.find(e=>e.id===this.selectedId);a||(this.selectedId=null);let o=a||i[0]||null;(o?.label!==this.nearby?.label||i.length!==this.nearbyChoices.length)&&this.ui.setInteraction(o,i.length),this.nearbyChoices=i,this.nearby=o}handleStory(e){let t=this.week,n=e.id,r=Vg(n),i=(e,r=0)=>{Bp(this.progress,n)&&(Y(t,r),n!==`gundula`&&rp(t,e),this.ui.hideDialog(),this.commitWeek(),this.ui.showToast(e,`good`))};if(n===`gundula`){let e=[],n=(n,r)=>{let a=t.now+lp[n];e.push({label:r,detail:`Bis `+Kf(a)+(qf(a)?` · Auto bleibt draußen`:``),tone:n===`list`?`primary`:`neutral`,action:()=>{cp(t,n)&&i(t.last)}})};t.bag[0]&&n(`gift`,`Eine Batida de Coco überreichen`),n(`list`,`Reservierung zeigen und ruhig bleiben`),n(`andre`,`André die Liste vorlesen lassen`),n(`ronny`,`Ronny reden lassen`),this.ui.showDialogue(`Rezeption · 25 €`,r.title,`Gundula · Wie viele Personen seid ihr tatsächlich?
Olli · Und wie viele davon sind Musikboxen?`,e);return}if(n===`firstBeer`){this.ui.showDialogue(`Am Zeltkreis`,`Auf das Wochenende!`,`Lars hebt sein Glas. „Ich hab den Stuhl schon mal aufgeklappt. Der Rest ergibt sich.“`,[3,2,1].filter(e=>e===3||t.bag[e]).map(e=>({label:e===1?`Bier`:e===2?`Alkoholfreies Bier`:`Wasser`,tone:e===3?`primary`:`neutral`,action:()=>{mp(t,e)||(t.bladder=J(t.bladder+10)),i(`Basislager fertig. Wo ist André?`,4)}})));return}let a=this.progress.questIndex<3?1:n===`taucherplatz`?8:20;if(this.progress.questIndex>=3&&Yf(t.now)<a){let n=Jf(t.now+Yf(t.now));this.ui.showDialogue(`Platzordnung`,qf(t.now)||`Gleich ist Ruhe`,`Der Aufbau kann erst um `+Kf(n)+` weitergehen. Leise Gespräche und Essen sind möglich.`,[{label:`Warten bis `+Kf(n),tone:`primary`,action:()=>{Y(t,n-t.now),this.commitWeek(),this.handleStory(e)}},{label:`Zu Fuß weiter`,action:()=>this.ui.hideDialog()}]);return}this.ui.showDialogue(r.kicker,r.title,r.text,[{label:r.action,tone:`primary`,detail:`Bis `+Kf(t.now+a),action:()=>i(r.toast,a)}])}handleNpc(e){let t=ff.find(t=>t.id===e),n=km.find(t=>t.id===e);if(!t&&!n)return;let r=Rp(this.progress).id===`meet-`+e;if(e===`ronny`&&(this.week.friends.ronny??40)<35&&!this.week.flags.rival){this.ui.showDialogue(`Rivalen-Ronny`,`„Das mit dem Koffer war Absicht.“`,`Er hat drei Gegenargumente und einen Campingstuhl dabei.`,[{label:`Frustduell annehmen`,action:()=>{this.ui.hideDialog(),this.handleActivity(jm.find(e=>e.id===`ronnyBattle`))}},{label:`Frieden anbieten`,action:()=>{this.week.flags.rival=!0,ip(this.week,e,18),this.ui.hideDialog(),this.commitWeek()}}]);return}let i=[{label:r?`Zum Zeltkreis schicken`:`Kurz weiterreden`,tone:`primary`,action:()=>{r&&Vp(this.progress,e)&&this.world.applyProgress(this.progress,!0),ip(this.week,e,r?15:6),Y(this.week,5),Pp(localStorage,this.progress),this.ui.hideDialog(),this.setObjectiveTarget(),this.refreshHud(),this.ui.showToast(r?`${t?.name??n?.name} ist wieder Teil der Gruppe.`:`Beziehung gepflegt. Zumindest technisch.`,`good`)}},{label:`Später`,action:()=>this.ui.hideDialog()}];this.ui.showDialogue(t?.nickname.toUpperCase()??n?.role??`CAMPINGPLATZ`,t?.name??n?.name??e,t?.line??n?.dialogue??`Ein bedeutungsvoller Blick in Richtung Getränkekiste.`,i)}handleService(e){let t=Rp(this.progress);if(e.id===`homeTent`){this.ui.showDialogue(`Pause`,`Eine Stunde schlafen?`,`Bis `+Kf(this.week.now+60)+` · Wettkämpfe laufen währenddessen weiter.`,[{label:`Schlafen`,tone:`primary`,action:()=>{Y(this.week,60,!0),this.ui.hideDialog(),this.commitWeek()}}]);return}if(e.id===`sanitary`){hp(this.week),this.commitWeek(),this.ui.showToast(`Sanitärstopp erledigt. Würde bleibt im positiven Bereich.`,`good`);return}if(e.id===`campfire`){let e=Hp(this.progress);if(e){this.week.phase=`secret`,this.commitWeek(),this.story.at(`campfire`);return}if(!this.progress.campfireComplete)this.ui.showDialogue(`FEUERSTELLE`,`Noch fehlen Leute`,t.text,[{label:`Weitersuchen`,tone:`primary`,action:()=>this.ui.hideDialog()}]);else if(Lp(this.progress))this.persist(),this.setObjectiveTarget(),this.ui.showDialogue(`PLATZRUNDE · 6/6`,`Meister der Blauen Adria`,`Mit `+Ip(this.progress)+` von 600 Punkten holt ihr den goldenen Campingbecher. Uli graviert eure Namen mit dem Zelthering ein.`,[{label:`Am See bleiben`,tone:`primary`,action:()=>this.ui.hideDialog()}]);else{let n=[{label:`Eine halbe Stunde ausruhen`,action:()=>{Y(this.week,30,!0),this.commitWeek(),this.ui.hideDialog()}},{label:`Weiter erkunden`,action:()=>this.ui.hideDialog()}];this.progress.circuit===`off`&&n.unshift({label:`Platzrunde starten`,detail:`Sechs Stationen am See. Deine bisherigen Bestwerte zählen mit.`,tone:`primary`,action:()=>{this.progress.circuit=`active`,this.persist(),this.setObjectiveTarget(),this.ui.hideDialog()}}),this.ui.showDialogue(e?`TEAM GEBILDET`:`AM LAGERFEUER`,e?`Alle wieder am Feuer`:`Eine kurze Pause`,e?`Fünf Freunde und ein Zeltkreis. Die anderen wetten, dass ihr keine sechs Spiele gewinnt.`:t.text,n)}return}if(e.id===`noticeBoard`){this.ui.showDialogue(t.kicker,t.title,t.text,[{label:`Ziel weiter verfolgen`,tone:`primary`,action:()=>this.ui.hideDialog()}]);return}this.ui.showDialogue(`ORT ENTDECKT`,e.label,`Von hier aus kannst du den Campingplatz weiter erkunden.`,[{label:`Weiter`,tone:`primary`,action:()=>this.ui.hideDialog()}])}handleActivity(e){let t=this.week;if(![`hedge`,`maslHole`].includes(e.id)&&Yf(t.now)<15){let e=Jf(t.now+Yf(t.now));this.ui.showDialogue(`Ruhezeit`,`Die Wiese macht Pause`,`Nächster Start ab `+Kf(e),[{label:`Warten`,action:()=>{Y(t,e-t.now),this.ui.hideDialog(),this.commitWeek()}}]);return}let n=this.progress.activityResults[e.id];this.ui.showActivity(e.id,n?.best??0,n=>{Up(this.progress,e.id,n.score),Y(t,n.id===`hedge`?5:15),n.id===`hedge`?(t.bladder*=1-n.relieved,n.caught&&fp(t,`hedge-`+t.now,`An der Hecke erwischt`)):n.id===`maslHole`?t.high=J(t.high+(n.score>=58?42:20)):n.id===`ronnyBattle`&&ip(t,`ronny`,n.score>=58?10:-10),t.energy=J(t.energy-6),t.hunger=J(t.hunger+3),n.score>=58&&(t.hype=J(t.hype+15)),this.commitWeek()})}refreshHud(){let e=Rp(this.progress);this.world.setTime(this.week.now%1440),this.world.gateAccess(Wp(this.progress)&&!qf(this.week.now)),this.world.onPatrol=this.week.paid&&qf(this.week.now)===`Nachtruhe`,this.ui.updateHud(this.week,this.progress,e)}setObjectiveTarget(){let e=Rp(this.progress);this.world.setActiveTarget(e.targetId,this.progress.activityResults);let t=jm.find(t=>t.id===e.targetId)?.radius;this.navigation.setTarget(this.world.interactionTargetPosition(e.targetId),Ah(t),!Wp(this.progress)),this.stopWalk(),this.trailUntil=performance.now()+12e3,this.world.showTrail(this.player.position,[]),this.selectedId=null,this.lastNearbyX=NaN,this.updateNearby(),this.minimapAccumulator=Rg,this.refreshHud(),this.updateMap(performance.now())}persist(){if(!this.started)return;this.progress.player={x:this.player.position.x,z:this.player.position.z,yaw:this.playerYaw},Pp(localStorage,this.progress);let e=Id(this.player.position);this.store.setWorldPosition(e.x,e.y)}clearCoverFraming(){this.camera.clearViewOffset(),this.camera.updateProjectionMatrix()}resize(){this.needsRender=!0;let e=Math.max(1,this.ui.canvas.clientWidth),t=Math.max(1,this.ui.canvas.clientHeight);if(this.camera.aspect=e/t,!this.started){let n=e<=680&&t>=e;this.camera.setViewOffset(e,t,n?0:-e*.205,n?t*.21:0,e,t)}this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}commitWeek(){this.persist(),this.world.applyProgress(this.progress,Wp(this.progress)),this.setObjectiveTarget(),this.needsRender=!0}capture(){this.renderer.render(this.scene,this.camera);let e=document.createElement(`canvas`);return e.width=480,e.height=Math.round(480/this.camera.aspect),e.getContext(`2d`).drawImage(this.ui.canvas,0,0,e.width,e.height),e.toDataURL(`image/jpeg`,.72)}defaultSpawn(){return{...Fd(Wp(this.progress)?pd:dd),yaw:Math.PI/2}}safeSpawn(e){let t=kd(e,{x:0,z:0},Eh,[],Pd);return(Wp(this.progress)?this.staticColliders:this.closedColliders).some(e=>Od(t,.27,e))?this.defaultSpawn():{...t,yaw:Number.isFinite(e.yaw)?e.yaw:Math.PI/2}}},Bg=class{getItem(){return localStorage.getItem(Ig)}setItem(e,t){localStorage.setItem(Ig,t)}removeItem(){localStorage.removeItem(Ig)}};function Vg(e){return{trunk:{kicker:`KOFFERRAUM`,title:`Alles dabei, Planung nicht`,text:`Getränke, Zeltsäcke und Kabeltrommel sind da. Der Plan, wer was trägt, offenbar nicht.`,action:`Kofferraum öffnen`,toast:`Kofferraum geöffnet. Die Verantwortung ist jetzt sichtbar.`,flags:[`thirdPersonTrunkOpened`]},gundula:{kicker:`REZEPTION`,title:`Die Schranke hat zwei Namen`,text:`Gundula sucht euren Namen auf der Liste. Uli hat den Schlüssel zur Schranke. Wen überzeugt ihr zuerst?`,action:``,toast:``,flags:[]},reservationBoard:{kicker:`SCHWARZES BRETT`,title:`Gefunden zwischen Regeln`,text:`Die Reservierung steht tatsächlich auf der Liste. Direkt unter einem Hinweis, dass Spaß ab 22 Uhr nur schriftlich erlaubt ist.`,action:`Reservierung markieren`,toast:`Reservierung gefunden. Jetzt zur Platzleitung.`,flags:[`reservationSolved`]},taucherplatz:{kicker:`TAUCHERPLATZ`,title:`Das Basislager`,text:`Der Wagen, die Zelte und der Stromkasten bilden eine logische Versorgungskette. Das ist für diese Gruppe bereits verdächtig professionell.`,action:`Wagen abstellen`,toast:`Taucherplatz erreicht. Als Nächstes braucht der Platz Strom.`,flags:[`thirdPersonCampReached`]},powerBox:{kicker:`STROMKASTEN`,title:`Spannung ohne Dialog`,text:`Kabel prüfen, Stecker setzen, Sicherung hoch. Zum ersten Mal heute löst Technik ein Problem ohne Meinung.`,action:`Strom verbinden`,toast:`Strom liegt an. Die Kabeltrommel liegt weiterhin im Weg.`,flags:[`powerConnected`]},drinks:{kicker:`GETRÄNKEKISTEN`,title:`Prioritäten in Glas`,text:`Die Kisten sind schwer, aber kulturell unverhandelbar.`,action:`Getränke ausladen`,toast:`Getränke ausgeladen. Die Gruppe spürt Hoffnung.`,flags:[`drinksUnloaded`]},tents:{kicker:`ZELTSÄCKE`,title:`Fünf Dächer, viele Meinungen`,text:`Die Zelte kommen in den offenen Ring um die Feuerstelle. Fluchtwege bleiben frei, Ausreden nicht.`,action:`Zeltsäcke verteilen`,toast:`Zelte verteilt. Niemand hat dieselbe Anleitung gelesen.`,flags:[`tentsUnloaded`]},cable:{kicker:`KABELTROMMEL`,title:`Die rote Lebensader`,text:`Die Trommel gehört zwischen Wagen und Stromkasten, ohne den Weg zur Stolperfalle zu erklären.`,action:`Kabel sauber verlegen`,toast:`Kabel liegt. Uli hätte es anders gemacht, weiß aber nicht wie.`,flags:[`cablePlaced`]},firstBeer:{kicker:`ERSTES BIER`,title:`Der Platz ist gegründet`,text:`Ein leises Zischen, ein kurzer Blick in die Runde und plötzlich ist aus Geometrie ein Wochenende geworden.`,action:`Erstes Bier öffnen`,toast:`Das erste Bier ist offen. Jetzt fehlt nur noch die Gruppe.`,flags:[`firstBeerOpened`]}}[e]??{kicker:`ANKUNFT`,title:`Nächster Schritt`,text:`Die Aufgabe wartet.`,action:`Erledigen`,toast:`Aufgabe erledigt.`,flags:[]}}function Hg(e,t,n,r){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*(1-Math.exp(-n*r))}function Ug(){let e=new URLSearchParams(window.location.search).get(`quality`);if(e===`low`||e===`high`)return e;let t=matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=matchMedia(`(pointer: coarse)`).matches,r=navigator.deviceMemory??8;return t||n||r<=4?`low`:`high`}var Wg=document.getElementById(`app`);if(!Wg)throw Error(`Third-person application root is missing.`);var Gg=null,Kg=new Pg(Wg,{action:()=>Gg?.contextAction(),walk:()=>Gg?.walkToObjective(),refreshMap:()=>Gg?.refreshMap(),cycle:()=>Gg?.cycleAction(),face:()=>Gg?.faceObjective(),menu:()=>Gg?.toggleMenu(),start:()=>Gg?.start(),reset:()=>Gg?.requestReset(),useItem:e=>Gg?.useItem(e),modalChange:e=>{Kg.syncLayers(),Gg?.setModalOpen(e)}});try{Gg=new zg(Kg),new URLSearchParams(window.location.search).get(`smoke`)===`1`&&(window.__talesThirdPerson={start:()=>Gg?.start(),snapshot:()=>Gg?.debugSnapshot(),teleportObjective:()=>Gg?.debugTeleportToObjective(),teleportPlan:(e,t)=>Gg?.debugTeleportToPlan(e,t),action:()=>Gg?.interact(),persist:()=>Gg?.debugPersist(),step:e=>Gg?.debugStep(e)})}catch(e){console.error(e),Kg.showWebGlFailure(e instanceof Error?e.message:`Unbekannter WebGL-Fehler.`)}