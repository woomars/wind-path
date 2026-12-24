(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,P=35842,ie=35843,ae=36196,oe=37492,se=37496,ce=37488,F=37489,le=37490,ue=37491,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,Oe=36283,ke=36284,Ae=36285,je=36286,Me=2300,Ne=2301,I=2302,Pe=2303,Fe=2400,Ie=2401,L=2402,Le=3200,Re=`srgb`,R=`srgb-linear`,z=`linear`,ze=`srgb`,Be=7680,Ve=35044,He=35048,Ue=2e3;function We(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ge(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ke(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function qe(){let e=Ke(`canvas`);return e.style.display=`block`,e}var Je={};function Ye(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Xe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Xe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ze(...e){let t=e.join(` `);t in Je||(Je[t]=!0,B(...e))}function Qe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var $e={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},tt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),nt=Math.PI/180,rt=180/Math.PI;function it(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(tt[e&255]+tt[e>>8&255]+tt[e>>16&255]+tt[e>>24&255]+`-`+tt[t&255]+tt[t>>8&255]+`-`+tt[t>>16&15|64]+tt[t>>24&255]+`-`+tt[n&63|128]+tt[n>>8&255]+`-`+tt[n>>16&255]+tt[n>>24&255]+tt[r&255]+tt[r>>8&255]+tt[r>>16&255]+tt[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function at(e,t){return(e%t+t)%t}function ot(e,t,n){return(1-n)*e+n*t}function st(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ct(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lt(e,t){if(t.constructor===Float32Array)return e;let n=ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ut(e,t){if(t.constructor===Float32Array)return e;let n=ct(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ft.copy(this).projectOnVector(e),this.sub(ft)}reflect(e){return this.sub(ft.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ft=new W,pt=new dt,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ze(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(mt.makeScale(e,t)),this}rotate(e){return Ze(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(mt.makeRotation(-e)),this}translate(e,t){return Ze(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(mt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mt=new G,ht=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gt=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _t(){let e={enabled:!0,workingColorSpace:R,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vt(e.r),e.g=vt(e.g),e.b=vt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yt(e.r),e.g=yt(e.g),e.b=yt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?z:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[R]:{primaries:t,whitePoint:r,transfer:z,toXYZ:ht,fromXYZ:gt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:ht,fromXYZ:gt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),e}var K=_t();function vt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bt,xt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bt===void 0&&(bt=Ke(`canvas`)),bt.width=e.width,bt.height=e.height;let t=bt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ke(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vt(t[e]/255)*255):t[e]=vt(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},St=0,Ct=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:St++}),this.uuid=it(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wt(r[t].image)):e.push(wt(r[t]))}else e=wt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Tt=0,Et=new W,Dt=class r extends et{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tt++}),this.uuid=it(),this.name=``,this.source=new Ct(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Et).x}get height(){return this.source.getSize(Et).y}get depth(){return this.source.getSize(Et).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null,Dt.DEFAULT_MAPPING=300,Dt.DEFAULT_ANISOTROPY=1;var Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kt=class extends et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Dt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ct(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},At=class extends kt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},jt=class extends Dt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Mt=class extends Dt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Nt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Pt.setFromMatrixColumn(e,0).length(),i=1/Pt.setFromMatrixColumn(e,1).length(),a=1/Pt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(It,e,Lt)}lookAt(e,t,n){let r=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),Rt.crossVectors(n,Bt),Rt.lengthSq()===0&&(Math.abs(n.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),Rt.crossVectors(n,Bt)),Rt.normalize(),zt.crossVectors(Bt,Rt),r[0]=Rt.x,r[4]=zt.x,r[8]=Bt.x,r[1]=Rt.y,r[5]=zt.y,r[9]=Bt.y,r[2]=Rt.z,r[6]=zt.z,r[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Pt.set(r[0],r[1],r[2]).length(),o=Pt.set(r[4],r[5],r[6]).length(),s=Pt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ft.copy(this);let c=1/a,l=1/o,u=1/s;return Ft.elements[0]*=c,Ft.elements[1]*=c,Ft.elements[2]*=c,Ft.elements[4]*=l,Ft.elements[5]*=l,Ft.elements[6]*=l,Ft.elements[8]*=u,Ft.elements[9]*=u,Ft.elements[10]*=u,t.setFromRotationMatrix(Ft),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Pt=new W,Ft=new Nt,It=new W(0,0,0),Lt=new W(1,1,1),Rt=new W,zt=new W,Bt=new W,Vt=new Nt,Ht=new dt,Ut=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ht.setFromEuler(this),this.setFromQuaternion(Ht,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ut.DEFAULT_ORDER=`XYZ`;var Wt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Gt=0,Kt=new W,qt=new dt,Jt=new Nt,Yt=new W,Xt=new W,Zt=new W,Qt=new dt,$t=new W(1,0,0),en=new W(0,1,0),tn=new W(0,0,1),nn={type:`added`},rn={type:`removed`},an={type:`childadded`,child:null},on={type:`childremoved`,child:null},sn=class e extends et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gt++}),this.uuid=it(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Ut,r=new dt,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new G}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qt.setFromAxisAngle(e,t),this.quaternion.multiply(qt),this}rotateOnWorldAxis(e,t){return qt.setFromAxisAngle(e,t),this.quaternion.premultiply(qt),this}rotateX(e){return this.rotateOnAxis($t,e)}rotateY(e){return this.rotateOnAxis(en,e)}rotateZ(e){return this.rotateOnAxis(tn,e)}translateOnAxis(e,t){return Kt.copy(e).applyQuaternion(this.quaternion),this.position.add(Kt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($t,e)}translateY(e){return this.translateOnAxis(en,e)}translateZ(e){return this.translateOnAxis(tn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Yt.copy(e):Yt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Xt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jt.lookAt(Xt,Yt,this.up):Jt.lookAt(Yt,Xt,this.up),this.quaternion.setFromRotationMatrix(Jt),r&&(Jt.extractRotation(r.matrixWorld),qt.setFromRotationMatrix(Jt),this.quaternion.premultiply(qt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nn),an.child=e,this.dispatchEvent(an),an.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rn),on.child=e,this.dispatchEvent(on),on.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nn),an.child=e,this.dispatchEvent(an),an.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xt,e,Zt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xt,Qt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};sn.DEFAULT_UP=new W(0,1,0),sn.DEFAULT_MATRIX_AUTO_UPDATE=!0,sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=class extends sn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ln={type:`move`},un=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ln)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new cn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},dn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fn={h:0,s:0,l:0},pn={h:0,s:0,l:0};function mn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Re){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=at(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=mn(i,r,e+1/3),this.g=mn(i,r,e),this.b=mn(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=Re){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Re){let n=dn[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vt(e.r),this.g=vt(e.g),this.b=vt(e.b),this}copyLinearToSRGB(e){return this.r=yt(e.r),this.g=yt(e.g),this.b=yt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Re){return K.workingToColorSpace(hn.copy(this),e),Math.round(H(hn.r*255,0,255))*65536+Math.round(H(hn.g*255,0,255))*256+Math.round(H(hn.b*255,0,255))}getHexString(e=Re){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(hn.copy(this),t);let n=hn.r,r=hn.g,i=hn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Re){K.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,r=hn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(fn),this.setHSL(fn.h+e,fn.s+t,fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fn),e.getHSL(pn);let n=ot(fn.h,pn.h,t),r=ot(fn.s,pn.s,t),i=ot(fn.l,pn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new q;q.NAMES=dn;var gn=class extends sn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ut,this.environmentIntensity=1,this.environmentRotation=new Ut,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_n=new W,vn=new W,yn=new W,bn=new W,xn=new W,Sn=new W,Cn=new W,wn=new W,Tn=new W,En=new W,Dn=new Ot,On=new Ot,kn=new Ot,An=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),_n.subVectors(e,t),r.cross(_n);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){_n.subVectors(r,t),vn.subVectors(n,t),yn.subVectors(e,t);let a=_n.dot(_n),o=_n.dot(vn),s=_n.dot(yn),c=vn.dot(vn),l=vn.dot(yn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,bn)!==null&&bn.x>=0&&bn.y>=0&&bn.x+bn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,bn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,bn.x),s.addScaledVector(a,bn.y),s.addScaledVector(o,bn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Dn.setScalar(0),On.setScalar(0),kn.setScalar(0),Dn.fromBufferAttribute(e,t),On.fromBufferAttribute(e,n),kn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Dn,i.x),a.addScaledVector(On,i.y),a.addScaledVector(kn,i.z),a}static isFrontFacing(e,t,n,r){return _n.subVectors(n,t),vn.subVectors(e,t),_n.cross(vn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),vn.subVectors(this.a,this.b),_n.cross(vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;xn.subVectors(r,n),Sn.subVectors(i,n),wn.subVectors(e,n);let s=xn.dot(wn),c=Sn.dot(wn);if(s<=0&&c<=0)return t.copy(n);Tn.subVectors(e,r);let l=xn.dot(Tn),u=Sn.dot(Tn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(xn,a);En.subVectors(e,i);let f=xn.dot(En),p=Sn.dot(En);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Sn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Cn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Cn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(xn,a).addScaledVector(Sn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Nn):Nn.fromBufferAttribute(r,t),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Pn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Pn.copy(e.boundingBox)),Pn.applyMatrix4(e.matrixWorld),this.union(Pn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vn),Hn.subVectors(this.max,Vn),Fn.subVectors(e.a,Vn),In.subVectors(e.b,Vn),Ln.subVectors(e.c,Vn),Rn.subVectors(In,Fn),zn.subVectors(Ln,In),Bn.subVectors(Fn,Ln);let t=[0,-Rn.z,Rn.y,0,-zn.z,zn.y,0,-Bn.z,Bn.y,Rn.z,0,-Rn.x,zn.z,0,-zn.x,Bn.z,0,-Bn.x,-Rn.y,Rn.x,0,-zn.y,zn.x,0,-Bn.y,Bn.x,0];return!Gn(t,Fn,In,Ln,Hn)||(t=[1,0,0,0,1,0,0,0,1],!Gn(t,Fn,In,Ln,Hn))?!1:(Un.crossVectors(Rn,zn),t=[Un.x,Un.y,Un.z],Gn(t,Fn,In,Ln,Hn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mn=[new W,new W,new W,new W,new W,new W,new W,new W],Nn=new W,Pn=new jn,Fn=new W,In=new W,Ln=new W,Rn=new W,zn=new W,Bn=new W,Vn=new W,Hn=new W,Un=new W,Wn=new W;function Gn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Wn.fromArray(e,a);let o=i.x*Math.abs(Wn.x)+i.y*Math.abs(Wn.y)+i.z*Math.abs(Wn.z),s=t.dot(Wn),c=n.dot(Wn),l=r.dot(Wn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Kn=new W,qn=new U,Jn=0,J=class extends et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ve,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ct(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix3(e),this.setXY(t,qn.x,qn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix3(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?lt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ut(e,this.array):Math.round(e*t)}},Yn=class extends J{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Xn=class extends J{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Zn=class extends J{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qn=new jn,$n=new W,er=new W,tr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Qn.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$n.subVectors(e,this.center);let t=$n.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector($n,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($n.copy(e.center).add(er)),this.expandByPoint($n.copy(e.center).sub(er))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},nr=0,rr=new Nt,ir=new sn,ar=new W,or=new jn,sr=new jn,cr=new W,lr=class e extends et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=it(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(We(e)?Xn:Yn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return rr.makeRotationFromQuaternion(e),this.applyMatrix4(rr),this}rotateX(e){return rr.makeRotationX(e),this.applyMatrix4(rr),this}rotateY(e){return rr.makeRotationY(e),this.applyMatrix4(rr),this}rotateZ(e){return rr.makeRotationZ(e),this.applyMatrix4(rr),this}translate(e,t,n){return rr.makeTranslation(e,t,n),this.applyMatrix4(rr),this}scale(e,t,n){return rr.makeScale(e,t,n),this.applyMatrix4(rr),this}lookAt(e){return ir.lookAt(e),ir.updateMatrix(),this.applyMatrix4(ir.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Zn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];or.setFromBufferAttribute(n),this.morphTargetsRelative?(cr.addVectors(this.boundingBox.min,or.min),this.boundingBox.expandByPoint(cr),cr.addVectors(this.boundingBox.max,or.max),this.boundingBox.expandByPoint(cr)):(this.boundingBox.expandByPoint(or.min),this.boundingBox.expandByPoint(or.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(or.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];sr.setFromBufferAttribute(n),this.morphTargetsRelative?(cr.addVectors(or.min,sr.min),or.expandByPoint(cr),cr.addVectors(or.max,sr.max),or.expandByPoint(cr)):(or.expandByPoint(sr.min),or.expandByPoint(sr.max))}or.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)cr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(cr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)cr.fromBufferAttribute(a,t),o&&(ar.fromBufferAttribute(e,t),cr.add(ar)),r=Math.max(r,n.distanceToSquared(cr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new J(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new J(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cr.fromBufferAttribute(e,t),cr.normalize(),e.setXYZ(t,cr.x,cr.y,cr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new J(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ve,this.updateRanges=[],this.version=0,this.uuid=it()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function dr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=it()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var fr=new W,pr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ct(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyMatrix4(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.applyNormalMatrix(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fr.fromBufferAttribute(this,t),fr.transformDirection(e),this.setXYZ(t,fr.x,fr.y,fr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ye(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new J(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ye(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?lt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ut(e,this.data.array):Math.round(e*t)}},mr=new W,hr=new W,gr=new G,_r=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mr.subVectors(n,t).cross(hr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gr.getNormalMatrix(e),r=this.coplanarPoint(mr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vr=0,yr=class extends et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=it(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Be,this.stencilZFail=Be,this.stencilZPass=Be,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _r().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},br=new W,xr=new W,Sr=new W,Cr=new W,wr=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(br.copy(this.origin).addScaledVector(this.direction,t),br.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xr.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),Cr.copy(this.origin).sub(xr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Sr),o=Cr.dot(this.direction),s=-Cr.dot(Sr),c=Cr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xr).addScaledVector(Sr,d),f}intersectSphere(e,t){if(e.radius<0)return null;br.subVectors(e.center,this.origin);let n=br.dot(this.direction),r=br.dot(br)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,br)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,P=E-ne*D,ie=O-M*A,ae=k-ne*A,oe=ee-M*te,se=j-ne*te,ce=oe*ae-se*ie,F=re*se-P*oe,le=ie*P-ae*re;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=N*(ce*D+F*A+le*te);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tr=class extends yr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ut,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Er=new Nt,Dr=new wr,Or=new tr,kr=new W,Ar=new W,jr=new W,Mr=new W,Nr=new W,Pr=new W,Fr=new W,Ir=new W,Lr=class extends sn{constructor(e=new lr,t=new Tr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Pr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Nr.fromBufferAttribute(s,e),a?Pr.addScaledVector(Nr,r):Pr.addScaledVector(Nr.sub(t),r))}t.add(Pr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(i),Dr.copy(e.ray).recast(e.near),Or.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(Or,kr)===null||Dr.origin.distanceToSquared(kr)>(e.far-e.near)**2)||(Er.copy(i).invert(),Dr.copy(e.ray).applyMatrix4(Er),(n.boundingBox===null||Dr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Dr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=zr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=zr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=zr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=zr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Rr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ir.copy(s),Ir.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ir);return l<n.near||l>n.far?null:{distance:l,point:Ir.clone(),object:e}}function zr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ar),e.getVertexPosition(c,jr),e.getVertexPosition(l,Mr);let u=Rr(e,t,n,r,Ar,jr,Mr,Fr);if(u){let e=new W;An.getBarycoord(Fr,Ar,jr,Mr,e),i&&(u.uv=An.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=An.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=An.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};An.getNormal(Ar,jr,Mr,t.normal),u.face=t,u.barycoord=e}return u}var Br=class extends Dt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vr=class extends J{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new tr,Ur=new U(.5,.5),Wr=new W,Gr=class{constructor(e=new _r,t=new _r,n=new _r,r=new _r,i=new _r,a=new _r){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ue,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476+Ur.distanceTo(e.center),Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Wr.x=r.normal.x>0?e.max.x:e.min.x,Wr.y=r.normal.y>0?e.max.y:e.min.y,Wr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kr=new Nt,qr=class e{constructor(){this.coordinateSystem=Ue,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Kr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Gr),n[e].setFromProjectionMatrix(Kr,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Gr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Jr=class extends yr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yr=new W,Xr=new W,Zr=new Nt,Qr=new wr,$r=new tr,ei=new W,ti=new W,ni=class extends sn{constructor(e=new lr,t=new Jr){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Yr.fromBufferAttribute(t,e-1),Xr.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Yr.distanceTo(Xr);e.setAttribute(`lineDistance`,new Zn(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),$r.radius+=i,e.ray.intersectsSphere($r)===!1)return;Zr.copy(r).invert(),Qr.copy(e.ray).applyMatrix4(Zr);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ri(this,e,Qr,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ri(this,e,Qr,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ri(this,e,Qr,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ri(this,e,Qr,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ri(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Yr.fromBufferAttribute(s,i),Xr.fromBufferAttribute(s,a),n.distanceSqToSegment(Yr,Xr,ei,ti)>r)return;ei.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ei);if(!(c<t.near||c>t.far))return{distance:c,point:ti.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ii=new W,ai=new W,oi=class extends ni{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ii.fromBufferAttribute(t,e),ai.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ii.distanceTo(ai);e.setAttribute(`lineDistance`,new Zn(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},si=class extends yr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ci=new Nt,li=new wr,ui=new tr,di=new W,fi=class extends sn{constructor(e=new lr,t=new si){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ui.copy(n.boundingSphere),ui.applyMatrix4(r),ui.radius+=i,e.ray.intersectsSphere(ui)===!1)return;ci.copy(r).invert(),li.copy(e.ray).applyMatrix4(ci);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);di.fromBufferAttribute(l,n),pi(di,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)di.fromBufferAttribute(l,a),pi(di,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pi(e,t,n,r,i,a,o){let s=li.distanceSqToPoint(e);if(s<n){let n=new W;li.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var mi=class extends Dt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hi=class extends Dt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ct(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gi=class extends hi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_i=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vi=class e extends lr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Zn(c,3)),this.setAttribute(`normal`,new Zn(l,3)),this.setAttribute(`uv`,new Zn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yi=class e extends lr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Zn(i,3)),this.setAttribute(`normal`,new Zn(i.slice(),3)),this.setAttribute(`uv`,new Zn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},bi=class e extends yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},xi=class e extends lr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Zn(p,3)),this.setAttribute(`normal`,new Zn(m,3)),this.setAttribute(`uv`,new Zn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Si=class e extends lr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Zn(p,3)),this.setAttribute(`normal`,new Zn(m,3)),this.setAttribute(`uv`,new Zn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ci(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ti(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Ti(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wi(e){let t={};for(let n=0;n<e.length;n++){let r=Ci(e[n]);for(let e in r)t[e]=r[e]}return t}function Ti(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ei(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Di(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var Oi={clone:Ci,merge:wi},ki=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ai=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Y=class extends yr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ki,this.fragmentShader=Ai,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=Ei(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ot().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Nt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ji=class extends Y{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Mi=class extends yr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Le,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ni=class extends yr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pi(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Fi(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ii=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Li=class extends Ii{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fe,endingEnd:Fe}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ie:i=e,o=2*t-n;break;case L:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ie:a=e,s=2*n-t;break;case L:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ri=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},zi=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Bi=class extends Ii{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ui(n,t,g,y,r);i[p]=Vi(x,o,_,b,m)}return i}};function Vi(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Hi(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ui(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Vi(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Hi(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Wi=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Pi(t,this.TimeBufferType),this.values=Pi(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pi(e.times,Array),values:Pi(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Fi(e.settings)&&(n.settings={inTangents:Pi(e.settings.inTangents,Array),outTangents:Pi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ri(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Li(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bi(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Me:t=this.InterpolantFactoryMethodDiscrete;break;case Ne:t=this.InterpolantFactoryMethodLinear;break;case I:t=this.InterpolantFactoryMethodSmooth;break;case Pe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Me;case this.InterpolantFactoryMethodLinear:return Ne;case this.InterpolantFactoryMethodSmooth:return I;case this.InterpolantFactoryMethodBezier:return Pe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Fi(this.settings)&&(Gi(this.settings.inTangents,e),Gi(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Fi(this.settings)&&(Ki(this.settings.inTangents,e),Ki(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ge(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===I,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Fi(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Gi(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ki(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Wi.prototype.ValueTypeName=``,Wi.prototype.TimeBufferType=Float32Array,Wi.prototype.ValueBufferType=Float32Array,Wi.prototype.DefaultInterpolation=Ne;var qi=class extends Wi{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName=`bool`,qi.prototype.ValueBufferType=Array,qi.prototype.DefaultInterpolation=Me,qi.prototype.InterpolantFactoryMethodLinear=void 0,qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}};Ji.prototype.ValueTypeName=`color`;var Yi=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}};Yi.prototype.ValueTypeName=`number`;var Xi=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)dt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Zi=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Xi(this.times,this.values,this.getValueSize(),e)}};Zi.prototype.ValueTypeName=`quaternion`,Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Wi{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName=`string`,Qi.prototype.ValueBufferType=Array,Qi.prototype.DefaultInterpolation=Me,Qi.prototype.InterpolantFactoryMethodLinear=void 0,Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Wi{constructor(e,t,n,r){super(e,t,n,r)}};$i.prototype.ValueTypeName=`vector`;var ea=new W,ta=new dt,na=new W,ra=class extends sn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Ue,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,na),na.x===1&&na.y===1&&na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,na.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ea,ta,na),na.x===1&&na.y===1&&na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,na.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ia=new W,aa=new U,oa=new U,sa=class extends ra{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rt*2*Math.atan(Math.tan(nt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ia.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ia.x,ia.y).multiplyScalar(-e/ia.z),ia.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ia.x,ia.y).multiplyScalar(-e/ia.z)}getViewSize(e,t){return this.getViewBounds(e,aa,oa),t.subVectors(oa,aa)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ca=class extends ra{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},la=class extends lr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ua=-90,da=1,fa=class extends sn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sa(ua,da,e,t);r.layers=this.layers,this.add(r);let i=new sa(ua,da,e,t);i.layers=this.layers,this.add(i);let a=new sa(ua,da,e,t);a.layers=this.layers,this.add(a);let o=new sa(ua,da,e,t);o.layers=this.layers,this.add(o);let s=new sa(ua,da,e,t);s.layers=this.layers,this.add(s);let c=new sa(ua,da,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pa=class extends sa{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ma=`\\[\\]\\.:\\/`,ha=RegExp(`[\\[\\]\\.:\\/]`,`g`),ga=`[^\\[\\]\\.:\\/]`,_a=`[^`+ma.replace(`\\.`,``)+`]`,va=`((?:WC+[\\/:])*)`.replace(`WC`,ga),ya=`(WCOD+)?`.replace(`WCOD`,_a),ba=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ga),xa=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ga),Sa=RegExp(`^`+va+ya+ba+xa+`$`),Ca=[`material`,`materials`,`bones`,`map`],wa=class{constructor(e,t,n){let r=n||Ta.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ta=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ha,``)}static parseTrackName(e){let t=Sa.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ca.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;V(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ta.Composite=wa,Ta.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ta.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ta.prototype.GetterByBindingType=[Ta.prototype._getValue_direct,Ta.prototype._getValue_array,Ta.prototype._getValue_arrayElement,Ta.prototype._getValue_toArray],Ta.prototype.SetterByBindingTypeAndVersioning=[[Ta.prototype._setValue_direct,Ta.prototype._setValue_direct_setNeedsUpdate,Ta.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ta.prototype._setValue_array,Ta.prototype._setValue_array_setNeedsUpdate,Ta.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ta.prototype._setValue_arrayElement,Ta.prototype._setValue_arrayElement_setNeedsUpdate,Ta.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ta.prototype._setValue_fromArray,Ta.prototype._setValue_fromArray_setNeedsUpdate,Ta.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ea=class extends ur{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Da(e,t,n,r){let i=Oa(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ie:return Math.max(e,16)*Math.max(t,8)/4;case N:case P:return Math.max(e,8)*Math.max(t,8)/2;case ae:case oe:case ce:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Oa(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function ka(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Aa(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`},Z={common:{diffuse:{value:new q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(16777215)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},ja={basic:{uniforms:wi([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:wi([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:wi([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:wi([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:wi([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new q(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:wi([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:wi([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:wi([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:wi([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:wi([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:wi([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:wi([Z.common,Z.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:wi([Z.lights,Z.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};ja.physical={uniforms:wi([ja.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var Ma={r:0,b:0,g:0},Na=new Nt,Pa=new G;Pa.set(-1,0,0,0,1,0,0,0,1);function Fa(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Lr(new vi(1,1,1),new Y({name:`BackgroundCubeMaterial`,uniforms:Ci(ja.backgroundCube.uniforms),vertexShader:ja.backgroundCube.vertexShader,fragmentShader:ja.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Na.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Pa),l.material.toneMapped=K.getTransfer(i.colorSpace)!==ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Lr(new xi(2,2),new Y({name:`BackgroundMaterial`,uniforms:Ci(ja.background.uniforms),vertexShader:ja.background.vertexShader,fragmentShader:ja.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ma,Di(e)),n.buffers.color.setClear(Ma.r,Ma.g,Ma.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ia(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function La(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Ra(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function za(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _r,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ba=class extends At{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new mi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vi(5,5,5),i=new Y({name:`CubemapFromEquirect`,uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Lr(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new fa(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Va=256,Ha=3,Ua=20,Wa=256,Ga=16,Ka=3,qa=new W,Ja=new q,Ya=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fa(1,10,null),this._boxMesh=new Lr(new vi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=qa}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Ja));let h=new fa(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=no(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=to(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Va,st(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Va:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xa(e,!1,!1),n=Math.log2(e)-Ha;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xa(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=no()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=to()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Qa(),this._integrationMaterial=$a());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ga);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ka)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Wa*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=eo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Xa(e,t,n){return new Ba(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:R,depthBuffer:n})}function Za(e,t,n){return new Y({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Qa(){return Za(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wa}u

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
	`)}function $a(){return Za(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ga}},`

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
	`)}function eo(){return Za(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ua}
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
	`)}function to(){return Za(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function no(){return Za(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ro(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Ba(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Ya(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Ya(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function io(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ze(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ao(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Xn:Yn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function oo(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function so(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function co(e,t,n){let r=new WeakMap,i=new Ot;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new jt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new U(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function lo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var uo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function fo(e,t,n,r,i,a){let o=new At(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new lr;u.setAttribute(`position`,new Zn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Zn([0,2,0,0,2,0],2));let d=new ji({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Lr(u,d),p=new ca(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new At(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new At(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=uo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var po=new Dt,mo=new hi(1,1),ho=new gi(1),go=new jt,_o=new Mt,vo=new mi,yo=[],bo=[],xo=new Float32Array(16),So=new Float32Array(9),Co=new Float32Array(4);function wo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=yo[i];if(a===void 0&&(a=new Float32Array(i),yo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function To(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Eo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Do(e,t){let n=bo[t];n===void 0&&(n=new Int32Array(t),bo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Oo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ko(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(To(n,t))return;e.uniform2fv(this.addr,t),Eo(n,t)}}function Ao(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(To(n,t))return;e.uniform3fv(this.addr,t),Eo(n,t)}}function jo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(To(n,t))return;e.uniform4fv(this.addr,t),Eo(n,t)}}function Mo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(To(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Eo(n,t)}else{if(To(n,r))return;Co.set(r),e.uniformMatrix2fv(this.addr,!1,Co),Eo(n,r)}}function No(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(To(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Eo(n,t)}else{if(To(n,r))return;So.set(r),e.uniformMatrix3fv(this.addr,!1,So),Eo(n,r)}}function Po(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(To(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Eo(n,t)}else{if(To(n,r))return;xo.set(r),e.uniformMatrix4fv(this.addr,!1,xo),Eo(n,r)}}function Fo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Io(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(To(n,t))return;e.uniform2iv(this.addr,t),Eo(n,t)}}function Lo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(To(n,t))return;e.uniform3iv(this.addr,t),Eo(n,t)}}function Ro(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(To(n,t))return;e.uniform4iv(this.addr,t),Eo(n,t)}}function zo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Bo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(To(n,t))return;e.uniform2uiv(this.addr,t),Eo(n,t)}}function Vo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(To(n,t))return;e.uniform3uiv(this.addr,t),Eo(n,t)}}function Ho(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(To(n,t))return;e.uniform4uiv(this.addr,t),Eo(n,t)}}function Uo(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Wo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Uo(mo):po,n.setTexture2D(t||a,i)}function Go(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_o,i)}function Ko(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Uo(ho):vo,n.setTextureCube(t||a,i)}function qo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||go,i)}function Jo(e){switch(e){case 5126:return Oo;case 35664:return ko;case 35665:return Ao;case 35666:return jo;case 35674:return Mo;case 35675:return No;case 35676:return Po;case 5124:case 35670:return Fo;case 35667:case 35671:return Io;case 35668:case 35672:return Lo;case 35669:case 35673:return Ro;case 5125:return zo;case 36294:return Bo;case 36295:return Vo;case 36296:return Ho;case 35678:case 36198:case 36298:case 36306:case 35682:return Wo;case 35679:case 36299:case 36307:return Go;case 35680:case 36300:case 36308:case 36293:return Ko;case 36289:case 36303:case 36311:case 36292:return qo}}function Yo(e,t){e.uniform1fv(this.addr,t)}function Xo(e,t){let n=wo(t,this.size,2);e.uniform2fv(this.addr,n)}function Zo(e,t){let n=wo(t,this.size,3);e.uniform3fv(this.addr,n)}function Qo(e,t){let n=wo(t,this.size,4);e.uniform4fv(this.addr,n)}function $o(e,t){let n=wo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function es(e,t){let n=wo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ts(e,t){let n=wo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ns(e,t){e.uniform1iv(this.addr,t)}function rs(e,t){e.uniform2iv(this.addr,t)}function is(e,t){e.uniform3iv(this.addr,t)}function as(e,t){e.uniform4iv(this.addr,t)}function os(e,t){e.uniform1uiv(this.addr,t)}function ss(e,t){e.uniform2uiv(this.addr,t)}function cs(e,t){e.uniform3uiv(this.addr,t)}function ls(e,t){e.uniform4uiv(this.addr,t)}function us(e,t,n){let r=this.cache,i=t.length,a=Do(n,i);To(r,a)||(e.uniform1iv(this.addr,a),Eo(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Uo(mo):po;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ds(e,t,n){let r=this.cache,i=t.length,a=Do(n,i);To(r,a)||(e.uniform1iv(this.addr,a),Eo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_o,a[e])}function fs(e,t,n){let r=this.cache,i=t.length,a=Do(n,i);To(r,a)||(e.uniform1iv(this.addr,a),Eo(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Uo(ho):vo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ps(e,t,n){let r=this.cache,i=t.length,a=Do(n,i);To(r,a)||(e.uniform1iv(this.addr,a),Eo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||go,a[e])}function ms(e){switch(e){case 5126:return Yo;case 35664:return Xo;case 35665:return Zo;case 35666:return Qo;case 35674:return $o;case 35675:return es;case 35676:return ts;case 5124:case 35670:return ns;case 35667:case 35671:return rs;case 35668:case 35672:return is;case 35669:case 35673:return as;case 5125:return os;case 36294:return ss;case 36295:return cs;case 36296:return ls;case 35678:case 36198:case 36298:case 36306:case 35682:return us;case 35679:case 36299:case 36307:return ds;case 35680:case 36300:case 36308:case 36293:return fs;case 36289:case 36303:case 36311:case 36292:return ps}}var hs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jo(t.type)}},gs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ms(t.type)}},_s=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},vs=/(\w+)(\])?(\[|\.)?/g;function ys(e,t){e.seq.push(t),e.map[t.id]=t}function bs(e,t,n){let r=e.name,i=r.length;for(vs.lastIndex=0;;){let a=vs.exec(r),o=vs.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){ys(n,l===void 0?new hs(s,e,t):new gs(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _s(s),ys(n,e)),n=e}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);bs(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Ss(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Cs=37297,ws=0;function Ts(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Es=new G;function Ds(e){K._getMatrix(Es,K.workingColorSpace,e);let t=`mat3( ${Es.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case z:return[t,`LinearTransferOETF`];case ze:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Os(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ts(e.getShaderSource(t),r)}return i}function ks(e,t){let n=Ds(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var As={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function js(e,t){let n=As[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ms=new W;function Ns(){return K.getLuminanceCoefficients(Ms),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ms.x.toFixed(4)}, ${Ms.y.toFixed(4)}, ${Ms.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ps(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ls).join(`
`)}function Fs(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Is(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ls(e){return e!==``}function Rs(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zs(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bs=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vs(e){return e.replace(Bs,Hs)}function Hs(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Vs(n)}var Us=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ws(e){return e.replace(Us,Gs)}function Gs(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ks(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var qs={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Js(e){return qs[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ys={302:`ENVMAP_MODE_REFRACTION`};function Xs(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ys[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Zs={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Qs(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Zs[e.combine]||`ENVMAP_BLENDING_NONE`}function $s(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Js(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Xs(n),d=Qs(n),f=Ps(n),p=Fs(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ls).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ls).join(`
`),g.length>0&&(g+=`
`)):(h=[Ks(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ls).join(`
`),g=[Ks(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:js(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,ks(`linearToOutputTexel`,n.outputColorSpace),Ns(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ls).join(`
`)),o=Vs(o),o=Rs(o,n),o=zs(o,n),s=Vs(s),s=Rs(s,n),s=zs(s,n),o=Ws(o),s=Ws(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Ss(i,i.VERTEX_SHADER,v),x=Ss(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Os(i,b,`vertex`),n=Os(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new xs(i,m),w=Is(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Cs)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ws++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var ec=0,tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nc(e),t.set(e,n)),n}},nc=class{constructor(e){this.id=ec++,this.code=e,this.usedTimes=0}};function rc(e){return e===1030||e===37490||e===36285}function ic(e,t,n,r,i,a){let o=new Wt,s=new tc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=ja[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,P=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?L.length-1:null,envMapSize:re?L[0].width:null,aoMap:P,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&rc(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:P&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=ja[t];n=Oi.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new $s(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function ac(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function oc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||oc),r.length>1&&r.sort(t||sc),i.length>1&&i.sort(t||sc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function lc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new cc,e.set(t,[i])):n>=r.length?(i=new cc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function uc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function dc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var fc=0;function pc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mc(e){let t=new uc,n=dc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new Nt,o=new Nt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(pc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=fc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function hc(e){let t=new mc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function gc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hc(e),t.set(n,[a])):r>=i.length?(a=new hc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var _c=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vc=`uniform sampler2D shadow_pass;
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
}`,yc=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],bc=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],xc=new Nt,Sc=new W,Cc=new W;function wc(e,t,n){let i=new Gr,a=new U,s=new U,c=new Ot,l=new Mi,u=new Ni,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new Y({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:_c,fragmentShader:vc}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new lr;y.setAttribute(`position`,new J(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Lr(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){B(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new At(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new hi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Ba(a.x),p.map.depthTexture=new gi(a.x,m)):(p.map=new At(a.x,a.y),p.map.depthTexture=new hi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sc.setFromMatrixPosition(d.matrixWorld),e.position.copy(Sc),Cc.copy(e.position),Cc.add(yc[t]),e.up.copy(bc[t]),e.lookAt(Cc),e.updateMatrixWorld(),n.makeTranslation(-Sc.x,-Sc.y,-Sc.z),xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(xc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new At(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tc(e,t){function n(){let t=!1,n=new Ot,r=null,i=new Ot(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=$e[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},P=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Ot().fromArray(P),oe=new Ot().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(te&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function Ce(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function L(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Re(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function R(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:Re,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:R}}function Ec(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ke(`canvas`)}function O(e,t,n){let r=1,i=R(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?z:K.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ie(e.target)}function P(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,P),N(e),F(e)}function oe(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function F(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ie(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let le=0;function ue(){le=0}function de(){return le}function fe(e){le=e}function pe(){let e=le;return e>=p.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),le+=1,e}function me(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function he(e,t){let n=f.get(e);if(e.isVideoTexture&&Le(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Ee(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ge(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Ee(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))}function _e(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Ee(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function ve(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?De(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let ye={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},be={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},xe={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function Se(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,ye[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,ye[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,ye[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,be[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,be[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,xe[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function Ce(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=me(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function we(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Te(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=we(r.start,t.width,4),c=we(n.start,t.width,4);r.start<=o+1&&s===c&&we(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function Ee(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=Ce(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=K.getPrimaries(K.workingColorSpace),n=t.colorSpace===``?null:K.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Re(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);Se(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&Te(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Da(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Da(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=R(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=R(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function De(e,t,n){if(t.image.length!==6)return;let r=Ce(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=K.getPrimaries(K.workingColorSpace),o=t.colorSpace===``?null:K.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Re(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);Se(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=R(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Oe(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),L(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Ie(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function ke(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;L(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ie(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ie(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);L(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Ie(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Ie(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Ae(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ve(t.depthTexture,0):he(t.depthTexture,0);let o=i.__webglTexture,s=Ie(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)L(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)L(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function je(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Ae(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Ae(t.__webglFramebuffer[0],e,0):Ae(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),ke(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),ke(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Me(e,t,n){let r=f.get(e);t!==void 0&&Oe(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&je(e)}function Ne(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,P),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&L(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Ie(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),ke(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),Se(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Oe(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Oe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),Se(o,r),Oe(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),Se(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Oe(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Oe(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&je(e)}function I(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}}let Pe=[];function Fe(e){if(e.samples>0){if(L(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Pe.length=0,Pe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Pe.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Pe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Ie(e){return Math.min(p.maxSamples,e.samples)}function L(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Le(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Re(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function R(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=pe,this.resetTextureUnits=ue,this.getTextureUnits=de,this.setTextureUnits=fe,this.setTexture2D=he,this.setTexture2DArray=ge,this.setTexture3D=_e,this.setTextureCube=ve,this.rebindTextures=Me,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=L,this.dispose=oe}function Dc(e,t){function n(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Oc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kc=`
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

}`,Ac=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _i(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Y({vertexShader:Oc,fragmentShader:kc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lr(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new Ac,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new U,k=null,A=null,ee=new sa;ee.viewport=new Ot;let j=new sa;j.viewport=new Ot;let te=[ee,j],M=new pa,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new un,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new un,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new un,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function P(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,P),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,P),r.addEventListener(`inputsourceschange`,ie),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new At(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new hi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new At(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=rt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let se=null;function ce(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new sa,o.layers.enable(n),o.viewport=new Ot,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new _i,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let F=new ka;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},Mc=new Nt,Nc=new G;Nc.set(-1,0,0,0,1,0,0,0,1);function Pc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Di(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Mc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Nc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Fc(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ic=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Lc=null;function Rc(){return Lc===null&&(Lc=new Br(Ic,16,16,k,g),Lc.name=`DFG_LUT`,Lc.minFilter=o,Lc.magFilter=o,Lc.wrapS=t,Lc.wrapT=t,Lc.generateMipmaps=!1,Lc.needsUpdate=!0),Lc}var zc=class{constructor(e={}){let{canvas:t=qe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,P=null,ie=null,ae=null,oe=null;this._outputColorSpace=Re;let se=0,ce=0,F=null,le=-1,ue=null,de=new Ot,fe=new Ot,pe=null,me=new q(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Ot(0,0,ge,_e),Se=new Ot(0,0,ge,_e),Ce=!1,we=new Gr,Te=new qr,Ee=!1,De=!1,Oe=new Nt,ke=new W,Ae=new Ot,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return F===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,R,z,ze,Be,Ve,He,We,Ge,Ke,Je,Xe,Ze,$e,et,tt,nt,rt,it,H;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}at()}catch(e){throw t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),V(`WebGLRenderer: `+e.message),e}function at(){Fe=new io(I),Fe.init(),rt=new Dc(I,Fe),Ie=new Ra(I,Fe,e,rt),L=new Tc(I,Fe),Ie.reversedDepthBuffer&&h&&L.buffers.depth.setReversed(!0),ie=I.createFramebuffer(),ae=I.createFramebuffer(),oe=I.createFramebuffer(),Le=new so(I),R=new ac,z=new Ec(I,Fe,L,R,Ie,rt,Le),ze=new ro(N),Be=new Aa(I),it=new Ia(I,Be),Ve=new ao(I,Be,Le,it),He=new lo(I,Ve,Be,it,Le),et=new co(I,Ie,z),Xe=new za(R),We=new ic(N,ze,Fe,Ie,it,Xe),Ge=new Pc(N,R),Ke=new lc,Je=new gc(Fe),$e=new Fa(N,ze,L,He,x,s),Ze=new wc(N,He,Ie),H=new Fc(I,Le,Ie,L),tt=new La(I,Fe,Le),nt=new oo(I,Fe,Le),Le.programs=We.programs,N.capabilities=Ie,N.extensions=Fe,N.properties=R,N.renderLists=Ke,N.shadowMap=Ze,N.state=L,N.info=Le}S!==1009&&(ne=new fo(S,t.width,t.height,o,r,i));let ot=new jc(N,I);this.xr=ot,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){ot.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=C.has(t)}if(e){let e=F.texture.type,t=w.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,I.clearBufferuiv(I.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,I.clearBufferiv(I.COLOR,0,E))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),P=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),$e.dispose(),Ke.dispose(),Je.dispose(),z.dispose(),R.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),it.dispose(),H.dispose(),We.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,mt),ot.removeEventListener(`sessionend`,ht),gt.stop()};function st(e){e.preventDefault(),Ye(`WebGLRenderer: Context Lost.`),re=!0}function ct(){Ye(`WebGLRenderer: Context Restored.`),re=!1;let e=Le.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;at(),Le.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function lt(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),U(t)}function U(e){dt(e),R.remove(e)}function dt(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=Be.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n,r){P!==null&&e.isNodeMaterial&&P.setObject(r,e),Ee===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Ct(e,t,r),e.side=0,e.needsUpdate=!0,Ct(e,t,r),e.side=2):Ct(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),P!==null&&P.renderStart(e,t,n),j=Je.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),P!==null&&P.updateLights(j.state.lightsArray),De=this.localClippingEnabled,Ee=Xe.init(this.clippingPlanes,De),Ee===!0&&Xe.setGlobalState(this.clippingPlanes,t),P!==null&&Ze.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ft(o,n,t,e),r.add(o)}else ft(i,n,t,e),r.add(i)}}),j=M.pop(),P!==null&&P.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function G(e){pt&&pt(e)}function mt(){gt.stop()}function ht(){gt.start()}let gt=new ka;gt.setAnimationLoop(G),typeof self<`u`&&gt.setContext(self),this.setAnimationLoop=function(e){pt=e,ot.setAnimationLoop(e),e===null?gt.stop():gt.start()},ot.addEventListener(`sessionstart`,mt),ot.addEventListener(`sessionend`,ht),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;P!==null&&P.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=ne!==null&&(F===null||n)&&ne.begin(N,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,F),j=Je.get(e,M.length),j.init(t),j.state.textureUnits=z.getTextureUnits(),M.push(j),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,Ue,t.reversedDepth),De=this.localClippingEnabled,Ee=Xe.init(this.clippingPlanes,De),k=Ke.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&_t(e,t,-1/0,N.sortObjects)}_t(e,t,0,N.sortObjects),k.finish(),P!==null&&P.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(ye,be),Me=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Me&&$e.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&Xe.beginShadows();let i=j.state.shadowsArray;if(Ze.render(i,e,t),Ee===!0&&Xe.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];yt(n,r,e,a)}Me&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vt(k,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),Me&&$e.render(e),vt(k,e,t)}F!==null&&ce===0&&(z.updateMultisampleRenderTarget(F),z.updateRenderTargetMipmap(F)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),it.resetDefaultState(),le=-1,ue=null,M.pop(),M.length>0?(j=M[M.length-1],z.setTextureUnits(j.state.textureUnits),Ee===!0&&Xe.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,P!==null&&P.renderEnd()};function _t(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=He.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&k.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)_t(i[e],t,n,r)}function vt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ee===!0&&Xe.setGlobalState(N.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new At(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(me),he=N.getClearAlpha(),he<1&&N.setClearColor(16777215,.5),N.clear(),Me&&$e.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ee===!0&&Xe.setGlobalState(N.clippingPlanes,r),bt(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(me,he),p!==void 0&&(r.viewport=p),N.toneMapping=f}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xt(o,t,n,s,l,c)}}function xt(e,t,n,r,i,a){P!==null&&i.isNodeMaterial&&P.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function St(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Ct(e,t,n){t.isScene!==!0&&(t=je);let r=R.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=We.getUniforms(e),P!==null&&e.isNodeMaterial&&P.build(e,n,s),e.onBeforeCompile(s,N),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),Et(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=St(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function wt(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Ct(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=xs.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=je),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?N.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=j.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;Xe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===St(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?wt(r,t,i,s,h):Ct(r,t,i),P&&r.isNodeMaterial&&P.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(L.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==le&&(le=r.id,w=!0),C||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(I,`projectionMatrix`,e.projectionMatrix),E.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&E.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(I,`sunShadowMap`,y.state.sunShadowMap,z),y.state.directionalShadowMap.length>0&&E.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,z),y.state.spotShadowMap.length>0&&E.setValue(I,`spotShadowMap`,y.state.spotShadowMap,z),y.state.pointShadowMap.length>0&&E.setValue(I,`pointShadowMap`,y.state.pointShadowMap,z)),i.isSkinnedMesh){E.setOptional(I,i,`bindMatrix`),E.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(E.setOptional(I,i,`batchingTexture`),E.setValue(I,`batchingTexture`,i._matricesTexture,z),E.setOptional(I,i,`batchingIdTexture`),E.setValue(I,`batchingIdTexture`,i._indirectTexture,z),E.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Rc()),w){if(E.setValue(I,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&kt(O,T),a&&r.fog===!0&&Ge.refreshFogUniforms(O,a),Ge.refreshMaterialUniforms(O,r,ve,_e,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}xs.upload(I,Tt(v),O,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(xs.upload(I,Tt(v),O,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(I,`center`,i.center),E.setValue(I,`modelViewMatrix`,i.modelViewMatrix),E.setValue(I,`normalMatrix`,i.normalMatrix),E.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];H.update(n,S),H.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ie),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function Mt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Mt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Qe(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,ae),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){se=0,ce=0,F=null,L.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ue}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},Bc={bach:{ko:`바흐`,en:`J. S. Bach`,ja:`バッハ`},chopin:{ko:`쇼팽`,en:`Chopin`,ja:`ショパン`},schumann:{ko:`슈만`,en:`Schumann`,ja:`シューマン`},mendelssohn:{ko:`멘델스존`,en:`Mendelssohn`,ja:`メンデルスゾーン`},schubert:{ko:`슈베르트`,en:`Schubert`,ja:`シューベルト`},grieg:{ko:`그리그`,en:`Grieg`,ja:`グリーグ`},beethoven:{ko:`베토벤`,en:`Beethoven`,ja:`ベートーヴェン`},debussy:{ko:`드뷔시`,en:`Debussy`,ja:`ドビュッシー`},satie:{ko:`사티`,en:`Satie`,ja:`サティ`}},Vc=e=>({ko:e,en:e,ja:e}),Hc=Vc(`Musopen`),Uc={ko:`폴 피트먼`,en:`Paul Pitman`,ja:`ポール・ピットマン`},Wc=(e,t,n)=>({ko:e,en:t,ja:n}),Gc=[{id:`goldberg-aria`,when:`day`,by:`bach`,name:Wc(`골드베르크 변주곡 「아리아」`,`Goldberg Variations, Aria`,`ゴルトベルク変奏曲「アリア」`),play:Wc(`이시자카 기미코`,`Kimiko Ishizaka`,`石坂紀美子`)},{id:`nocturne-9-2`,when:`day`,by:`chopin`,name:Wc(`녹턴 Op.9-2`,`Nocturne Op. 9 No. 2`,`夜想曲 Op.9-2`),play:Hc},{id:`prelude-28-15`,when:`day`,by:`chopin`,name:Wc(`전주곡 「빗방울」`,`Prelude “Raindrop”`,`前奏曲「雨だれ」`),play:Hc},{id:`prelude-28-13`,when:`day`,by:`chopin`,name:Wc(`전주곡 Op.28-13`,`Prelude Op. 28 No. 13`,`前奏曲 Op.28-13`),play:Hc},{id:`waltz-a-minor`,when:`day`,by:`chopin`,name:Wc(`왈츠 가단조`,`Waltz in A minor`,`ワルツ イ短調`),play:Hc},{id:`traumerei`,when:`day`,by:`schumann`,name:Wc(`「트로이메라이」`,`“Träumerei”`,`「トロイメライ」`),play:Hc},{id:`gondola-30-6`,when:`day`,by:`mendelssohn`,name:Wc(`「베네치아의 뱃노래」 Op.30-6`,`Venetian Boat Song Op. 30 No. 6`,`「ヴェネツィアの舟歌」Op.30-6`),play:Vc(`Membeth`)},{id:`schubert-664-2`,when:`day`,by:`schubert`,name:Wc(`소나타 D.664 2악장`,`Sonata D. 664, II`,`ソナタ D.664 第2楽章`),play:Hc},{id:`grieg-concerto-2`,when:`day`,by:`grieg`,name:Wc(`피아노 협주곡 2악장`,`Piano Concerto, II. Adagio`,`ピアノ協奏曲 第2楽章`),play:Hc},{id:`moonlight-1`,when:`night`,by:`beethoven`,name:Wc(`「월광」 1악장`,`“Moonlight” Sonata, I`,`「月光」第1楽章`),play:Uc},{id:`pathetique-2`,when:`night`,by:`beethoven`,name:Wc(`「비창」 2악장`,`“Pathétique” Sonata, II`,`「悲愴」第2楽章`),play:Uc},{id:`nocturne-27-2`,when:`night`,by:`chopin`,name:Wc(`녹턴 Op.27-2`,`Nocturne Op. 27 No. 2`,`夜想曲 Op.27-2`),play:Hc},{id:`nocturne-9-1`,when:`night`,by:`chopin`,name:Wc(`녹턴 Op.9-1`,`Nocturne Op. 9 No. 1`,`夜想曲 Op.9-1`),play:Hc},{id:`nocturne-c-sharp`,when:`night`,by:`chopin`,name:Wc(`녹턴 올림다단조`,`Nocturne in C-sharp minor`,`夜想曲 嬰ハ短調`),play:Hc},{id:`nocturne-72-1`,when:`night`,by:`chopin`,name:Wc(`녹턴 Op.72-1`,`Nocturne Op. 72 No. 1`,`夜想曲 Op.72-1`),play:Hc},{id:`child-asleep`,when:`night`,by:`schumann`,name:Wc(`「잠드는 아이」`,`“Child Falling Asleep”`,`「眠りに入る子供」`),play:Hc},{id:`schubert-784-2`,when:`night`,by:`schubert`,name:Wc(`소나타 D.784 2악장`,`Sonata D. 784, II`,`ソナタ D.784 第2楽章`),play:Hc},{id:`clair-de-lune`,when:`night`,by:`debussy`,name:Wc(`「달빛」`,`“Clair de lune”`,`「月の光」`),play:Wc(`라우런스 후드하르트 (CC BY 3.0)`,`Laurens Goedhart (CC BY 3.0)`,`Laurens Goedhart (CC BY 3.0)`)},{id:`gymnopedie-1`,when:`both`,by:`satie`,name:Wc(`짐노페디 1번`,`Gymnopédie No. 1`,`ジムノペディ 第1番`),play:Wc(`케빈 매클라우드 (CC BY 3.0)`,`Kevin MacLeod (CC BY 3.0)`,`Kevin MacLeod (CC BY 3.0)`)}],Kc={asan:[`nocturne-9-2`,`schubert-664-2`,`grieg-concerto-2`,`clair-de-lune`,`nocturne-27-2`,`nocturne-72-1`],lake:[`gondola-30-6`,`prelude-28-15`,`moonlight-1`,`nocturne-9-1`,`nocturne-c-sharp`],farm:[`traumerei`,`waltz-a-minor`,`prelude-28-13`,`child-asleep`,`pathetique-2`],snow:[`goldberg-aria`,`gymnopedie-1`,`schubert-784-2`,`clair-de-lune`]};function qc(e,t,n,r=Math.random()){let i=Gc.filter(e=>e.when===`both`||e.when===`night`===t),a=i.filter(e=>!n.includes(e.id));a.length||(a=i.filter(e=>e.id!==n[n.length-1]));let o=a.filter(t=>Kc[e]?.includes(t.id)),s=o.length?o:a;return s[Math.min(s.length-1,Math.floor(r*s.length))]}var Jc=(e,t)=>`${Bc[e.by][t]} — ${e.name[t]} · ${e.play[t]}`,Yc=.8,Xc=class{show;el=new Audio;gain=null;ctx=null;heard=[];now=null;night=!1;place=`asan`;wrong=0;busy=!1;fails=0;on=!0;constructor(e){this.show=e,this.el.preload=`none`,this.el.addEventListener(`ended`,()=>void this.next(0)),this.el.addEventListener(`playing`,()=>{this.fails=0,this.show(this.now)}),this.el.addEventListener(`error`,()=>{this.now&&++this.fails<4&&setTimeout(()=>void this.next(0),3e3*this.fails)})}start(e){if(this.now)this.on&&this.el.paused&&!this.busy&&this.el.play().catch(()=>{});else{if(e){this.ctx=e;try{this.gain=e.createGain(),this.gain.gain.value=0,e.createMediaElementSource(this.el).connect(this.gain).connect(e.destination)}catch{this.gain=null}}this.next(0)}}mood(e,t,n){let r=e!==this.place;if(this.place=e,this.night=t,!this.now)return;let i=this.now.when!==`both`&&this.now.when===`night`!==t;this.wrong=i?this.wrong+n:0,(r||this.wrong>12)&&!this.busy&&(this.wrong=0,this.next(2.6))}set(e){this.on=e,this.level(e?Yc:0,.5),e?this.now&&!this.busy&&this.el.play().catch(()=>{}):setTimeout(()=>{this.on||this.el.pause()},900)}sleep(e){e?this.el.pause():this.on&&this.now&&!this.busy&&this.el.play().catch(()=>{})}level(e,t){this.gain&&this.ctx?this.gain.gain.setTargetAtTime(e,this.ctx.currentTime,t):this.el.volume=e}async next(e){if(this.busy)return;this.busy=!0,e&&(this.level(0,e/4),await new Promise(t=>setTimeout(t,e*1e3)));let t=qc(this.place,this.night,this.heard);if(this.heard.includes(t.id)&&(this.heard=[]),this.heard.push(t.id),this.now=t,this.el.src=`./music/`+t.id+`.m4a`,this.busy=!1,this.on){this.level(Yc,1.2);try{await this.el.play()}catch{}}}},Zc=.3,Qc=1.5,$c={field:`field-wind`,forest:`forest-wind`};function el(e,t,n){let r=.5+.5*Math.sin(n*.43+1.3*Math.sin(n*.17));return Math.min(1.4,.8+.22*r+.22*Math.max(0,e)+.25*t)}function tl(e){let t=Math.min(1,Math.max(0,e))*Math.PI/2;return{field:Math.cos(t),forest:Math.sin(t)}}var nl=class{ctx=null;out;side={};asked=new Set;gustNow=0;woods=0;last=0;on=!0;get context(){return this.ctx}gust(e){this.gustNow=Math.min(1,this.gustNow+e)}start(){if(this.ctx)this.ctx.state===`suspended`&&this.ctx.resume();else try{let e=this.ctx=new AudioContext;this.out=e.createGain(),this.out.gain.value=0,this.out.connect(e.destination),this.load(`field`),this.set(this.on)}catch{this.ctx=null}}async load(e){let t=this.ctx;if(t&&!this.asked.has(e)){this.asked.add(e);try{let n=await fetch(`./sound/`+$c[e]+`.m4a`);if(!n.ok)throw Error(String(n.status));let r=await t.decodeAudioData(await n.arrayBuffer()),i=Math.floor(r.sampleRate*.06),a=Math.floor(r.sampleRate*Qc),o=r.length-i-a;for(let e=0;e<r.numberOfChannels;e++){let t=r.getChannelData(e);for(let e=0;e<a;e++){let n=e/a*Math.PI/2;t[i+e]=t[i+e]*Math.sin(n)+t[o+e]*Math.cos(n)}}let s=t.createBufferSource(),c=t.createGain();s.buffer=r,s.loop=!0,s.loopStart=i/r.sampleRate,s.loopEnd=o/r.sampleRate,c.gain.value=0,s.connect(c).connect(this.out),s.start(0,s.loopStart),this.side[e]=c}catch{setTimeout(()=>this.asked.delete(e),15e3)}}}set(e){this.on=e,this.ctx&&this.out.gain.setTargetAtTime(e?Zc:0,this.ctx.currentTime,.8)}update(e,t,n){if(!this.ctx)return;let r=this.ctx.currentTime,i=Math.min(.1,Math.max(0,n-this.last));this.last=n,this.gustNow*=Math.exp(-i/1.5),this.woods+=(t-this.woods)*(1-Math.exp(-i/2.5)),this.load(`field`),t>.02&&this.load(`forest`);let a=el(e,this.gustNow,n),o=tl(this.side.forest?this.woods:0);for(let e of[`field`,`forest`])this.side[e]?.gain.setTargetAtTime(o[e]*a,r,.5)}sleep(e){e?this.ctx?.suspend():this.ctx?.resume()}},rl=new Uint8Array(512),il=new Float32Array(256);function al(e){let t=e>>>0||1,n=()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},r=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let t=Math.floor(n()*(e+1));[r[e],r[t]]=[r[t],r[e]]}for(let e=0;e<512;e++)rl[e]=r[e&255];for(let e=0;e<256;e++)il[e]=n()}al(7);var ol=[`asan`,`lake`,`farm`,`snow`],sl={lake:0,farm:1,snow:3,asan:4},cl=`lake`;function ll(e){cl=e}var ul=()=>cl,dl=()=>cl===`snow`?400:cl===`asan`?900:280,fl=null,pl=new Map,ml=null,hl=64,gl=()=>cl===`asan`?fl:null;function _l(e){fl=e,vl=null,pl=new Map;for(let t=0;t<e.b.length;t+=6){let n=Math.floor((e.b[t]+e.x0)/512)+`,`+Math.floor((e.b[t+1]+e.z0)/512),r=pl.get(n);r?r.push(t):pl.set(n,[t])}}var vl=null;function yl(){let e=fl;if(!e)return;let t=e.w*e.step/hl,n=Math.ceil(e.h*e.step/hl),r=new Float32Array(t*n),i=(i,a,o,s)=>{for(let c=Math.max(0,Math.floor((a-o-e.z0)/hl));c<=Math.min(n-1,Math.floor((a+o-e.z0)/hl));c++)for(let n=Math.max(0,Math.floor((i-o-e.x0)/hl));n<=Math.min(t-1,Math.floor((i+o-e.x0)/hl));n++)r[c*t+n]=Math.max(r[c*t+n],s)};for(let t=0;t<e.b.length;t+=6)i(e.b[t]+e.x0,e.b[t+1]+e.z0,Math.max(e.b[t+3],e.b[t+4])/8,(e.b[t+5]&511)/2+2);for(let t=0;t<e.r.length;){let n=e.r[t+1];for(let r=0;r<n;r++){let n=e.r[t+2+r*3],a=e.r[t+3+r*3];i(n,a,6,e.r[t+4+r*3]/10-Ml(n,a)+7)}t+=2+n*3}for(let[t,n,r,a]of e.clear)a&&i(t,n,r*.7,a);ml=new Float32Array(t*n);for(let e=0;e<n;e++)for(let i=0;i<t;i++){let a=0;for(let o=-1;o<2;o++)for(let s=-1;s<2;s++)a=Math.max(a,r[Math.min(n-1,Math.max(0,e+o))*t+Math.min(t-1,Math.max(0,i+s))]);ml[e*t+i]=a}}function bl(e,t,n,r,i){r=Math.min(t-1.001,Math.max(0,r)),i=Math.min(n-1.001,Math.max(0,i));let a=Math.floor(r),o=Math.floor(i),s=o*t+a,c=r-a,l=i-o;return(e[s]*(1-c)+e[s+1]*c)*(1-l)+(e[s+t]*(1-c)+e[s+t+1]*c)*l}var xl=(e,t,n,r)=>bl(t,e.w,e.h,(n-e.x0)/e.step-.5,(r-e.z0)/e.step-.5)/255,Sl=(e,t,n,r)=>bl(t,e.w*2,e.h*2,(n-e.x0)*2/e.step-.5,(r-e.z0)*2/e.step-.5)-128,Cl=()=>{let e=gl();return e&&[e.x0+3500,e.x0+e.w*e.step-3500,e.z0+3e3,e.z0+e.h*e.step-3e3]};function wl(e,t,n){let r=Math.min(e.w-2,Math.max(1,(t-e.x0)/e.step-.5)),i=Math.min(e.h-2,Math.max(1,(n-e.z0)/e.step-.5)),a=Math.round(r),o=Math.round(i),s=r-a,c=i-o,l=.5*(.5-s)**2,u=.75-s*s,d=.5*(.5+s)**2,f=t=>{let n=Math.min(e.h-1,Math.max(0,t))*e.w+Math.min(e.w-2,Math.max(1,a));return e.hgt[n-1]*l+e.hgt[n]*u+e.hgt[n+1]*d},p=f(o-1)*.5*(.5-c)**2+f(o)*(.75-c*c)+f(o+1)*.5*(.5+c)**2,m=kl(22,110,p),h=kl(0,9,Sl(e,e.road,t,n)/8);m>0&&(p+=(Al(t/260+4.1,n/260-8.3)-.3)*26*m*(.25+.75*h)),p+=(Ol(t/70,n/70,2)-.5)*.7*h;let g=Sl(e,e.wat,t,n)/2;return g<0?Math.max(-9,.4+g*.25):.4+(Math.max(1.4,p)-.4)*kl(0,26,g)}var Tl=0,El=0;function Dl(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=n&255,s=r&255,c=rl[o]+s,l=rl[o+1&255]+s,u=il[rl[c&511]],d=il[rl[l&511]],f=il[rl[c+1&511]],p=il[rl[l+1&511]],m=i*i*i*(i*(i*6-15)+10),h=a*a*a*(a*(a*6-15)+10),g=30*i*i*(i*(i-2)+1),_=30*a*a*(a*(a-2)+1),v=u-d-f+p;return Tl=g*(d-u+v*h),El=_*(f-u+v*m),u+(d-u)*m+(f-u)*h+v*m*h}function Ol(e,t,n){let r=0,i=.5,a=0;for(let o=0;o<n;o++){r+=i*Dl(e,t),a+=i,i*=.5;let n=1.6*e-1.2*t+17.3;t=1.2*e+1.6*t-9.1,e=n}return r/a}var kl=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Al(e,t){let n=0,r=.5,i=0,a=0;for(let o=0;o<8;o++){let o=Dl(e,t);i+=Tl,a+=El,n+=r*o/(1+i*i+a*a),r*=.5;let s=1.6*e-1.2*t;t=1.2*e+1.6*t,e=s}return n}function jl(e,t){let n=e+420*(Ol(e/1100+7.3,t/1100+2.1,2)-.5),r=t+420*(Ol(e/1100-4.7,t/1100+9.4,2)-.5);return Math.abs(Ol(n/3400+3.7,r/3400+1.9,3)-.5)}function Ml(e,t){if(cl===`asan`&&fl)return wl(fl,e,t);let n=jl(e,t),r=(Ol(e/340+3.3,t/340+8.8,4)-.32)*44;if(cl===`farm`){let i=kl(.008,.04,n),a=(Ol(e/1150+3.3,t/1150+8.8,2)-.34)*120,o=kl(.08,.24,n)*kl(.5,.72,Ol(e/5200+31.2,t/5200-17.9,2)),s=o>0?Al(e/820+11.1,t/820-5.3):0;return-14+(7+a*kl(.02,.12,n)+r*.16+o*s*420+14)*i}let i=Al(e/820+11.1,t/820-5.3),a=kl(.3,.6,Ol(e/4300+31.2,t/4300-17.9,2));if(cl===`snow`){let e=kl(.012,.065,n),t=kl(.03,.17,n)*(.4+.6*a);return-20+(5+r+t*(i*1080+40*i*i)+20)*e}let o=kl(.035,.2,n)*(.22+.78*a),s=kl(.012,.075,n);return-20+(5+r+o*(i*760+25*i*i)+20)*s}function Nl(e,t){if(cl!==`asan`||!fl||!ml)return 0;let n=fl.w*fl.step/hl;return bl(ml,n,ml.length/n,(e-fl.x0)/hl-.5,(t-fl.z0)/hl-.5)}var Pl=(e,t)=>Math.max(0,Ml(e,t))+Nl(e,t);function Fl(e,t,n,r){return cl!==`farm`||n<2?0:kl(2.5,5,n)*(1-kl(95,130,n))*(1-kl(.035,.08,r))*kl(.3,.38,Ol(e/1500+2.2,t/1500+7.7,2))}function Il(e,t,n,r){if(n<2)return 0;let i=gl();if(i)return kl(.36,.62,xl(i,i.wood,e,t)+(Ol(e/90,t/90,2)-.5)*.45)*(1-kl(.36,.55,r))*kl(.5,5,Sl(i,i.road,e,t)/8);let a=dl()-280,o=kl(.36,.54,Ol(e/460-12.2,t/460+4.4,3));return cl===`farm`&&(o=o*(1-Fl(e,t,n,r))*.8),o*kl(2,6,n)*(1-kl(185+a,275+a,n))*(1-kl(.26,.46,r))}function Ll(e,t,n){let r=t-Ml(e,n);if(r>320)return 0;let i=0;for(let[t,r]of[[0,0],[90,0],[-90,0],[0,90],[0,-90]]){let a=e+t,o=n+r,s=Ml(a,o),c=(Ml(a+6,o)-s)/6,l=(Ml(a,o+6)-s)/6;i+=Il(a,o,s,1-1/Math.sqrt(1+c*c+l*l))}return kl(.2,.6,i/5)*(1-kl(140,320,r))}function Rl(e,t,n){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,1274126177);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}var zl=.38,Bl=4,Vl=1300,Hl=14,Ul=(e,t)=>({dir:e,dirTo:e,power:zl,alt:t,sinceTouch:99,turn:0,nextTurn:6,nextAlt:0,wave:0}),Wl=(e,t,n)=>Math.min(n,Math.max(t,e)),Gl=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t));function Kl(e,t,n,r,i,a,o){e.dirTo=i+Wl(Gl(e.dirTo,i)+t*1.5,-1.75,1.75),Math.abs(n)>1e-5&&(e.alt=Wl(Wl(e.alt,a-420,a+420)+n*(260+450*kl(40,500,a)),22,Vl));let s=Math.hypot(t,n),c=o??.12+.88*kl(.25,2,s/Math.max(r,1/240));e.power+=(c-e.power)*(1-Math.exp(-s/.12)),e.sinceTouch=0}function ql(e,t,n,r,i){e.dirTo=r+Wl(t,-1,1)*1.1,e.alt=Wl(i+Wl(n,-1,1)*(70+130*kl(40,500,i)),22,Vl),e.power=Math.max(e.power,.62),e.sinceTouch=0}function Jl(e,t,n,r,i,a,o=Math.random){e.sinceTouch+=a;let s=zl+.08*Math.sin(i*.13)+.05*Math.sin(i*.31+2);if(e.sinceTouch>Bl&&(e.power+=(s-e.power)*(1-Math.exp(-a/9))),e.sinceTouch>7){e.nextTurn-=a,e.nextTurn<=0&&(e.turn=(o()-.5)*.075,e.nextTurn=14+o()*22);let i=1-kl(150,420,n);e.dirTo+=(e.turn*(1-.6*i)+Yl(t,r,e.dirTo)*.085*i)*a}let c=Cl();if(c){let n=Math.max(c[0]-t,t-c[1],c[2]-r,r-c[3]);n>0&&(e.dirTo+=Gl(Math.atan2((c[0]+c[1])/2-t,r-(c[2]+c[3])/2),e.dirTo)*(1-Math.exp(-a*(.12+n/1500))))}let l=e.sinceTouch>6?(9+.09*Math.min(n,700))*(Math.sin(i*.23)+.6*Math.sin(i*.146+1.7)):0;if(e.wave+=(l-e.wave)*(1-Math.exp(-a/4)),e.sinceTouch>Hl){if(e.nextAlt-=a,e.nextAlt<=0){let t=o(),r=o(),i=28+90*r,a=200+320*r,s=600+480*r;e.alt=n<170?t<.66?a:t<.86?s:i:n<560?t<.62?i:t<.84?s:a:t<.6?i:a,e.nextAlt=Math.abs(e.alt-n)/8+9+o()*13}}else e.nextAlt=0;e.dir+=Gl(e.dirTo,e.dir)*(1-Math.exp(-a/1.6))}function Yl(e,t,n){let r=r=>{let i=0;for(let a of[260,560,980])i+=Math.max(-6,Ml(e+Math.sin(n+r)*a,t-Math.cos(n+r)*a));return i};return Wl((r(-.5)-r(.5))/160,-1,1)}var Xl=28*Math.PI/180,Zl=15*Math.PI/180,Ql=12*Math.PI/180,$l=(e,t,n,r)=>({x:e,y:t,z:n,heading:r,bank:0,pitch:0,speed:29,lean:0,rise:0}),eu=(e,t)=>1-Math.exp(-e/t);function tu(e,t,n,r,i){let a=.55+.6*t.power,o=Math.max(-1,Math.min(1,Gl(t.dir,e.heading)*1.25))*Math.min(1,a);e.lean+=(o-e.lean)*eu(i,.7);let s=(Math.sin(n*.83)*.6+Math.sin(n*1.71+1)*.4)*(.015+.05*t.power);e.bank+=(e.lean*Xl+s-e.bank)*eu(i,.8),e.heading+=9.8*Math.tan(e.bank)/e.speed*.95*i;let c=Math.sin(e.heading),l=-Math.cos(e.heading),u=-1;for(let t of[.4,1.4,2.8,4.6,7,10]){let n=e.speed*t;u=Math.max(u,Math.atan2(r(e.x+c*n,e.z+l*n)-e.y,n))}let d=Math.max(-1,Math.min(1,(Math.max(t.alt+t.wave,20)-e.y)/75));e.rise+=(d-e.rise)*eu(i,1.1);let f=e.rise>=0?e.rise*Zl*Math.min(1,a+.15):e.rise*Ql;f=Math.max(f+Math.sin(n*.47)*.012,Math.min(u,.6)),e.pitch+=(f-e.pitch)*eu(i,u>e.pitch?.5:1.1);let p=20+24*t.power+14*kl(120,800,e.y);e.speed+=(p-Math.sin(e.pitch)*7-e.speed)*eu(i,2.6);let m=Math.max(0,e.rise)*3.2*a,h=Math.cos(e.pitch)*e.speed;e.x+=c*h*i,e.z+=l*h*i,e.y+=(Math.sin(e.pitch)*e.speed+m)*i;let g=r(e.x,e.z);e.y<g&&(e.y+=(g-e.y)*eu(i,.28))}function nu(e,t){let n=Ml(e,t),r=Nl(e,t);if(n<1)return 3.2+Math.max(0,n)*2+(r>1?r+6:0);let i=1-1/Math.hypot((Ml(e+5,t)-n)/5,1,(Ml(e,t+5)-n)/5);return r>1?n+9+r:n+5.5+15*kl(.02,.3,Il(e,t,n,i))}var ru=new ca(-1,1,1,-1,0,1),iu=new class extends lr{constructor(){super(),this.setAttribute(`position`,new Zn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Zn([0,2,0,0,2,0],2))}},au=class{constructor(e){this._mesh=new Lr(iu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ru)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ou=12e3,Q={uZenith:{value:new q},uMid:{value:new q},uHorA:{value:new q},uHorS:{value:new q},uGlow:{value:new q},uLightCol:{value:new q},uAmbSky:{value:new q},uAmbGnd:{value:new q},uSunDir:{value:new W(0,1,0)},uMoonDir:{value:new W(0,1,0)},uLightDir:{value:new W(0,1,0)},uFog:{value:0},uMist:{value:0},uCover:{value:.5},uNight:{value:0},uTime:{value:0},uNoise:{value:null},uCloudOff:{value:new U},uEye:{value:new W},uMirror:{value:0},uWind:{value:new U(1,0)},uAurora:{value:0},uLamp:{value:0},uLampTex:{value:null},uLampBox:{value:new W(0,0,1/6144)},uShadA:{value:null},uShadB:{value:null},uShadMA:{value:new Nt},uShadMB:{value:new Nt},uShadK:{value:new W(1,1,0)},uTheme:{value:0},uPlaceTex:{value:null},uRoadTex:{value:null},uRoadA:{value:null},uRoadB:{value:null},uRoadABox:{value:new W},uRoadBBox:{value:new W},uPlaceBox:{value:new Ot},uCarR:{value:1e3},uTreeR:{value:1900},uReflTex:{value:null},uReflMat:{value:new Nt},uReflOn:{value:0}},su=`
uniform vec3 uZenith, uMid, uHorA, uHorS, uGlow, uLightCol, uAmbSky, uAmbGnd;
uniform vec3 uSunDir, uMoonDir, uLightDir, uEye;
uniform float uFog, uMist, uCover, uNight, uTime, uMirror;
uniform sampler2D uNoise;
uniform vec2 uCloudOff, uWind;
/** 0 호수 마을 1 농장 2 도시 3 설산 4 실제 장소 */
uniform int uTheme;
uniform highp sampler2DShadow uShadA, uShadB; uniform mat4 uShadMA, uShadMB; uniform vec3 uShadK;
uniform sampler2D uLampTex; uniform vec3 uLampBox; uniform float uLamp;
const float CLOUD_BASE = ${430 .toFixed(1)};
const float CLOUD_TOP = ${620 .toFixed(1)};
const float VIEW_R = ${ou.toFixed(1)};

vec3 skyBase(vec3 d) {
  float az = dot(normalize(d.xz + vec2(1e-5)), normalize(uSunDir.xz)) * 0.5 + 0.5;
  vec3 hor = mix(uHorA, uHorS, pow(az, 3.0));
  float e = max(d.y, 0.0);
  vec3 c = mix(hor, uMid, 1.0 - exp(-e * 6.5));
  c = mix(c, uZenith, smoothstep(0.03, 0.78, e));
  float m = max(dot(d, uSunDir), 0.0);
  c += uGlow * (0.22 * pow(m, 5.0) + 0.55 * pow(m, 48.0));
  float n = max(dot(d, uMoonDir), 0.0);
  c += vec3(0.10, 0.14, 0.26) * uNight * (0.35 * pow(n, 10.0) + 0.9 * pow(n, 180.0));
  return c * mix(1.0, 0.82, smoothstep(0.0, -0.3, d.y));
}

float fogAmount(vec3 wp, vec3 cam) {
  vec3 v = wp - cam;
  float d = length(v);
  float dy = v.y;
  float k1 = dy / 420.0;
  float i1 = abs(k1) < 1e-3 ? 1.0 : (1.0 - exp(-k1)) / k1;
  float a = uFog * d * i1 * exp(-max(cam.y, 0.0) / 420.0) + uFog * d * 0.35;
  float k2 = dy / 22.0;
  float i2 = abs(k2) < 1e-3 ? 1.0 : (1.0 - exp(-min(k2, 60.0))) / k2;
  a += min(uMist * d * i2 * exp(-max(cam.y, 0.0) / 22.0), 0.9);
  float f = 1.0 - exp(-a);
  return max(f, smoothstep(0.72, 0.97, length(v.xz) / VIEW_R));
}

vec3 fogColor(vec3 dir) { return skyBase(normalize(vec3(dir.x, max(dir.y, 0.015), dir.z))); }

vec3 applyFog(vec3 c, vec3 wp) {
  float f = fogAmount(wp, cameraPosition);
  return mix(c, fogColor(normalize(wp - cameraPosition)), f);
}

float cloudCover(vec2 p) {
  vec2 q = p + uCloudOff;
  float a = textureLod(uNoise, q / 7300.0, 0.0).r;
  float b = textureLod(uNoise, q / 2100.0 + 0.37, 0.0).g;
  return smoothstep(1.0 - uCover - 0.04, 1.0 - uCover + 0.26, a * 0.62 + b * 0.38);
}

/** 밤에는 가까운 것만 달빛에 드러나고, 멀어질수록 어두운 윤곽만 남는다 */
float nightFar(vec3 wp) { return mix(1.0, 0.16, uLamp * smoothstep(90.0, 620.0, length(wp - cameraPosition))); }

float cloudShadow(vec3 wp) {
  float ly = max(uLightDir.y, 0.08);
  vec2 p = wp.xz + uLightDir.xz / ly * max(CLOUD_BASE + 40.0 - wp.y, 0.0);
  float under = 1.0 - smoothstep(CLOUD_BASE - 20.0, CLOUD_TOP - 30.0, wp.y);
  return (1.0 - 0.72 * cloudCover(p) * under * smoothstep(0.03, 0.3, uLightDir.y)) * nightFar(wp);
}

/** 가로등과 창문 불빛이 주변을 비추는 빛. 위에서 내려다본 조명 지도에서 세기와 방향을 읽는다. */
vec3 lampLight(vec3 wp, vec3 N) {
  if (uLamp < 0.01) return vec3(0.0);
  vec2 uv = (wp.xz - uLampBox.xy) * uLampBox.z + 0.5;
  if (uv.x < 0.01 || uv.y < 0.01 || uv.x > 0.99 || uv.y > 0.99) return vec3(0.0);
  vec4 m = textureLod(uLampTex, uv, 0.0);
  if (m.r < 0.002) return vec3(0.0);
  float e = 3.0 * uLampBox.z;
  vec2 g = vec2(textureLod(uLampTex, uv + vec2(e, 0.0), 0.0).r - textureLod(uLampTex, uv - vec2(e, 0.0), 0.0).r,
                textureLod(uLampTex, uv + vec2(0.0, e), 0.0).r - textureLod(uLampTex, uv - vec2(0.0, e), 0.0).r) / (m.r + 0.02);
  float dy = m.g / m.r - wp.y;
  vec3 L = normalize(vec3(g.x * 2.2, 0.5 + clamp(dy * 0.12, -0.6, 0.5), g.y * 2.2));
  float hgt = exp(-pow(max(-dy - 1.0, 0.0) / 9.0, 2.0)) * exp(-pow(max(dy - 6.0, 0.0) / 9.0, 2.0));
  return vec3(1.0, 0.50, 0.185) * 2.3 * m.r * hgt * uLamp * (0.22 + 0.78 * max(dot(N, L), 0.0));
}

float shadTap(highp sampler2DShadow t, vec3 c, float r) {
  return (texture(t, c) * 2.0 + texture(t, c + vec3(r, r * 0.4, 0.0)) + texture(t, c + vec3(-r * 0.4, r, 0.0)) + texture(t, c + vec3(-r, -r * 0.4, 0.0)) + texture(t, c + vec3(r * 0.4, -r, 0.0))) / 6.0;
}
/** 해·달을 가린 정도(1 = 볕). 가까운 그림에서 먼 그림으로 부드럽게 넘어간다 */
float sunShadow(vec3 wp, vec3 N) {
  if (uShadK.z < 0.5) return 1.0;
  float lift = 1.1 + 2.2 * (1.0 - clamp(dot(N, uLightDir), 0.0, 1.0));
  vec3 a = (uShadMA * vec4(wp + N * lift * uShadK.x, 1.0)).xyz;
  float ea = max(abs(a.x - 0.5), abs(a.y - 0.5));
  float s = 1.0, k = smoothstep(0.42, 0.485, ea);
  if (k > 0.0) {
    vec3 b = (uShadMB * vec4(wp + N * lift * uShadK.y, 1.0)).xyz;
    float eb = max(abs(b.x - 0.5), abs(b.y - 0.5));
    if (eb < 0.495) s = mix(shadTap(uShadB, b, 1.1 / 2048.0), 1.0, smoothstep(0.40, 0.49, eb));
  }
  if (k < 1.0) s = mix(shadTap(uShadA, a, 1.3 / 2048.0), s, k);
  return s;
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`,cu=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,lu=class{opt;scene;cloud;comp;chain=[];mCloud;mComp;mDown;mUp;mFinal;quad=new au;expo=1;constructor(e){this.opt=e;let n=new hi(4,4,m);n.minFilter=n.magFilter=r,this.scene=new At(4,4,{type:g,samples:e.msaa,depthTexture:n});let i=()=>new At(4,4,{type:g,depthBuffer:!1,minFilter:o,magFilter:o,wrapS:t,wrapT:t});this.cloud=i(),this.comp=i();for(let e=0;e<6;e++)this.chain.push(i());let a={uInvProj:{value:new Nt},uCamW:{value:new Nt},uDepth:{value:n}},s={vertexShader:cu,depthTest:!1,depthWrite:!1,blending:0};this.mCloud=new Y({...s,defines:{STEPS:e.cloudSteps},uniforms:{...Q,...a,uCloud3:{value:e.cloud3d}},fragmentShader:su+`
        precision highp sampler3D;
        uniform sampler3D uCloud3; uniform sampler2D uDepth; uniform mat4 uInvProj, uCamW;
        varying vec2 vUv;

        float dens(vec3 p, bool fine) {
          float h = (p.y - CLOUD_BASE) / (CLOUD_TOP - CLOUD_BASE);
          if (h <= 0.0 || h >= 1.0) return 0.0;
          float c = cloudCover(p.xz);
          if (c <= 0.01) return 0.0;
          float lump = textureLod(uNoise, (p.xz + uCloudOff) / 3100.0 + 0.61, 0.0).b;
          float top = c * (0.30 + 0.72 * lump);
          float d = clamp((top - h) * 3.2, 0.0, 1.0) * smoothstep(0.0, 0.10 + 0.05 * lump, h) * smoothstep(0.0, 0.35, c);
          if (d <= 0.0) return 0.0;
          vec3 q = p + vec3(uCloudOff.x, uTime * 0.7, uCloudOff.y);
          float n = textureLod(uCloud3, q / 310.0, 0.0).r;
          if (fine) n = n * 0.68 + 0.32 * textureLod(uCloud3, q / 83.0, 0.0).r;
          return clamp((d - (1.0 - n) * 0.74) * 2.4, 0.0, 1.0);
        }

        void main() {
          vec2 ndc = vUv * 2.0 - 1.0;
          vec4 vf = uInvProj * vec4(ndc, 1.0, 1.0);
          vec3 dv = normalize(vf.xyz / vf.w);
          vec3 rd = normalize(mat3(uCamW) * dv);
          vec3 ro = uCamW[3].xyz;
          float dz = texture2D(uDepth, vUv).r;
          float tMax = 1e6;
          if (dz < 1.0) { vec4 vp = uInvProj * vec4(ndc, dz * 2.0 - 1.0, 1.0); tMax = length(vp.xyz / vp.w); }

          float t0, t1;
          if (abs(rd.y) < 1e-4) rd.y = 1e-4;
          float a = (CLOUD_BASE - ro.y) / rd.y, b = (CLOUD_TOP - ro.y) / rd.y;
          t0 = max(min(a, b), 0.0); t1 = min(max(a, b), tMax);
          t1 = min(t1, VIEW_R * 1.0);
          if (t1 <= t0) { gl_FragColor = vec4(0.0); return; }
          bool inside = t0 <= 0.0;
          float L = min(t1 - t0, inside ? 5200.0 : 7500.0);

          float mu = dot(rd, uLightDir);
          float g1 = 0.72, g2 = -0.22;
          float ph = mix((1.0 - g2 * g2) / pow(1.0 + g2 * g2 - 2.0 * g2 * mu, 1.5), (1.0 - g1 * g1) / pow(1.0 + g1 * g1 - 2.0 * g1 * mu, 1.5), 0.42) * 0.30 + 0.34;
          vec3 sun = uLightCol * ph;
          vec3 ambTop = uAmbSky * 0.92 + uMid * 0.16;
          vec3 ambBot = mix(uAmbSky, uAmbGnd, 0.35) * 0.50;

          // 3×3 칸마다 시작 자리를 아홉으로 나눈다. 합칠 때(mComp) 같은 3×3 칸을 고르게 섞어 무늬가 남지 않는다
          ivec2 cell = ivec2(gl_FragCoord.xy) % 3;
          const float ORDER[9] = float[9](0.0, 5.0, 7.0, 6.0, 1.0, 3.0, 4.0, 8.0, 2.0);
          float jit = (ORDER[cell.y * 3 + cell.x] + 0.5) / 9.0;
          float T = 1.0; vec3 C = vec3(0.0); float dSum = 0.0, wSum = 0.0;
          float pw = L > 900.0 ? 1.75 : 1.1;
          float tp = t0;
          for (int i = 0; i < STEPS; i++) {
            float u1 = pow((float(i) + 1.0) / float(STEPS), pw) * L + t0;
            float dt = u1 - tp;
            float t = tp + dt * jit;
            tp = u1;
            vec3 p = ro + rd * t;
            float d = dens(p, t < 4500.0);
            if (d > 0.004) {
              float h = (p.y - CLOUD_BASE) / (CLOUD_TOP - CLOUD_BASE);
              // 빛이 여기까지 오는 동안 지나온 구름의 양
              vec3 ls = uLightDir; ls.y = max(ls.y, 0.10); ls = normalize(ls);
              float od = dens(p + ls * 16.0, false) * 22.0 + dens(p + ls * 48.0, false) * 42.0 + dens(p + ls * 120.0, false) * 80.0;
              float lt = 0.72 * exp(-od * 0.030) + 0.28 * exp(-od * 0.0065);
              float pow1 = mix(1.0, 1.0 - exp(-d * 5.0), 0.45);
              vec3 col = sun * lt * pow1 * 1.55 + mix(ambBot, ambTop, smoothstep(0.0, 0.62, h));
              float ex = exp(-d * 0.036 * dt);
              float w = T * (1.0 - ex);
              C += col * w; dSum += t * w; wSum += w;
              T *= ex;
              if (T < 0.015) { T = 0.0; break; }
            }
          }
          float A = 1.0 - T;
          if (A > 0.001) {
            vec3 wp = ro + rd * (dSum / max(wSum, 1e-5));
            float f = fogAmount(wp, ro);
            C = mix(C, fogColor(rd) * A, f);
            float far = smoothstep(L * 0.99, L, 0.0);
            A *= 1.0 - far;
          }
          gl_FragColor = vec4(C, A);
        }`}),this.mComp=new Y({...s,uniforms:{...a,tScene:{value:null},tCloud:{value:null},uLow:{value:new U},uNF:{value:new U(1,16e3)}},fragmentShader:`
        uniform sampler2D tScene, tCloud, uDepth; uniform vec2 uLow, uNF; varying vec2 vUv;
        float lin(float z) { return uNF.x * uNF.y / (uNF.y - z * (uNF.y - uNF.x)); }
        void main() {
          vec3 s = texture2D(tScene, vUv).rgb;
          float d0 = lin(texture2D(uDepth, vUv).r);
          // 깊이가 비슷한 이웃끼리만 섞어 산 능선에 구름이 번지지 않게
          vec4 sum = vec4(0.0), back = vec4(0.0); float w = 0.0, bw = 0.0, edge = d0 * 1.5 + 25.0;
          vec2 st = vUv * uLow - 0.5, at = floor(st), f = st - at;
          for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) {
            vec2 uv = (at + 0.5 + vec2(float(i), float(j))) / uLow;
            float d = lin(texture2D(uDepth, uv).r);
            // 너비 3 칸 상자: 어느 자리에서나 3×3 무늬의 아홉 칸이 똑같은 무게로 들어간다
            float k = (i < 0 ? 1.0 - f.x : i > 1 ? f.x : 1.0) * (j < 0 ? 1.0 - f.y : j > 1 ? f.y : 1.0) * (1e-4 + exp(-abs(d - d0) / (d0 * 0.06 + 1.0)));
            vec4 q = texture2D(tCloud, uv);
            sum += q * k; w += k;
            if (d > edge) { back += q; bw += 1.0; }
          }
          vec4 c = sum / w;
          // 비행기·나무 가장자리 픽셀은 뒤 하늘이 섞여 있다. 섞인 만큼 뒤 구름도 섞어야 테두리가 튀지 않는다
          vec2 px = 1.0 / vec2(textureSize(uDepth, 0));
          float far = 0.0, near = 0.0;
          for (int i = 0; i < 4; i++) {
            float d = lin(texture2D(uDepth, vUv + px * (i == 0 ? vec2(1.0, 0.0) : i == 1 ? vec2(-1.0, 0.0) : i == 2 ? vec2(0.0, 1.0) : vec2(0.0, -1.0))).r);
            far += step(edge, d); near += step(d * 1.5 + 25.0, d0);
          }
          if (far > 0.0 && bw > 0.0) c = mix(c, back / bw, far * 0.25);
          else c *= 1.0 - near * 0.2;
          gl_FragColor = vec4(min(s * (1.0 - c.a) + c.rgb, vec3(60.0)), 1.0);
        }`}),this.mDown=new Y({...s,uniforms:{t:{value:null},uPx:{value:new U},uFirst:{value:0}},fragmentShader:`
        uniform sampler2D t; uniform vec2 uPx; uniform float uFirst; varying vec2 vUv;
        vec3 S(vec2 o) { vec3 c = texture2D(t, vUv + o * uPx).rgb; if (uFirst > 0.5) { float l = max(max(c.r, c.g), c.b); c *= max(l - 0.85, 0.0) / max(l, 1e-4); c = min(c, vec3(8.0)); } return c; }
        void main() { gl_FragColor = vec4(S(vec2(0.0)) * 0.5 + (S(vec2(-1.0)) + S(vec2(1.0)) + S(vec2(-1.0, 1.0)) + S(vec2(1.0, -1.0))) * 0.125, 1.0); }`}),this.mUp=new Y({...s,uniforms:{t:{value:null},b:{value:null},uPx:{value:new U}},fragmentShader:`
        uniform sampler2D t, b; uniform vec2 uPx; varying vec2 vUv;
        void main() {
          vec3 c = vec3(0.0);
          c += texture2D(t, vUv + uPx * vec2(-1.0, 0.0)).rgb + texture2D(t, vUv + uPx * vec2(1.0, 0.0)).rgb + texture2D(t, vUv + uPx * vec2(0.0, 1.0)).rgb + texture2D(t, vUv + uPx * vec2(0.0, -1.0)).rgb;
          c = c * 2.0 + texture2D(t, vUv + uPx * vec2(-0.5)).rgb + texture2D(t, vUv + uPx * vec2(0.5)).rgb + texture2D(t, vUv + uPx * vec2(-0.5, 0.5)).rgb + texture2D(t, vUv + uPx * vec2(0.5, -0.5)).rgb;
          gl_FragColor = vec4(c / 12.0 + texture2D(b, vUv).rgb, 1.0);
        }`}),this.mFinal=new Y({...s,uniforms:{t:{value:null},b:{value:null},uExpo:{value:1},uAsp:{value:1},uFade:{value:0},uCrisp:Q.uNight,uPx:{value:new U(1,1)}},fragmentShader:`
        uniform sampler2D t, b; uniform float uExpo, uAsp, uFade, uCrisp; uniform vec2 uPx; varying vec2 vUv;
        vec3 T(vec2 o) { vec3 c = texture2D(t, vUv + o * uPx).rgb * uExpo; return c / (1.0 + max(max(c.r, c.g), c.b)); }
        float Y(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
        /** 계단진 윤곽을 결을 따라 섞어 매끈하게(FXAA). 작은 그림을 화면 크기로 늘리는 일도 여기서 한다 */
        vec3 smoothEdge() {
          vec3 m = T(vec2(0.0));
          float a = Y(T(vec2(-0.5, -0.5))), e = Y(T(vec2(0.5, -0.5))), c = Y(T(vec2(-0.5, 0.5))), d = Y(T(vec2(0.5, 0.5))), y = Y(m);
          float lo = min(y, min(min(a, e), min(c, d))), hi = max(y, max(max(a, e), max(c, d)));
          if (uCrisp < 0.5 && hi - lo > max(0.02, hi * 0.10)) { // 밤에는 작은 불빛이 번지지 않게 그대로 둔다
            vec2 k = vec2(-((a + e) - (c + d)), (a + c) - (e + d));
            k = clamp(k / (min(abs(k.x), abs(k.y)) + max((a + e + c + d) * 0.03, 0.004)), -6.0, 6.0);
            vec3 p = 0.5 * (T(k * -0.1667) + T(k * 0.1667)), q = p * 0.5 + 0.25 * (T(k * -0.5) + T(k * 0.5));
            float l = Y(q);
            m = l < lo || l > hi ? p : q;
          }
          return m / max(1.0 - max(max(m.r, m.g), m.b), 1e-3) / uExpo;
        }
        vec3 aces(vec3 x) {
          const mat3 A = mat3(0.59719, 0.07600, 0.02840, 0.35458, 0.90834, 0.13383, 0.04823, 0.01566, 0.83777);
          const mat3 B = mat3(1.60475, -0.10208, -0.00327, -0.53108, 1.10813, -0.07276, -0.07367, -0.00605, 1.07602);
          x = A * x;
          x = (x * (x + 0.0245786) - 0.000090537) / (x * (0.983729 * x + 0.4329510) + 0.238081);
          return clamp(B * x, 0.0, 1.0);
        }
        float r12(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
        void main() {
          vec3 c = smoothEdge() + texture2D(b, vUv).rgb * 0.055;
          vec2 q = (vUv - 0.5) * vec2(min(uAsp, 1.4), min(1.0 / uAsp, 1.2));
          c *= 1.0 - 0.32 * smoothstep(0.25, 0.95, length(q));
          c = aces(c * uExpo * 1.18);
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c = mix(vec3(l), c, 1.10);
          c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
          c += (r12(gl_FragCoord.xy) + r12(gl_FragCoord.xy + 57.0) - 1.0) / 255.0; // 띠가 지지 않게
          gl_FragColor = vec4(c * uFade, 1.0);
        }`})}setSize(e,t){this.scene.setSize(e,t),this.comp.setSize(e,t);let n=this.opt.cloudScale;this.cloud.setSize(Math.max(2,Math.round(e*n)),Math.max(2,Math.round(t*n))),this.mComp.uniforms.uLow.value.set(this.cloud.width,this.cloud.height),this.chain.forEach((n,r)=>n.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.mFinal.uniforms.uAsp.value=e/t,this.mFinal.uniforms.uPx.value.set(1/e,1/t)}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}render(e,t,n,r){e.setRenderTarget(this.scene),e.clear(),e.render(t,n);for(let e of[this.mCloud,this.mComp])e.uniforms.uInvProj.value.copy(n.projectionMatrixInverse),e.uniforms.uCamW.value.copy(n.matrixWorld);this.mComp.uniforms.uNF.value.set(n.near,n.far),this.pass(e,this.mCloud,this.cloud),this.mComp.uniforms.tScene.value=this.scene.texture,this.mComp.uniforms.tCloud.value=this.cloud.texture,this.pass(e,this.mComp,this.comp);let i=this.comp;this.chain.forEach((t,n)=>{this.mDown.uniforms.t.value=i.texture,this.mDown.uniforms.uFirst.value=+(n===0),this.mDown.uniforms.uPx.value.set(1/i.width,1/i.height),this.pass(e,this.mDown,t),i=t});for(let t=this.chain.length-2;t>=0;t--){let n=this.chain[t],r=this.up(t,n);this.mUp.uniforms.t.value=i.texture,this.mUp.uniforms.b.value=n.texture,this.mUp.uniforms.uPx.value.set(1/i.width,1/i.height),this.pass(e,this.mUp,r),i=r}this.mFinal.uniforms.t.value=this.comp.texture,this.mFinal.uniforms.b.value=i.texture,this.mFinal.uniforms.uExpo.value=this.expo,this.mFinal.uniforms.uFade.value=r,this.pass(e,this.mFinal,null)}ups=[];up(e,t){let n=this.ups[e]??=t.clone();return(n.width!==t.width||n.height!==t.height)&&n.setSize(t.width,t.height),n}},uu=[0,0,-5],du=[-.35,0,4],fu=[.35,0,4],pu=[-4.5,.75,4],mu=[4.5,.75,4],hu=[0,-1.3,4],gu=[[uu,du,pu],[uu,mu,fu],[uu,hu,du],[uu,fu,hu]],_u=[[uu,du],[uu,fu]],vu=.22;function yu(){let e=[],t=[];for(let[n,r,i]of gu){let a=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],o=[i[0]-n[0],i[1]-n[1],i[2]-n[2]],s=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=1/Math.hypot(s[0],s[1],s[2]);for(let a of[n,r,i])e.push(...a),t.push(s[0]*c,s[1]*c,s[2]*c)}let n=new lr;n.setAttribute(`position`,new J(new Float32Array(e),3)),n.setAttribute(`normal`,new J(new Float32Array(t),3));let r=new Y({side:2,uniforms:{...Q},polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,vertexShader:`
      uniform float uTime; varying vec3 vP; varying vec3 vN; varying vec3 vL;
      void main() {
        vL = position;
        vec3 p = position;
        p.y += 0.05 * abs(p.x) * sin(uTime * 7.0 + p.z) * step(0.5, abs(p.x)) * 0.35; // 날개 끝 떨림
        vP = (modelMatrix * vec4(p, 1.0)).xyz;
        vN = mat3(modelMatrix) * normal;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:su+`
      varying vec3 vP; varying vec3 vN; varying vec3 vL;
      void main() {
        vec3 V = normalize(cameraPosition - vP);
        vec3 N = normalize(vN);
        if (dot(N, V) < 0.0) N = -N;
        float d = dot(N, uLightDir);
        float front = max(d, 0.0);
        float through = max(-d, 0.0);
        float grain = texture2D(uNoise, vL.xz * 0.21).a;
        vec3 paper = vec3(0.90, 0.875, 0.82) * (0.95 + 0.08 * grain);
        vec3 light = uLightCol * (front * 0.46 + 0.09) + uLightCol * vec3(1.0, 0.86, 0.66) * through * 0.22
          + mix(uAmbGnd * 1.2, uAmbSky, N.y * 0.5 + 0.5) * 0.72;
        light *= mix(1.0, 0.62, (1.0 - smoothstep(0.0, 0.5, abs(vL.x))) * smoothstep(-5.0, 4.0, vL.z));
        gl_FragColor = vec4(paper * light + uLightCol * 0.03, 1.0);
      }`}),i=[];for(let[e,t]of _u)i.push(...e,...t);let a=new lr;a.setAttribute(`position`,new J(new Float32Array(i),3));let o=new oi(a,new Jr({color:`#4a4640`,transparent:!0,opacity:.28})),s=new cn;return s.add(new Lr(n,r),o),s.scale.setScalar(vu),s}var bu=90,xu=1/42,Su=1/53,Cu=.15,wu=3,Tu=class{max;min;_ratio;n=0;sum=0;calm=0;need=wu;raised=!1;constructor(e,t=.75,n=e){this.max=e,this.min=t,this._ratio=n}get ratio(){return this._ratio}update(e){if(this.sum+=e,++this.n<bu)return null;let t=this.sum/this.n;return this.n=this.sum=0,this.calm=t<Su?this.calm+1:0,t>xu&&this._ratio>this.min?(this.raised&&(this.need=Math.min(40,this.need*2)),this.raised=!1,this.change(Math.max(this.min,this._ratio-Cu))):this.calm>=this.need&&this._ratio<this.max?(this.raised=!0,this.change(Math.min(this.max,this._ratio+Cu))):null}change(e){return this._ratio=e,this.calm=0,e}};function Eu(e){return e.userData.twin=new Y({vertexShader:e.vertexShader,defines:{...e.defines},uniforms:e.uniforms,side:2,fragmentShader:`void main() { gl_FragColor = vec4(1.0); }`,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:3}),e}var Du=class{every;levels;bias=new Nt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);frame=0;light=new W;wide=[0,0];constructor(e,t,n){this.every=n,this.levels=[[e,190,`uShadMA`,`uShadA`],[t,1050,`uShadMB`,`uShadB`]].map(([e,t,n,r])=>{let i=new hi(e,e,m);i.compareFunction=515,i.minFilter=i.magFilter=o;let a=new At(e,e,{depthTexture:i}),s=t;return{rt:a,half:s,mat:n,tex:r,cam:new ca(-s,s,s,-s,1,7e3)}})}update(e,t,n,r,i){let a=Q.uShadK.value,o=Q.uLightDir.value.clone();o.y<.15&&(o.y=.15,o.normalize()),this.light.dot(o)<.999976&&(this.light.copy(o),this.frame=0),o.copy(this.light);let s=n.y-i;if(a.z=+(s<1500),!a.z)return;let c=[],l=[],u=!1;this.levels.forEach((d,f)=>{if(f===1&&this.frame%this.every)return;let p=f===0?d.half+s*.5:d.half+s*1.1;(p>this.wide[f]||p<this.wide[f]*.68)&&(this.wide[f]=p*1.2);let m=this.wide[f],h=new W(n.x+r.x*m*.62,i,n.z+r.z*m*.62),g=d.cam;g.right!==m&&(g.left=g.bottom=-m,g.right=g.top=m,g.updateProjectionMatrix()),g.position.copy(o),g.lookAt(0,0,0),g.updateMatrixWorld();let _=2*m/d.rt.width,v=h.applyMatrix4(g.matrixWorldInverse);if(v.x=Math.round(v.x/_)*_,v.y=Math.round(v.y/_)*_,v.applyMatrix4(g.matrixWorld),g.position.copy(v).addScaledVector(o,3500),g.updateMatrixWorld(),!u){u=!0,t.traverseVisible(e=>{let t=e,n=t.isMesh?t.material.userData.twin:void 0;n?(c.push([t,t.material]),t.material=n):(t.isMesh||e.isPoints||e.isLine)&&l.push(e)});for(let e of l)e.visible=!1}Q[d.tex].value=null,e.setRenderTarget(d.rt),e.clear(),e.render(t,g),Q[d.tex].value=d.rt.depthTexture,Q[d.mat].value.copy(this.bias).multiply(g.projectionMatrix).multiply(g.matrixWorldInverse),f===0?a.x=_:a.y=_});for(let[e,t]of c)e.material=t;for(let e of l)e.visible=!0;this.frame++}refresh(){this.frame=0}},Ou=16,ku=34,Au=50,ju=44,Mu=6.5,Nu=class{mesh;pos=new Vr(new Float32Array(200),4);dir=new Vr(new Float32Array(200),4);kind=new Vr(new Float32Array(150),3);end=new Float32Array(Au);mat;slot=0;constructor(){let e=new la,t=new Float32Array(270),n=[];for(let e=0;e<=ju;e++)t.set([e/ju,-1,0,e/ju,1,0],e*6),e<ju&&n.push(e*2,e*2+1,e*2+2,e*2+2,e*2+1,e*2+3);e.setAttribute(`position`,new J(t,3)),e.setIndex(n),e.setAttribute(`iPos`,this.pos),e.setAttribute(`iDir`,this.dir),e.setAttribute(`iKind`,this.kind),e.instanceCount=Au,this.mat=new Y({transparent:!0,depthWrite:!1,side:2,uniforms:{...Q,uPlane:{value:new W}},vertexShader:`
        attribute vec4 iPos; attribute vec4 iDir; attribute vec3 iKind;
        uniform float uTime; uniform vec3 uPlane;
        varying float vA; varying float vS; varying float vG; varying float vX;
        vec3 path(float q) {
          // 앞으로 나아가며 천천히 휘감긴다: 옆에서 보면 물결, 뒤에서 보면 소용돌이
          vec3 f = vec3(iDir.x, 0.0, iDir.y); vec3 s = vec3(-f.z, 0.0, f.x);
          float ph = iDir.z * 6.283;
          float a = q * mix(0.062, 0.085, iKind.x) + ph;
          float R = mix(1.5, 1.7, iKind.x) * (0.55 + 0.45 * sin(q * 0.041 + ph * 3.0)) * (0.6 + 0.8 * fract(iDir.z * 5.0));
          vec3 p = iPos.xyz + f * q;
          p.y += q * iKind.y + sin(a) * R + sin(q * 0.017 + ph * 2.0) * 1.8;
          p += s * (cos(a) * R + sin(q * 0.023 + ph) * 2.0);
          return p;
        }
        void main() {
          float k = clamp((uTime - iPos.w) / iDir.w, 0.0, 1.0);
          float gust = iKind.x;
          float len = mix(34.0 + 30.0 * iKind.z, 26.0 + 48.0 * iKind.z, gust);
          float run = mix(170.0, 48.0 + 40.0 * iKind.z, gust);
          float head = mix(k, 1.0 - pow(1.0 - k, 1.7), gust) * run;
          float q = head - (1.0 - position.x) * len;
          vec3 p = path(q); vec3 t = path(q + 0.5) - p;
          vec3 carry = uPlane * gust;
          p += carry;
          p.y = max(p.y, 0.6);
          vec3 v = cameraPosition - p;
          float d = length(v);
          vec3 side = normalize(cross(t, v) + 1e-5);
          float prof = smoothstep(0.0, 0.55, position.x) * (1.0 - 0.75 * smoothstep(0.80, 1.0, position.x));
          float wide = mix((0.014 + d * 0.0016) * (0.7 + 1.3 * iKind.z), 0.05 + 0.10 * iKind.z + d * (0.0032 + 0.0066 * iKind.z), gust);
          p += side * position.y * wide * prof;
          vS = position.y; vG = gust;
          float show = smoothstep(0.0, 0.07, k) * (1.0 - smoothstep(0.80, 1.0, k));
          vA = show * smoothstep(0.0, 0.5, position.x) * (1.0 - smoothstep(0.90, 1.0, position.x));
          vX = q;
          vA *= mix(smoothstep(4.0, 16.0, d) * (1.0 - smoothstep(110.0, 210.0, d)) * (0.24 + 0.66 * iKind.z), smoothstep(4.0, 15.0, d) * 0.60, gust);
          if (iDir.w <= 0.0) vA = 0.0;
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        }`,fragmentShader:`
        uniform vec3 uAmbSky, uLightCol; varying float vA; varying float vS; varying float vG; varying float vX;
        float hair(float at, float w) { float e = (vS - at) / w; return exp(-e * e); }
        void main() {
          vec3 c = (uAmbSky * 0.85 + uLightCol * 0.24 + 0.05) * mix(1.0, 1.25, vG) + vG * 0.10;
          float edge = clamp(1.0 - vS * vS, 0.0, 1.0);
          // 손으로 만든 바람은 옅은 띠 안에 가는 결이 세 가닥
          float brush = edge * edge * 0.20 + 0.72 * hair(0.05 + 0.10 * sin(vX * 0.13), 0.13) + 0.42 * hair(-0.52 + 0.12 * sin(vX * 0.17 + 1.0), 0.09) + 0.36 * hair(0.58 + 0.10 * sin(vX * 0.11 + 2.0), 0.08);
          gl_FragColor = vec4(c, clamp(vA, 0.0, 1.0) * clamp(mix(edge, brush * smoothstep(0.0, 0.12, edge), vG), 0.0, 1.0));
        }`}),this.mesh=new Lr(e,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9;for(let e=0;e<Ou;e++)this.end[e]=-1}put(e,t,n,r,i,a,o,s,c,l,u){this.pos.setXYZW(e,t,n,r,i),this.dir.setXYZW(e,a,o,Math.random(),s),this.kind.setXYZ(e,c,l,u),this.pos.needsUpdate=this.dir.needsUpdate=this.kind.needsUpdate=!0}gust(e,t,n,r,i){let a=Ou+this.slot++%ku;this.put(a,t.x,t.y,t.z,e,Math.sin(n),-Math.cos(n),Mu,1,r,i)}update(e,t,n,r,i,a){this.mat.uniforms.uPlane.value.copy(t);let o=Math.sin(r),s=-Math.cos(r),c=Math.round(3+13*Math.min(1,a*1.1));for(let r=0;r<Ou;r++){if(e<this.end[r])continue;if(r>=c){this.end[r]=e+.8;continue}let l=(6.6+Math.random()*2.4)*(1.2-.62*a),u=45+Math.random()*105,d=(Math.random()-.5)*95,f=this.end[r]<0;this.put(r,t.x+n.x*u-n.z*d-o*35,Math.max(3,t.y-8+Math.random()*22),t.z+n.z*u+n.x*d-s*35,f?e-Math.random()*l*.7:e,o,s,l,0,i,a),this.end[r]=e+l+Math.random()*2.5*(1-a)}}};function Pu(e,t,n){let r=new Float32Array(t*t),i=n;for(let e=0;e<r.length;e++)i=Math.imul(i,1664525)+1013904223>>>0,r[e]=(i>>>8)/16777216;let a=new Float32Array(e*e);for(let n=0;n<e;n++){let i=n/e*t,o=Math.floor(i),s=i-o;s=s*s*s*(s*(s*6-15)+10);let c=o%t*t,l=(o+1)%t*t;for(let i=0;i<e;i++){let o=i/e*t,u=Math.floor(o),d=o-u;d=d*d*d*(d*(d*6-15)+10);let f=u%t,p=(u+1)%t,m=r[c+f]+(r[c+p]-r[c+f])*d,h=r[l+f]+(r[l+p]-r[l+f])*d;a[n*e+i]=m+(h-m)*s}}return a}function Fu(e,t,n,r){let i=new Float32Array(e*e),a=1;for(let o=0;o<n&&t<=e/2;o++){let n=Pu(e,t,r+o*77);for(let e=0;e<i.length;e++)i[e]+=n[e]*a;a*=.5,t*=2}let o=1/0,s=-1/0;for(let e of i)e<o&&(o=e),e>s&&(s=e);for(let e=0;e<i.length;e++)i[e]=(i[e]-o)/(s-o);return i}function Iu(){let t=[Fu(512,5,6,11),Fu(512,7,6,222),Fu(512,9,5,3333),Fu(512,40,3,44444)],n=new Uint8Array(1048576);for(let e=0;e<262144;e++)for(let r=0;r<4;r++)n[e*4+r]=Math.round(t[r][e]*255);let r=new Br(n,512,512,w);return r.wrapS=r.wrapT=e,r.magFilter=o,r.minFilter=c,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}function Lu(t=64){let n=new Uint8Array(t*t*t),r=new Float32Array(t*t*t),i=.625;for(let e of[4,8,16]){let n=new Float32Array(e**3*3),a=9176+e;for(let e=0;e<n.length;e++)a=Math.imul(a,1664525)+1013904223>>>0,n[e]=(a>>>8)/16777216;let o=0;for(let a=0;a<t;a++)for(let s=0;s<t;s++)for(let c=0;c<t;c++,o++){let l=c/t*e,u=s/t*e,d=a/t*e,f=Math.floor(l),p=Math.floor(u),m=Math.floor(d),h=9;for(let t=-1;t<=1;t++)for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=(((m+t+e)%e*e+(p+r+e)%e)*e+(f+i+e)%e)*3,o=f+i+n[a]-l,s=p+r+n[a+1]-u,c=m+t+n[a+2]-d,g=o*o+s*s+c*c;g<h&&(h=g)}r[o]+=i*Math.max(0,1-Math.sqrt(h))}i*=.5}for(let e=0;e<n.length;e++)n[e]=Math.min(255,Math.round(r[e]*290));let a=new Mt(n,t,t,t);return a.format=D,a.wrapS=a.wrapT=a.wrapR=e,a.minFilter=a.magFilter=o,a.unpackAlignment=1,a.needsUpdate=!0,a}var Ru=[{zenith:`#2f76cc`,mid:`#7dbdf0`,horA:`#cfe8f8`,horS:`#f3f3e6`,glow:`#ffe9bf`,light:`#fff0d2`,lightI:3.3,sky:`#9cc6f0`,skyI:1.15,gnd:`#66734f`,elev:34,fog:11e-5,mist:4e-4,cover:.44,expo:1.16},{zenith:`#3567ae`,mid:`#86aedb`,horA:`#ecd3bd`,horS:`#ffd591`,glow:`#ffc06a`,light:`#ffce8c`,lightI:3.4,sky:`#a9b9de`,skyI:.9,gnd:`#6b5d43`,elev:13,fog:16e-5,mist:.0016,cover:.56,expo:1.08},{zenith:`#33539c`,mid:`#98709f`,horA:`#dc9a9e`,horS:`#ff9240`,glow:`#ff7a2c`,light:`#ff8b4a`,lightI:3.2,sky:`#8a7dba`,skyI:.8,gnd:`#5b3f46`,elev:3.2,fog:16e-5,mist:.002,cover:.66,expo:1},{zenith:`#141b4c`,mid:`#46397c`,horA:`#574a88`,horS:`#c4698a`,glow:`#74303c`,light:`#c0607a`,lightI:.35,sky:`#5650a0`,skyI:.85,gnd:`#2a2240`,elev:-4,fog:1e-4,mist:.0012,cover:.6,expo:1.15},{zenith:`#050a20`,mid:`#0c1a40`,horA:`#1a2d58`,horS:`#22335f`,glow:`#000000`,light:`#a9c0ff`,lightI:1,sky:`#263e78`,skyI:.66,gnd:`#0b1226`,elev:-18,fog:11e-5,mist:.0012,cover:.5,expo:1.35}],zu=Ru.map(e=>({zenith:new q(e.zenith),mid:new q(e.mid),horA:new q(e.horA),horS:new q(e.horS),glow:new q(e.glow),light:new q(e.light),sky:new q(e.sky),gnd:new q(e.gnd)})),Bu=(e,t,n)=>e+(t-e)*n,Vu=Math.PI/180,Hu=38*Vu,Uu=14*Vu,Wu=(e,t,n)=>n.set(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t));function Gu(e,t){let n=Math.min(3.9999,Math.max(0,e)),r=Math.floor(n),i=n-r,a=Ru[r],o=Ru[r+1],s=(e,n,a=1,o=1)=>{let s=t[n].value,c=zu[r][e],l=zu[r+1][e];s.setRGB(Bu(c.r*a,l.r*o,i),Bu(c.g*a,l.g*o,i),Bu(c.b*a,l.b*o,i))};s(`zenith`,`uZenith`),s(`mid`,`uMid`),s(`horA`,`uHorA`),s(`horS`,`uHorS`),s(`glow`,`uGlow`),s(`sky`,`uAmbSky`,a.skyI,o.skyI),s(`gnd`,`uAmbGnd`,a.skyI,o.skyI);let c=Bu(a.elev,o.elev,i)*Vu;Wu(0,c,t.uSunDir.value),Wu(Hu,Uu,t.uMoonDir.value);let l=t.uLightDir.value,u=t.uLightCol.value;if(n<3)Wu(0,Math.max(c,3*Vu),l),s(`light`,`uLightCol`,a.lightI,r===2?0:o.lightI);else{Wu(Hu,Uu,l);let e=zu[4].light,t=i*Ru[4].lightI;u.setRGB(e.r*t,e.g*t,e.b*t)}let d=(e,n)=>{t[e].value=n};return d(`uFog`,Bu(a.fog,o.fog,i)),d(`uMist`,Bu(a.mist,o.mist,i)),d(`uCover`,Bu(a.cover,o.cover,i)),d(`uLamp`,Math.min(1,Math.max(0,(n-1.75)/.8))),d(`uNight`,Math.min(1,Math.max(0,(n-2.35)/1.3))),{expo:Bu(a.expo,o.expo,i)}}var Ku=[[0,0],[160,.12],[360,.8],[600,1.6],[740,2],[860,2.35],[1010,3.1],[1150,4]];function qu(e){if(e<=Ku[0][0])return Ku[0][1];for(let t=1;t<Ku.length;t++)if(e<=Ku[t][0])return Bu(Ku[t-1][1],Ku[t][1],(e-Ku[t-1][0])/(Ku[t][0]-Ku[t-1][0]));return 4}var Ju=class{t;dark;left;hand=!1;constructor(e,t=e>3.6){this.t=e,this.dark=t,this.left=180}turn(e=!this.dark){this.dark=e,this.left=180,this.hand=!0}step(e,t){this.left-=t,this.left<=0&&(this.turn(),this.hand=!1);let n=qu(e);!this.dark&&!this.hand&&n>3&&this.t>3.6&&(this.dark=!0,this.left=180),this.t=Yu(this.t,this.dark?4:this.hand?0:n,t,this.hand?4:1)}};function Yu(e,t,n,r=1){let i=(t-e)*(1-Math.exp(-n*r/7)),a=.085*n*r;return e+Math.min(a,Math.max(-a,i))}var Xu=3,Zu={uMetA:{value:Array.from({length:Xu},()=>new Ot(0,1,0,-1))},uMetB:{value:Array.from({length:Xu},()=>new Ot(0,1,0,0))}},Qu=class{rnd;wait=3;burst=0;life=new Float32Array(Xu).fill(1);constructor(e=Math.random){this.rnd=e}update(e,t,n){let{rnd:r}=this;if(Zu.uMetA.value.forEach((t,n)=>{t.w>=0&&(t.w+=e/this.life[n])>1&&(t.w=-1)}),n<.6||(this.wait-=e)>0)return;let i=Zu.uMetA.value.findIndex(e=>e.w<0);if(i<0)return;this.burst>0?this.burst--:r()<.12&&(this.burst=3+Math.floor(r()*4)),this.wait=this.burst>0?.35+r()*.9:4+r()*8;let a=t+(r()-.5)*1.1,o=.22+r()*.2,s=r()<.5?-1:1,c=.16+r()*.24,l=.2+r()*.45,u=(e,t,n,r)=>e.set(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n),r);u(Zu.uMetA.value[i],a,o,0),u(Zu.uMetB.value[i],a+s*c*Math.cos(l)/Math.cos(o),o-c*Math.sin(l),r()<.14?2.6:.7+r()*.8),this.life[i]=.7+c*2.2}};function $u(){let e=new Y({side:1,depthWrite:!1,depthTest:!1,uniforms:{...Q,...Zu},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position * 100.0, 1.0);
      }`,fragmentShader:su+`
      uniform float uAurora; uniform vec4 uMetA[${Zu.uMetA.value.length}], uMetB[${Zu.uMetA.value.length}];
      varying vec3 vDir;

      vec3 starLayer(vec3 d, float scale, float keep, float size) {
        // 정육면체 면에 격자를 깔아 별을 뿌린다
        vec3 a = abs(d);
        vec2 uv; float face;
        if (a.y >= a.x && a.y >= a.z) { uv = d.xz / a.y; face = d.y > 0.0 ? 1.0 : 2.0; }
        else if (a.x >= a.z) { uv = d.zy / a.x; face = d.x > 0.0 ? 3.0 : 4.0; }
        else { uv = d.xy / a.z; face = d.z > 0.0 ? 5.0 : 6.0; }
        uv *= scale;
        vec2 id = floor(uv);
        vec2 f = fract(uv) - 0.5;
        float h = hash12(id + face * 131.7);
        if (h > keep) return vec3(0.0);
        vec2 o = (vec2(hash12(id + 17.0 + face), hash12(id + 91.0 + face)) - 0.5) * 0.7;
        float r = length(f - o) / size;
        float b = hash12(id + 7.7 * face);
        float tw = 0.75 + 0.25 * sin(uTime * (1.0 + 3.0 * b) + b * 40.0);
        vec3 tint = mix(vec3(0.7, 0.82, 1.0), vec3(1.0, 0.86, 0.7), step(0.72, hash12(id + 3.1)));
        return tint * exp(-r * r) * (0.25 + 2.6 * pow(b, 5.0)) * tw;
      }

      vec3 aurora(vec3 d) {
        vec3 sum = vec3(0.0);
        if (d.y < 0.03) return sum;
        float jit = hash12(gl_FragCoord.xy);
        for (int i = 0; i < 24; i++) {
          float h = (float(i) + jit) / 24.0;
          vec2 p = d.xz / (d.y + 0.12) * (1.1 + h * 0.55);
          p += vec2(uTime * 0.004, uTime * 0.0026);
          float w = textureLod(uNoise, p * 0.035, 0.0).r;
          float w2 = textureLod(uNoise, p * 0.11 + vec2(w * 0.6, uTime * 0.0022), 0.0).g;
          float band = exp(-pow((w2 - 0.5) * 13.0, 2.0)) * smoothstep(0.38, 0.62, w);
          vec3 c = mix(vec3(0.10, 0.85, 0.50), vec3(0.42, 0.20, 0.85), smoothstep(0.1, 0.95, h));
          sum += c * band * exp(-h * 1.7);
        }
        return sum / 24.0 * smoothstep(0.03, 0.22, d.y) * (1.0 - smoothstep(0.55, 0.95, d.y));
      }

      void main() {
        vec3 d = normalize(vDir);
        vec3 c = skyBase(d);
        float up = smoothstep(-0.02, 0.22, d.y);

        if (uNight > 0.001) {
          float vis = uNight * uNight * up;
          vec3 s = starLayer(d, 120.0, 0.20, 0.070) * 0.8 + starLayer(d, 46.0, 0.10, 0.042) * 2.4 + starLayer(d, 17.0, 0.07, 0.022) * 5.0;
          // 은하수: 하늘을 비스듬히 가로지르는 띠. 가운데는 따뜻하고 검은 먼지 띠가 갈라놓는다
          vec3 ax = normalize(vec3(0.86, 0.45, 0.16));
          vec3 e1 = normalize(cross(ax, vec3(0.0, 1.0, 0.0)));
          vec3 e2 = cross(ax, e1);
          float lon = atan(dot(d, e1), dot(d, e2)) * 0.159155;
          float b = dot(d, ax) + (textureLod(uNoise, vec2(lon * 2.0, 0.31), 0.0).r - 0.5) * 0.13;
          float n1 = textureLod(uNoise, vec2(lon * 3.0, b * 0.55), 0.0).r;
          float n2 = textureLod(uNoise, vec2(lon * 7.0, b * 1.25 + 0.4), 0.0).g;
          float n3 = textureLod(uNoise, vec2(lon * 19.0, b * 3.2 + 0.1), 0.0).b;
          float wide = exp(-b * b * 20.0);
          float core = exp(-b * b * 95.0);
          float dust = smoothstep(0.40, 0.68, n2 * 0.62 + n3 * 0.38) * exp(-pow((b + 0.02) * 11.0, 2.0));
          float cloudy = 0.30 + 1.35 * n1 * n1 + 0.5 * n1 * n3;
          vec3 mw = (vec3(0.055, 0.075, 0.165) * wide + mix(vec3(0.17, 0.17, 0.30), vec3(0.40, 0.27, 0.23), n1) * core) * cloudy * (1.0 - 0.86 * dust);
          s += (starLayer(d, 230.0, 0.55 * wide, 0.14) * 0.75 + starLayer(d, 330.0, 0.6 * core, 0.2) * 0.5) * (1.0 - 0.7 * dust);
          c += (s + mw * 0.95) * vis;
          if (uAurora > 0.001) c += aurora(d) * uAurora * uNight * 1.5;

          // 달
          float md = acos(clamp(dot(d, uMoonDir), -1.0, 1.0));
          float disk = 1.0 - smoothstep(0.0245, 0.0262, md);
          vec2 mq = (d.xy - uMoonDir.xy) * 5.5;
          float maria = smoothstep(0.35, 0.7, textureLod(uNoise, mq + vec2(0.31, 0.62), 0.0).r);
          float limb = sqrt(max(1.0 - pow(md / 0.0255, 2.0), 0.0));
          c = mix(c, vec3(0.98, 0.96, 0.88) * mix(0.42, 1.0, maria) * (0.72 + 0.28 * limb), disk * smoothstep(0.0, 0.5, uNight));

          // 별똥별(meteors.ts): 밝은 머리와 길게 사그라지는 꼬리
          for (int i = 0; i < ${Zu.uMetA.value.length}; i++) {
            float f = uMetA[i].w;
            if (f < 0.0) continue;
            vec3 hd = normalize(mix(uMetA[i].xyz, uMetB[i].xyz, f)), tl = normalize(mix(uMetA[i].xyz, uMetB[i].xyz, max(f - 0.7, 0.0)));
            vec3 ba = hd - tl, pa = d - tl;
            float k = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-7), 0.0, 1.0), dl = length(d - normalize(tl + ba * k)), wd = 0.0006 + 0.0008 * k;
            float on = smoothstep(0.0, 0.12, f) * (1.0 - smoothstep(0.72, 1.0, f)) * uMetB[i].w;
            vec3 tint = mix(vec3(0.45, 0.70, 1.0), vec3(1.0, 0.97, 0.90), k * k);
            c += tint * on * vis * (exp(-dl * dl / (wd * wd)) * pow(k, 1.6) * 3.2 + exp(-dot(d - hd, d - hd) * 400000.0) * 1.6);
          }
        }

        // 해
        float sd = acos(clamp(dot(d, uSunDir), -1.0, 1.0));
        float disk = 1.0 - smoothstep(0.0150, 0.0205, sd);
        c += (uLightCol * 1.6 + uGlow) * 2.2 * disk * (1.0 - uNight) * smoothstep(-0.012, 0.004, d.y);

        // 높은 새털구름
        if (d.y > 0.02) {
          vec2 p = d.xz / (d.y + 0.08);
          float w = textureLod(uNoise, p * vec2(0.035, 0.10) + uCloudOff * 0.00001, 0.0).r;
          float w2 = textureLod(uNoise, p * vec2(0.11, 0.42) + w * 0.25, 0.0).g;
          float ci = smoothstep(0.42, 0.95, w) * smoothstep(0.3, 0.85, w2) * smoothstep(0.02, 0.2, d.y);
          float m = max(dot(d, uSunDir), 0.0);
          vec3 cc = uLightCol * (0.16 + 0.35 * pow(m, 6.0)) + uAmbSky * 0.45 + uGlow * 0.3 * pow(m, 3.0);
          c = mix(c, cc, ci * 0.5 * (1.0 - 0.75 * uNight));
        }

        if (uMirror > 0.5 && d.y > 0.01) {
          float t = (CLOUD_BASE + 40.0) / d.y;
          float k = cloudCover(uEye.xz + d.xz * t) * (1.0 - smoothstep(2500.0, 9000.0, t));
          float m = max(dot(d, uLightDir), 0.0);
          c = mix(c, uLightCol * (0.2 + 0.3 * pow(m, 5.0)) + uAmbSky * 0.55, k * 0.85);
        }
        gl_FragColor = vec4(c, 1.0);
      }`}),t=new Lr(new Si(1,48,32),e);return t.frustumCulled=!1,t.renderOrder=-10,t}var ed=[`ko`,`en`,`ja`],td=`woomars.lang`,nd={title:{ko:`바람길`,en:`Wind Path`,ja:`風の道`},sub:{ko:`손끝으로 바람을 쓸어 주세요`,en:`Brush the wind with your fingertip`,ja:`指先で風をなでてください`},side:{ko:`좌우로 쓸면 바람의 방향`,en:`Sideways to turn the wind`,ja:`左右で風向き`},up:{ko:`위로 쓸면 노을과 밤하늘로`,en:`Upward to sunset and night`,ja:`上へなでると夕焼けと夜空へ`},start:{ko:`바람 불기`,en:`Begin`,ja:`はじめる`},sound:{ko:`바람 소리`,en:`Wind sound`,ja:`風の音`},nogl:{ko:`이 기기에서는 풍경을 그릴 수 없습니다 (WebGL2 필요)`,en:`This device cannot draw the scenery (WebGL2 required)`,ja:`この端末では風景を描けません（WebGL2が必要）`},music:{ko:`배경 음악`,en:`Music`,ja:`音楽`},home:{ko:`첫 화면`,en:`Start screen`,ja:`はじめの画面`},day:{ko:`낮`,en:`Day`,ja:`昼`},night:{ko:`밤`,en:`Night`,ja:`夜`},turn:{ko:`낮과 밤 바꾸기`,en:`Switch day and night`,ja:`昼と夜を切り替える`},when:{ko:`낮과 밤`,en:`Day or night`,ja:`昼と夜`},real:{ko:`한국의 풍경`,en:`Places in Korea`,ja:`韓国の風景`},dream:{ko:`상상 풍경`,en:`Imagined places`,ja:`想像の風景`},soon:{ko:`추가 예정`,en:`Coming soon`,ja:`追加予定`},asan:{ko:`아산·천안`,en:`Asan · Cheonan`,ja:`牙山・天安`},seoul:{ko:`서울`,en:`Seoul`,ja:`ソウル`},busan:{ko:`부산`,en:`Busan`,ja:`釜山`},jeju:{ko:`제주도`,en:`Jeju`,ja:`済州島`},lake:{ko:`호수`,en:`Lake`,ja:`湖`},farm:{ko:`농장`,en:`Farm`,ja:`農場`},snow:{ko:`설산`,en:`Snow`,ja:`雪山`},loading:{ko:`풍경을 불러오는 중`,en:`Loading the scenery`,ja:`風景を読み込み中`},failed:{ko:`이 풍경을 불러오지 못했습니다`,en:`Could not load this place`,ja:`この風景を読み込めませんでした`}},rd=e=>e===`ko`||e===`en`||e===`ja`;function id(e,t,n){let r=new URLSearchParams(e).get(`lang`);return rd(r)?r:rd(t)?t:n.startsWith(`ko`)?`ko`:n.startsWith(`ja`)?`ja`:`en`}function ad(){let e=null;try{e=localStorage.getItem(td)}catch{}let t=id(location.search,e,navigator.language||`en`);return new URLSearchParams(location.search).has(`lang`)&&od(t),t}function od(e){try{localStorage.setItem(td,e)}catch{}}var sd={ko:`<svg viewBox="-36 -24 72 48" aria-hidden="true"><rect x="-36" y="-24" width="72" height="48" fill="#fff"/><g transform="rotate(-56.31)"><path d="M-6-25H6M-6-22H6M-6-19H6M-6 19H6M-6 22H6M-6 25H6" stroke="#000" stroke-width="2"/><path d="M0 17v10" stroke="#fff"/><circle r="12" fill="#cd2e3a"/><path d="M0-12A6 6 0 0 0 0 0A6 6 0 0 1 0 12A12 12 0 0 1 0-12Z" fill="#0047a0"/></g><g transform="rotate(-123.69)"><path d="M-6-25H6M-6-22H6M-6-19H6M-6 19H6M-6 22H6M-6 25H6" stroke="#000" stroke-width="2"/><path d="M0-23.5v3M0 17v3.5M0 23.5v3" stroke="#fff"/></g></svg>`,en:`<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#b22234"/><path d="M0 2.31H30M0 5.38H30M0 8.46H30M0 11.54H30M0 14.62H30M0 17.69H30" stroke="#fff" stroke-width="1.54"/><rect width="12" height="10.77" fill="#3c3b6e"/><g fill="#fff"><circle cx="2" cy="1.8" r=".55"/><circle cx="6" cy="1.8" r=".55"/><circle cx="10" cy="1.8" r=".55"/><circle cx="4" cy="4.1" r=".55"/><circle cx="8" cy="4.1" r=".55"/><circle cx="2" cy="6.4" r=".55"/><circle cx="6" cy="6.4" r=".55"/><circle cx="10" cy="6.4" r=".55"/><circle cx="4" cy="8.7" r=".55"/><circle cx="8" cy="8.7" r=".55"/></g></svg>`,ja:`<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/></svg>`},cd={ko:`한국어`,en:`English`,ja:`日本語`},ld=(e,t,n)=>{let r=document.createElement(e);return r.className=t,n.append(r),r},ud=()=>window.WoomarsIOS,dd={wind:`<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/>`,music:`<path d="M9 18V6l10-2v12"/><circle cx="6.6" cy="18" r="2.4"/><circle cx="16.6" cy="16" r="2.4"/>`,home:`<path d="M4 11.5 12 5l8 6.5M6.5 10v9h11v-9"/>`,sun:`<circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>`,moon:`<path d="M19.5 14.6A8 8 0 1 1 10 4.4a6.4 6.4 0 0 0 9.5 10.2z"/><path d="M17 4.2v3M15.5 5.7h3"/>`},fd=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dd[e]}</svg>`,pd=[`asan`],md=[`seoul`,`busan`,`jeju`],hd=[`lake`,`farm`,`snow`],gd=class{lang;place;dark;hooks;root=document.getElementById(`ui`);intro=ld(`div`,`intro`,this.root);now=ld(`p`,`now`,this.root);tools=ld(`div`,`tools`,this.root);track=null;busy=!1;bad=!1;constructor(e,t,n,r){this.lang=e,this.place=t,this.dark=n,this.hooks=r,this.draw(),ud()||addEventListener(`woomars-ios-ready`,()=>this.draw(),{once:!0});for(let e of[`home`,`sky`,`music`,`wind`]){let t=ld(`button`,`tool`,this.tools);t.innerHTML=fd(e===`sky`?this.dark?`sun`:`moon`:e),t.dataset.k=e;let n=!0;t.addEventListener(`click`,()=>{e===`home`?(this.root.classList.remove(`fly`),this.draw(),this.hooks.home()):e===`sky`?this.hooks.turn():(n=!n,t.classList.toggle(`off`,!n),t.setAttribute(`aria-pressed`,String(n)),this.hooks[e](n))}),(e===`music`||e===`wind`)&&t.setAttribute(`aria-pressed`,`true`)}this.names()}t=e=>nd[e][this.lang];names(){for(let e of this.tools.querySelectorAll(`button`)){let t=this.t({home:`home`,sky:`turn`,music:`music`,wind:`sound`}[e.dataset.k]);e.title=t,e.setAttribute(`aria-label`,t)}this.now.textContent=this.track?`♪ `+Jc(this.track,this.lang):``}playing(e){this.track=e,this.names()}state(e,t=!1){(e!==this.busy||t!==this.bad)&&(this.busy=e,this.bad=t,this.draw())}sky(e){e!==this.dark&&(this.dark=e,this.tools.querySelector(`[data-k=sky]`).innerHTML=fd(e?`sun`:`moon`),this.flying||this.draw())}get flying(){return this.root.classList.contains(`fly`)}at(e){e!==this.place&&(this.place=e,this.draw())}draw(){let e=this.t;document.documentElement.lang=this.lang,document.title=e(`title`);for(let t of[`apple-mobile-web-app-title`,`application-name`])document.querySelector(`meta[name="${t}"]`)?.setAttribute(`content`,e(`title`));document.querySelector(`link[rel="manifest"]`)?.setAttribute(`href`,this.lang===`ko`?`manifest.webmanifest`:`manifest.${this.lang}.webmanifest`),this.names(),this.intro.replaceChildren();let t=ld(`div`,`flags`,this.intro);for(let e of ed){let n=ld(`button`,`flag`,t);n.innerHTML=sd[e],n.title=cd[e],n.setAttribute(`aria-label`,cd[e]),n.setAttribute(`aria-pressed`,String(e===this.lang)),n.addEventListener(`click`,()=>{this.lang=e,od(e),this.draw()})}ld(`h1`,``,this.intro).textContent=e(`title`),ld(`p`,`sub`,this.intro).textContent=e(`sub`);let n=(t,n,r)=>{let i=ld(`div`,`places`,this.intro);i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,e(t)),ld(`span`,`cap`,i).textContent=e(t);let a=ld(`div`,`row`,i);for(let t of n){let n=ld(`button`,`chip`,a);n.textContent=e(t),n.setAttribute(`aria-pressed`,String(t===this.place)),n.addEventListener(`click`,()=>{t!==this.place&&(this.place=t,this.draw(),this.hooks.place(t))})}for(let t of r){let n=ld(`button`,`chip soon`,a);n.disabled=!0,n.textContent=e(t),ld(`small`,``,n).textContent=e(`soon`)}};n(`real`,pd,md),n(`dream`,hd,[]);let r=ld(`div`,`when`,this.intro);r.setAttribute(`role`,`group`),r.setAttribute(`aria-label`,e(`when`));for(let t of[!1,!0]){let n=ld(`button`,``,r);n.innerHTML=fd(t?`moon`:`sun`),ld(`span`,``,n).textContent=e(t?`night`:`day`),n.setAttribute(`aria-pressed`,String(t===this.dark)),n.addEventListener(`click`,()=>{t!==this.dark&&(this.sky(t),this.hooks.night(t))})}let i=ld(`button`,`go`,this.intro);i.textContent=e(this.busy?`loading`:`start`),i.disabled=this.busy,i.addEventListener(`click`,()=>this.hide());let a=ld(`p`,`tips`,this.intro);if(this.bad)ld(`span`,`bad`,a).textContent=e(`failed`);else for(let t of[`side`,`up`])ld(`span`,``,a).textContent=e(t);let o=ld(`p`,`foot`,this.intro);if(this.place===`asan`){let e=ld(`a`,``,o);e.href=`https://www.openstreetmap.org/copyright`,e.target=`_blank`,e.rel=`noopener`,e.textContent=`© OpenStreetMap contributors`}let s=ud();if(s?.isIOS){let e=ld(`button`,`report`,o);e.textContent=s.reportLabel(),e.addEventListener(`click`,()=>s.report())}}hide(){this.busy||this.flying||(this.root.classList.add(`fly`),this.hooks.start())}},_d=class{cv=document.getElementById(`brush`);g=this.cv.getContext(`2d`);pts=[];dirty=!1;add(e,t,n){this.pts.push({x:e,y:t,t:performance.now(),id:n})}resize(){let e=Math.min(2,devicePixelRatio||1);this.cv.width=innerWidth*e,this.cv.height=innerHeight*e,this.g.setTransform(e,0,0,e,0,0)}draw(){let e=performance.now();if(this.pts=this.pts.filter(t=>e-t.t<900),!this.pts.length&&!this.dirty)return;this.dirty=this.pts.length>0;let t=this.g;t.clearRect(0,0,innerWidth,innerHeight),t.lineCap=t.lineJoin=`round`;for(let[n,r,i]of[[0,5,.34],[7,1.6,.4],[-8,1.3,.3]])for(let a=2;a<this.pts.length;a++){let o=this.pts[a-2],s=this.pts[a-1],c=this.pts[a];if(o.id!==c.id)continue;let l=1-(e-s.t)/900,u=c.x-o.x,d=c.y-o.y,f=Math.hypot(u,d)||1,p=n*(1.6-l),m=-d/f*p,h=u/f*p;t.strokeStyle=`rgba(255,255,255,${i*l*l})`,t.lineWidth=r*(.3+.7*l),t.beginPath(),t.moveTo((o.x+s.x)/2+m,(o.y+s.y)/2+h),t.quadraticCurveTo(s.x+m,s.y+h,(s.x+c.x)/2+m,(s.y+c.y)/2+h),t.stroke()}}},vd=class{pos=[];nor=[];part=[];wing=[];tri(e,t,n,r,i=[0,1,0],a,o=[0,0,0],s=1){let c=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],l=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=Math.hypot(...u);if(d<1e-9)return;let f=(u[0]*i[0]+u[1]*i[1]+u[2]*i[2]<0?-1:1)/d;u=[u[0]*f,u[1]*f,u[2]*f],[e,t,n].forEach((e,t)=>{this.pos.push(...e),this.nor.push(...a?a[t]:u),this.part.push(r),this.wing.push(o[t],s)})}quad(e,t,n,r,i,a,o=[0,0,0,0],s=1){this.tri(e,t,n,i,a,void 0,[o[0],o[1],o[2]],s),this.tri(e,n,r,i,a,void 0,[o[0],o[2],o[3]],s)}tube(e,t,n,r=0){let i=(e,n)=>{let i=n/t*Math.PI*2;return[r+Math.cos(i)*e[1],e[3]+Math.sin(i)*e[2],e[0]]},a=(n,r)=>{let i=r/t*Math.PI*2,a=e[Math.max(0,n-1)],o=e[Math.min(e.length-1,n+1)],s=-(o[1]-a[1])/(Math.abs(o[0]-a[0])+1e-6),c=Math.hypot(1,s);return[Math.cos(i)/c,Math.sin(i)/c,s/c]};for(let r=0;r<e.length-1;r++)for(let o=0;o<t;o++){let t=i(e[r],o),s=i(e[r],o+1),c=i(e[r+1],o+1),l=i(e[r+1],o);this.tri(t,s,c,n,void 0,[a(r,o),a(r,o+1),a(r+1,o+1)]),this.tri(t,c,l,n,void 0,[a(r,o),a(r+1,o+1),a(r+1,o)])}}foil(e,t,n,r,i,a,o=!1){let s=o?[1,0,0]:[0,1,0],c=[-s[0],-s[1],0],l=(e,t,n,r)=>[e[0]+s[0]*n*i*r,e[1]+s[1]*n*i*r,e[2]+t*.32],u=Math.min(1,r/t+.15),d=[e[0],e[1],e[2]+t],f=[n[0],n[1],n[2]+r];for(let[i,o]of[[1,s],[-1,c]]){let s=l(e,t,i,.5),c=l(n,r,i,.5*u);this.quad(e,n,c,s,a,o),this.quad(s,c,f,d,a,o)}}foils(e,t,n,r,i,a){this.foil(e,t,n,r,i,a),this.foil([-e[0],e[1],e[2]],t,[-n[0],n[1],n[2]],r,i,a)}rod(e,t,n,r){this.quad([e[0],e[1],e[2]-n],[e[0],e[1],e[2]+n],[t[0],t[1],t[2]+n],[t[0],t[1],t[2]-n],r,[1,0,0]),this.quad([e[0]-n,e[1],e[2]],[e[0]+n,e[1],e[2]],[t[0]+n,t[1],t[2]],[t[0]-n,t[1],t[2]],r,[0,0,1])}done(){let e=new lr;return e.setAttribute(`position`,new J(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new J(new Float32Array(this.nor),3)),e.setAttribute(`aPart`,new J(new Float32Array(this.part),1)),e.setAttribute(`aWing`,new J(new Float32Array(this.wing),2)),e}};function yd(e){let t=new vd,n=e.body,r=e.fat,i=r*.6;t.tube([[-n,.001,.001,.01],[-n*.86,r*.52,r*.52,.015],[-n*.62,r*.66,r*.68,.005],[-n*.2,r,r,0],[n*.35,r*.8,r*.75,0],[n*.9,r*.2,r*.16,.01]],7,0);let a=-n;e.neck>0&&(a=-n*.8-e.neck,t.tube([[-n*.6,r*.45,r*.45,0],[-n*.8,.026,.026,.01],[a,.02,.02,.02]],5,3),t.tube([[a-.05,.004,.004,.02],[a-.02,.03,.03,.025],[a+.05,.02,.02,.02]],5,3),a-=.04),t.tube([[a-.085,.002,.002,.004],[a+.03,.018,.018,.014]],4,3);let o=n*.55,s=n*.85+e.tail,c=e.tail*.5;if(e.fork)for(let n of[1,-1])t.tri([0,.01,o],[n*c*.2,.01,s-e.tail*.55],[n*c,.01,s],0);else t.tri([0,.01,o],[c,.01,s],[-c,.01,s],0);if(e.legs>0)for(let r of[1,-1])t.rod([r*.02,-.03,n*.5],[r*.02,-.02,n*.8+e.legs],.01,3);let l=e.chord,u=e.inner,d=e.outer;for(let n of[1,-1]){let r=(e,t,r=.02)=>[n*(i+e),r,t],a=u*.12,o=-l*.5,s=o-a,c=s+e.sweep*.4,f=s+e.sweep;t.quad(r(0,o),r(u,s),r(u,s+l*.86),r(0,o+l),1,void 0,[0,u,u,0],u);let p=u+d*.55,m=l*(.55+e.tip*.4);t.quad(r(u,s),r(p,c),r(p,c+m),r(u,s+l*.86),1,void 0,[u,p,p,u],u),t.quad(r(p,c),r(u+d,f),r(u+d,f+l*e.tip),r(p,c+m),2,void 0,[p,u+d,u+d,p],u)}return t.done()}function bd(e){let t=new vd,n=e?35:32;t.tube([[-n,.02,.02,-.8],[-n+.7,.95,.9,-.7],[-n+2.4,1.85,1.8,-.45],[-n+5.2,2.65,2.6,-.15],[-n+9,3,3,0],[n-19,3,3,0],[n-11,2.5,2.45,.45],[n-4.5,1.35,1.35,1.15],[n,.35,.4,1.7]],18,0),e&&t.tube([[-n+3.4,.05,.05,1.3],[-n+6,1.5,1.4,1.75],[-n+9.5,2.2,2.3,2.1],[-6,2.2,2.3,2.1],[0,1.4,1.2,2.1],[4,.1,.1,2.4]],14,0),t.tube([[-9,.1,.1,-2.3],[-6,2.9,1.3,-2.2],[5,2.9,1.3,-2.2],[9,.1,.1,-2.3]],10,2);let r=e?32:30,i=11.5;t.foils([2.2,-1.7,-8],13,[11,-.75,-1.2],7.6,1.5,2),t.foils([11,-.75,-1.2],7.6,[r,1.6,i],2.5,.8,2);for(let e of[1,-1])t.foil([e*r,1.6,i],2.5,[e*(r+.9),4.2,13.7],1,.25,1,!0);let a=e?[[11.5,-3,-5.5],[21,-1.9,1.3]]:[[10.6,-3.1,-6]];for(let[n,r,i]of a)for(let a of[1,-1]){let o=e?1.45:1.85;t.tube([[i+.35,.02,.02,r],[i+.3,o*.84,o*.84,r]],14,6,a*n),t.tube([[i,o*.88,o*.88,r],[i+.5,o,o,r],[i+3,o*.98,o*.98,r],[i+5.2,o*.7,o*.7,r],[i+6.8,o*.3,o*.3,r]],14,3,a*n),t.foil([a*n,r+o*.8,i+1.6],5,[a*n,r+o+.9,i+4.4],5,.35,2,!0)}return t.foils([1.1,1.2,n-8.5],6,[11.2,2.3,n-1.6],2.2,.5,2),t.foil([0,2.3,n-13],10,[0,12.6,n-2.8],3.6,.6,1,!0),{geo:t.done(),hub:[0,0],tail:n*.6,engines:a.map(e=>e[0]),lights:[[-r,1.7,i,0],[r,1.7,i,1],[-r-.4,2,13.9,2],[r+.4,2,13.9,2],[0,1.9,n,2],[0,-3.4,0,3],[0,e?4.6:3.3,-4,3]]}}function xd(e){let t=new vd;t.tube([[-3.35,.2,.2,0],[-3.1,.5,.48,0],[-2.1,.6,.6,.02],[-.8,.66,.7,.08],[.9,.62,.66,.12],[2.3,.4,.42,.24],[4.9,.1,.16,.42]],12,0),t.tube([[-1.75,.2,.06,.62],[-1.1,.54,.5,.72],[.6,.54,.52,.72],[2.2,.12,.08,.6]],10,5),t.foils([0,1.24,-1.05],1.65,[5.6,1.44,-.9],1.15,.2,2);for(let e of[1,-1])t.rod([e*.55,-.2,-.4],[e*2.8,1.26,-.3],.05,2);t.foils([.05,.42,3.9],1,[1.8,.44,4.15],.7,.09,1),t.foil([0,.45,3.6],1.35,[0,1.9,4.5],.75,.1,1,!0);for(let n of[1,-1])e===`seaplane`?(t.tube([[-3.3,.03,.03,-1.35],[-2.6,.27,.22,-1.5],[0,.32,.3,-1.55],[2.6,.06,.1,-1.4]],8,4,n*1.15),t.rod([n*.45,-.3,-1.3],[n*1.15,-1.35,-1.5],.05,2),t.rod([n*.45,-.3,.7],[n*1.15,-1.35,.6],.05,2)):(t.rod([n*.4,-.35,-.3],[n*1.1,-1.05,-.2],.05,2),t.tube([[-.48,.03,.05,-1.12],[-.38,.09,.2,-1.12],[-.02,.09,.2,-1.12],[.08,.03,.05,-1.12]],8,6,n*1.12));return e===`prop`&&(t.rod([0,-.4,-2.5],[0,-1.1,-2.7],.05,2),t.tube([[-2.92,.05,.05,-1.15],[-2.8,.08,.16,-1.15],[-2.55,.08,.16,-1.15],[-2.45,.04,.05,-1.15]],7,6)),Sd(t,-3.42,0,1),{geo:t.done(),hub:[0,0],tail:0,engines:[],lights:[[-5.6,1.45,-.6,0],[5.6,1.45,-.6,1],[0,1.95,4.9,3]]}}function Sd(e,t,n,r){e.tube([[t-.25,.01,.01,n],[t,.16,.16,n]],8,1);for(let i of[1,-1])e.quad([-.07,n,t],[.07,n,t],[.09,n+i*r,t+.03],[-.04,n+i*r,t-.03],7,[0,0,-1])}function Cd(){let e=new vd;e.tube([[-2.9,.5,.5,0],[-2.75,.62,.62,0],[-2.1,.62,.62,0],[-.5,.52,.6,.02],[1.2,.42,.5,.05],[4.1,.08,.16,.2]],12,0),e.tube([[-2.95,.02,.02,0],[-2.92,.48,.48,0]],12,6),e.tube([[.1,.05,.05,.5],[.3,.22,.22,.62],[.65,.2,.2,.62],[.9,.03,.03,.5]],7,5),e.foils([0,1.35,-2],1.35,[4.7,1.45,-1.9],1.15,.14,2),e.foils([.3,-.38,-1.5],1.3,[4.4,-.2,-1.4],1.1,.14,2);for(let t of[1,-1]){for(let n of[-1.6,-.8])e.rod([t*3.4,-.25,n+.4],[t*3.5,1.4,n],.045,4),e.rod([t*.45,.4,n],[t*.75,1.36,n],.04,4);e.rod([t*.35,-.4,-1.5],[t*.85,-1.1,-1.7],.05,4),e.tube([[-2.05,.03,.06,-1.15],[-1.95,.08,.26,-1.15],[-1.5,.08,.26,-1.15],[-1.4,.03,.06,-1.15]],9,6,t*.9)}return e.foils([.05,.25,3.2],1,[1.6,.25,3.45],.7,.08,1),e.foil([0,.25,3],1.3,[0,1.35,3.6],.8,.09,1,!0),Sd(e,-3.05,0,1.1),{geo:e.done(),hub:[0,0],tail:0,engines:[],lights:[[-4.7,1.45,-1.4,0],[4.7,1.45,-1.4,1]]}}function wd(){let e=new vd;return e.tube([[-2.9,.02,.02,-.1],[-2.5,.22,.24,-.05],[-1.4,.33,.42,0],[0,.3,.38,.05],[1.3,.14,.18,.14],[4.3,.07,.1,.2]],12,0),e.tube([[-2.45,.03,.03,.12],[-1.9,.22,.24,.17],[-1.1,.25,.3,.2],[-.35,.05,.06,.3]],9,5),e.foils([.1,.32,-.75],1,[5.2,.5,-.65],.8,.13,2),e.foils([5.2,.5,-.65],.8,[9.2,.95,-.35],.35,.09,2),e.foil([0,.2,3.5],.95,[0,1.55,4],.6,.08,1,!0),e.foils([0,1.55,3.95],.6,[1.5,1.6,4.1],.35,.06,2),{geo:e.done(),hub:[0,0],tail:0,engines:[],lights:[]}}var Td=e=>e===`jet`||e===`jumbo`?bd(e===`jumbo`):e===`biplane`?Cd():e===`sailplane`?wd():xd(e),Ed={gull:{shape:{inner:.42,outer:.58,chord:.24,tip:.18,body:.36,fat:.085,neck:0,legs:0,tail:.14,sweep:.26},col:[`#f4f3ee`,`#b9c0c6`,`#3a3d42`,`#e0952f`,`#ffffff`],size:1.25,n:[6,11],flap:8.5,amp:.5,glide:.6,pace:.72,mode:`orbit`,gap:15},goose:{shape:{inner:.44,outer:.52,chord:.3,tip:.3,body:.42,fat:.115,neck:.3,legs:0,tail:.14,sweep:.2},col:[`#8a7460`,`#7b6a5b`,`#3d3531`,`#4a3c33`,`#d8cdbd`],size:1.6,n:[9,17],flap:7.4,amp:.55,glide:0,pace:.9,mode:`vee`,gap:3.1},crane:{shape:{inner:.46,outer:.54,chord:.3,tip:.45,body:.34,fat:.085,neck:.42,legs:.42,tail:.1,sweep:.12},col:[`#f6f4ee`,`#f3f1ea`,`#26262a`,`#33302f`,`#ffffff`],size:2.1,n:[3,6],flap:4.3,amp:.5,glide:.25,pace:.8,mode:`vee`,gap:5.2},eagle:{shape:{inner:.45,outer:.5,chord:.36,tip:.6,body:.36,fat:.095,neck:0,legs:0,tail:.24,sweep:.1},col:[`#5a4029`,`#4b3522`,`#2b2019`,`#d8a23a`,`#7a5a3a`],size:2,n:[1,3],flap:4.6,amp:.42,glide:.93,pace:.55,mode:`orbit`,gap:26},swallow:{shape:{inner:.3,outer:.7,chord:.22,tip:.08,body:.32,fat:.085,neck:0,legs:0,tail:.36,fork:!0,sweep:.42},col:[`#26324f`,`#28314a`,`#1c2130`,`#7b3a26`,`#efe6d8`],size:.62,n:[9,16],flap:15,amp:.62,glide:.5,pace:.86,mode:`swarm`,gap:15},finch:{shape:{inner:.4,outer:.55,chord:.34,tip:.35,body:.34,fat:.12,neck:0,legs:0,tail:.2,sweep:.16},col:[`#6e5136`,`#5b4431`,`#3a2d23`,`#c79a55`,`#d6c3a0`],size:.46,n:[26,40],flap:21,amp:.7,glide:.35,pace:.88,mode:`swarm`,gap:6.5}},Dd=48,Od=[`#f2f3f5`,`#2f6db5`,`#c3c8ce`,`#dfe3e8`,`#2f6db5`,`#1c2430`,`#15171b`,`#333333`],kd=[[`#2467b3`,`#2467b3`],[`#c7452f`,`#e2a13b`],[`#1f8a7d`,`#1f8a7d`],[`#5b3f95`,`#d678a8`],[`#e08a2a`,`#40566e`]],Ad={jet:{col:Od,liveries:kd,scale:1.25,speed:118,big:!0,win:[.55,-24,15,1.15]},jumbo:{col:Od,liveries:kd,scale:1.25,speed:112,big:!0,win:[.45,-27,18,1.15],w2:[2.6,-27,-7,1.15]},prop:{col:[`#f5f2ea`,`#c23b2e`,`#f1eee6`,`#8c9096`,`#c23b2e`,`#25323f`,`#1b1b1d`,`#2a2a2c`],scale:1.6,speed:46,big:!1},seaplane:{col:[`#f0b73a`,`#1f4f7c`,`#f4eedd`,`#8c9096`,`#e9e4d8`,`#25323f`,`#1b1b1d`,`#2a2a2c`],scale:1.6,speed:43,big:!1},biplane:{col:[`#b8352b`,`#f3e6c4`,`#f3e6c4`,`#8c9096`,`#6b4a2e`,`#3a2c22`,`#1b1b1d`,`#4a3524`],scale:1.7,speed:38,big:!1},sailplane:{col:[`#fbfbf8`,`#d8503a`,`#fbfbf8`,`#8c9096`,`#d8503a`,`#2b3947`,`#1b1b1d`,`#2a2a2c`],scale:1.6,speed:33,big:!1}},jd=Object.keys(Ed),Md=Object.keys(Ad),Nd=e=>new Y({side:2,uniforms:{...Q,uCol:{value:e.map(e=>new q(e))}},vertexShader:`
    attribute float aPart; attribute vec2 aWing; attribute vec4 iA; attribute vec4 iB; attribute float iS;
    varying vec3 vP; varying vec3 vN; varying float vPart; varying float vUnder;
    vec2 turn(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
    void main() {
      vec3 p = position, n = normal;
      if (aWing.x > 0.0) {
        // 어깨에서 한 번, 손목에서 한 번 접히며 젓는다. 끝이 조금 늦게 따라온다
        float k = sign(p.x), s1 = min(aWing.x, aWing.y), s2 = aWing.x - s1, sh = abs(p.x) - aWing.x;
        float a = 0.10 + iB.w * sin(iB.z), b = a * 0.35 - 0.06 + iB.w * 1.15 * sin(iB.z - 0.95);
        p.x = k * (sh + s1 * cos(a) + s2 * cos(b));
        p.y += s1 * sin(a) + s2 * sin(b);
        n.xy = turn(n.xy, k * (s2 > 0.0 ? b : a));
      } else p.y -= 0.05 * iB.w * sin(iB.z);
      p *= iS;
      p.xy = turn(p.xy, -iB.x); n.xy = turn(n.xy, -iB.x);
      p.yz = turn(p.yz, iB.y); n.yz = turn(n.yz, iB.y);
      p.xz = turn(p.xz, iA.w); n.xz = turn(n.xz, iA.w);
      vP = iA.xyz + p; vN = n; vPart = aPart; vUnder = normal.y;
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
    }`,fragmentShader:su+`
    uniform vec3 uCol[5];
    varying vec3 vP; varying vec3 vN; varying float vPart; varying float vUnder;
    void main() {
      int p = int(vPart + 0.5);
      vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
      bool wing = p == 1 || p == 2;
      if (wing && dot(N, V) < 0.0) N = -N;
      vec3 a = p == 0 ? mix(uCol[0], uCol[4], smoothstep(0.1, -0.5, vUnder)) : p == 1 ? uCol[1] : p == 2 ? uCol[2] : uCol[3];
      float d = dot(N, uLightDir);
      float through = wing ? max(-d, 0.0) * 0.35 : 0.0;
      vec3 light = uLightCol * (max(d, 0.0) * 0.8 + through) * cloudShadow(vP) + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) + lampLight(vP, N);
      gl_FragColor = vec4(applyFog(a * light, vP), 1.0);
    }`}),Pd=e=>new Y({side:2,uniforms:{...Q,uCol:{value:e.col.map(e=>new q(e))},uWin:{value:new Ot(...e.win??[0,0,0,0])},uWin2:{value:new Ot(...e.w2??[0,0,0,0])},uNose:{value:e.win?e.win[1]:0}},vertexShader:`
    attribute float aPart; uniform float uTime;
    varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vPart;
    void main() {
      vec3 p = position;
      if (aPart > 6.5) { float a = uTime * 47.0, c = cos(a), s = sin(a); p.xy = vec2(p.x * c - p.y * s, p.x * s + p.y * c); }
      vL = p; vPart = aPart;
      vP = (modelMatrix * vec4(p, 1.0)).xyz; vN = mat3(modelMatrix) * normal;
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
    }`,fragmentShader:su+`
    uniform vec3 uCol[8]; uniform vec4 uWin, uWin2; uniform float uNose;
    varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vPart;
    // 창문 줄. 멀어지면 한 줄 띠로 뭉개진다
    float windows(vec4 w) {
      if (w.w <= 0.0) return 0.0;
      float fz = fwidth(vL.z) / w.w, fy = fwidth(vL.y) + 0.02;
      float u = fract(vL.z / w.w);
      float col = mix(smoothstep(0.24 - fz, 0.24 + fz, u) * (1.0 - smoothstep(0.76 - fz, 0.76 + fz, u)), 0.5, smoothstep(0.25, 0.6, fz));
      float row = 1.0 - smoothstep(0.30 - fy * 0.5, 0.30 + fy, abs(vL.y - w.x));
      return col * row * step(w.y, vL.z) * step(vL.z, w.z);
    }
    void main() {
      int p = int(vPart + 0.5);
      vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
      if (p == 7 && dot(N, V) < 0.0) N = -N;
      vec3 a = uCol[p];
      float win = 0.0, gloss = p == 5 ? 1.0 : p == 0 || p == 1 || p == 3 ? 0.35 : 0.15;
      if (p == 0 && uWin.w > 0.0) {
        a = mix(a, uCol[4], smoothstep(-0.95, -1.05, vL.y) * 0.85);
        float glass = step(vL.z, uNose - 3.6) * step(uNose - 6.2, vL.z) * smoothstep(0.35, 0.45, vL.y - (vL.z - uNose + 6.2) * 0.32) * step(vL.y, 1.55 + uWin2.x * 0.4);
        win = max(windows(uWin), windows(uWin2));
        a = mix(a, uCol[5], max(win, glass));
        gloss = mix(gloss, 1.0, glass);
      } else if (p == 0) a = mix(a, uCol[4], smoothstep(0.05, 0.0, abs(vL.y + 0.06) - 0.09));
      float d = max(dot(N, uLightDir), 0.0);
      vec3 light = uLightCol * d * cloudShadow(vP) + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) + lampLight(vP, N);
      vec3 R = reflect(-V, N);
      float fr = 0.04 + 0.96 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
      vec3 c = a * light + skyBase(vec3(R.x, abs(R.y), R.z)) * fr * gloss + uLightCol * pow(max(dot(R, uLightDir), 0.0), 60.0) * gloss * 1.6;
      c += vec3(2.3, 1.55, 0.75) * win * uLamp;
      gl_FragColor = vec4(applyFog(c, vP), 1.0);
    }`}),Fd=()=>new Y({side:2,transparent:!0,depthWrite:!1,uniforms:{...Q,uLen:{value:0},uFade:{value:1},uTail:{value:20}},vertexShader:`
    attribute vec3 aT; uniform float uLen, uTail; varying vec3 vP; varying vec2 vU;
    void main() {
      vec3 p = (modelMatrix * vec4(aT.z, 0.0, uTail + aT.x * uLen, 1.0)).xyz;
      vec3 dir = normalize(mat3(modelMatrix) * vec3(0.0, 0.0, 1.0));
      vec3 side = normalize(cross(dir, cameraPosition - p) + vec3(0.0, 1e-4, 0.0));
      vP = p + side * aT.y * (1.0 + 20.0 * pow(aT.x * uLen / 2600.0, 0.7));
      vU = aT.xy;
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
    }`,fragmentShader:su+`
    uniform float uFade, uLen; varying vec3 vP; varying vec2 vU;
    void main() {
      float n = texture2D(uNoise, vP.xz / 190.0).g * 0.6 + texture2D(uNoise, vP.xz / 47.0).a * 0.4;
      float e = max(0.0, 1.0 - vU.y * vU.y);
      float a = e * e * smoothstep(0.0, 0.012, vU.x) * pow(max(1.0 - vU.x, 0.0), 1.2) * mix(0.95, smoothstep(0.25, 0.7, n), smoothstep(0.05, 0.6, vU.x)) * 0.75 * uFade;
      vec3 c = uLightCol * 0.42 + uAmbSky * 0.75;
      gl_FragColor = vec4(applyFog(c, vP), clamp(a, 0.0, 1.0));
    }`}),Id=new Y({transparent:!0,depthWrite:!1,blending:2,uniforms:{...Q,uPx:{value:800}},vertexShader:`
    attribute float aK; uniform float uPx, uLamp, uTime; varying vec3 vC;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      float d = -mv.z;
      int k = int(aK + 0.5);
      float f = fract(uTime * 0.85);
      float blink = k == 2 ? step(f, 0.05) + step(abs(f - 0.14), 0.025) : k == 3 ? smoothstep(0.12, 0.0, abs(f - 0.6)) : 1.0;
      vec3 c = k == 0 ? vec3(1.0, 0.10, 0.06) : k == 1 ? vec3(0.10, 1.0, 0.35) : k == 2 ? vec3(1.6, 1.7, 1.9) : vec3(1.3, 0.12, 0.06);
      vC = c * blink * mix(k >= 2 ? 0.35 : 0.0, 1.6, uLamp);
      gl_PointSize = clamp((k == 2 ? 13.0 : 8.0) * uPx / max(d, 1.0), 4.0, 60.0);
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    varying vec3 vC;
    void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC * (exp(-r * r * 14.0) * 2.2 + exp(-r * r * 3.0) * 0.18) * step(r, 1.0), 1.0); }`}),Ld=620,Rd=class{rnd;group=new cn;flocks=[];crafts=[];herd=new Map;nextBird=2.5;nextPlane=9;lastBird=null;bag=[];warm=4;constructor(e=Math.random){this.rnd=e;for(let e of jd){let t=yd(Ed[e].shape),n=new la;for(let e of Object.keys(t.attributes))n.setAttribute(e,t.attributes[e]);let r=new Float32Array(192),i=new Float32Array(192),a=new Float32Array(Dd);for(let[e,t,o]of[[`iA`,r,4],[`iB`,i,4],[`iS`,a,1]]){let r=new Vr(t,o);r.setUsage(He),n.setAttribute(e,r)}let o=new Lr(n,Nd(Ed[e].col));o.frustumCulled=!1,this.group.add(o),this.herd.set(e,{geo:n,a:r,b:i,s:a,mesh:o})}for(let e of Md){let t=Ad[e],n=Td(e),r=Pd(t),i=new cn;if(i.add(new Lr(n.geo,r)),n.lights.length){let e=new lr;e.setAttribute(`position`,new J(new Float32Array(n.lights.flatMap(e=>e.slice(0,3))),3)),e.setAttribute(`aK`,new J(new Float32Array(n.lights.map(e=>e[3])),1));let t=new fi(e,Id);t.renderOrder=8,i.add(t)}i.scale.setScalar(t.scale);let a=null;t.big&&(a=new Lr(Ud(n.engines.flatMap(e=>[e,-e]).map(e=>e*t.scale)),Fd()),a.frustumCulled=!1,a.renderOrder=7,this.group.add(a)),this.group.add(i),this.crafts.push({kind:e,spec:t,shape:n,body:i,trail:a,mat:r,on:!1,x:0,y:-900,z:0,head:0,turn:0,speed:0,age:0,smoke:!1,far:0})}}setPixelScale(e){Id.uniforms.uPx.value=e}update(e,t,n,r,i){if(this.nextBird-=e,this.nextPlane-=e,this.nextBird<=0&&this.flocks.length<3){let e=this.pickBird(n,i);e&&this.callBird(e,n,r),this.nextBird=(i>3.2?34:9)+this.rnd()*(i>3.2?30:13)}this.nextPlane<=0&&(this.callPlane(this.pickPlane(i),n,r),this.nextPlane=22+this.rnd()*22);for(let t=this.flocks.length-1;t>=0;t--){let r=this.flocks[t];this.moveFlock(r,e);let i=r.x-n.x,a=r.z-n.z,o=Math.hypot(i,a),s=i*Math.sin(n.heading)-a*Math.cos(n.heading);(o>Ld||s<-90&&o>130)&&this.flocks.splice(t,1)}for(let t of this.crafts)t.on&&this.moveCraft(t,e,n);this.place(t)}callBird(e,t,n,r=150+this.rnd()*110){let i=Ed[e],a=this.flocks.reduce((t,n)=>t+(n.kind===e?n.n:0),0),o=Math.min(Dd-a,i.n[0]+Math.floor(this.rnd()*(i.n[1]-i.n[0]+1)));if(o<=0)return;let s=(this.rnd()<.5?-1:1)*Math.max(14,r*n*(.2+.5*this.rnd())),c=Math.sin(t.heading),l=-Math.cos(t.heading),u=t.x+c*r-l*s,d=t.z+l*r+c*s,f=e===`eagle`?14+this.rnd()*30:e===`swallow`||e===`finch`?-6+this.rnd()*16:-4+this.rnd()*24,p=Math.max(0,Pl(u,d)),m=Math.max(t.y+f,p+14);this.flocks.push({kind:e,n:o,x:u,y:m,z:d,want:t.y+f,age:0,spin:this.rnd()<.5?-1:1,turn:(this.rnd()-.5)*.03,head:t.heading+(i.mode===`vee`?-Math.sign(s)*(.04+.16*this.rnd()):(this.rnd()-.5)*.5),speed:t.speed*i.pace,seed:Array.from({length:o*3},()=>this.rnd())})}callPlane(e,t,n,r=this.rnd()<.35+.35*Math.min(1,n)?`cross`:`over`){let i=this.crafts.find(t=>t.kind===e),{big:a,speed:o,liveries:s}=i.spec,c=Math.sin(t.heading),l=-Math.cos(t.heading),u=this.rnd()<.5?-1:1,d;if(r===`cross`){let e=a?420+this.rnd()*420:130+this.rnd()*170,r=e*n*1.35+(a?130:45),s=r/o;i.head=t.heading-u*(Math.PI/2+(this.rnd()-.6)*.5);let f=t.x+c*(e+t.speed*s),p=t.z+l*(e+t.speed*s);i.x=f-Math.sin(i.head)*r,i.z=p+Math.cos(i.head)*r,d=a?5200:1600}else{let e=a?420:90,n=u*(a?90+this.rnd()*90:26+this.rnd()*26);i.head=t.heading-u*(.02+.1*this.rnd()),i.x=t.x-c*e-l*n,i.z=t.z-l*e+c*n,d=a?6500:2200}if(i.turn=a?0:e===`sailplane`?u*.05:(this.rnd()-.5)*.03,i.speed=a?o:Math.max(o,r===`over`?t.speed+9:0),i.y=a?t.y+(t.y<380?85+this.rnd()*90:-30+this.rnd()*130):t.y+8+this.rnd()*34,a)for(let e=0;e<d*1.9;e+=60)i.y=Math.max(i.y,Pl(i.x+Math.sin(i.head)*e,i.z-Math.cos(i.head)*e)+130);else i.y=Math.max(i.y,this.ridge(i,500)+30);if(i.on=!0,i.age=0,i.far=d,i.smoke=a&&i.y>560,s){let[e,t]=s[Math.floor(this.rnd()*s.length)],n=i.mat.uniforms.uCol.value;n[1].set(e),n[4].set(t)}return i}pickBird(e,t){let n=Ml(e.x+Math.sin(e.heading)*220,e.z-Math.cos(e.heading)*220),r;r=t>3.2?[`goose`]:e.y>620?[`goose`,`goose`,`crane`]:e.y>260?[`goose`,`eagle`,`crane`,`swallow`]:n<0?[`gull`,`gull`,`crane`,`goose`,`swallow`]:[`finch`,`swallow`,`eagle`,`goose`,`crane`];let i=r.filter(e=>e!==this.lastBird),a=(i.length?i:r)[Math.floor(this.rnd()*(i.length||r.length))];return this.lastBird=a,a}pickPlane(e){this.bag.length||(this.bag=[...Md,`jet`,`jumbo`].map(e=>[this.rnd(),e]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]));let t=t=>!this.crafts.find(e=>e.kind===t).on&&(e<3||Ad[t].big),n=this.bag.findIndex(t);return n>=0?this.bag.splice(n,1)[0]:Md.find(t)??`jet`}ridge(e,t){let n=0;for(let r=0;r<=t;r+=50)n=Math.max(n,Pl(e.x+Math.sin(e.head)*r,e.z-Math.cos(e.head)*r));return n}moveFlock(e,t){e.age+=t,e.head+=e.turn*t,e.x+=Math.sin(e.head)*e.speed*t,e.z-=Math.cos(e.head)*e.speed*t;let n=Math.max(e.want,this.ridge(e,200)+24);e.y+=Math.max(-4,Math.min(30,(n-e.y)*.9))*t,e.y=Math.max(e.y,Pl(e.x,e.z)+10)}moveCraft(e,t,n){e.age+=t,e.head+=e.turn*t,e.x+=Math.sin(e.head)*e.speed*t,e.z-=Math.cos(e.head)*e.speed*t,e.spec.big||(e.y+=Math.max(0,Math.min(30,(this.ridge(e,600)+30-e.y)*.8))*t,e.y=Math.max(e.y,Pl(e.x,e.z)+14)),Math.hypot(e.x-n.x,e.z-n.z)>e.far&&e.age>5&&(e.on=!1)}q=new dt;o=new W;o2=new W;o3=new W;place(e){let t=this.warm>0;t&&this.warm--;for(let n of this.crafts){if(n.body.visible=n.on||t,n.trail&&(n.trail.visible=n.on&&n.smoke||t),!n.on)continue;let r=Math.atan(n.turn*n.speed/9.8)+(n.spec.big?0:.05*Math.sin(e*.7+n.speed));if(n.body.position.set(n.x,n.y+(n.spec.big?0:.8*Math.sin(e*.6)),n.z),n.body.quaternion.setFromAxisAngle(Bd,-n.head).multiply(this.q.setFromAxisAngle(zd,n.spec.big?.035:.02)).multiply(this.q.setFromAxisAngle(Vd,-r)),n.trail&&n.smoke){n.trail.position.copy(n.body.position),n.trail.quaternion.setFromAxisAngle(Bd,-n.head);let e=n.trail.material.uniforms;e.uLen.value=Math.min(2600,700+n.age*n.speed),e.uTail.value=n.shape.tail*n.spec.scale,e.uFade.value=Math.min(1,n.age/2)}}for(let[n,r]of this.herd){let i=Ed[n],a=0;for(let t of this.flocks)if(t.kind===n)for(let n=0;n<t.n&&a<Dd;n++,a++){let o=t.seed[n*3],s=t.seed[n*3+1];Hd(t,i,n,t.age,this.o),Hd(t,i,n,t.age+.08,this.o2),Hd(t,i,n,t.age+.5,this.o3);let c=this.o2.x-this.o.x,l=this.o2.y-this.o.y,u=this.o2.z-this.o.z,d=Math.atan2(c,-u),f=Math.atan2(this.o3.x-this.o2.x,-(this.o3.z-this.o2.z)),p=Math.atan2(Math.sin(f-d),Math.cos(f-d));r.a.set([this.o.x,this.o.y,this.o.z,d],a*4);let m=Math.min(1,Math.max(0,.5+4*(.5+.5*Math.sin(e*(.5+.35*s)+o*40)-i.glide))),h=i.amp*(i.glide>0?.05+.95*m:.88+.12*o);r.b.set([Math.max(-.95,Math.min(.95,p*1.1)),Math.max(-.5,Math.min(.5,Math.atan2(l,Math.hypot(c,u)))),e*i.flap*(.93+.14*o)+o*6.28+n*.35,h],a*4),r.s[a]=i.size*(.9+.2*s)*Math.min(1,.25+t.age*.8)}if(r.geo.instanceCount=t?Math.max(1,a):a,r.mesh.visible=t||a>0,a)for(let e of[`iA`,`iB`,`iS`])r.geo.getAttribute(e).needsUpdate=!0}}},zd=new W(1,0,0),Bd=new W(0,1,0),Vd=new W(0,0,1);function Hd(e,t,n,r,i){let a=e.seed[n*3],o=e.seed[n*3+1],s=e.seed[n*3+2],c=Math.sin(e.head),l=Math.cos(e.head),u,d,f;if(t.mode===`vee`){let e=n+1>>1;u=(n%2?1:-1)*e*t.gap+Math.sin(r*.7+a*6)*.35,f=e*t.gap*.82+Math.sin(r*.53+o*6)*.45,d=Math.sin(r*.8-e*.5)*.5+(s-.5)*.8}else if(t.mode===`orbit`){let n=t.gap*(.55+.9*a),i=r*(e.spin*9.5/n)+o*6.283;u=Math.cos(i)*n+Math.sin(r*.21+s*6)*n*.4,f=Math.sin(i)*n,d=(s-.5)*t.gap*.8+Math.sin(r*.45+a*6)*1.6}else{let e=t.gap,n=.55+.35*a;u=e*(.75*Math.sin(r*n+a*9)+.4*Math.sin(r*n*2.1+o*9))+e*.6*Math.sin(r*.4),d=e*.34*(Math.sin(r*n*1.3+o*11)+.5*Math.sin(r*n*2.7+s*9)),f=e*(.8*Math.sin(r*n*.9+s*12)+.3*Math.sin(r*n*1.9+a*5))}let p=e.speed*(r-e.age);i.set(e.x+c*p+l*u-c*f,e.y+d,e.z-l*p+c*u+l*f)}function Ud(e){let t=[],n=[];for(let r of e){let e=t.length/3;for(let e=0;e<=48;e++)for(let n of[-1,1])t.push((e/48)**1.6,n,r);for(let t=0;t<48;t++){let r=e+t*2;n.push(r,r+1,r+2,r+2,r+1,r+3)}}let r=new lr,i=new J(new Float32Array(t),3);return r.setAttribute(`position`,i),r.setAttribute(`aT`,i),r.setIndex(n),r}function Wd(){let e=[],t=(e,t)=>t*49+e;for(let n=0;n<48;n++)for(let r=0;r<48;r++)e.push(t(r,n),t(r,n+1),t(r+1,n),t(r+1,n),t(r,n+1),t(r+1,n+1));let n=(t,n,r)=>{for(let i=0;i<48;i++){let a=n(i),o=n(i+1),s=2401+t*49+i,c=s+1;r?e.push(a,s,o,o,s,c):e.push(a,o,s,o,c,s)}};return n(0,e=>t(e,0),!1),n(1,e=>t(e,48),!0),n(2,e=>t(0,e),!0),n(3,e=>t(48,e),!1),new Uint16Array(e)}var Gd=1024,Kd=[`houses`,`church`,`boats`,`posts`,`barns`,`silos`,`mills`,`turbines`,`bales`],qd=[`sheep`,`cow`,`horse`,`deer`,`rabbit`],Jd=3072,Yd=192,Xd=1.6,Zd=`
  /** 잎이 물든 정도: 숲 바닥과 나무가 같은 값을 쓴다 */
  float autumn(vec2 p) {
    if (uTheme == 3) return 0.0;
    float a = textureLod(uNoise, p / 2900.0 + 0.11, 0.0).b;
    float b = textureLod(uNoise, p / 610.0 + 0.53, 0.0).g;
    return smoothstep(0.52, 0.74, a * 0.6 + b * 0.4);
  }
`;function Qd(){return Eu(new Y({uniforms:{...Q},vertexShader:`
      attribute vec3 aNorC; attribute vec4 aDat;
      uniform vec3 uEye;
      varying vec3 vP; varying vec3 vN; varying float vForest; varying float vZone;
      void main() {
        vZone = aDat.w;
        vec3 wp = (modelMatrix * vec4(position, 1.0)).xyz;
        float hy = max(uEye.y - 320.0, 0.0);
        float d = sqrt(dot(wp.xz - uEye.xz, wp.xz - uEye.xz) + hy * hy);
        float k = smoothstep(aDat.z * 0.66, aDat.z * 0.98, d);
        wp.y = mix(wp.y, aDat.x, k);
        vP = wp;
        vN = mix(normal, aNorC, k);
        vForest = aDat.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }`,fragmentShader:su+Zd+`
      varying vec3 vP; varying vec3 vN; varying float vForest; varying float vZone;
      uniform float uTreeR; uniform sampler2D uPlaceTex, uRoadTex, uRoadA, uRoadB; uniform vec4 uPlaceBox; uniform vec3 uRoadABox, uRoadBBox; uniform float uCarR;

      float hash2i(ivec2 p, int k) {
        uint h = uint(p.x) * 374761393u ^ uint(p.y) * 668265263u ^ uint(k) * 1274126177u;
        h = (h ^ (h >> 13)) * 1274126177u;
        return float(h ^ (h >> 16)) / 4294967296.0;
      }

      // 밭 한 뙈기(height.ts plotAt 과 같은 식). edge = 가장자리까지
      vec3 fieldColor(vec2 w, vec3 grass, vec4 n1, vec4 n2, vec4 n3, out float edge) {
        vec2 a = vec2(0.955 * w.x + 0.296 * w.y, -0.296 * w.x + 0.955 * w.y);
        vec2 size = vec2(${150 .toFixed(1)}, ${96 .toFixed(1)});
        vec2 q = a + vec2(16.0 * sin(a.y / 210.0), 12.0 * sin(a.x / 260.0 + 1.0));
        ivec2 id = ivec2(floor(q / size));
        vec2 f = q - vec2(id) * size;
        int h = ((id.x * id.x * 3 + id.y * id.y * 5 + id.x * id.y * 7 + id.x * 11 + id.y * 17) % 31 + 31) % 31;
        int c = h % 8;
        edge = min(min(f.x, size.x - f.x), min(f.y, size.y - f.y));
        bool turn = (h / 8) % 2 == 0;
        float s = turn ? q.x : q.y;
        float sp = c == 6 ? 2.8 : c == 7 ? 2.3 : c == 3 ? 1.7 : 3.2;
        float fw = fwidth(s) / sp;
        float row = mix(0.5 + 0.5 * cos(s / sp * 6.2832), 0.5, smoothstep(0.22, 0.6, fw));
        float tone = hash2i(id, 5);
        vec3 soil = mix(vec3(0.150, 0.098, 0.058), vec3(0.215, 0.150, 0.095), n2.r) * (0.75 + 0.5 * n3.a);
        vec3 r;
        if (c <= 1) {
          r = mix(vec3(0.47, 0.335, 0.115), vec3(0.56, 0.44, 0.19), tone) * (0.80 + 0.22 * row + 0.25 * (n3.a - 0.5) + 0.35 * (n2.a - 0.5));
          if (c == 0) r = mix(r * vec3(0.92, 0.95, 0.95), vec3(0.40, 0.31, 0.15), 0.4 * (1.0 - row)); // 베어 낸 밀밭
        }
        else if (c == 2) r = mix(soil, vec3(0.105, 0.200, 0.045), 0.30 + 0.62 * row);
        else if (c == 3) r = soil * (0.62 + 0.62 * row);
        else if (c == 4) r = mix(vec3(0.20, 0.23, 0.04), vec3(0.66, 0.53, 0.035), smoothstep(0.15, 0.75, n3.a * 0.6 + row * 0.4 + 0.1));
        else if (c == 5) r = grass;
        else if (c == 6) r = mix(vec3(0.115, 0.135, 0.065), vec3(0.265, 0.155, 0.43), smoothstep(0.25, 0.8, row));
        else r = mix(vec3(0.050, 0.075, 0.022), vec3(0.105, 0.190, 0.040), row) * (0.8 + 0.4 * n3.a);
        // 트랙터가 다니는 바퀴 자국
        float tr = abs(mod(s + 12.0, 24.0) - 12.0);
        float px = fwidth(s);
        if (c != 5) r = mix(r, soil * 1.1, (1.0 - smoothstep(0.25, 0.45 + px, abs(tr - 0.95))) * 0.55 * (1.0 - smoothstep(0.5, 1.6, px)));
        // 밭둑: 흙길과 풀
        vec3 lane = mix(vec3(0.30, 0.235, 0.160), vec3(0.24, 0.185, 0.125), n3.r);
        r = mix(grass * 0.95, r, smoothstep(3.0, 4.0, edge + (n3.g - 0.5)));
        return mix(lane, r, smoothstep(1.3, 2.0, edge + (n3.b - 0.5) * 0.8));
      }

      // 실제 장소: 논밭, 시가지 바닥, 도로. m = 숲·논밭·시가지·공단, rd = 길 가장자리까지(m, 길 위는 −)
      // 가까운 길은 roadmap.ts 가 그린 촘촘한 그림에서, 먼 길은 구워 둔 그림에서. (가장자리까지, 가운데까지, 건널목까지, 점선)
      vec4 roadInfo(vec2 w, float far) {
        vec4 r = vec4(far, 99.0, 99.0, 99.0);
        vec2 b = (w - uRoadBBox.xy) * uRoadBBox.z, a = (w - uRoadABox.xy) * uRoadABox.z;
        float eb = max(abs(b.x), abs(b.y)), ea = max(abs(a.x), abs(a.y));
        if (uRoadBBox.z > 0.0 && eb < 0.49) r.x = mix(min(texture2D(uRoadB, b + 0.5).r - 0.8, 14.0), r.x, smoothstep(0.42, 0.49, eb));
        if (uRoadABox.z > 0.0 && ea < 0.49) { vec4 q = texture2D(uRoadA, a + 0.5); r = vec4(mix(min(q.r, 14.0), r.x, smoothstep(0.40, 0.49, ea)), q.gba); }
        return r;
      }
      vec3 placeColor(vec3 ground, vec2 w, vec3 lawn, vec4 m, vec4 way, vec4 n1, vec4 n2, vec4 n3, float dist, out vec3 glow) {
        float px = max(dist * 0.0016, 0.12), rd = way.x;
        glow = vec3(0.0);
        float farm = smoothstep(0.34, 0.50, m.g + (n2.r - 0.5) * 0.12);
        if (farm > 0.0) {
          // 구획 정리된 논: 큰 농로 구역마다 방향이 조금씩 다르다
          ivec2 zone = ivec2(floor(w / 760.0));
          float an = hash2i(zone, 3) * 1.2 - 0.6;
          vec2 a = vec2(cos(an) * w.x + sin(an) * w.y, -sin(an) * w.x + cos(an) * w.y);
          vec2 size = vec2(104.0, 34.0);
          ivec2 id = ivec2(floor(a / size));
          vec2 f = a - vec2(id) * size;
          vec2 z2 = w - vec2(zone) * 760.0;
          float edge = min(min(min(f.x, size.x - f.x) - 1.2, min(f.y, size.y - f.y)), min(min(z2.x, 760.0 - z2.x), min(z2.y, 760.0 - z2.y)) - 1.4);
          float c = hash2i(id, 21), tone = hash2i(id, 22);
          float fw = fwidth(a.y);
          float row = mix(0.5 + 0.5 * cos(a.y / 1.5 * 6.2832), 0.5, smoothstep(0.3, 0.9, fw));
          vec3 soil = mix(vec3(0.165, 0.118, 0.074), vec3(0.235, 0.176, 0.112), n2.g) * (0.8 + 0.4 * n3.a);
          vec3 r;
          if (c < 0.58) r = mix(vec3(0.44, 0.335, 0.075), vec3(0.56, 0.42, 0.115), tone) * (0.80 + 0.18 * row + 0.34 * (n3.a - 0.5) + 0.4 * (n2.a - 0.5)); // 누렇게 익은 벼
          else if (c < 0.74) r = mix(vec3(0.20, 0.235, 0.048), vec3(0.33, 0.31, 0.070), tone) * (0.85 + 0.2 * row + 0.3 * (n3.a - 0.5));
          else if (c < 0.90) { // 벼를 벤 논과 하얀 볏짚 말이
            r = mix(soil, vec3(0.40, 0.325, 0.185), 0.45 + 0.35 * row);
            vec2 b = fract(a / vec2(17.0, 11.3)) - 0.5;
            float on = step(0.45, hash2i(ivec2(floor(a / vec2(17.0, 11.3))), 23));
            r = mix(r, vec3(0.74, 0.76, 0.76), on * (1.0 - smoothstep(0.75, 0.75 + px, length(b * vec2(17.0, 11.3)))) * step(3.0, edge));
          } else r = mix(soil, vec3(0.095, 0.185, 0.045), 0.25 + 0.65 * row); // 채소밭
          vec3 bund = mix(lawn, vec3(0.30, 0.245, 0.165), 0.45);
          ground = mix(ground, mix(bund, r, smoothstep(0.35, 0.75 + px, edge)), farm);
        }
        float town = smoothstep(0.22, 0.5, m.b + (n2.r - 0.5) * 0.35), work = smoothstep(0.3, 0.6, m.a);
        vec3 pave = mix(vec3(0.235, 0.228, 0.215), vec3(0.185, 0.182, 0.180), n1.r) * (0.82 + 0.36 * n3.a);
        // 길에서 떨어진 안쪽은 잔디와 화단, 드문드문 마당
        pave = mix(pave, lawn, max(smoothstep(0.50, 0.60, n2.b * 0.6 + n1.g * 0.4), smoothstep(5.0, 11.0, rd + (n2.a - 0.5) * 9.0) * 0.9) * 0.92);
        ground = mix(ground, pave, town * 0.85);
        vec3 yard = vec3(0.285, 0.282, 0.272) * (0.85 + 0.3 * n3.a);
        ground = mix(ground, mix(yard, lawn, max(smoothstep(0.52, 0.60, n2.g), smoothstep(6.0, 14.0, rd + (n1.a - 0.5) * 14.0) * 0.85)), work * 0.8);
        // 보도와 찻길
        float seen = 1.0 - smoothstep(900.0, 5200.0, dist) * 0.45;
        ground = mix(ground, vec3(0.315, 0.305, 0.285) * (0.88 + 0.24 * n3.a), (1.0 - smoothstep(1.6 - px, 1.6 + px, rd)) * max(town, 0.35));
        vec3 tar = vec3(0.066, 0.068, 0.074) * (0.8 + 0.4 * n3.a + 0.25 * (n2.a - 0.5));
        float on = (1.0 - smoothstep(-px, px, rd)) * seen;
        // 차선: 갈림길 안에서는 끊는다. 멀어지면 천천히 지운다
        float ink = on * (1.0 - smoothstep(260.0, 560.0, dist));
        if (ink > 0.0 && way.y < 90.0) {
          float off = abs(way.y - 64.0), half_ = off - way.x, wd = 0.13 + px * 0.35, soft = wd * 0.5 + px * 0.5, wear = 0.55 + 0.45 * n3.a;
          float open = step(way.w, 40.0);
          float mid = (1.0 - smoothstep(wd, wd + soft, off)) * open;
          float k = floor(off / 3.4 + 0.5), lane = abs(off - k * 3.4);
          float dash = (1.0 - smoothstep(wd, wd + soft, lane)) * step(0.5, k) * step(k * 3.4, half_ - 2.0) * (1.0 - smoothstep(1.3, 1.6, way.w)) * open;
          float rim = (1.0 - smoothstep(wd, wd + soft, abs(way.x + 0.55))) * open;
          float bar = 1.0 - smoothstep(0.26, 0.26 + px, abs(fract(off / 1.15) - 0.5) * 1.15);
          float walk = (1.0 - smoothstep(-0.1, 0.25, way.z)) * mix(bar, 0.45, smoothstep(0.15, 0.6, px));
          tar = mix(tar, vec3(0.62, 0.42, 0.06), mid * ink * wear);
          tar = mix(tar, vec3(0.62), max(max(dash, rim * 0.8), walk) * ink * wear);
        }
        ground = mix(ground, tar, on);
        // 밤의 길: 가로등 빛과 오가는 차의 불빛
        if (uLamp > 0.01) {
          float busy = max(town, 0.22 + work * 0.3);
          glow += vec3(0.42, 0.225, 0.080) * on * busy * uLamp * mix(0.10, 0.75, smoothstep(250.0, 2200.0, dist));
          vec2 g = w / 19.0; float h = hash2i(ivec2(floor(g)), 31);
          float tw = step(0.80, fract(h * 13.0 + floor(uTime * 0.4 + h * 9.0) * 0.37));
          glow += (h < 0.5 ? vec3(1.5, 0.12, 0.05) : vec3(1.3, 1.15, 0.85)) * on * busy * uLamp * tw * smoothstep(uCarR * 0.75, uCarR, dist) * exp(-dot(fract(g) - 0.5, fract(g) - 0.5) * 60.0) * 1.6;
        }
        return ground;
      }

      void main() {
        if (uMirror > 0.5 && vP.y < -0.15) discard;
        vec3 N = normalize(vN);
        float dist = length(cameraPosition - vP);
        vec4 n0 = texture2D(uNoise, vP.xz / 1300.0);
        vec4 n1 = texture2D(uNoise, vP.xz / 310.0 + 0.21);
        vec4 n2 = texture2D(uNoise, vP.xz / 61.0 + 0.43);
        vec4 n3 = texture2D(uNoise, vP.xz / 13.0 + 0.77);
        float near = 1.0 - smoothstep(60.0, 900.0, dist);
        float slope = 1.0 - N.y;
        float steep = smoothstep(0.20, 0.42, slope + (n2.r - 0.5) * 0.07 + (n1.g - 0.5) * 0.12);

        // 울퉁불퉁한 결
        vec3 bump = vec3(n2.r - 0.5, 0.0, n2.g - 0.5) * (0.25 + steep * 0.9) + vec3(n3.r - 0.5, 0.0, n3.b - 0.5) * near * (0.22 + steep * 0.5);
        N = normalize(N + bump * (1.0 - 0.6 * smoothstep(500.0, 4000.0, dist)));

        float h = vP.y;
        // 풀밭도 한 가지가 아니다: 싱싱한 풀, 마른 풀, 억새, 맨흙과 자갈, 보랏빛 히스, 이끼
        vec4 n4 = texture2D(uNoise, vP.xz / 4.3 + 0.31);
        vec4 nw = texture2D(uNoise, vP.xz / 2300.0 + 0.7);
        float fine = 1.0 - smoothstep(25.0, 240.0, dist);
        vec3 lush = mix(vec3(0.070, 0.135, 0.030), vec3(0.135, 0.185, 0.045), n1.r);
        vec3 dry = mix(vec3(0.225, 0.205, 0.082), vec3(0.300, 0.255, 0.120), n2.a);
        vec3 grass = mix(lush, dry, smoothstep(0.40, 0.66, n0.g * 0.5 + n1.r * 0.5));
        grass = mix(grass, vec3(0.055, 0.112, 0.030), smoothstep(0.45, 0.8, n0.b) * 0.6);
        vec3 lawn = grass * (0.8 + 0.4 * n3.a);
        float reed = smoothstep(0.55, 0.68, n0.r * 0.45 + n2.r * 0.25 + n1.b * 0.30);
        grass = mix(grass, mix(vec3(0.33, 0.255, 0.125), vec3(0.42, 0.34, 0.18), n3.r), reed * 0.8);
        float heath = smoothstep(0.52, 0.64, nw.b * 0.5 + n1.g * 0.5) * smoothstep(0.35, 0.6, n2.b);
        grass = mix(grass, mix(vec3(0.150, 0.082, 0.105), vec3(0.250, 0.120, 0.190), n3.b), heath * 0.72);
        // 풀잎 결: 가까이서는 잔 줄기가 보인다
        grass *= 0.74 + 0.52 * mix(n3.a, 0.5, smoothstep(40.0, 260.0, dist)) + 0.16 * (n2.a - 0.5) + (n4.a - 0.5) * 0.75 * fine;
        // 맨흙과 자갈
        float bare = smoothstep(0.545, 0.66, n1.g * 0.45 + n2.b * 0.35 + n0.a * 0.2 + slope * 0.9 + (n3.g - 0.5) * 0.12);
        vec3 soil = mix(vec3(0.150, 0.105, 0.066), vec3(0.250, 0.190, 0.130), n2.g) * (0.78 + 0.44 * n3.a);
        float peb = smoothstep(0.60, 0.72, n4.a) * fine;
        soil = mix(soil, vec3(0.31, 0.30, 0.285) * (0.6 + 0.8 * n4.r), peb * 0.75);
        grass = mix(grass, soil, bare * 0.88);
        // 들꽃
        float fl = smoothstep(0.55, 0.72, n1.b) * smoothstep(0.62, 0.8, texture2D(uNoise, vP.xz / 5.0).a) * (1.0 - smoothstep(30.0, 320.0, dist)) * (1.0 - bare);
        grass = mix(grass, mix(vec3(0.75, 0.62, 0.12), vec3(0.62, 0.30, 0.62), step(0.5, n0.r)), fl * 0.55);
        // 사람과 짐승이 다닌 오솔길
        {
          float e = 3.0 / 1500.0;
          vec2 tp = vP.xz / 1500.0 + 0.17;
          float tv = texture2D(uNoise, tp).g - 0.5;
          vec2 tg = vec2(texture2D(uNoise, tp + vec2(e, 0.0)).g - 0.5 - tv, texture2D(uNoise, tp + vec2(0.0, e)).g - 0.5 - tv) / 3.0;
          float td = abs(tv) / max(length(tg), 2e-4);
          float w = max(dist * 0.0012, 0.25);
          grass = mix(grass, vec3(0.300, 0.235, 0.160) * (0.8 + 0.4 * n3.a), (1.0 - smoothstep(0.9, 1.2 + w, td + (n3.r - 0.5) * 0.8)) * 0.8 * (1.0 - smoothstep(0.10, 0.2, slope)) * (1.0 - smoothstep(700.0, 1500.0, dist)));
        }
        vec3 alpine = mix(vec3(0.140, 0.142, 0.062), vec3(0.195, 0.178, 0.112), n1.g);
        alpine = mix(alpine, soil * 1.05, bare * 0.7);
        vec3 ground = mix(grass, alpine, smoothstep(120.0, 250.0, h + (n1.r - 0.5) * 90.0) * (uTheme == 4 ? 0.3 : 1.0));
        float town = 0.0;
        vec3 glow = vec3(0.0);
        if (uTheme == 1 && vZone > 0.02) {
          float edge;
          vec3 fc = fieldColor(vP.xz, lawn, n1, n2, n3, edge);
          ground = mix(ground, fc, smoothstep(0.30, 0.42, vZone + (n2.r - 0.5) * 0.1));
        } else if (uTheme == 4) {
          vec2 pu = (vP.xz - uPlaceBox.xy) * uPlaceBox.zw;
          if (pu.x > 0.0 && pu.y > 0.0 && pu.x < 1.0 && pu.y < 1.0)
            ground = placeColor(ground, vP.xz, lawn, texture2D(uPlaceTex, pu), roadInfo(vP.xz, (texture2D(uRoadTex, pu).r * 255.0 - 128.0) / 8.0), n1, n2, n3, dist, glow);
        }

        float au = autumn(vP.xz);
        float far = smoothstep(uTreeR * 0.64, uTreeR * 0.98, length(uEye.xz - vP.xz)); // 나무가 줄어드는 만큼 숲 빛깔로 이어받는다
        vec3 canopy = mix(vec3(0.020, 0.058, 0.024), vec3(0.036, 0.082, 0.022), n1.r);
        canopy = mix(canopy, mix(vec3(0.30, 0.125, 0.018), vec3(0.34, 0.20, 0.025), n2.r), au * 0.75);
        canopy *= mix(0.45, 0.62 + 0.8 * n2.a, far);
        float forest = smoothstep(0.12, 0.55, vForest + (n2.g - 0.5) * 0.35);
        ground = mix(ground, canopy, forest * mix(0.86, 0.97, far));
        N = normalize(N + vec3(n2.a - 0.5, 0.0, n2.b - 0.5) * forest * far * 1.1);

        // 바위: 층이 진 결
        float strata = mix(texture2D(uNoise, vec2((h + (vP.x - vP.z) * 0.22) / 120.0 + n1.r * 1.2, (vP.x + vP.z) / 420.0)).r, n2.r, 0.5);
        vec3 rock = mix(vec3(0.135, 0.132, 0.140), vec3(0.228, 0.216, 0.206), smoothstep(0.2, 0.8, strata * 0.75 + n3.g * 0.25));
        rock *= 0.8 + 0.4 * n3.a;
        ground = mix(ground, rock, steep * (1.0 - forest * 0.35));

        // 눈
        if (uTheme == 3) canopy = mix(canopy, vec3(0.60, 0.66, 0.76), 0.30 + 0.35 * n2.a);
        float line = (uTheme == 3 ? 1.5 : uTheme == 1 || uTheme == 4 ? 900.0 : 295.0) + (uTheme == 3 ? -58.0 : 0.0) + (n1.g - 0.5) * 120.0 + (n2.r - 0.5) * 40.0;
        float snow = smoothstep(line, line + 45.0, h) * (1.0 - smoothstep(0.30, 0.46, slope + (n2.b - 0.5) * 0.14));
        if (uTheme == 3) {
          // 온통 눈: 가파른 바위와 바람받이만 드러나고, 숲 바닥은 성글게 덮인다
          snow = (1.0 - smoothstep(0.27, 0.44, slope + (n2.b - 0.5) * 0.2 + (n1.g - 0.5) * 0.1)) * (1.0 - 0.45 * smoothstep(0.60, 0.72, n1.b * 0.5 + n2.r * 0.5) * smoothstep(0.02, 0.08, slope));
          snow *= mix(1.0, 0.72, forest * (1.0 - far));
          N = normalize(N + vec3(n3.r - 0.5, 0.0, n3.b - 0.5) * 0.35 * near * snow); // 바람이 새긴 눈결
        }
        ground = mix(ground, vec3(0.80, 0.85, 0.93), snow);

        // 물가: 젖은 자갈과 모래
        float shore = 1.0 - smoothstep(0.4, 2.3, h + (n2.r - 0.5) * 2.0 + (n1.g - 0.45) * 2.4);
        vec3 sand = mix(vec3(0.21, 0.185, 0.140), vec3(0.33, 0.295, 0.225), n3.r) * (0.85 + 0.3 * n3.a);
        if (uTheme == 3) shore *= 0.55;
        ground = mix(ground, sand * mix(0.5, 1.0, smoothstep(-0.1, 0.7, h)), shore * (1.0 - steep * 0.5));

        float sh = cloudShadow(vP) * (h < -3.0 ? 1.0 : sunShadow(vP, normalize(vN)));
        float ndl = max(dot(N, uLightDir), 0.0);
        float ao = mix(1.0, 0.55, forest * (1.0 - far)) * (0.82 + 0.18 * n2.r);
        vec3 light = uLightCol * ndl * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) * ao;
        // 눈과 숲 가장자리로 비껴드는 빛
        vec3 V = normalize(cameraPosition - vP);
        float back = pow(max(dot(-V, uLightDir), 0.0), 4.0);
        light += uLightCol * sh * back * (forest * 0.35 + snow * 0.12 + 0.06);
        light += lampLight(vP, N);
        vec3 c = ground * light + glow;
        if (uTheme == 3) c += uLightCol * sh * snow * smoothstep(0.80, 0.86, n4.a * 0.6 + n3.a * 0.4) * pow(max(dot(reflect(-V, N), uLightDir), 0.0), 8.0) * fine * 1.5; // 눈의 반짝임

        // 물속: 얕은 곳은 옥빛, 깊어지면 검푸르게
        if (h < 0.0) {
          float dep = -h;
          vec3 body = vec3(0.008, 0.072, 0.098) * (uLightCol * 0.45 * sh * max(uLightDir.y, 0.1) + uAmbSky * 0.9);
          c = c * exp(-dep * vec3(0.62, 0.17, 0.13) * 1.25) + body * (1.0 - exp(-dep * 0.30));
        } else {
          float foam = smoothstep(0.34, 0.0, h) * smoothstep(0.35, 0.75, texture2D(uNoise, vP.xz / 9.0 + uTime * 0.012).r + 0.25 * sin(uTime * 0.7 + n2.r * 20.0));
          c = mix(c, (uLightCol * 0.3 * sh + uAmbSky) * 0.7, foam * 0.5 * (1.0 - smoothstep(150.0, 700.0, dist)));
        }
        gl_FragColor = vec4(applyFog(c, vP), 1.0);
      }`}))}var $d=class{jobs;group=new cn;mat=Qd();index=new J(Wd(),1);roots=new Map;live=new Set;frame=0;constructor(e){this.jobs=e}update(e){this.frame++;for(let e of this.live)e.mesh&&(e.mesh.visible=!1);let t=Math.ceil(ou/Jd),n=Math.floor(e.x/Jd),r=Math.floor(e.z/Jd);for(let i=-t;i<=t;i++)for(let a=-t;a<=t;a++){let t=n+a+`,`+(r+i),o=(n+a)*Jd,s=(r+i)*Jd;if(this.dist(o,s,Jd,e,!1)>12e3)continue;let c=this.roots.get(t);c||this.roots.set(t,c={x:o,z:s,size:Jd,mesh:null,asked:!1,used:0,kids:null,maxY:0}),this.visit(c,e)}if(this.frame%60==0)for(let e of this.live)this.frame-e.used>600&&e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh=null,e.asked=!1,this.live.delete(e))}clear(){for(let e of this.live)e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose());this.live.clear(),this.roots.clear()}dist(e,t,n,r,i=!0){let a=Math.max(e-r.x,0,r.x-e-n),o=Math.max(t-r.z,0,r.z-t-n),s=i?Math.max(r.y-320,0):0;return Math.sqrt(a*a+o*o+s*s)}visit(e,t){e.used=this.frame;let n=this.dist(e.x,e.z,e.size,t);if(e.size>Yd&&n<e.size*Xd){if(!e.kids){let t=e.size/2;e.kids=[0,1,2,3].map(n=>({x:e.x+(n&1)*t,z:e.z+(n>>1)*t,size:t,mesh:null,asked:!1,used:0,kids:null,maxY:0}))}let n=!0;for(let r of e.kids)r.used=this.frame,r.mesh||(n=!1,this.ask(r,t));if(n){for(let n of e.kids)this.visit(n,t);return}}e.mesh?e.mesh.visible=!0:this.ask(e,t)}ask(e,t){if(e.asked)return;e.asked=!0;let n=e.size===Jd?1e9:e.size*2*Xd,r=this.dist(e.x,e.z,e.size,t)-e.size*4;this.jobs.add({k:`chunk`,x:e.x,z:e.z,size:e.size,morphEnd:n},r,t=>{let n=new lr;n.setAttribute(`position`,new J(t.pos,3)),n.setAttribute(`normal`,new J(t.nor,3)),n.setAttribute(`aNorC`,new J(t.norC,3)),n.setAttribute(`aDat`,new J(t.dat,4)),n.setIndex(this.index);let r=(t.minY+t.maxY)/2;n.boundingSphere=new tr(new W(e.size/2,r,e.size/2),Math.hypot(e.size*.71,(t.maxY-t.minY)/2+20));let i=new Lr(n,this.mat);i.position.set(e.x,0,e.z),i.updateMatrixWorld(),i.matrixAutoUpdate=!1,i.visible=!1,e.mesh=i,e.maxY=t.maxY,this.live.add(e),this.group.add(i)})}};function ef(e,t){let n=[],r=[],i=[],a=(e,t,a,o,s,c,l)=>{let u=1/Math.hypot(o,s,c);n.push(e,t,a),r.push(o*u,s*u,c*u),i.push(l)};for(let n=0;n<e;n++){let r=.1+n/e*.78,i=n===e-1?1:r+.36+.1*(1-n/e),o=.185*(1-n/(e+.35))**.9,s=n*.7;for(let e=0;e<t;e++){let n=e/t*Math.PI*2+s,c=(e+1)/t*Math.PI*2+s,l=o*(e%2?.74:1.08),u=o*((e+1)%t%2?.74:1.08),d=(n+c)/2;a(Math.cos(n)*l,r-(e%2?0:.025),Math.sin(n)*l,Math.cos(n),.35,Math.sin(n),r*.7),a(0,i,0,Math.cos(d)*.7,.8,Math.sin(d)*.7,Math.min(1,i)),a(Math.cos(c)*u,r-((e+1)%2?0:.025),Math.sin(c)*u,Math.cos(c),.35,Math.sin(c),r*.7)}}return of(n,r,i)}function tf(e,t){let n=[],r=[],i=[],a=t?[[0,.62,0,.36],[.2,.46,.1,.25],[-.17,.5,-.13,.26],[.02,.42,-.2,.22]]:[[0,.6,0,.36],[.16,.42,-.1,.27]];for(let[t,o,s,c]of a){let a=new bi(1,e).getAttribute(`position`);for(let e=0;e<a.count;e++){let l=a.getX(e),u=a.getY(e),d=a.getZ(e),f=1+.15*Math.sin(l*5.1+o*9)*Math.cos(d*4.7+t*7)+.09*Math.sin(u*9.3+l*6)+.07*Math.sin(d*11+u*5),p=o+u*c*f*.95;n.push(t+l*c*f,p,s+d*c*f),r.push(l+t*1.4,u+.15+(o-.5)*1.6,d+s*1.4),i.push(Math.min(1,Math.max(0,p)))}}if(t)for(let e=0;e<5;e++){let t=e/5*6.283,a=(e+1)/5*6.283,o=.035,s=[[t,0],[t,.4],[a,0],[a,0],[t,.4],[a,.4]];for(let[e,t]of s)n.push(Math.cos(e)*o,t,Math.sin(e)*o),r.push(Math.cos(e),0,Math.sin(e)),i.push(-1)}return of(n,r,i)}function nf(){let e=[],t=[],n=[];for(let[r,i,a,o]of[[0,.32,0,.5],[.42,.24,.16,.36],[-.36,.22,-.24,.38]]){let s=new bi(1,1).getAttribute(`position`);for(let c=0;c<s.count;c++){let l=s.getX(c),u=s.getY(c),d=s.getZ(c),f=1+.2*Math.sin(l*5+r*9)*Math.cos(d*6)+.12*Math.sin(u*8);e.push(r+l*o*f,Math.max(-.1,i+u*o*f*.8),a+d*o*f),t.push(l+r,u+.3,d+a),n.push(Math.min(1,Math.max(.1,i+u*o+.25)))}}return of(e,t,n)}function rf(){let e=[],t=[],n=[],r=new bi(1,1).getAttribute(`position`),i=Array.from({length:r.count},(e,t)=>{let n=r.getX(t),i=r.getY(t),a=r.getZ(t),o=.62+.16*Math.sin(n*3.1+1)*Math.cos(a*2.7)+.1*Math.sin(i*5+n*4);return[n*o*1.1,i*o*.72+.12,a*o*.9]});for(let r=0;r<i.length;r+=3){let[a,o,s]=[i[r],i[r+1],i[r+2]],c=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],l=[s[0]-a[0],s[1]-a[1],s[2]-a[2]],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=1/(Math.hypot(u[0],u[1],u[2])||1);for(let r of[a,o,s])e.push(...r),t.push(u[0]*d*.7+r[0]*.4,u[1]*d*.7+r[1]*.4,u[2]*d*.7+r[2]*.4),n.push(.5)}return of(e,t,n)}function af(){return Eu(new Y({side:2,uniforms:{...Q},vertexShader:`
      attribute vec4 iPos; attribute vec2 iVar;
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vR;
      void main() {
        float c = cos(iVar.y), s = sin(iVar.y);
        mat3 rot = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
        vec3 p = rot * (position * vec3(0.8 + 0.5 * iVar.x, 0.75 + 0.5 * fract(iVar.x * 7.0), 1.0)) * iPos.w;
        vP = (modelMatrix * vec4(iPos.xyz + p, 1.0)).xyz;
        vN = rot * normal; vL = position * iPos.w + iVar.x * 9.0; vR = iVar.x;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:su+`
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vR;
      void main() {
        vec3 N = normalize(vN);
        vec4 a = texture2D(uNoise, vL.xz / 7.0 + vL.y / 9.0), b = texture2D(uNoise, vL.zy / 2.6);
        N = normalize(N + vec3(a.r - 0.5, b.g - 0.5, a.b - 0.5) * 0.9);
        vec3 c = mix(vec3(0.150, 0.145, 0.142), vec3(0.300, 0.285, 0.262), a.r * 0.6 + b.a * 0.4) * (0.8 + 0.4 * vR);
        float top = smoothstep(0.35, 0.85, N.y + (a.a - 0.5) * 0.5);
        c = uTheme == 3 ? mix(c, vec3(0.80, 0.85, 0.93), top) : mix(c, vec3(0.095, 0.120, 0.040), top * smoothstep(0.4, 0.6, a.g) * 0.75);
        float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * 0.8, N);
        vec3 light = uLightCol * max(dot(N, uLightDir), 0.0) * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) * mix(0.55, 1.0, clamp(N.y + 0.6, 0.0, 1.0)) + lampLight(vP, N);
        gl_FragColor = vec4(applyFog(c * light, vP), 1.0);
      }`}))}function of(e,t,n){let r=new Map,i=[],a=[],o=[],s=[];for(let c=0;c<n.length;c++){let l=[e[c*3],e[c*3+1],e[c*3+2],t[c*3],t[c*3+1],t[c*3+2],n[c]],u=l.map(e=>Math.round(e*2e3)).join(),d=r.get(u);d===void 0&&(r.set(u,d=s.length),a.push(l[0],l[1],l[2]),o.push(l[3],l[4],l[5]),s.push(l[6])),i.push(d)}let c=new lr;return c.setAttribute(`position`,new J(new Float32Array(a),3)),c.setAttribute(`normal`,new J(new Float32Array(o),3)),c.setAttribute(`aTone`,new J(new Float32Array(s),1)),c.setIndex(i),c}function sf(e,t,n,r){return Eu(new Y({side:2,defines:{...e?{BROAD:1}:{},...t?{NEAR:1}:{}},uniforms:{...Q,uTreeR:r.radius,uPlain:r.plain,uUp:r.up,uBand:{value:new U(...n)}},vertexShader:su+Zd+`
      attribute vec4 iPos; attribute vec2 iVar; attribute float aTone;
      uniform float uTreeR, uPlain, uUp; uniform vec2 uBand;
      varying vec3 vP; varying vec3 vN; varying float vTone; varying vec3 vCol; varying vec3 vL;
      void main() {
        vec3 base = (modelMatrix * vec4(iPos.xyz, 1.0)).xyz;
        float d = length(base.xz - uEye.xz);
        float grow = 1.0 - smoothstep(uTreeR * 0.72, uTreeR * 0.985, d);
        // 한 그루씩 제 거리에서 모양을 바꾼다. 다음 모양이 다 자란 뒤에 앞 모양이 줄어들어 툭 바뀌지 않는다
        float far = length(vec2(d, uUp));
        if (uPlain < 0.5) {
          float e = far * (1.0 + 0.16 * (fract(iVar.x * 13.7) - 0.5));
          grow *= (uBand.x > 0.0 ? smoothstep(uBand.x * 0.90, uBand.x, e) : 1.0) * (1.0 - smoothstep(uBand.y, uBand.y * 1.10, e));
        }
        float c = cos(iVar.y), s = sin(iVar.y);
        mat3 rot = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
        vec3 p = rot * position * iPos.w;
        p.xz *= 0.88 + 0.35 * fract(iVar.x * 7.3);
        p *= grow;
        float sway = position.y * position.y * iPos.w * 0.022;
        float ph = dot(base.xz, vec2(0.80, 0.60)) * 0.035 - uTime * 1.3; // 바람 방향이 바뀌어도 흔들리는 차례는 그대로
        p.xz += uWind * sway * (0.6 + sin(ph) + 0.4 * sin(ph * 2.7 + iVar.y));
        vP = base + p;
        vN = rot * normal;
        vTone = aTone;
        vL = position * iPos.w + iVar.y * 3.0;
        float au = autumn(base.xz);
        float r = iVar.x;
        #ifdef BROAD
          vec3 green = mix(vec3(0.036, 0.082, 0.020), vec3(0.092, 0.128, 0.030), r);
          vec3 fall = mix(vec3(0.40, 0.105, 0.020), vec3(0.50, 0.29, 0.045), fract(r * 5.7));
          vCol = r >= 2.0 ? mix(vec3(0.62, 0.40, 0.022), vec3(0.74, 0.54, 0.045), fract(r)) : mix(green, fall, smoothstep(0.15, 0.6, au + (r - 0.5) * 0.5));
        #else
          vec3 green = mix(vec3(0.018, 0.058, 0.026), vec3(0.042, 0.092, 0.026), r);
          vec3 fall = mix(vec3(0.33, 0.165, 0.025), vec3(0.42, 0.26, 0.040), fract(r * 5.7));
          vCol = mix(green, fall, smoothstep(0.45, 0.85, au + (r - 0.5) * 0.7));
        #endif
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:su+`
      varying vec3 vP; varying vec3 vN; varying float vTone; varying vec3 vCol; varying vec3 vL;
      void main() {
        vec3 N = normalize(vN);
        vec3 V = cameraPosition - vP;
        float dist = length(V);
        V /= dist;
        // 가까이서는 잎 뭉치가 보인다: 가장자리를 들쭉날쭉 뜯어내고 안쪽은 얼룩덜룩하게
        float close = 0.0, leaf = 0.5;
        #ifdef NEAR
        close = 1.0 - smoothstep(90.0, 330.0, dist);
        if (close > 0.0 && vTone >= 0.0) {
          vec3 w = abs(N) + 0.01; w /= w.x + w.y + w.z;
          #ifdef BROAD
            vec3 q = vL / 21.0;
            leaf = texture2D(uNoise, q.zy).a * w.x + texture2D(uNoise, q.xz).a * w.y + texture2D(uNoise, q.xy).a * w.z;
            float rim = abs(dot(N, V));
            if (rim < (0.08 + 0.62 * smoothstep(0.42, 0.75, leaf)) * close) discard;
          #else
            vec3 q = vL * vec3(1.0, 0.45, 1.0) / 15.0;
            leaf = texture2D(uNoise, q.zy).a * (w.x + 0.5 * w.y) + texture2D(uNoise, q.xy).a * (w.z + 0.5 * w.y);
          #endif
          N = normalize(N + (vec3(leaf, texture2D(uNoise, vL.xz / 17.0 + 0.4).a, texture2D(uNoise, vL.zy / 19.0 + 0.7).a) - 0.5) * 1.1 * close);
        }
        #endif
        float mottle = mix(1.0, 0.45 + 1.1 * leaf, close);
        float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * 2.6, N);
        float t = clamp(vTone, 0.0, 1.0);
        float ao = mix(0.28, 1.0, smoothstep(0.05, 0.85, t));
        float wrap = clamp((dot(N, uLightDir) + 0.35) / 1.35, 0.0, 1.0);
        float back = pow(max(dot(-V, uLightDir), 0.0), 3.0);
        vec3 light = uLightCol * sh * (wrap * mix(0.45, 1.0, t) + back * 0.55 * t) + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) * ao + lampLight(vP, N) * 1.25;
        vec3 col = vTone < 0.0 ? vec3(0.09, 0.065, 0.05) : vCol * mix(0.75, 1.25, t) * mottle;
        // 눈 쌓인 가지
        if (uTheme == 3 && vTone >= 0.0) col = mix(col, vec3(0.80, 0.86, 0.95), 0.9 * smoothstep(0.30, 0.72, N.y * 0.55 + (leaf - 0.5) * 0.8 * close + t * 0.42));
        gl_FragColor = vec4(applyFog(col * light, vP), 1.0);
      }`}))}function cf(e,t,n){let r=new la;for(let t of Object.keys(e.attributes))r.setAttribute(t,e.attributes[t]);r.setIndex(e.index);let i=new Ea(t,6);return r.setAttribute(`iPos`,new pr(i,4,0)),r.setAttribute(`iVar`,new pr(i,2,4)),r.instanceCount=t.length/6,r.boundingSphere=n,r}var lf={full:{to:[330,330,9999],plain:2},high:{to:[230,330,800],plain:3},mid:{to:[110,260,420],plain:3},low:{to:[60,150,230],plain:3}},uf=class{jobs;detail;lowR;group=new cn;geo={ch:ef(5,8),cl:ef(2,5),b0:tf(2,!0),b1:tf(1,!0),b2:tf(1,!1),b3:tf(0,!1),bush:nf(),rock:rf()};rockMat=af();shared={radius:{value:1500},plain:{value:0},up:{value:0}};mats;low;cells=new Map;frame=0;constructor(e,t,n,r){this.jobs=e,this.detail=n,this.lowR=r,this.shared.radius.value=t,Q.uTreeR.value=t;let i=[0,...n.to,1e6];this.mats=[0,1,2,3].map(e=>({conifer:sf(!1,e<2,[i[e],i[e+1]],this.shared),broad:sf(!0,e<3,[i[e],i[e+1]],this.shared)})),this.low=sf(!0,!0,[0,r*.85],this.shared)}simple(e){let t=this.detail.plain;this.shared.plain.value=+!!e;for(let n of this.cells.values())n.used===this.frame&&n.lv.forEach((r,i)=>{for(let a of r)a.visible=e?i===Math.max(t,n.first):i>=n.first&&i<=n.last})}update(e,t){this.frame++;let n=this.shared.up.value+=(Math.max(0,e.y-t-60)-this.shared.up.value)*.04,r=this.shared.radius.value,i=Math.floor(e.x/256),a=Math.floor(e.z/256),o=Math.ceil(r/256);for(let t=-o;t<=o;t++)for(let s=-o;s<=o;s++){let o=(i+s)*256,c=(a+t)*256,l=Math.max(o-e.x,0,e.x-o-256),u=Math.max(c-e.z,0,e.z-c-256),d=Math.hypot(l,u);if(d>r)continue;let f=i+s+`,`+(a+t),p=this.cells.get(f);if(!p){let e={x:o,z:c,lv:[[],[],[],[]],low:[],used:this.frame,first:4,last:3};this.cells.set(f,p=e),this.jobs.add({k:`trees`,x:i+s,z:a+t},d+300,t=>this.fill(e,t))}p.used=this.frame;let m=Math.hypot(d,n),{to:h}=this.detail,g=Math.hypot(Math.max(Math.abs(o-e.x),Math.abs(o+256-e.x)),Math.max(Math.abs(c-e.z),Math.abs(c+256-e.z)),n);p.first=h.filter(e=>e*1.2<m).length,p.last=h.filter(e=>e*.83<g).length,p.lv.forEach((e,t)=>{for(let n of e)n.visible=t>=p.first&&t<=p.last});for(let e of p.low)e.visible=m<this.lowR}for(let[e,t]of this.cells)if(t.used!==this.frame){for(let e of[...t.lv.flat(),...t.low])e.visible=!1;this.frame-t.used>400&&this.drop(e,t)}}drop(e,t){for(let e of[...t.lv.flat(),...t.low])this.group.remove(e),e.geometry.dispose();this.cells.delete(e)}clear(){for(let[e,t]of this.cells)this.drop(e,t)}fill(e,t){let n=(t,...n)=>{if(!t.length)return;let r=1/0,i=-1/0;for(let e=1;e<t.length;e+=6)r=Math.min(r,t[e]),i=Math.max(i,t[e]);let a=new tr(new W(128,(r+i)/2+8,128),Math.hypot(181.76,(i-r)/2+12));for(let[r,i,o]of n){let n=new Lr(cf(r,t,a),o);n.position.set(e.x,0,e.z),n.updateMatrixWorld(),n.matrixAutoUpdate=!1,n.visible=!1,i.push(n),this.group.add(n)}},{ch:r,cl:i,b0:a,b1:o,b2:s,b3:c,bush:l,rock:u}=this.geo,[d,f,p,m]=e.lv,h=this.mats;n(t.conifer,[r,d,h[0].conifer],[r,f,h[1].conifer],[i,p,h[2].conifer],[i,m,h[3].conifer]),n(t.broad,[a,d,h[0].broad],[o,f,h[1].broad],[s,p,h[2].broad],[c,m,h[3].broad]),n(t.bush,[l,e.low,this.low]),n(t.rock,[u,e.low,this.rockMat])}},df=class{pos=[];nor=[];part=[];uv=[];tri(e,t,n,r,i=[0,0,0,0,0,0]){let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=1/(Math.hypot(s[0],s[1],s[2])||1);[e,t,n].forEach((e,t)=>{this.pos.push(...e),this.nor.push(s[0]*c,s[1]*c,s[2]*c),this.part.push(r),this.uv.push(i[t*2],i[t*2+1])})}quad(e,t,n,r,i){this.tri(e,t,n,i,[-1,-1,1,-1,1,1]),this.tri(e,n,r,i,[-1,-1,1,1,-1,1])}box(e,t,n,r,i,a,o){this.quad([e,n,a],[t,n,a],[t,r,a],[e,r,a],o),this.quad([t,n,i],[e,n,i],[e,r,i],[t,r,i],o),this.quad([t,n,a],[t,n,i],[t,r,i],[t,r,a],o),this.quad([e,n,i],[e,n,a],[e,r,a],[e,r,i],o),this.quad([e,r,a],[t,r,a],[t,r,i],[e,r,i],o)}gable(e,t,n,r,i){this.quad([-e,0,t],[e,0,t],[e,n,t],[-e,n,t],0),this.quad([e,0,-t],[-e,0,-t],[-e,n,-t],[e,n,-t],0),this.quad([e,0,t],[e,0,-t],[e,n,-t],[e,n,t],0),this.quad([-e,0,-t],[-e,0,t],[-e,n,t],[-e,n,-t],0),this.tri([-e,n,t],[e,n,t],[0,r-.2,t],0),this.tri([e,n,-t],[-e,n,-t],[0,r-.2,-t],0);let a=n-i*((r-n)/e)*.8,o=t+i,s=e+i,c=.22;for(let e of[1,-1])this.quad([e*s,a,e*o],[e*s,a,-e*o],[0,r,-e*o],[0,r,e*o],2),this.quad([e*s,a-c,o],[e*s,a,o],[0,r,o],[0,r-c,o],11),this.quad([e*s,a,-o],[e*s,a-c,-o],[0,r-c,-o],[0,r,-o],11),this.quad([e*s,a-c,-o],[e*s,a-c,o],[e*s,a,o],[e*s,a,-o],11)}winZ(e,t,n,r,i,a=!1){for(let o of[1,-1])if(this.quad([(e-n)*o,t-r,i*o],[(e+n)*o,t-r,i*o],[(e+n)*o,t+r,i*o],[(e-n)*o,t+r,i*o],3),a)for(let a of[-1,1]){let s=e+a*n*1.55,c=n*.48;this.quad([(s-c)*o,t-r,(i+.03)*o],[(s+c)*o,t-r,(i+.03)*o],[(s+c)*o,t+r,(i+.03)*o],[(s-c)*o,t+r,(i+.03)*o],8)}}winX(e,t,n,r,i,a=!1){for(let o of[1,-1])if(this.quad([i*o,t-r,e+n*o],[i*o,t-r,e-n*o],[i*o,t+r,e-n*o],[i*o,t+r,e+n*o],3),a)for(let a of[-1,1]){let s=e+a*n*1.55,c=n*.48,l=i+.03;this.quad([l*o,t-r,s+c*o],[l*o,t-r,s-c*o],[l*o,t+r,s-c*o],[l*o,t+r,s+c*o],8)}}column(e,t,n,r=0,i=0,a=0){for(let o=0;o<e.length-1;o++)for(let s=0;s<t;s++){let c=(e,n)=>{let o=n/t*6.28318+a;return[r+Math.cos(o)*e[1],e[0],i-Math.sin(o)*e[1]]};this.quad(c(e[o],s),c(e[o],s+1),c(e[o+1],s+1),c(e[o+1],s),n)}}done(){let e=new lr;return e.setAttribute(`position`,new J(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new J(new Float32Array(this.nor),3)),e.setAttribute(`aTone`,new J(new Float32Array(this.part),1)),e.setAttribute(`aUV`,new J(new Float32Array(this.uv),2)),e}};function ff(){let e=new df;e.gable(3.2,4.6,3.4,6.4,.6),e.box(.9,1.7,4,7.1,1.6,2.4,1),e.box(.8,1.8,7.1,7.35,1.5,2.5,11);for(let t of[-1.5,1.5])e.winZ(t,1.95,.52,.7,4.64,!0);e.winZ(0,4.6,.42,.5,4.64),e.quad([-.5,.35,4.66],[.5,.35,4.66],[.5,2.55,4.66],[-.5,2.55,4.66],7),e.box(-.8,.8,0,.42,4.6,5.4,1),e.quad([-.95,2.7,5.5],[.95,2.7,5.5],[.95,3.15,4.6],[-.95,3.15,4.6],2);for(let t of[-.85,.85])e.box(t-.06,t+.06,0,2.75,5.3,5.42,6);for(let t of[-2.8,0,2.8])e.winX(t,1.95,.52,.7,3.24,!0);return e.done()}function pf(){let e=new df;e.gable(4.4,9,6.5,11.5,.5);for(let t of[-6,-2,2,6]){e.winX(t,3.8,.55,1.7,4.45);for(let n of[1,-1])e.box(n>0?4.4:-5,n>0?5:-4.4,0,5,t+1.7,t+2.3,1)}e.box(-2.3,2.3,0,17,8.5,13.1,0);for(let t of[6.2,11.6,16.6])e.box(-2.45,2.45,t,t+.35,8.35,13.25,11);let t=[0,27,10.8],n=[[-2.7,16.95,13.5],[2.7,16.95,13.5],[2.7,16.95,8.1],[-2.7,16.95,8.1]];for(let r=0;r<4;r++)e.tri(n[r],n[(r+1)%4],t,2);e.box(-.06,.06,26.8,28.8,10.74,10.86,10),e.box(-.5,.5,28,28.14,10.74,10.86,10),e.quad([-.9,0,13.15],[.9,0,13.15],[.9,3.4,13.15],[-.9,3.4,13.15],7),e.quad([-.7,12.5,13.15],[.7,12.5,13.15],[.7,15,13.15],[-.7,15,13.15],3),e.quad([-.6,7.6,13.15],[.6,7.6,13.15],[.6,9.6,13.15],[-.6,9.6,13.15],3);for(let t of[1,-1])e.quad([2.35*t,12.5,10.8+.7*t],[2.35*t,12.5,10.8-.7*t],[2.35*t,15,10.8-.7*t],[2.35*t,15,10.8+.7*t],3);return e.done()}function mf(){let e=new df,t=[[-3.75,.03,.35,1.22],[-3.1,.4,-.1,1.08],[-2.1,.8,-.38,.95],[-.8,1.08,-.5,.86],[.8,1.15,-.5,.82],[2.1,1.02,-.4,.85],[3.1,.8,-.12,.92]],n=([e,t,n,r],i)=>[[i*t,r,e],[i*t*.97,r*.55+n*.2,e],[i*t*.66,n*.7,e],[0,n,e]];for(let r=0;r<t.length-1;r++)for(let i of[1,-1]){let a=n(t[r],i),o=n(t[r+1],i);for(let t=0;t<3;t++)e.quad(a[t],o[t],o[t+1],a[t+1],6);let s=.07,c=a[0],l=o[0];e.quad([c[0],c[1]+s,c[2]],[l[0],l[1]+s,l[2]],[l[0],l[1]-s,l[2]],[c[0],c[1]-s,c[2]],11),e.quad([c[0],c[1]+.02,c[2]],[l[0],l[1]+.02,l[2]],[0,l[1]+.06,l[2]],[0,c[1]+.06,c[2]],6)}let r=n(t[6],1),i=n(t[6],-1);for(let t=0;t<3;t++)e.quad(i[t],r[t],r[t+1],i[t+1],6);e.box(-.62,.62,.8,1.42,-1.75,.35,11),e.box(-.7,.7,1.42,1.5,-1.85,.45,6);for(let t of[-1.25,-.6,0])e.winX(t,1.14,.2,.15,.64);e.box(-.055,.055,.8,8.3,-.75,-.64,6),e.box(-.045,.045,1.95,2.05,-.65,2.75,6);let a=(e,t)=>{let n=3.25*(1-t)**.85;return[.62*Math.sin(Math.PI*Math.min(1,e*.8+.1))*(1-t*.75)*(n/3.25+.15),2.15+t*5.95,-.62+e*n]},o=(e,t)=>{let n=2.5*(1-t);return[.42*Math.sin(Math.PI*e)*(1-t),1.5+t*5.5-e*.1,-3.45+t*2.7+e*n]};for(let[t,n,r]of[[a,4,6],[o,3,5]])for(let i=0;i<n;i++)for(let a=0;a<r;a++){let o=[t(i/n,a/r),t((i+1)/n,a/r),t((i+1)/n,(a+1)/r),t(i/n,(a+1)/r)];e.quad(o[0],o[1],o[2],o[3],5)}return e.box(-.14,.14,1.75,2.15,2.85,3.13,4),e.box(-.03,.03,.9,1.75,2.97,3.03,10),e.done()}function hf(){let e=new df;return e.column([[0,.17],[.5,.15],[.6,.075],[4,.06],[4.1,.16]],6,10),e.box(-.2,.2,4.1,4.6,-.2,.2,4),e.column([[4.6,.32],[4.85,.05]],6,10),e.done()}function gf(){let e=new df,t=[[5,0],[5,4],[3.5,6.9],[0,8.6]];for(let n of[1,-1])for(let r=0;r<3;r++){let[i,a]=t[r],[o,s]=t[r+1],c=8+(r?.5:0),l=r?.12:0;e.quad([n*(i+(r===1?.35:0)),a+l-(r===1?.5:0),c*n],[n*(i+(r===1?.35:0)),a+l-(r===1?.5:0),-c*n],[n*o,s+l,-c*n],[n*o,s+l,c*n],r?2:0)}for(let t of[1,-1]){e.quad([-5*t,0,8*t],[5*t,0,8*t],[5*t,4,8*t],[-5*t,4,8*t],0),e.quad([-5*t,4,8*t],[5*t,4,8*t],[3.5*t,6.9,8*t],[-3.5*t,6.9,8*t],0),e.tri([-3.5*t,6.9,8*t],[3.5*t,6.9,8*t],[0,8.6,8*t],0);for(let n of[-1.35,1.35])e.quad([(n-1.3)*t,.1,8.06*t],[(n+1.3)*t,.1,8.06*t],[(n+1.3)*t,3.5,8.06*t],[(n-1.3)*t,3.5,8.06*t],7);e.quad([-.8*t,5.1,8.06*t],[.8*t,5.1,8.06*t],[.8*t,6.7,8.06*t],[-.8*t,6.7,8.06*t],7)}for(let t of[-5,-1.7,1.7,5])e.winX(t,2.2,.55,.6,5.04);return e.box(-.8,.8,8.4,9.6,-.8,.8,0),e.tri([-1.1,9.6,1.1],[1.1,9.6,1.1],[0,10.7,0],2),e.tri([1.1,9.6,1.1],[1.1,9.6,-1.1],[0,10.7,0],2),e.tri([1.1,9.6,-1.1],[-1.1,9.6,-1.1],[0,10.7,0],2),e.tri([-1.1,9.6,-1.1],[-1.1,9.6,1.1],[0,10.7,0],2),e.done()}function _f(){let e=new df;return e.column([[0,2.4],[12,2.4]],16,10),e.column([[12,2.5],[13,2.1],[13.8,1.2],[14.1,.05]],16,10),e.box(2.35,2.8,0,12.3,-.3,.3,10),e.done()}function vf(){let e=new df;e.column([[0,4.3],[5,3.75]],8,0,0,0,.39),e.column([[5,5.2],[5.2,5.2],[5.21,3.7]],8,6,0,0,.39),e.column([[5.2,3.7],[13.2,2.5]],8,12,0,0,.39),e.column([[13.2,2.75],[15,2.6],[16.6,1.5],[17.2,.05]],8,2,0,0,.39),e.quad([-.65,0,4.12],[.65,0,4.12],[.65,2.5,3.88],[-.65,2.5,3.88],7),e.box(-.25,.25,14.75,15.25,1.5,4.7,6);for(let t=0;t<4;t++){let n=t*1.5708+.4,r=Math.cos(n),i=Math.sin(n),a=(e,t,n)=>[r*e-i*t,15+i*e+r*t,n];e.quad(a(0,-.12,4.6),a(0,.12,4.6),a(11.5,.09,4.6),a(11.5,-.09,4.6),9),e.quad(a(2.2,.1,4.55),a(2.2,1.9,4.85),a(11.3,1.9,4.75),a(11.3,.1,4.55),9)}return e.done()}function yf(){let e=new df;e.column([[0,2],[20,1.7],[61,1.05]],12,11),e.box(-1.4,1.4,60.7,63.4,-3.2,3.2,11),e.column([[60.9,1.1],[63.1,1.1]],8,11,0,3.8);for(let t=0;t<3;t++){let n=t*2.0944+.5,r=Math.cos(n),i=Math.sin(n),a=(e,t,n)=>[r*e-i*t,62+i*e+r*t,n],o=[[.6,-.5,.5],[5,-.6,1.7],[18,-.4,1],[32,-.1,.15]];for(let t=0;t<3;t++)e.quad(a(o[t][0],o[t][1],4.6),a(o[t][0],o[t][2],5.1),a(o[t+1][0],o[t+1][2],4.95),a(o[t+1][0],o[t+1][1],4.6),9)}return e.done()}function bf(){let e=new df,t=1.25,n=1.05;for(let r=0;r<12;r++){let i=r/12*6.28318,a=(r+1)/12*6.28318,o=[Math.cos(i)*t,t+Math.sin(i)*t,0],s=[Math.cos(a)*t,t+Math.sin(a)*t,0];e.quad([o[0],o[1],n],[o[0],o[1],-1.05],[s[0],s[1],-1.05],[s[0],s[1],n],12);for(let r of[n,-1.05])e.tri([0,t,r],[o[0],o[1],r],[s[0],s[1],r],12,[0,0,Math.cos(i),Math.sin(i),Math.cos(a),Math.sin(a)])}return e.done()}function xf(e,t=0,n=0){return Eu(new Y({side:2,uniforms:{...Q,uKind:{value:e},uSpin:{value:new W(t,n,0)}},vertexShader:`
      attribute vec4 iPos; attribute vec2 iVar; attribute float aTone; attribute vec2 aUV; uniform vec3 uEye;
      uniform float uTime; uniform int uKind; uniform vec3 uSpin;
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vM; varying vec2 vU; varying float vPart; varying float vR;
      void main() {
        float c = cos(iPos.w), s = sin(iPos.w);
        mat3 rot = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
        vec3 p = position, n = normal;
        if (uSpin.x > 0.0 && (abs(aTone - 9.0) < 0.5 || abs(aTone - 30.0) < 0.5)) {
          float a = uTime * uSpin.x * (0.85 + 0.3 * iVar.y) + iVar.y * 20.0, ca = cos(a), sa = sin(a);
          p.y -= uSpin.y;
          p.xy = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
          n.xy = vec2(n.x * ca - n.y * sa, n.x * sa + n.y * ca);
          p.y += uSpin.y;
        }
        vL = position; vM = normal;
        p *= iVar.x;
        if (uKind != 6 && uKind != 7) p *= 1.0 - smoothstep(2200.0, 2870.0, distance((modelMatrix * vec4(iPos.xyz, 1.0)).xz, uEye.xz)); // 멀리서 서서히 자란다
        if (uKind == 2) {
          float r = 0.055 * sin(uTime * 0.9 + iPos.x);
          p = vec3(p.x * cos(r) - p.y * sin(r), p.x * sin(r) + p.y * cos(r) + 0.10 * sin(uTime * 1.1 + iPos.z), p.z);
        }
        vP = (modelMatrix * vec4(iPos.xyz + rot * p, 1.0)).xyz;
        vN = rot * n; vPart = aTone; vR = iVar.y; vU = aUV;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:su+`
      uniform int uKind;
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vM; varying vec2 vU; varying float vPart; varying float vR;

      /** 간격 p 마다 폭 w 의 줄(1 = 줄 위). 멀어서 못 가릴 만큼 촘촘해지면 사라진다 */
      float ln(float x, float p, float w) {
        float q = x / p, f = fwidth(q) + 1e-4;
        float d = 0.5 - abs(fract(q) - 0.5);
        return (1.0 - smoothstep(w / p, w / p + f * 1.5, d)) * (1.0 - smoothstep(0.25, 0.7, f));
      }
      float pick(float k) { return fract(vR * k + k * 0.37); }

      vec3 brick(vec2 u, vec2 size, vec3 a, vec3 b, vec3 mortar) {
        float row = floor(u.y / size.y);
        float x = u.x + mod(row, 2.0) * size.x * 0.5;
        float h = hash12(vec2(row, floor(x / size.x)) + 3.0);
        float seen = 1.0 - smoothstep(0.3, 0.8, fwidth(u.y) / size.y);
        vec3 c = mix(a, b, mix(0.5, h, seen));
        return mix(c, mortar, max(ln(u.y, size.y, size.y * 0.07), ln(x, size.x, size.y * 0.07)));
      }

      void main() {
        vec3 N = normalize(vN);
        vec3 V = normalize(cameraPosition - vP);
        if (dot(N, V) < 0.0) N = -N;
        int p = int(vPart + 0.5);
        vec3 m = abs(vM);
        vec2 u = vec2(m.x > m.z ? vL.z : vL.x, vL.y); // 벽을 따라 잰 자리
        if (m.y > 0.8) u = vL.xz;
        vec4 g = texture2D(uNoise, u / 3.1 + vR * 7.0), k = texture2D(uNoise, u / 11.0 + vR * 3.0);
        vec3 a = vec3(0.3);
        float gloss = 0.0, lit = 0.0, thin = 0.0;

        if (p == 0) {
          int t = uKind == 0 ? int(pick(5.3) * 4.0) : uKind == 1 ? 4 : uKind == 4 ? 5 : 6;
          if (t == 0) {
            // 회벽에 드러난 나무 뼈대
            a = mix(vec3(0.66, 0.60, 0.48), vec3(0.72, 0.69, 0.62), pick(3.1)) * (0.84 + 0.28 * g.a);
            float beam = max(max(ln(u.y - 0.08, 1.66, 0.10), ln(u.x + 0.4, 1.6, 0.085)), ln(u.x + u.y * 0.92, 3.2, 0.09) * step(u.y, 3.3));
            a = mix(a, vec3(0.105, 0.062, 0.036) * (0.7 + 0.6 * g.r), beam);
          } else if (t == 1) {
            // 칠한 널벽
            float w = pick(9.7);
            a = w < 0.25 ? vec3(0.62, 0.60, 0.54) : w < 0.5 ? vec3(0.24, 0.35, 0.42) : w < 0.75 ? vec3(0.52, 0.36, 0.13) : vec3(0.40, 0.115, 0.075);
            a *= (0.80 + 0.34 * texture2D(uNoise, vec2(u.x / 9.0, floor(u.y / 0.27) * 0.137)).a) * (0.86 + 0.18 * fract(u.y / 0.27));
            a *= 1.0 - 0.55 * ln(u.y, 0.27, 0.018);
          } else if (t == 2) a = brick(u, vec2(0.48, 0.2), vec3(0.33, 0.125, 0.075), vec3(0.46, 0.20, 0.115), vec3(0.42, 0.38, 0.33)) * (0.85 + 0.3 * k.r);
          else if (t == 3) a = brick(u + (k.rg - 0.5) * 0.5, vec2(0.85, 0.42), vec3(0.25, 0.235, 0.215), vec3(0.41, 0.375, 0.32), vec3(0.17, 0.155, 0.14)) * (0.75 + 0.5 * g.a);
          else if (t == 4) a = mix(vec3(0.70, 0.68, 0.62) * (0.86 + 0.26 * g.a), brick(u, vec2(1.1, 0.55), vec3(0.36, 0.34, 0.31), vec3(0.46, 0.43, 0.38), vec3(0.25, 0.235, 0.21)), step(vL.z, 8.4) * 0.0 + step(vL.y, 1.6));
          else if (t == 5) {
            // 붉은 헛간: 세로 널과 흰 모서리
            a = mix(vec3(0.34, 0.052, 0.036), vec3(0.27, 0.135, 0.075), step(0.7, vR)) * (0.72 + 0.5 * texture2D(uNoise, vec2(floor(u.x / 0.34) * 0.173, u.y / 9.0)).a);
            a *= 1.0 - 0.6 * ln(u.x, 0.34, 0.02);
            float trim = m.z > 0.5 ? smoothstep(4.78, 4.82, abs(vL.x)) : smoothstep(7.78, 7.82, abs(vL.z));
            a = mix(a, vec3(0.66, 0.63, 0.57), trim * step(vL.y, 4.0));
          } else a = brick(vec2(atan(vL.z, vL.x) * 4.0, vL.y), vec2(0.8, 0.36), vec3(0.42, 0.30, 0.22), vec3(0.55, 0.43, 0.32), vec3(0.50, 0.46, 0.40));
          if (uKind == 0 && t != 3) a = mix(brick(u + (k.rg - 0.5) * 0.3, vec2(0.7, 0.34), vec3(0.22, 0.21, 0.20), vec3(0.36, 0.34, 0.31), vec3(0.15)), a, step(0.72, vL.y)); // 돌 기단
          a *= 1.0 - 0.32 * smoothstep(0.45, 0.8, k.b) * smoothstep(3.6, 0.5, vL.y); // 비에 젖은 얼룩
          a *= mix(0.72, 1.0, smoothstep(0.0, 1.3, vL.y));
        } else if (p == 1) a = brick(u, vec2(0.42, 0.18), vec3(0.24, 0.105, 0.07), vec3(0.36, 0.17, 0.11), vec3(0.33, 0.30, 0.27));
        else if (p == 2) {
          // 지붕: 겹쳐 얹은 기와(헛간은 골함석)
          float c = m.x > m.z ? vL.z : vL.x, r = (m.x > m.z ? abs(vL.x) : abs(vL.z)) * 0.45 + vL.y * 0.9;
          if (uKind == 4) {
            a = mix(vec3(0.26, 0.27, 0.285), vec3(0.32, 0.17, 0.09), smoothstep(0.5, 0.75, k.r) * 0.6) * (0.85 + 0.3 * (0.5 + 0.5 * sin(c * 14.0)) * (1.0 - smoothstep(0.1, 0.4, fwidth(c))));
            gloss = 0.25;
          } else {
            vec3 t0 = uKind == 1 ? vec3(0.105, 0.115, 0.135) : vR < 0.35 ? vec3(0.37, 0.115, 0.06) : vR < 0.7 ? vec3(0.135, 0.13, 0.14) : vec3(0.29, 0.165, 0.085);
            float row = floor(r / 0.36), x = c + mod(row, 2.0) * 0.19;
            float seen = 1.0 - smoothstep(0.3, 0.8, fwidth(r) / 0.36);
            float h = hash12(vec2(row + 9.0, floor(x / 0.38)));
            a = t0 * mix(1.0, 0.68 + 0.64 * h, seen) * mix(1.0, 0.72 + 0.46 * fract(-r / 0.36), seen);
            a *= 1.0 - 0.45 * ln(x, 0.38, 0.022);
            a = mix(a, vec3(0.085, 0.105, 0.035), smoothstep(0.55, 0.75, k.g) * 0.55);
          }
        } else if (p == 3) {
          // 창: 흰 틀과 창살, 하늘이 비치는 유리
          vec2 q = abs(vU);
          float fw = fwidth(vU.x) + 0.02;
          float frame = max(smoothstep(0.80 - fw, 0.80 + fw, max(q.x, q.y)), max(1.0 - smoothstep(0.05, 0.05 + fw, q.x), 1.0 - smoothstep(0.045, 0.045 + fw, abs(vU.y - 0.15))));
          vec3 R = reflect(-V, N);
          a = mix(vec3(0.03, 0.04, 0.05), vec3(0.62, 0.60, 0.55) * (0.9 + 0.2 * g.a), frame);
          gloss = 1.0 - frame;
          float curtain = 0.55 + 0.45 * smoothstep(0.2, 0.7, q.x);
          lit = mix(1.0, 0.10, frame) * (0.40 + 0.60 * step(0.12, fract(vR * 17.0))) * curtain * (0.8 + 0.3 * vU.y);
        } else if (p == 5) {
          // 돛: 이어 붙인 천과 솔기
          a = vec3(0.80, 0.76, 0.67) * (0.90 + 0.18 * g.a + 0.12 * (k.r - 0.5));
          float band = step(abs(vL.y - 5.1), 0.34) + step(abs(vL.y - 4.3), 0.13);
          vec3 dye = pick(7.0) < 0.35 ? vec3(0.52, 0.09, 0.06) : pick(7.0) < 0.65 ? vec3(0.07, 0.17, 0.33) : a;
          a = mix(a, dye, band * 0.9);
          if (pick(11.0) < 0.22) a = mix(vec3(0.42, 0.15, 0.075), vec3(0.50, 0.21, 0.11), g.a);
          a *= 1.0 - 0.30 * max(ln(vL.y + vL.z * 0.18, 0.86, 0.016), ln(vL.y * 0.16 + vL.z, 1.7, 0.012));
          thin = 1.0;
        } else if (p == 6) {
          if (uKind == 2 && m.y < 0.75 && abs(vL.x) > 0.02 && vL.y < 1.25 && vL.y < 1.1 + 0.2) {
            // 칠한 선체와 널 이음, 물에 잠기는 아래쪽
            float w = pick(4.1);
            vec3 paint = w < 0.35 ? vec3(0.62, 0.60, 0.55) : w < 0.6 ? vec3(0.055, 0.13, 0.25) : w < 0.8 ? vec3(0.40, 0.07, 0.05) : vec3(0.31, 0.165, 0.075);
            paint *= (0.86 + 0.26 * texture2D(uNoise, vec2(vL.z / 7.0, floor(vL.y / 0.17) * 0.21)).a) * (1.0 - 0.42 * ln(vL.y, 0.17, 0.012));
            a = mix(vec3(0.20, 0.065, 0.045) * (0.7 + 0.6 * g.a), paint, smoothstep(0.17, 0.20, vL.y));
            a = mix(a, vec3(0.68), step(abs(vL.y - 0.25), 0.035));
            gloss = 0.12;
          } else {
            // 결이 보이는 나무(갑판은 길게 깐 널)
            float along = uKind == 2 ? vL.x : u.x;
            a = mix(vec3(0.20, 0.115, 0.060), vec3(0.36, 0.225, 0.125), texture2D(uNoise, vec2(floor(along / 0.15) * 0.19, (uKind == 2 ? vL.z : vL.y) / 5.0)).a);
            a *= 1.0 - 0.55 * ln(along, 0.15, 0.011) * step(0.5, m.y);
          }
        } else if (p == 7) {
          // 문: 널과 테두리, 헛간 문은 흰 X
          vec2 q = abs(vU);
          float fw = fwidth(vU.x) + 0.01;
          float rim = smoothstep(0.86 - fw, 0.86 + fw, max(q.x, q.y));
          if (uKind == 4) { rim = max(rim, 1.0 - smoothstep(0.10, 0.10 + fw * 1.5, min(abs(vU.x - vU.y), abs(vU.x + vU.y)))); a = mix(vec3(0.30, 0.048, 0.034) * (0.8 + 0.4 * g.a), vec3(0.66, 0.63, 0.57), rim); }
          else {
            vec3 d = pick(6.1) < 0.4 ? vec3(0.10, 0.20, 0.16) : pick(6.1) < 0.7 ? vec3(0.30, 0.10, 0.055) : vec3(0.09, 0.14, 0.25);
            a = mix(d * (0.75 + 0.5 * g.a) * (1.0 - 0.5 * ln(vU.x, 0.4, 0.03)), d * 0.55, rim);
          }
        } else if (p == 8) {
          vec3 d = pick(8.3) < 0.35 ? vec3(0.075, 0.18, 0.14) : pick(8.3) < 0.65 ? vec3(0.10, 0.17, 0.29) : vec3(0.32, 0.085, 0.055);
          a = d * (0.72 + 0.45 * fract(vU.y * 5.0));
        } else if (p == 9) a = uKind == 7 ? vec3(0.78, 0.79, 0.80) : mix(vec3(0.60, 0.55, 0.45), vec3(0.17, 0.105, 0.06), max(ln(length(vL.xy - vec2(0.0, 15.0)), 0.75, 0.05), step(vU.x * 0.0 + abs(vU.y), 0.0)));
        else if (p == 10) {
          a = uKind == 5 ? mix(vec3(0.42, 0.44, 0.46), vec3(0.50, 0.47, 0.42), vR) * (0.86 + 0.22 * g.a) * (1.0 - 0.45 * ln(vL.y, 0.8, 0.035)) * (1.0 - 0.3 * smoothstep(0.5, 0.8, texture2D(uNoise, vec2(atan(vL.z, vL.x) * 0.8, vL.y / 30.0)).g)) : vec3(0.045, 0.05, 0.055);
          gloss = 0.35;
        } else if (p == 11) a = vec3(0.70, 0.68, 0.63) * (0.88 + 0.2 * g.a);
        else if (p == 12) {
          if (uKind == 8) {
            // 짚단: 옆은 결, 마구리는 돌돌 말린 소용돌이
            float e = m.z > 0.5 ? length(vU) * 7.0 + atan(vU.y, vU.x) / 6.2832 : vL.z * 9.0;
            a = mix(vec3(0.36, 0.255, 0.095), vec3(0.62, 0.48, 0.215), g.a * 0.6 + 0.4 * fract(e)) * (0.85 + 0.3 * k.a);
          } else a = mix(vec3(0.20, 0.165, 0.125), vec3(0.32, 0.27, 0.205), hash12(vec2(floor(vL.y / 0.32), floor(atan(vL.z, vL.x) * 9.0 + mod(floor(vL.y / 0.32), 2.0) * 0.5)))) * (0.8 + 0.3 * fract(vL.y / 0.32)); // 풍차 몸통: 나무 너와
        }

        // ── 랜드마크 재료 ──
        float wide = m.x > m.z ? vL.z : vL.x;
        vec3 extra = vec3(0.0);
        if (p == 20) { // 기와지붕: 골과 줄, 회색 기와
          float f = fwidth(wide / 0.62), s0 = 1.0 - smoothstep(0.25, 0.7, f);
          a = vec3(0.115, 0.122, 0.130) * (0.75 + 0.5 * g.a) * mix(1.0, 0.55 + 0.75 * (0.5 + 0.5 * cos(wide / 0.62 * 6.2832)), s0);
          a *= 1.0 - 0.25 * ln(vL.y, 0.42, 0.03);
        } else if (p == 21) a = vec3(0.30, 0.075, 0.045) * (0.8 + 0.4 * g.a);
        else if (p == 22) { // 단청
          float q = fract(wide / 1.6), r = fract(wide / 0.8);
          a = mix(vec3(0.055, 0.27, 0.19), vec3(0.10, 0.17, 0.42), step(0.55, q));
          a = mix(a, vec3(0.60, 0.17, 0.08), step(abs(r - 0.5), 0.12)); a = mix(a, vec3(0.66, 0.58, 0.36), step(abs(r - 0.5), 0.045));
          a = mix(a, vec3(0.13, 0.22, 0.17), smoothstep(0.1, 0.6, fwidth(wide)));
        } else if (p == 23) a = mix(vec3(0.50, 0.49, 0.46), vec3(0.62, 0.61, 0.58), g.a) * (1.0 - 0.22 * max(ln(u.y, 1.1, 0.03), ln(u.x, 1.7, 0.03)));
        else if (p == 24) { a = mix(vec3(0.15, 0.115, 0.06), vec3(0.115, 0.165, 0.125), smoothstep(0.35, 0.95, k.r) * 0.8) * (0.8 + 0.4 * g.a); gloss = 0.6; } // 청동
        else if (p == 25) a = mix(vec3(0.34, 0.26, 0.14), vec3(0.52, 0.42, 0.25), texture2D(uNoise, vec2(wide / 1.2, vL.y / 6.0)).a) * (0.85 + 0.2 * k.a); // 초가
        else if (p == 26 || p == 28 || p == 36) {
          // 유리벽 · 벽돌 · 크림색 벽
          vec2 c2 = p == 26 ? vec2(u.x / 2.6, u.y / 3.1) : vec2(u.x / 3.2, u.y / 3.4);
          vec2 f = abs(fract(c2) - 0.5), fw = fwidth(c2) + 0.01;
          float s0 = 1.0 - smoothstep(0.35, 0.9, max(fw.x, fw.y)), id = hash12(floor(c2) + floor(vR * 50.0 + 0.25));
          float w = p == 26 ? (1.0 - smoothstep(0.45, 0.45 + fw.x, f.x)) * (1.0 - smoothstep(0.44, 0.44 + fw.y, f.y)) : (1.0 - smoothstep(0.17, 0.17 + fw.x, f.x)) * (1.0 - smoothstep(0.24, 0.24 + fw.y, f.y));
          if (p == 28) w = 0.0;
          w = mix(p == 26 ? 0.8 : p == 36 ? 0.15 : 0.0, w, s0);
          a = p == 26 ? vec3(0.40, 0.42, 0.44) : p == 36 ? vec3(0.70, 0.66, 0.58) * (0.88 + 0.2 * g.a) : brick(u, vec2(0.5, 0.2), vec3(0.34, 0.12, 0.075), vec3(0.45, 0.19, 0.12), vec3(0.42, 0.37, 0.33)) * (0.85 + 0.3 * k.r);
          if (m.y < 0.6) {
            a = mix(a, vec3(0.035, 0.075, 0.10) * (0.8 + 0.5 * id), w); gloss = w;
            extra = mix(vec3(1.8, 1.15, 0.55), vec3(1.2, 1.3, 1.35), step(0.6, fract(id * 41.0))) * w * uLamp * mix(0.34, 0.12 + step(id, 0.42) * 0.62, s0) * 0.9;
          }
        } else if (p == 27) { a = vec3(0.68, 0.69, 0.70) * (0.92 + 0.12 * g.a) * (0.94 + 0.12 * hash12(floor(vec2(u.x / 3.2, u.y / 1.6)))) * (1.0 - 0.34 * max(ln(u.y, 1.6, 0.035), ln(u.x, 3.2, 0.035))); gloss = 0.12; } // 금속판 이음매
        else if (p == 29) a = (vR < 0.55 ? vec3(0.06, 0.17, 0.42) : vec3(0.46, 0.17, 0.09)) * (0.8 + 0.35 * g.a);
        else if (p == 30) { float h = hash12(floor(vL.xy / 5.0) + 3.0); a = 0.18 + 0.42 * (0.5 + 0.5 * cos(6.2832 * (h + vec3(0.0, 0.33, 0.67)))); extra = a * uLamp * 2.2; }
        else if (p == 31) a = vec3(0.40, 0.39, 0.37) * (0.8 + 0.4 * k.a);
        else if (p == 32) { // 태극기
          float r = length(vU * vec2(1.5, 1.0)); vec2 q = vU * vec2(1.5, 1.0);
          float wv = q.y - 0.17 * sin(q.x * 6.2832);
          a = mix(vec3(0.72), wv > 0.0 ? vec3(0.55, 0.03, 0.05) : vec3(0.02, 0.09, 0.36), step(r, 0.52));
          a = mix(a, vec3(0.03), step(0.86, r) * step(r, 1.18) * step(0.35, abs(q.x)) * step(0.4, abs(q.y)) * step(0.4, fract(r * 9.0)));
        } else if (p == 33) { a = vec3(0.66, 0.63, 0.55) * (0.86 + 0.2 * g.a); a = mix(a, vec3(0.16, 0.085, 0.045), max(ln(u.x, 2.4, 0.13), ln(u.y - 0.1, 2.3, 0.12))); extra = vec3(0.9, 0.5, 0.2) * uLamp * 0.10; }
        else if (p == 34) { a = vec3(0.45, 0.04, 0.03); extra = vec3(3.5, 0.2, 0.08) * uLamp; }
        else if (p == 38) { a = vec3(0.68, 0.69, 0.70); extra = vec3(0.55, 0.85, 1.35) * uLamp * 0.9; }
        else if (p == 39) { a = vec3(0.42, 0.42, 0.41) * (0.8 + 0.4 * k.a); extra = vec3(0.35, 0.50, 0.85) * uLamp * (0.25 + 0.75 * exp(-max(vL.y, 0.0) / 26.0)); }
        if (uKind == 10 && (p == 9 || p == 27)) { float t = length(vL.xy - vec2(0.0, 34.0)); a = vec3(0.66, 0.67, 0.69); extra = (0.5 + 0.5 * cos(6.2832 * (t / 30.0 - uTime * 0.12 + vec3(0.0, 0.33, 0.67)))) * uLamp * (p == 9 ? 2.2 : 0.5); }

        // 설산에서는 지붕과 턱마다 눈이 쌓인다
        if (uTheme == 3 && p != 3 && p != 5 && p != 4 && uKind != 7) a = mix(a, vec3(0.82, 0.87, 0.95), smoothstep(0.30, 0.55, N.y + (k.r - 0.5) * 0.25) * (p == 2 ? 0.96 : 0.8));

        float raw = dot(N, uLightDir);
        float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * (p == 5 ? 0.6 : 0.15), N);
        float ndl = max(raw, 0.0);
        vec3 light = uLightCol * ndl * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) + lampLight(vP, N) * 1.5;
        if (thin > 0.0) light += uLightCol * vec3(1.0, 0.9, 0.72) * 0.35 * sh * max(dot(-V, uLightDir) * 0.5 + 0.5, 0.0);
        vec3 c = a * light;
        if (gloss > 0.0) {
          vec3 R = reflect(-V, N);
          float fr = 0.05 + 0.75 * pow(1.0 - max(dot(N, V), 0.0), 3.0);
          c += skyBase(vec3(R.x, abs(R.y) + 0.02, R.z)) * fr * gloss * 0.8;
        }
        c += extra;
        if (p == 3) c += vec3(2.4, 1.15, 0.33) * uLamp * lit;
        if (p == 4) c = mix(vec3(0.55, 0.52, 0.46) * light, vec3(5.5, 3.0, 1.05), uLamp);
        gl_FragColor = vec4(applyFog(c, vP), 1.0);
      }`}))}var Sf=new Y({transparent:!0,depthWrite:!1,blending:2,uniforms:{...Q,uPx:{value:800}},vertexShader:`
    attribute float aI; uniform float uPx, uLamp, uTime; varying float vI;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      float d = -mv.z;
      gl_PointSize = clamp((6.0 + 9.0 * aI) * uPx / max(d, 1.0), 3.0, 110.0);
      float ph = position.x * 0.7 + position.z;
      vI = uLamp * (0.35 + 0.65 * aI) * (0.88 + 0.12 * sin(uTime * 1.3 + ph)) * mix(0.30, 1.0, smoothstep(60.0, 700.0, d)) * (1.0 - smoothstep(5000.0, 9000.0, d));
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    varying float vI;
    void main() {
      float r = length(gl_PointCoord - 0.5) * 2.0;
      float a = exp(-r * r * 9.0) * 1.7 + exp(-r * r * 2.6) * 0.16;
      gl_FragColor = vec4(vec3(1.0, 0.55, 0.20) * a * vI * step(r, 1.0), 1.0);
    }`});function Cf(e,t){let n=e.length/4,r=new Float32Array(n*3),i=new Float32Array(n);for(let t=0;t<n;t++)r.set(e.subarray(t*4,t*4+3),t*3),i[t]=e[t*4+3];let a=new lr;a.setAttribute(`position`,new J(r,3)),a.setAttribute(`aI`,new J(i,1)),a.boundingSphere=t;let o=new fi(a,Sf);return o.renderOrder=8,o}var wf=class{jobs;radius;group=new cn;version=0;kit={houses:[ff(),xf(0)],church:[pf(),xf(1)],boats:[mf(),xf(2)],posts:[hf(),xf(3)],barns:[gf(),xf(4)],silos:[_f(),xf(5)],mills:[vf(),xf(6,.55,15)],turbines:[yf(),xf(7,.9,62)],bales:[bf(),xf(8)]};cells=new Map;constructor(e,t){this.jobs=e,this.radius=t}setPixelScale(e){Sf.uniforms.uPx.value=e}lamps(e){for(let t of this.cells.values()){let n=t.data?.lamps;if(n)for(let r=0;r<n.length;r+=4)e.push(n[r]+t.x,n[r+1],n[r+2]+t.z,n[r+3])}}update(e){let t=Math.ceil(this.radius/Gd),n=Math.floor(e.x/Gd),r=Math.floor(e.z/Gd);for(let e=-t;e<=t;e++)for(let i=-t;i<=t;i++){let t=n+i+`,`+(r+e);if(this.cells.has(t))continue;let a={x:(n+i)*Gd,z:(r+e)*Gd,near:[],tall:[],glow:null,data:null};this.cells.set(t,a),this.jobs.add({k:`village`,x:n+i,z:r+e},900+Math.hypot(i,e)*Gd,e=>{e&&this.cells.get(t)===a&&this.fill(a,e)})}for(let[t,n]of this.cells){let r=Math.hypot(n.x+Gd/2-e.x,n.z+Gd/2-e.z);for(let e of n.near)e.visible=r<3600;n.glow&&(n.glow.visible=Q.uLamp.value>.01),r>this.radius*1.6&&this.drop(t,n)}}drop(e,t){for(let e of[...t.near,...t.tall,t.glow])e&&(this.group.remove(e),e.geometry.dispose());this.cells.delete(e),this.version++}clear(){for(let[e,t]of this.cells)this.drop(e,t)}fill(e,t){e.data=t,this.version++;let n=t=>{t.position.set(e.x,0,e.z),t.updateMatrixWorld(),this.group.add(t)};for(let r of Kd){if(!t[r].length)continue;let i=new Lr(cf(this.kit[r][0],t[r],Tf(t[r],6,r===`turbines`?100:32)),this.kit[r][1]);(r===`turbines`||r===`mills`?e.tall:e.near).push(i),n(i)}t.lamps.length&&(e.glow=Cf(t.lamps,Tf(t.lamps,4,20)),n(e.glow))}};function Tf(e,t,n){let r=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let n=0;n<e.length;n+=t)for(let t=0;t<3;t++)r[t]=Math.min(r[t],e[n+t]),i[t]=Math.max(i[t],e[n+t]);return new tr(new W((r[0]+i[0])/2,(r[1]+i[1])/2,(r[2]+i[2])/2),Math.hypot(i[0]-r[0],i[1]-r[1],i[2]-r[2])/2+n)}var Ef=class{pos=[];nor=[];tag=[];blob(e,t,n,r=8){let i=(e,t)=>{let n=e/r*Math.PI*2,i=t/5*Math.PI-Math.PI/2;return[Math.cos(n)*Math.cos(i),Math.sin(i),Math.sin(n)*Math.cos(i)]};for(let a=0;a<r;a++)for(let r=0;r<5;r++){let o=[i(a,r),i(a+1,r),i(a+1,r+1),i(a,r+1)];for(let r of[0,2,1,0,3,2]){let i=o[r];this.pos.push(e[0]+i[0]*t[0],e[1]+i[1]*t[1],e[2]+i[2]*t[2]);let a=Math.hypot(i[0]/t[0],i[1]/t[1],i[2]/t[2])||1;this.nor.push(i[0]/t[0]/a,i[1]/t[1]/a,i[2]/t[2]/a),this.tag.push(n)}}return this}limb(e,t,n,r,i){let a=Math.abs(t[1]-e[1])>Math.abs(t[2]-e[2]),o=(e,t,n)=>{let r=n/5*Math.PI*2,i=Math.cos(r)*t,o=Math.sin(r)*t;return a?[e[0]+i,e[1],e[2]+o]:[e[0]+i,e[1]+o,e[2]]};for(let s=0;s<5;s++){let c=[o(e,n,s),o(e,n,s+1),o(t,r,s+1),o(t,r,s)];for(let e of[0,1,2,0,2,3]){let t=(s+ +(e===1||e===2))/5*Math.PI*2;this.pos.push(...c[e]),this.nor.push(Math.cos(t),a?0:Math.sin(t),a?Math.sin(t):0),this.tag.push(i)}}return this}legs(e,t,n,r,i){for(let a of[-e,e])for(let e of[t,n])this.limb([a,r,e],[a,0,e],i,i*.6,2);return this}done(){let e=new lr;return e.setAttribute(`position`,new J(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new J(new Float32Array(this.nor),3)),e.setAttribute(`aTone`,new J(new Float32Array(this.tag),1)),e}},Df={sheep:[.78,.42,.9],cow:[1.2,.8,.95],horse:[1.25,.72,1.35],deer:[.95,.42,1.25],rabbit:[.2,.1,.35]},Of={sheep:()=>new Ef().legs(.17,-.34,.32,.5,.06).blob([0,.68,0],[.36,.33,.6],0,10).blob([0,.92,.66],[.14,.16,.22],1).blob([0,.96,.5],[.2,.2,.2],0).blob([.17,.98,.6],[.09,.04,.05],1,5).blob([-.17,.98,.6],[.09,.04,.05],1,5).done(),cow:()=>new Ef().legs(.28,-.72,.66,.8,.1).blob([0,1.05,0],[.42,.42,1.08],0,10).blob([0,1.12,.7],[.36,.4,.44],0).limb([0,1.22,.8],[0,1.42,1.28],.24,.17,1).blob([0,1.42,1.45],[.18,.2,.32],1).blob([0,1.34,1.7],[.13,.12,.13],3,6).blob([.27,1.5,1.3],[.14,.05,.07],1,5).blob([-.27,1.5,1.3],[.14,.05,.07],1,5).limb([.12,1.58,1.32],[.22,1.76,1.36],.035,.01,3).limb([-.12,1.58,1.32],[-.22,1.76,1.36],.035,.01,3).limb([0,1.3,-1.06],[0,.6,-1.16],.03,.05,2).done(),horse:()=>new Ef().legs(.2,-.66,.6,.98,.085).blob([0,1.18,0],[.32,.36,.95],0,10).limb([0,1.28,.7],[0,1.95,1.16],.23,.13,1).blob([0,1.95,1.34],[.12,.15,.34],1).limb([0,1.5,.66],[0,2.1,1.04],.07,.07,3).blob([.07,2.14,1.14],[.03,.1,.03],1,5).blob([-.07,2.14,1.14],[.03,.1,.03],1,5).limb([0,1.36,-.92],[0,.6,-1.14],.07,.1,3).done(),deer:()=>new Ef().legs(.13,-.42,.38,.75,.05).blob([0,.88,0],[.21,.23,.62],0,9).limb([0,.98,.45],[0,1.4,.74],.13,.075,1).blob([0,1.42,.86],[.08,.095,.2],1).blob([.12,1.5,.74],[.1,.045,.04],1,5).blob([-.12,1.5,.74],[.1,.045,.04],1,5).limb([.05,1.5,.76],[.2,1.86,.66],.02,.01,3).limb([-.05,1.5,.76],[-.2,1.86,.66],.02,.01,3).limb([.14,1.7,.7],[.1,1.88,.84],.014,.006,3).limb([-.14,1.7,.7],[-.1,1.88,.84],.014,.006,3).done(),rabbit:()=>new Ef().blob([0,.17,0],[.12,.15,.2],0).blob([0,.3,.18],[.075,.085,.1],1).blob([.035,.46,.12],[.025,.12,.03],1,5).blob([-.035,.46,.12],[.025,.12,.03],1,5).blob([0,.17,-.2],[.05,.05,.05],3,5).blob([.08,.05,.1],[.03,.05,.07],2,5).blob([-.08,.05,.1],[.03,.05,.07],2,5).done()};function kf(e,t){let n=qd.indexOf(e);return Eu(new Y({uniforms:{...Q},vertexShader:`
      attribute vec4 iPos; attribute vec2 iVar; attribute float aTone;
      uniform float uTime; uniform vec3 uEye;
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec2 vK;
      void main() {
        vec3 p = position, n = normal;
        float seed = iVar.y;
        ${e===`cow`||e===`horse`||e===`deer`||e===`sheep`?`
        if (aTone == 1.0 || (aTone == 3.0 && p.z > 0.2)) {
          float q = sin(uTime * 0.22 + seed * 40.0);
          float a = ${Df[e][2].toFixed(2)} * smoothstep(-0.35, 0.25, q) + 0.05 * sin(uTime * 2.1 + seed * 9.0) * step(0.0, q);
          float c = cos(a), s = sin(a);
          vec2 d = p.yz - vec2(${Df[e][0].toFixed(2)}, ${Df[e][1].toFixed(2)});
          p.yz = vec2(${Df[e][0].toFixed(2)}, ${Df[e][1].toFixed(2)}) + vec2(c * d.x - s * d.y, s * d.x + c * d.y);
          n.yz = vec2(c * n.y - s * n.z, s * n.y + c * n.z);
        }`:`
        // 깡충깡충: 몇 번 뛰고 한참 쉰다
        float go = step(0.55, sin(uTime * 0.5 + seed * 40.0)), hop = abs(sin(uTime * 5.5 + seed * 7.0));
        p.y += hop * 0.22 * go; p.z += hop * 0.10 * go;`}
        float c = cos(iPos.w), s = sin(iPos.w);
        mat3 rot = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
        vL = position; vK = vec2(aTone, seed);
        vP = (modelMatrix * vec4(iPos.xyz + rot * p * iVar.x * ${e===`rabbit`?`2.1`:`1.3`} * (1.0 - smoothstep(${(t*.65).toFixed(1)}, ${t.toFixed(1)}, distance((modelMatrix * vec4(iPos.xyz, 1.0)).xz, uEye.xz))), 1.0)).xyz;
        vN = rot * n;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:su+`
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec2 vK;
      void main() {
        const int K = ${n};
        vec3 N = normalize(vN);
        vec4 n = texture2D(uNoise, vL.zy / 2.6 + vL.x * 0.21 + vK.y * 7.0), f = texture2D(uNoise, vL.zy * 1.3 + vL.x);
        float s = vK.y, part = vK.x;
        vec3 a;
        if (K == 0) { a = mix(vec3(0.62, 0.58, 0.49), vec3(0.76, 0.73, 0.65), f.a); if (part > 0.5) a = s < 0.6 ? vec3(0.045, 0.040, 0.038) : vec3(0.52, 0.46, 0.38); N = normalize(N + (f.rgb - 0.5) * 1.3 * step(part, 0.5)); }
        else if (K == 1) {
          if (uTheme == 4 ? s < 0.8 : s < 0.3) a = mix(vec3(0.36, 0.165, 0.060), vec3(0.45, 0.225, 0.085), n.a); // 누런 한우
          else a = mix(vec3(0.72, 0.70, 0.66), vec3(0.030, 0.028, 0.028), smoothstep(0.50, 0.54, n.r)); // 얼룩소
          if (part > 2.5) a = vL.y > 1.5 ? vec3(0.45, 0.40, 0.31) : vec3(0.40, 0.25, 0.20);
        }
        else if (K == 2) { a = s < 0.45 ? vec3(0.25, 0.105, 0.045) : s < 0.75 ? vec3(0.10, 0.060, 0.038) : vec3(0.52, 0.48, 0.42); if (part > 2.5) a *= 0.35; if (part > 1.5 && part < 2.5) a *= mix(0.45, 1.0, smoothstep(0.1, 0.7, vL.y)); }
        else if (K == 3) { a = mix(vec3(0.30, 0.165, 0.075), vec3(0.37, 0.215, 0.105), n.a); a = mix(a, vec3(0.62, 0.55, 0.45), max(step(vL.y, 0.76) * step(part, 0.5), step(0.70, f.r) * step(part, 0.5) * 0.7)); if (part > 2.5) a = vec3(0.24, 0.18, 0.12); }
        else { a = s < 0.4 ? vec3(0.30, 0.235, 0.165) : s < 0.7 ? vec3(0.70, 0.68, 0.64) : vec3(0.20, 0.17, 0.145); a *= 0.8 + 0.4 * f.a; if (part > 2.5) a = vec3(0.75); }
        a *= 0.80 + 0.35 * smoothstep(-0.8, 0.8, N.y);
        vec3 V = normalize(cameraPosition - vP);
        float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * 0.15, N);
        vec3 light = uLightCol * sh * (max(dot(N, uLightDir), 0.0) + 0.25 * pow(1.0 - max(dot(N, V), 0.0), 3.0)) + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) + lampLight(vP, N);
        gl_FragColor = vec4(applyFog(a * light, vP), 1.0);
      }`}))}var Af=class{jobs;radius;group=new cn;kit;cells=new Map;constructor(e,t){this.jobs=e,this.radius=t,this.kit=qd.map(e=>({h:e,geo:Of[e](),mat:kf(e,t-181.76)}))}update(e){let t=Math.ceil(this.radius/256),n=Math.floor(e.x/256),r=Math.floor(e.z/256);if(e.y<420)for(let e=-t;e<=t;e++)for(let i=-t;i<=t;i++){let t=n+i+`,`+(r+e),a=Math.hypot(i,e)*256;if(a>this.radius||this.cells.has(t))continue;let o={x:(n+i)*256,z:(r+e)*256,m:[]};this.cells.set(t,o),this.jobs.add({k:`animals`,x:n+i,z:r+e},1200+a,e=>{if(this.cells.get(t)===o){for(let{h:t,geo:n,mat:r}of this.kit)if(e[t].length){let i=new Lr(cf(n,e[t],Tf(e[t],6,6)),r);i.position.set(o.x,0,o.z),i.updateMatrixWorld(),o.m.push(i),this.group.add(i)}}})}for(let[t,n]of this.cells){let r=Math.hypot(n.x+128-e.x,n.z+128-e.z);for(let t of n.m)t.visible=r<this.radius&&e.y<420;r>this.radius*1.6&&this.drop(t,n.m)}}drop(e,t){for(let e of t)this.group.remove(e),e.geometry.dispose();this.cells.delete(e)}clear(){for(let[e,t]of this.cells)this.drop(e,t.m)}};function jf(){let e=[],t=[],n=[],r=(r,i,a)=>{let o=r.length===4?[0,1,2,0,2,3]:[0,1,2];for(let s of o)e.push(r[s][0],r[s][1],r[s][2]),t.push(...i),n.push(a,r[s][3]??0)},i=-.5,a=.5;r([[i,0,a],[a,0,a],[a,1,a],[i,1,a]],[0,0,1],0),r([[a,0,i],[i,0,i],[i,1,i],[a,1,i]],[0,0,-1],0),r([[a,0,a],[a,0,i],[a,1,i],[a,1,a]],[1,0,0],0),r([[i,0,i],[i,0,a],[i,1,a],[i,1,i]],[-1,0,0],0),r([[a,1,a],[a,1,i],[a,1,0,1]],[1,0,0],0),r([[i,1,i],[i,1,a],[i,1,0,1]],[-1,0,0],0),r([[i,1,a],[a,1,a],[a,1,0,1],[i,1,0,1]],[0,1,1],1),r([[a,1,i],[i,1,i],[i,1,0,1],[a,1,0,1]],[0,1,-1],1);let o=.3;for(let[e,t]of[[-.34,-.08000000000000002],[.34-.26,.34]])r([[e,0,o],[t,0,o],[t,1,o],[e,1,o]],[0,0,1],2),r([[t,0,-.3],[e,0,-.3],[e,1,-.3],[t,1,-.3]],[0,0,-1],2),r([[t,0,o],[t,0,-.3],[t,1,-.3],[t,1,o]],[1,0,0],2),r([[e,0,-.3],[e,0,o],[e,1,o],[e,1,-.3]],[-1,0,0],2),r([[e,1,o],[t,1,o],[t,1,-.3],[e,1,-.3]],[0,1,0],2);let s=new lr;return s.setAttribute(`position`,new J(new Float32Array(e),3)),s.setAttribute(`normal`,new J(new Float32Array(t),3)),s.setAttribute(`aTag`,new J(new Float32Array(n),2)),s}function Mf(e,t){return Eu(new Y({side:2,uniforms:{...Q},vertexShader:`
      attribute vec4 iA, iB; attribute vec2 iC, aTag; uniform vec3 uEye;
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vM; varying vec3 vS; varying vec3 vT;
      void main() {
        float w = iB.x, h = iB.y, d = iB.z, st = iB.w;
        vec3 p = position * vec3(w, h, d), n = normal;
        float raise = st == 5.0 ? 0.34 * d : st == 4.0 ? min(0.09 * d, 2.6) : st == 6.0 ? 0.30 * d : 0.0;
        if (aTag.y > 0.5) p.y += raise;
        if (aTag.x == 1.0) n = normalize(vec3(0.0, d * 0.5, normal.z * raise));
        if (aTag.x == 2.0) {
          bool on = h > 12.0 && st != 4.0 && st != 5.0 && st != 6.0;
          p = on ? vec3(position.x * w, h + position.y * (st == 2.0 ? 4.2 : 3.0), position.z * d * 0.62) : vec3(0.0, h * 0.5, 0.0);
        }
        if (st == 5.0 && aTag.x == 1.0) { p.xz *= 1.12; if (aTag.y < 0.5) p.y -= 0.25; }
        float c = cos(iA.w), s = sin(iA.w);
        mat3 rot = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
        vL = p; vM = aTag.x == 1.0 ? vec3(0.0, 1.0, 0.0) : normal; vS = vec3(w, h, d); vT = vec3(st, iC.x, aTag.x);
        // 멀리서 다가오면 땅에서 서서히 솟는다(칸째로 툭 나타나지 않게)
        float end = h > 19.0 || w > 90.0 ? ${t.toFixed(1)} : ${e.toFixed(1)}, away = length(vec3((modelMatrix * vec4(iA.xyz, 1.0)).xz - uEye.xz, max(0.0, uEye.y - 200.0)));
        p.y *= 1.0 - smoothstep(end * 0.8, end * (0.92 + 0.08 * iC.x), away);
        vP = (modelMatrix * vec4(iA.xyz + rot * p, 1.0)).xyz;
        vN = rot * n;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:su+`
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vM; varying vec3 vS; varying vec3 vT;
      float sq(float x, float a, float f) { return 1.0 - smoothstep(a, a + f, abs(x)); }
      // 아파트 옆벽의 동 번호
      float digit(vec2 p, int n) {
        if (p.x < 0.0 || p.x >= 1.0 || p.y < 0.0 || p.y >= 1.0) return 0.0;
        int r = 4 - int(p.y * 5.0), c = 2 - int(p.x * 3.0);
        int g = n == 0 ? 31599 : n == 1 ? 11415 : n == 2 ? 29671 : n == 3 ? 29647 : n == 4 ? 23497 : n == 5 ? 31183 : n == 6 ? 31215 : n == 7 ? 29257 : n == 8 ? 31727 : 31695;
        return float((g >> ((4 - r) * 3 + c)) & 1);
      }
      void main() {
        int st = int(vT.x + 0.5), part = int(vT.z + 0.5);
        float seed = vT.y;
        vec3 N = normalize(vN), V = cameraPosition - vP;
        float dist = length(V); V /= dist;
        if (dot(N, V) < 0.0) N = -N;
        bool side = abs(vM.x) > 0.5; // 짧은 옆면
        float u = side ? vL.z : vL.x, len = side ? vS.z : vS.x, y = vL.y, H = vS.y;
        vec4 g = texture2D(uNoise, vec2(u, y) / 13.0 + seed * 5.0);
        float r1 = fract(seed * 7.31 + 0.13), r2 = fract(seed * 23.7 + 0.41);
        vec3 a = vec3(0.4), glow = vec3(0.0);
        float gloss = 0.0;
        bool roof = part == 1;
        float fh = st == 2 ? 2.4 : 2.9, bay = st == 2 ? 3.4 : st == 7 ? 3.0 : 2.6;
        // 창 칸. 멀어지면 평균 색으로 녹인다
        float fl = y / fh, bx = (u + len * 0.5) / max(len / max(floor(len / bay + 0.5), 1.0), 0.1);
        vec2 cell = vec2(floor(bx), floor(fl)), f = vec2(fract(bx), fract(fl)) - 0.5;
        float fx = fwidth(bx) + 0.01, fy = fwidth(fl) + 0.01;
        float seen = 1.0 - smoothstep(0.35, 0.9, max(fx, fy));
        float id = hash12(cell + floor(seed * 127.0 + 0.5) * 1.7 + (side ? 31.0 : 0.0) + (vM.z < 0.0 || vM.x < 0.0 ? 57.0 : 0.0));
        float win = 0.0;
        if (roof) {
          a = st == 5 ? (r1 < 0.30 ? vec3(0.075, 0.20, 0.42) : r1 < 0.55 ? vec3(0.11, 0.115, 0.125) : r1 < 0.78 ? vec3(0.32, 0.105, 0.065) : vec3(0.10, 0.26, 0.19)) * (0.8 + 0.35 * (0.5 + 0.5 * cos(vL.x * 9.0)) * (1.0 - smoothstep(60.0, 200.0, dist)))
            : st == 4 ? (r1 < 0.36 ? vec3(0.07, 0.22, 0.46) : r1 < 0.78 ? vec3(0.46, 0.47, 0.47) : vec3(0.20, 0.32, 0.29)) * (0.86 + 0.14 * cos(vL.x * 2.2) * (1.0 - smoothstep(150.0, 500.0, dist)))
            : st == 6 ? vec3(0.62, 0.65, 0.65)
            : r2 < 0.42 ? vec3(0.085, 0.235, 0.115) : vec3(0.30, 0.295, 0.28); // 옥상 방수칠 초록
          a *= 0.82 + 0.36 * texture2D(uNoise, vL.xz / 23.0 + seed).a;
          if (st == 4 && H > 30.0) { a = vec3(0.56, 0.57, 0.58) * (0.9 + 0.2 * g.a); vec2 e = fract(vL.xz / vec2(17.0, 13.0)) - 0.5; a = mix(a, vec3(0.27, 0.29, 0.31), step(max(abs(e.x), abs(e.y)), 0.22) * 0.8); }
          if (st == 4 && H <= 30.0) {
            float px = fwidth(vL.x) + fwidth(vL.z) + 0.01;
            a *= 1.0 - 0.22 * smoothstep(0.5, 0.95, abs(fract(vL.x / 1.1) - 0.5) * 2.0) * (1.0 - smoothstep(0.3, 0.8, px));
            vec2 e = vec2(abs(fract(vL.x / 9.0) - 0.5) * 9.0, abs(vL.z) - vS.z * 0.26);
            a = mix(a, vec3(0.62, 0.68, 0.68), sq(e.x, 0.55, px) * sq(e.y, vS.z * 0.13, px) * 0.75); // 채광판
            vec2 v = vec2(abs(fract(vL.x / 9.0 + 0.5) - 0.5) * 9.0, vL.z);
            a = mix(a, vec3(0.70, 0.71, 0.70), 1.0 - smoothstep(0.55, 0.55 + px, length(v))); // 용마루 환기구
            float rust = texture2D(uNoise, vL.xz / 37.0 + seed * 9.0).r;
            a = mix(a, a * vec3(0.95, 0.66, 0.46), smoothstep(0.55, 0.78, rust) * 0.6);
          }
          if (st == 6) gloss = 0.3;
          if (st == 1 || st == 2 || st == 3 || st == 7) a = mix(a, vec3(0.45), step(min(vS.x * 0.5 - abs(vL.x), vS.z * 0.5 - abs(vL.z)), 0.45) * 0.8);
        } else if (part == 2) a = vec3(0.50, 0.49, 0.46) * (0.85 + 0.25 * g.a);
        else if (st == 2) {
          // 아파트: 층마다 이어진 발코니 창, 색 띠를 두른 옆벽
          vec3 base = r1 < 0.45 ? vec3(0.66, 0.63, 0.57) : r1 < 0.75 ? vec3(0.60, 0.59, 0.585) : vec3(0.69, 0.66, 0.62);
          vec3 band = r2 < 0.3 ? vec3(0.40, 0.22, 0.13) : r2 < 0.55 ? vec3(0.17, 0.25, 0.36) : r2 < 0.8 ? vec3(0.32, 0.30, 0.28) : vec3(0.20, 0.33, 0.25);
          a = mix(base, band, max(step(y, 7.2) * 0.75, step(H - 5.0, y) * 0.55));
          a *= 0.90 + 0.18 * g.a;
          if (side && vS.x > vS.z * 1.35) {
            a = mix(a, band, sq(u, len * 0.13, 0.1) * 0.85);
            a *= 1.0 - 0.16 * sq(f.y - 0.46, 0.02, fy) * seen; // 층 이음
            a *= 1.0 - 0.16 * smoothstep(0.5, 0.8, texture2D(uNoise, vec2(u / 4.0 + seed, y / 70.0)).r); // 빗물 자국
            win = 0.0;
            float s = min(len * 0.24, 3.4); vec2 q = vec2(u * (vM.x > 0.0 ? -1.0 : 1.0) + s * 1.65, y - (H - 5.2 - s * 1.6)) / vec2(s, s * 1.6);
            int no = 101 + int(seed * 126.0) % 24, k = int(floor(q.x / 1.15));
            if (k >= 0 && k < 3 && dist < 900.0) a = mix(a, vec3(0.92), digit(vec2(fract(q.x / 1.15) * 1.15, q.y), k == 0 ? no / 100 : k == 1 ? (no / 10) % 10 : no % 10));
          } else {
            float stair = step(fract(cell.x / 4.0 + 0.1), 0.24);
            win = mix(sq(f.x, 0.44, fx) * sq(f.y + 0.02, 0.31, fy), sq(f.x, 0.16, fx) * sq(f.y, 0.2, fy), stair);
            a = mix(a, a * 0.72, sq(f.y - 0.44, 0.03, fy) * seen);
          }
        } else if (st == 0 || st == 1) {
          vec3 frame = r1 < 0.4 ? vec3(0.50, 0.50, 0.49) : r1 < 0.7 ? vec3(0.20, 0.21, 0.23) : vec3(0.58, 0.52, 0.44);
          a = frame * (0.88 + 0.22 * g.a);
          win = st == 0 ? sq(f.x, 0.455, fx) * sq(f.y, 0.45, fy) : r2 < 0.5 ? sq(f.y, 0.27, fy) * sq(f.x, 0.46, fx) : sq(f.x, 0.31, fx) * sq(f.y, 0.36, fy);
        } else if (st == 3 || st == 7) {
          vec3 c = st == 7 ? (r1 < 0.5 ? vec3(0.62, 0.56, 0.47) : vec3(0.44, 0.215, 0.14)) : r1 < 0.25 ? vec3(0.42, 0.20, 0.13) : r1 < 0.5 ? vec3(0.60, 0.57, 0.52) : r1 < 0.75 ? vec3(0.44, 0.44, 0.45) : vec3(0.55, 0.47, 0.37);
          a = c * (0.85 + 0.28 * g.a);
          win = sq(f.x, 0.34, fx) * sq(f.y, 0.27, fy);
          if (st == 3 && y < 3.6 && !side) {
            // 1층 가게와 간판
            win = sq(f.x, 0.46, fx) * step(y, 2.5);
            float k = hash12(vec2(floor(bx * 0.5), seed * 91.0));
            vec3 sign = k < 0.25 ? vec3(0.62, 0.06, 0.05) : k < 0.45 ? vec3(0.04, 0.16, 0.50) : k < 0.6 ? vec3(0.62, 0.46, 0.05) : k < 0.8 ? vec3(0.05, 0.32, 0.16) : vec3(0.72);
            float on = step(2.6, y);
            a = mix(a, sign, on); glow += sign * on * uLamp * 2.4;
          }
        } else if (st == 4) {
          bool fab = H > 30.0;
          a = fab ? vec3(0.66, 0.68, 0.70) : r2 < 0.5 ? vec3(0.55, 0.56, 0.56) : r2 < 0.75 ? vec3(0.42, 0.50, 0.58) : vec3(0.58, 0.54, 0.46);
          a *= (0.88 + 0.2 * g.a) * (1.0 - 0.10 * (0.5 + 0.5 * cos(u * 5.0)) * (1.0 - smoothstep(80.0, 260.0, dist)));
          if (fab) { // 큰 디스플레이 공장: 파란 가로띠
            a = mix(a, vec3(0.055, 0.19, 0.46), step(abs(y - H * 0.80), 2.2) + step(abs(y - H * 0.66), 0.7));
            a = mix(a, vec3(0.42, 0.44, 0.47), step(fract(u / 21.0), 0.045));
            glow += vec3(0.9, 1.0, 1.15) * step(abs(y - H * 0.80), 2.2) * uLamp * 0.10;
          }
          win = sq(f.x, 0.36, fx) * sq(y - (fab ? 7.0 : min(H * 0.62, 6.0)), 0.7, 0.15);
          if (!fab) {
            // 공장·창고: 골강판 벽, 판 이음매, 콘크리트 밑단, 색 띠, 셔터문, 띠창, 빗물 자국
            float near = 1.0 - smoothstep(140.0, 420.0, dist), px = fwidth(u) + 0.01, py = fwidth(y) + 0.01;
            float rib = abs(fract(u / 0.9) - 0.5) * 2.0;
            a *= 1.0 - 0.20 * smoothstep(0.55, 0.95, rib) * (1.0 - smoothstep(0.25, 0.7, px));
            a *= 1.0 - 0.28 * (1.0 - smoothstep(0.04, 0.05 + px, abs(fract(u / 6.0) - 0.5) * 6.0)) * near;
            a *= 1.0 - 0.20 * (1.0 - smoothstep(0.04, 0.05 + py, abs(fract(y / 3.6) - 0.5) * 3.6)) * near;
            float drip = texture2D(uNoise, vec2(u / 5.0 + seed * 3.0, y / 60.0)).r;
            a = mix(a, a * vec3(0.66, 0.60, 0.53), smoothstep(0.52, 0.80, drip) * smoothstep(H * 0.2, H, y) * 0.65);
            vec3 band = r1 < 0.35 ? vec3(0.07, 0.20, 0.42) : r1 < 0.6 ? vec3(0.10, 0.30, 0.22) : r1 < 0.8 ? vec3(0.44, 0.13, 0.08) : vec3(0.24, 0.26, 0.28);
            a = mix(a, band * (0.85 + 0.3 * g.a), smoothstep(H - 1.5, H - 1.5 + py, y) * 0.9);
            a = mix(a, vec3(0.36, 0.355, 0.34) * (0.75 + 0.45 * g.a), 1.0 - smoothstep(1.0, 1.0 + py, y));
            float bays = max(floor(len / 12.0), 1.0), q = (u / len + 0.5) * bays, id2 = hash12(vec2(floor(q), seed * 77.0 + (side ? 5.0 : 0.0)));
            float du = (fract(q) - 0.5) * len / bays, top = min(H * 0.62, 4.6);
            if (id2 < 0.42) { // 셔터문
              float door = sq(du, 2.3, px) * (1.0 - smoothstep(top, top + py, y)), edge = sq(du, 2.6, px) * (1.0 - smoothstep(top + 0.3, top + 0.3 + py, y));
              vec3 steel = (id2 < 0.16 ? vec3(0.50, 0.51, 0.51) : id2 < 0.30 ? vec3(0.13, 0.26, 0.40) : vec3(0.34, 0.36, 0.37)) * (1.0 - 0.30 * step(0.55, fract(y * 2.6)) * near);
              a = mix(mix(a, vec3(0.16), edge), steel, door);
              win *= 1.0 - edge;
              glow += vec3(1.5, 1.05, 0.55) * uLamp * 0.8 * exp(-(du * du + (y - top - 0.8) * (y - top - 0.8)) * 0.9); // 문 위 등
            } else if (id2 < 0.80) win = max(win, sq(du, len / bays * 0.42, px) * sq(y - 2.3, 0.55, py) * sq(fract(du / 1.4) - 0.5, 0.46, px)); // 띠창
            if (!side && H > 6.5 && r2 > 0.35) { // 벽 위쪽 회사 이름판(글자 모양만)
              vec2 w = vec2(u + len * 0.22, y - H + 2.7); float sw = min(len * 0.16, 7.0);
              float plate = sq(w.x, sw, px) * sq(w.y, 0.85, py), ink = step(0.42, hash12(floor(vec2(w.x * 2.2, w.y * 3.0)) + seed * 50.0)) * sq(w.y, 0.5, py) * sq(w.x, sw * 0.86, px);
              a = mix(a, mix(vec3(0.74), band, ink * near), plate);
              win *= 1.0 - plate;
              glow += vec3(0.7, 0.75, 0.8) * plate * uLamp * 0.35;
            }
          }
        } else if (st == 6) { a = vec3(0.60, 0.63, 0.63) * (1.0 - 0.25 * step(0.86, fract(u / 2.0))); gloss = 0.3; }
        else {
          vec3 c = r2 < 0.35 ? vec3(0.64, 0.61, 0.54) : r2 < 0.6 ? vec3(0.42, 0.20, 0.13) : r2 < 0.8 ? vec3(0.56, 0.50, 0.40) : vec3(0.50, 0.52, 0.52);
          a = c * (0.82 + 0.3 * g.a);
          win = sq(f.x, 0.26, fx) * sq(y - 1.55, 0.55, 0.06) * step(y, H);
          float px = fwidth(u) + 0.01, fine = 1.0 - smoothstep(0.05, 0.18, px);
          if (r2 >= 0.35 && r2 < 0.8) { float row = floor(y / 0.22); vec2 b = abs(fract(vec2(u / 0.55 + 0.5 * mod(row, 2.0), y / 0.22)) - 0.5); a *= 1.0 - 0.30 * max(smoothstep(0.42, 0.48, b.x), smoothstep(0.36, 0.46, b.y)) * fine; }
          a = mix(a, a * 0.62, 1.0 - smoothstep(0.35, 0.45, y)); // 밑단
          if (!side && vM.z > 0.0) { float d = sq(u - len * 0.18, 0.55, px); a = mix(a, vec3(0.22, 0.12, 0.07), d * step(y, 2.15)); win *= 1.0 - d; }
        }
        if (!roof && part == 0) {
          float w = mix(st == 4 || st == 5 ? win : 0.42 * step(0.001, win + (side && st == 2 ? 0.0 : 0.3)), win, seen);
          if (side && st == 2 && vS.x > vS.z * 1.35) w = 0.0;
          vec3 glass = st == 0 ? mix(vec3(0.03, 0.075, 0.105), vec3(0.05, 0.10, 0.12), r1) : mix(vec3(0.045, 0.06, 0.07), vec3(0.17, 0.18, 0.175), id * id);
          a = mix(a, glass, w);
          gloss = w * (st == 0 ? 1.0 : 0.6);
          // 밤: 집마다 켜고 끈 불
          // 멀어지면 창 여럿을 한 칸으로 묶어 듬성듬성한 점 불빛으로 남긴다
          float share = st == 2 ? 0.34 : st == 4 ? 0.5 : st == 5 ? 0.5 : 0.30;
          if (uLamp > 0.01 && !(side && st == 2 && vS.x > vS.z * 1.35)) {
            float lod = max(0.0, log2(max(fx, fy) * 2.6)), n0 = floor(lod), size = exp2(n0);
            vec3 lit = vec3(0.0);
            for (int k = 0; k < 2; k++) {
              vec2 c2 = floor(vec2(bx, fl) / size), f2 = fract(vec2(bx, fl) / size) - 0.5;
              float i2 = hash12(c2 + floor(seed * 127.0 + 0.5) * 1.7 + float(k) * 13.0 * step(0.5, n0) + n0 * 5.0 + (side ? 31.0 : 0.0) + (vM.z < 0.0 || vM.x < 0.0 ? 57.0 : 0.0));
              vec3 tint = fract(i2 * 57.0) < 0.60 ? vec3(1.75, 1.02, 0.42) : fract(i2 * 57.0) < 0.9 ? vec3(1.30, 1.28, 1.12) : vec3(0.75, 1.05, 1.5);
              float dotty = n0 < 0.5 ? w : exp(-dot(f2, f2) * 9.0) * 1.25 * step(fl, H / fh - 0.4);
              lit = mix(lit, tint * dotty * step(i2, share * (n0 < 0.5 ? 1.0 : 0.62)) * (0.5 + 0.75 * fract(i2 * 31.0)), k == 0 ? 1.0 : fract(lod));
              n0 += 1.0; size *= 2.0;
            }
            glow += lit * uLamp;
          }
          a *= mix(0.72, 1.0, smoothstep(0.0, 3.0, y));
        }
        if (part == 2 && H > 60.0) { // 옥상 항공장애등
          vec3 q = vec3(abs(vL.x) - 0.21 * vS.x, vL.y - H - (st == 2 ? 4.2 : 3.0), dist > 700.0 ? 0.0 : vL.z);
          glow += vec3(9.0, 0.25, 0.10) * uLamp * exp(-dot(q, q) * (dist > 700.0 ? 0.5 : 3.0)) * (0.25 + 0.75 * smoothstep(-0.2, 0.6, sin(uTime * 2.2 + seed * 9.0)));
        }
        float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * 0.3, N);
        vec3 light = uLightCol * max(dot(N, uLightDir), 0.0) * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) + lampLight(vP, N) * 1.4;
        vec3 c = a * light + glow;
        if (gloss > 0.0) {
          vec3 R = reflect(-V, N);
          float fr = 0.06 + 0.7 * pow(1.0 - max(dot(N, V), 0.0), 3.0);
          c += skyBase(vec3(R.x, abs(R.y) + 0.02, R.z)) * fr * gloss * 0.9 + uLightCol * sh * gloss * 0.35 * pow(max(dot(R, uLightDir), 0.0), 60.0);
        }
        gl_FragColor = vec4(applyFog(c, vP), 1.0);
      }`}))}function Nf(e,t){let n=new la;for(let t of Object.keys(e.attributes))n.setAttribute(t,e.attributes[t]);let r=new Ea(t,10);n.setAttribute(`iA`,new pr(r,4,0)),n.setAttribute(`iB`,new pr(r,4,4)),n.setAttribute(`iC`,new pr(r,2,8)),n.instanceCount=t.length/10;let i=0;for(let e=0;e<t.length;e+=10)i=Math.max(i,t[e+5],t[e+4]);return n.boundingSphere=Tf(t,10,i+30),n}var Pf=class{jobs;far;near;group=new cn;version=0;geo=jf();mat;cells=new Map;active=!1;constructor(e,t,n){this.jobs=e,this.far=t,this.near=n,this.mat=Mf(n-368.64,t-368.64)}lamps(e){for(let t of this.cells.values())if(t.lamps)for(let n=0;n<t.lamps.length;n+=4)e.push(t.lamps[n]+t.x,t.lamps[n+1],t.lamps[n+2]+t.z,t.lamps[n+3])}update(e){if(!this.active)return;let t=Math.ceil(this.far/512),n=Math.floor(e.x/512),r=Math.floor(e.z/512);for(let e=-t;e<=t;e++)for(let i=-t;i<=t;i++){let t=n+i+`,`+(r+e),a=Math.hypot(i,e)*512;if(a>this.far||this.cells.has(t))continue;let o={x:(n+i)*512,z:(r+e)*512,tall:null,low:null,glow:null,lamps:null};this.cells.set(t,o),this.jobs.add({k:`city`,x:n+i,z:r+e},500+a,e=>{e&&this.cells.get(t)===o&&this.fill(o,e)})}for(let[t,n]of this.cells){let r=Math.hypot(n.x+256-e.x,n.z+256-e.z,Math.max(0,e.y-200));n.low&&(n.low.visible=r<this.near),n.glow&&(n.glow.visible=Q.uLamp.value>.01),r>this.far*1.35&&this.drop(t,n)}}drop(e,t){for(let e of[t.tall,t.low,t.glow])e&&(this.group.remove(e),e.geometry.dispose());this.cells.delete(e),this.version++}clear(){for(let[e,t]of this.cells)this.drop(e,t)}fill(e,t){let n=[],r=[];for(let e=0;e<t.boxes.length;e+=10)(t.boxes[e+5]>19||t.boxes[e+4]>90?n:r).push(...t.boxes.subarray(e,e+10));let i=t=>{t.position.set(e.x,0,e.z),t.updateMatrixWorld(),this.group.add(t)};n.length&&i(e.tall=new Lr(Nf(this.geo,new Float32Array(n)),this.mat)),r.length&&i(e.low=new Lr(Nf(this.geo,new Float32Array(r)),this.mat)),t.lamps.length&&(e.lamps=t.lamps,i(e.glow=Cf(t.lamps,Tf(t.lamps,4,20)))),this.version++}},Ff=class{seed;workers=[];wait=new Map;queue=[];next=1;constructor(e,t){this.seed=e;let n=Math.max(1,Math.min(3,(navigator.hardwareConcurrency||4)-2));for(let r=0;r<n;r++){let n=new Worker(new URL(new URL(`worker-DqdJjkfE.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),r={w:n,busy:0};n.postMessage({k:`seed`,seed:e,theme:t}),n.onmessage=e=>{r.busy--;let t=this.wait.get(e.data.id);this.wait.delete(e.data.id),t?.(e.data.d),this.pump()},this.workers.push(r)}}place(e){for(let t of this.workers)t.w.postMessage({k:`place`,place:e})}reset(e){this.queue=[],this.wait.clear();for(let t of this.workers)t.w.postMessage({k:`seed`,seed:this.seed,theme:e})}get pending(){return this.wait.size}add(e,t,n){let r=this.next++;this.wait.set(r,n),this.queue.push({job:{...e,id:r},pri:t})}pump(){if(this.queue.length){this.queue.sort((e,t)=>e.pri-t.pri);for(let e of this.workers)for(;e.busy<2&&this.queue.length;)e.busy++,e.w.postMessage(this.queue.shift().job)}}},If=class{size;span;rt;scene=new gn;geo=new lr;mat;cx=NaN;cz=NaN;version=-1;constructor(e,t){this.size=e,this.span=t,this.rt=new At(e,e,{type:g,depthBuffer:!1,minFilter:o,magFilter:o}),Q.uLampTex.value=this.rt.texture,this.mat=new Y({blending:2,premultipliedAlpha:!0,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uBox:Q.uLampBox,uPt:{value:76*e/t}},vertexShader:`
        attribute vec4 aLamp; uniform vec3 uBox; uniform float uPt; varying vec2 vI;
        void main() {
          vI = vec2(aLamp.w, aLamp.y);
          gl_PointSize = uPt;
          gl_Position = vec4((aLamp.xz - uBox.xy) * uBox.z * 2.0, 0.0, 1.0);
        }`,fragmentShader:`
        varying vec2 vI;
        void main() {
          float r = length(gl_PointCoord - 0.5) * 2.0;
          float w = max(1.0 - r * r, 0.0);
          float a = vI.x * w * w / (1.0 + r * r * 22.0);
          gl_FragColor = vec4(a, a * vI.y, 0.0, 1.0);
        }`});let n=new fi(this.geo,this.mat);n.frustumCulled=!1,this.scene.add(n)}update(e,t,n,r,i){if(Q.uLamp.value<.01)return;let a=Math.round(n.x/192)*192,o=Math.round(n.z/192)*192;if(a!==this.cx||o!==this.cz||r!==this.version){if(r!==this.version){let e=i();this.geo.setAttribute(`aLamp`,new J(e,4)),this.geo.setAttribute(`position`,new J(new Float32Array(e.length/4*3),3)),this.geo.setDrawRange(0,e.length/4)}this.cx=a,this.cz=o,this.version=r,Q.uLampBox.value.set(a,o,1/this.span),Q.uLampTex.value=null,e.setRenderTarget(this.rt),e.clear(),this.geo.drawRange.count>0&&e.render(this.scene,t),Q.uLampTex.value=this.rt.texture}}get resolution(){return this.size}},Lf=-20480,Rf=-11072,zf=1024,Bf=14;function Vf(e){let[,t,n,r]=new Int32Array(e,0,4),i=new Int16Array(e,16,t),a=new Uint16Array(e,16+t*2,n*3+r*4),o=[];for(let e=0;e<t;){let t=i[e]/100,n=i[e+1],r=i[e+2],a=i[e+3]*16,s=i[e+4]*16,c=0;e+=5;for(let l=0;l<r;l++,e+=2){let r=a,u=s;if(a+=i[e],s+=i[e+1],!l)continue;let d=Math.hypot(a-r,s-u)/16;d<.01||(o.push(r/16,u/16,a/16,s/16,t,n,c),c+=d)}}let s=new Float32Array(n*3),c=new Float32Array(r*4);for(let e=0;e<n;e++)s.set([a[e*3]/1.5+Lf,a[e*3+1]/1.5+Rf,a[e*3+2]/100],e*3);for(let e=0,t=n*3;e<r;e++,t+=4)c.set([a[t]/1.5+Lf,a[t+1]/1.5+Rf,(a[t+2]<<16>>16)/1e3,a[t+3]/100],e*4);return{seg:new Float32Array(o),dot:s,zebra:c}}var Hf=class{scene=new gn;cam=new ra;cells=[];box={value:new W};levels;constructor(e,t){this.levels=[[1180,`uRoadA`,`uRoadABox`],[4900,`uRoadB`,`uRoadBBox`]].map(([n,r,i],a)=>({rt:new At(a?t:e,a?t:e,{type:g,depthBuffer:!1,minFilter:o,magFilter:o}),span:n,tex:r,box:i,x:NaN,z:NaN}))}get ready(){return this.cells.length>0}build(e){let t=new J(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0]),3),n=(e,t,n)=>new Y({uniforms:{uBox:this.box},depthTest:!1,depthWrite:!1,transparent:!0,side:2,...e?{blending:5,blendEquation:e,blendSrc:201,blendDst:201}:{blending:0},vertexShader:`uniform vec3 uBox; varying vec2 vQ;
`+t,fragmentShader:`varying vec2 vQ;
`+n}),r=new Lr(new lr().setAttribute(`position`,t),n(0,`void main() { gl_Position = vec4(position.x, position.y * 2.0 - 1.0, 0.0, 1.0); }`,`void main() { gl_FragColor = vec4(99.0); }`));r.frustumCulled=!1,this.scene.add(r);let i=n(103,`
      attribute vec4 iA; attribute vec3 iB; varying vec4 vS; varying vec3 vK;
      void main() {
        vec2 a = iA.xy - uBox.xy, b = iA.zw - uBox.xy, d = normalize(b - a), n = vec2(-d.y, d.x);
        float e = iB.x + ${Bf.toFixed(1)};
        vQ = mix(a - d * e, b + d * e, position.y) + n * position.x * e;
        vS = vec4(a, b); vK = iB;
        gl_Position = vec4(vQ * uBox.z * 2.0, 0.0, 1.0);
      }`,`
      varying vec4 vS; varying vec3 vK;
      void main() {
        vec2 p = vQ - vS.xy, d = vS.zw - vS.xy;
        float l = length(d), f = dot(p, d) / l, h = clamp(f / l, 0.0, 1.0), r = length(p - d * h);
        if (r > vK.x + ${Bf.toFixed(1)}) discard;
        // 차선 값은 이 선분의 옆자리에만 적는다. 끝을 넘어가면 연장선의 값이 다음 선분에 섞여 점선이 휜다
        bool wide = abs(vK.y - 1.0) < 0.5 && f > -0.8 && f < l + 0.8;
        // 가운데에서 얼마나 옆인지는 부호를 살려 적는다(거리로 적으면 가운데가 꺾여 중앙선이 물결친다)
        float side = 64.0 + (p.x * d.y - p.y * d.x) / l;
        gl_FragColor = vec4(r - vK.x, wide && r < vK.x + 3.0 ? side : 99.0, 99.0, wide ? abs(mod(vK.z + h * l, 9.0) - 4.5) : 99.0);
      }`),a=n(104,`
      attribute vec3 iA; varying float vR;
      void main() { vR = iA.z; vQ = vec2(position.x, position.y * 2.0 - 1.0) * iA.z; gl_Position = vec4((iA.xy - uBox.xy + vQ) * uBox.z * 2.0, 0.0, 1.0); }`,`
      varying float vR;
      void main() { if (length(vQ) > vR) discard; gl_FragColor = vec4(-99.0, -99.0, -99.0, 99.0); }`),o=n(103,`
      attribute vec4 iA; varying float vR;
      void main() {
        float c = cos(iA.z), s = sin(iA.z);
        vR = iA.w; vQ = vec2(position.x * 6.0, (position.y * 2.0 - 1.0) * (iA.w + 4.0));
        gl_Position = vec4((iA.xy - uBox.xy + vec2(c * vQ.x - s * vQ.y, s * vQ.x + c * vQ.y)) * uBox.z * 2.0, 0.0, 1.0);
      }`,`
      varying float vR;
      void main() { vec2 q = abs(vQ) - vec2(1.5, vR - 0.4); gl_FragColor = vec4(99.0, 99.0, max(q.x, q.y), 99.0); }`),s=new Map,c=(e,t,n,r)=>{let i=Math.floor(e/zf),a=Math.floor(t/zf),o=i+`,`+a,c=s.get(o);c||s.set(o,c={x:(i+.5)*zf,z:(a+.5)*zf,l:[[],[],[]]});for(let e=0;e<r.length;e++)c.l[n].push(r[e])};for(let t=0;t<e.seg.length;t+=7)c((e.seg[t]+e.seg[t+2])/2,(e.seg[t+1]+e.seg[t+3])/2,0,e.seg.subarray(t,t+7));for(let t=0;t<e.dot.length;t+=3)c(e.dot[t],e.dot[t+1],1,e.dot.subarray(t,t+3));for(let t=0;t<e.zebra.length;t+=4)c(e.zebra[t],e.zebra[t+1],2,e.zebra.subarray(t,t+4));let l=(e,n,r,i)=>{let a=new la,o=n.reduce((e,t)=>e+t),s=e.length/o;a.setAttribute(`position`,t);let c=0;n.forEach((t,n)=>{let r=new Float32Array(s*t);for(let n=0;n<s;n++)for(let i=0;i<t;i++)r[n*t+i]=e[n*o+c+i];a.setAttribute(n?`iB`:`iA`,new Vr(r,t)),c+=t}),a.instanceCount=s;let l=new Lr(a,r);return l.frustumCulled=!1,l.renderOrder=i,this.scene.add(l),l};for(let e of s.values()){let t=[];e.l[0].length&&t.push(l(e.l[0],[4,3],i,1)),e.l[1].length&&t.push(l(e.l[1],[3],a,2)),e.l[2].length&&t.push(l(e.l[2],[4],o,3)),this.cells.push({x:e.x,z:e.z,m:t})}}update(e,t){if(this.ready)for(let n of this.levels){let r=n.span/20,i=Math.round(t.x/r)*r,a=Math.round(t.z/r)*r;if(i===n.x&&a===n.z)continue;n.x=i,n.z=a,this.box.value.set(i,a,1/n.span);let o=n.span/2+zf/2+80;for(let e of this.cells){let t=Math.abs(e.x-i)<o+400&&Math.abs(e.z-a)<o+400;for(let n of e.m)n.visible=t}e.setRenderTarget(n.rt),e.render(this.scene,this.cam),Q[n.tex].value=n.rt.texture,Q[n.box].value.set(i,a,1/n.span)}}},Uf={independence:[7269,915,150,36],tower:[7499,1037,14,44],hyeonchungsa:[-1235,-632,45,16],ktx:[1983,305,75,34],pentaport:[1823,11,48,176],greentower:[-3708,78,35,122],cheonanstn:[3860,-560,28,16],terminal:[4270,-1087,75,32],onyang:[-2527,1076,26,18],asanterm:[-1970,860,42,18],wheel:[-10603,-4999,55,68],gongseri:[-6525,-4599,40,42],oeam:[-1912,3856,110,8],gagwonsa:[6070,-1892,60,22],mediterranean:[45,166,50,13],yeonginsan:[-5290,-2252,20,34]},Wf=e=>[Uf[e][0],Uf[e][1]];async function Gf(e){let t=await fetch(e);if(!t.ok)throw Error(e+` `+t.status);let n=await createImageBitmap(await t.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),r=document.createElement(`canvas`);r.width=n.width,r.height=n.height;let i=r.getContext(`2d`,{willReadFrequently:!0,colorSpace:`srgb`});return i.drawImage(n,0,0),{w:n.width,h:n.height,d:i.getImageData(0,0,n.width,n.height).data}}var Kf=async e=>{let t=await fetch(e);if(!t.ok)throw Error(e+` `+t.status);return t.arrayBuffer()},qf=null;function Jf(e=8192){return qf??=(async()=>{let t=`./places/asan-`,[n,r,i,a,s,c,l,u,d,f]=await Promise.all([Gf(t+`h.png`),Gf(t+`u.png`),Gf(t+`l.png`),e<4736?null:Gf(t+`s.png`),Kf(t+`b.bin`),Kf(t+`r.bin`),Kf(t+`w.bin`),Kf(t+`t.bin`),Kf(t+`g.bin`),fetch(t+`m.json`).then(e=>e.json())]),p=n.w*n.h,m=i.w*i.h,h={w:n.w,h:n.h,x0:-20480,z0:-11072,step:32,hgt:new Float32Array(p),wood:new Uint8Array(p),farm:new Uint8Array(p),city:new Uint8Array(p),wat:new Uint8Array(m),road:new Uint8Array(m),b:new Uint16Array(s),r:new Int16Array(c),way:new Int32Array(l),roads:Vf(d),sig:new Int16Array(u),avenue:f.avenue,clear:Object.values(Uf)},g=new Uint8Array(p*4);for(let e=0,t=0;e<p;e++,t+=4)h.hgt[e]=(n.d[t]*256+n.d[t+1])/64-20,g[t]=h.wood[e]=n.d[t+2],g[t+1]=h.farm[e]=r.d[t],g[t+2]=h.city[e]=r.d[t+1],g[t+3]=r.d[t+2];for(let e=0,t=0;e<m;e++,t+=4)h.wat[e]=i.d[t],h.road[e]=i.d[t+1];let _=a?new Uint8Array(a.w*a.h):h.road.slice();if(a)for(let e=0;e<_.length;e++)_[e]=a.d[e*4];let v=(e,t,n,r=!1)=>{let i=new Br(e,t,n,r?D:w);return i.magFilter=i.minFilter=o,i.needsUpdate=!0,i};Q.uPlaceTex.value=v(g,n.w,n.h),Q.uRoadTex.value=v(_,a?.w??i.w,a?.h??i.h,!0),Q.uPlaceBox.value.set(h.x0,h.z0,1/(h.w*h.step),1/(h.h*h.step)),_l(h);let y=ul();return ll(`asan`),yl(),ll(y),h})().catch(e=>{throw qf=null,e})}function Yf(e,t){let{x:n=0,z:r=0,w:i,l:a,wall:o,roof:s,over:c=a*.18,base:l=.6,y:u=0,lift:d=s*.12,thatch:f=!1,palace:p=!1}=t,m=(t,i,a,o,s,c,l)=>e.box(n+t,n+i,u+a,u+o,r+s,r+c,l);m(-i/2-c*.55,i/2+c*.55,-7,l,-a/2-c*.55,a/2+c*.55,23);let h=l+o;if(p?m(-i/2+a*.09,i/2-a*.09,l,h,-a/2+a*.09,a/2-a*.09,33):m(-i/2,i/2,l,h,-a/2,a/2,33),p){let e=Math.max(4,Math.round(i/(o*.62))),t=Math.max(3,Math.round(a/(o*.62))),n=o*.045;for(let t=0;t<=e;t++)for(let r of[-1,1]){let o=-i/2+i*t/e;m(o-n,o+n,l,h,r*a/2-n,r*a/2+n,21)}for(let e=1;e<t;e++)for(let r of[-1,1]){let o=-a/2+a*e/t;m(r*i/2-n,r*i/2+n,l,h,o-n,o+n,21)}m(-i/2-c*.25,i/2+c*.25,h-o*.14,h+s*.05,-a/2-c*.25,a/2+c*.25,22)}let g=i/2+c,_=a/2+c,v=f?i/2-a*.3:g-_*.62,y=f?25:20,b=(e,t)=>h+s*(f?1-(1-e)**2.1:e*(.52+.48*e))+d*Math.abs(t)**3*(1-e)**2,x=(e,t,i)=>[n+(g+(v-g)*t)*e,u+b(t,e),r+i*_*(1-t)],S=(e,t,i)=>[n+i*(g+(v-g)*t),u+b(t,e),r+e*_*(1-t)];for(let t of[x,S])for(let n of[-1,1])for(let r=0;r<8;r++){let i=-1+2*r/8,a=-1+2*(r+1)/8;for(let r=0;r<5;r++)e.quad(t(i,r/5,n),t(a,r/5,n),t(a,(r+1)/5,n),t(i,(r+1)/5,n),y);let o=s*(f?.14:.07),c=t(i,0,n),l=t(a,0,n),d=t(i,.42,n),m=t(a,.42,n);e.quad(c,l,[l[0],l[1]-o,l[2]],[c[0],c[1]-o,c[2]],f?25:p?22:21),e.quad([c[0],c[1]-o,c[2]],[l[0],l[1]-o,l[2]],[m[0],u+h-.05,m[2]],[d[0],u+h-.05,d[2]],p?22:21)}if(!f){let e=s*.05+.12;m(-v-.3,v+.3,h+s-e*.4,h+s+e*1.6,-e,e,23);for(let t of[-1,1])m(t*v-e*1.2,t*v+e*1.2,h+s,h+s+e*3.4,-e*1.1,e*1.1,20)}}function Xf(e,t,n,r,i,a,o,s,c=10){let l=(e,s)=>{let l=e/c*6.28318,u=s/(c/2)*3.14159-1.5708;return[t+Math.cos(l)*Math.cos(u)*i,n+Math.sin(u)*a,r+Math.sin(l)*Math.cos(u)*o]};for(let t=0;t<c;t++)for(let n=0;n<c/2;n++)e.quad(l(t,n),l(t+1,n),l(t+1,n+1),l(t,n+1),s)}function Zf(e,t,n,r,i){e.quad([t[0],t[1]-r,t[2]],[n[0],n[1]-r,n[2]],[n[0],n[1]+r,n[2]],[t[0],t[1]+r,t[2]],i),e.quad([t[0],t[1],t[2]-r],[n[0],n[1],n[2]-r],[n[0],n[1],n[2]+r],[t[0],t[1],t[2]+r],i)}function Qf(e,t,n,r,i,a){let o=(e,a,o=0)=>{let s=-1+2*e/12;return[a*t,i+6.5+r*(1-s*s)+.9*Math.cos(a*18)+o,s*n*1.08]};for(let t=0;t<10;t++)for(let n=0;n<12;n++){let r=-.5+t/10,i=-.5+(t+1)/10;e.quad(o(n,r),o(n,i),o(n+1,i),o(n+1,r),t%3==1&&n>3&&n<8?26:27)}for(let r of[-1,1]){e.quad([-t/2,i-a,r*n],[t/2,i-a,r*n],[t/2,i+6.3,r*n],[-t/2,i+6.3,r*n],26),e.box(-t/2,t/2,i+.2,i+1.1,Math.min(r*5.6,r*n),Math.max(r*5.6,r*n),31);for(let o=0;o<=10;o++){let s=(o/10-.5)*t;e.box(s-.35,s+.35,i-a,i+7.4,r*n-.35,r*n+.35,27)}}for(let r of[-1,1])for(let o of[-1,1])e.quad([r*t/2,i-a,o*6.5],[r*t/2,i-a,o*n],[r*t/2,i+6.4,o*n],[r*t/2,i+6.4,o*6.5],26)}var $f=e=>Math.PI-e*Math.PI/180,ep=class{group=new cn;version=0;lampList=[];glow=null;mat=xf(9);mats={wheel:xf(10,.05,34),boat:xf(2)};lamps(e){if(this.group.visible)for(let t of this.lampList)e.push(t)}put(e,t,n=this.mat,r=180){let i=new df;e(i),this.mesh(i.done(),t,n,r)}mesh(e,t,n=this.mat,r=180){let i=new Float32Array(t.flat()),a=new Lr(cf(e,i,Tf(i,6,r)),n);a.updateMatrixWorld(),this.group.add(a)}build(e){if(this.group.children.length||!gl())return;let t=(e,t)=>Math.max(.6,Ml(e,t)),n=(e,n,r)=>{let i=0,a=0;for(let o=0;o<6.2;o+=.785)i+=t(e+Math.cos(o)*r,n+Math.sin(o)*r),a++;return(i/a+t(e,n))/2},r=(e,n,r=5,i=1)=>this.lampList.push(e,t(e,n)+r,n,i),i=(e,t,n,i,a=1.2)=>{for(let o=0;o<i;o++)r(e+Math.cos(o/i*6.28)*n,t+Math.sin(o/i*6.28)*n,5,a)};{let[e,a]=Wf(`independence`),o=[Math.sin(118*Math.PI/180),-Math.cos(118*Math.PI/180)],s=[-o[1],o[0]],c=n(e,a,34),l=(t,n)=>[e+o[0]*t+s[0]*n,a+o[1]*t+s[1]*n];this.put(e=>{Yf(e,{w:84,l:44,wall:14,roof:17,base:3.2,over:7,palace:!0});for(let t=0;t<6;t++)e.box(-26,26,-4,3.2-t*.55,26+t*1.6,27.6+t*1.6,23)},[[e,c,a,$f(118),1,.5]]);let u=[[-62,-52],[-78,-18],[-78,20],[-62,54]].map(([e,t])=>{let[r,i]=l(e,t);return[r,n(r,i,14),i,$f(118),1,.4]});this.put(e=>Yf(e,{w:30,l:19,wall:6,roof:7,base:1.2,palace:!0}),u);let[d,f]=l(262,0);this.put(e=>{for(let t of[-1,1])for(let n=0;n<12;n++){let r=e=>({x:t*(1.1+7.5*(1-e)**2.2),y:-3+45*e,w:.9+2.6*(1-e),d:1+4.6*(1-e)**1.3}),i=r(n/12),a=r((n+1)/12),o=(e,t,n)=>[e.x+t*e.w,e.y,n*e.d];for(let[t,n,r,s]of[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]])e.quad(o(i,t,n),o(i,r,s),o(a,r,s),o(a,t,n),23)}e.box(-12,12,-5,.8,-9,9,23)},[[d,t(d,f),f,$f(118),1,.5]]);let p=[];for(let e=0;e<12;e++)for(let n=0;n<7;n++)for(let r of[-1,1]){let[i,a]=l(62+e*7,r*(26+n*5));p.push([i,t(i,a),a,$f(118)+.4,1,.5])}this.put(e=>{e.box(-.07,.07,0,8,-.07,.07,27),e.quad([.1,5.9,0],[3.1,5.8,.25],[3.1,7.8,.25],[.1,7.9,0],32)},p);for(let e=0;e<9;e++)for(let t of[-12,12]){let[n,i]=l(50+e*24,t);r(n,i)}for(let e of[-34,-12,12,34]){let[t,n]=l(36,e);r(t,n,6,2.4)}i(d,f,11,4,2.2)}{let[e,a]=Wf(`hyeonchungsa`),o=[Math.sin(172*Math.PI/180),-Math.cos(172*Math.PI/180)],s=n(e,a,12);this.put(e=>{Yf(e,{w:19,l:11,wall:5,roof:5.6,base:2.4,over:2.6,palace:!0});for(let t=0;t<5;t++)e.box(-5,5,-6,2.4-t*.5,7+t,8+t,23)},[[e,s,a,$f(172),1,.5]]);let c=[[62,12],[128,11]].map(([t,r])=>[e+o[0]*t,n(e+o[0]*t,a+o[1]*t,5),a+o[1]*t,$f(172),r/12,.5]);this.put(e=>{Yf(e,{w:12,l:5.5,wall:4,roof:3.4,palace:!0});for(let t of[-1,1])e.box(t>0?6:-40,t>0?40:-6,-3,2.4,-.4,.4,33),e.box(t>0?6:-40,t>0?40:-6,2.4,2.9,-.8,.8,20)},c);let l=e+o[0]*178,u=a+o[1]*178;this.put(e=>{for(let t of[-1,1])e.column([[0,.34],[9,.28]],8,21,t*3);e.box(-4,4,7.2,7.5,-.15,.15,21),e.box(-4,4,8.3,8.6,-.15,.15,21);for(let t=-9;t<=9;t++)e.box(t*.4-.05,t*.4+.05,7.2,9.7,-.05,.05,21)},[[l,t(l,u),u,$f(172),1,.5]]),this.put(e=>Yf(e,{w:13,l:6,wall:2.8,roof:3}),[[-1158,n(-1158,-545,7),-545,$f(190),1,.3],[-1138,n(-1138,-532,7),-532,$f(280),.8,.6]]);for(let t=1;t<11;t++)for(let n of[-5,5])r(e+o[0]*t*18-o[1]*n,a+o[1]*t*18+o[0]*n,4,.9);i(e,a,14,6,1.4)}let a=(n,i,a,o,s,c)=>{let l=e.near(n,i,a);if(!l||l.d>420)return;let u=t(l.x,l.z);this.put(e=>Qf(e,o,s,c,0,Math.max(1.5,l.y-u+2)),[[l.x,l.y,l.z,Math.atan2(-l.dz,l.dx),1,.5]]);for(let e=-2;e<=2;e++)for(let t of[-1,1])r(l.x+l.dx*e*o*.22-l.dz*t*(s+7),l.z+l.dz*e*o*.22+l.dx*t*(s+7),6,1.6)},[o,s]=Wf(`ktx`);a(0,o,s,176,25,10);for(let[e,t,n,r]of[[`cheonanstn`,96,17,5],[`onyang`,90,14,5]]){let[i,o]=Wf(e);a(1,i,o,t,n,r)}for(let[e,t]of[[36.8333,127.1489],[36.8016,127.1357],[36.7938,127.1213],[36.792,127.1043],[36.7883,127.0846],[36.7775,127.0529],[36.7698,126.9518],[36.8707,127.1431],[36.9157,127.1268]])a(1,(t-127.06)*44569,-(e-36.8)*55480,74,11,3);{let e=(e,t,n)=>r=>{let i=(e,n)=>t*(.8+.2*Math.cos(e*1.2566+.3))*(1-.1*n);for(let t=0;t<8;t++)for(let a=0;a<10;a++){let o=(t,r)=>{let a=t/10*6.28318+n*r;return[Math.cos(a)*i(t,r),r*e-2+(r>.99?7*Math.cos(a):0),Math.sin(a)*i(t,r)*.78]};r.quad(o(a,t/8),o(a+1,t/8),o(a+1,(t+1)/8),o(a,(t+1)/8),a%5==0?27:26),t===7&&r.tri(o(a,1),o(a+1,1),[0,e-1,0],31)}r.box(-.25,.25,e,e+9,-.25,.25,34)};for(let[n,r,i,a,o]of[[1807,2,121,15,.12],[1840,3,112,15,-.1],[1824,40,170,17,.16]])this.put(e(i,a,o),[[n,t(n,r),r,.4+o*3,1,.5+o]]);i(1824,16,38,8,1.6)}{let[e,n]=Wf(`greentower`);this.put(e=>{e.column([[-3,5.4],[30,4.4],[96,3.6]],14,27),e.column([[90,3.7],[94,8.5],[95.5,9.6]],18,27),e.column([[95.5,9.6],[102,10.2]],18,26),e.column([[102,10.2],[103.5,9.8],[104,8.2]],18,27),e.column([[104,7.6],[108.5,7.9]],18,26),e.column([[108.5,8.2],[110,5],[112,3.2],[120,2.8]],18,27),e.box(-.15,.15,120,126,-.15,.15,34),e.box(10,44,-3,16,-13,13,27),e.box(12,42,16,19,-9,9,26),Xf(e,-26,0,4,15,10,13,26,14)},[[e,t(e,n),n,.5,1,.4]]),i(e,n,26,8,1.6)}{let[e,n]=Wf(`terminal`);this.put(e=>{e.box(-54,54,-3,27,-21,21,27),e.box(-54.4,20,4,24,21,21.6,26),e.box(24,54.4,0,24,21,22.4,26),e.box(-20,20,27,31,-12,12,31),e.box(28,50,20.5,25,22.4,22.8,34);for(let t of[-1,1])for(let n of[-13,0,13])e.box(Math.min(t*54,t*54.5),Math.max(t*54,t*54.5),3,23,n-4.5,n+4.5,26);for(let t of[-40,-20,0,20,40])e.box(t-7,t+7,3,23,-21.5,-21,26);e.box(-52,4,-3,9,27,46,36),e.box(-56,8,9,9.8,25,54,27);for(let t=0;t<7;t++){let n=-48+t*8;e.box(n,n+2.8,.4,3.4,47,57,t%3?27:29)}for(let t=0;t<20;t++)e.box(36.4+.3*Math.sin(t),39.6+.3*Math.sin(t),t*.95,t*.95+.7,32.4,35.6,30)},[[e,t(e,n),n,$f(165),1,.45]]),i(e,n,62,14,1.8);let[r,a]=Wf(`asanterm`);this.put(e=>{e.box(-25,25,-3,14,-13,13,36),e.box(-25.3,25.3,1,5,13,13.5,26),e.box(-29,29,5.2,6,-13,23,27),e.box(-12,12,14,17,-7,7,31);for(let t=0;t<5;t++)e.box(-22+t*9,-19.2+t*9,.4,3.3,15,24,t%2?27:29)},[[r,t(r,a),a,$f(200),1,.7]]),i(r,a,36,8,1.6)}{let[e,n]=Wf(`wheel`);this.put(e=>{let t=(e,t,n)=>[Math.cos(e/24*6.28318)*t,34+Math.sin(e/24*6.28318)*t,n];for(let n=0;n<24;n++)for(let r of[-1.7,1.7])if(Zf(e,t(n,29,r),t(n+1,29,r),.28,9),Zf(e,t(n,25,r),t(n+1,25,r),.18,9),Zf(e,t(n,0,r*.6),t(n,29,r),.14,9),r>0){let r=t(n+.5,30.6,0);Xf(e,r[0],r[1],0,1.35,1.5,1.35,30,6)}for(let t of[-4.5,4.5])for(let n of[-1,1])Zf(e,[n*14,-2,t*1.4],[0,34,t*.7],.7,27);e.box(-15,15,-3,2.4,-7,7,31);for(let t=0;t<6;t++){let n=24+t*9;e.box(n,n+6.5,-2,4+t%3,-14+t%2*16,-7+t%2*16,t%2?29:36)}},[[e,t(e,n),n,1,1,.6]],this.mats.wheel),i(e,n,24,8,1.8);let r=[];for(let t=0;t<90&&r.length<26;t++){let i=e+60+Rl(t,1,300)*3400,a=n-1500+Rl(t,2,301)*3e3;Ml(i,a)<-5&&r.push([i,0,a,Rl(t,3,302)*6.28,1.1+.5*Rl(t,4,303),Rl(t,5,304)])}r.length&&this.mesh(mf(),r,this.mats.boat,40)}{let[e,t]=Wf(`gongseri`);this.put(e=>{e.box(-5.6,5.6,-4,9,-17,12,28);for(let t of[-1,1]){e.quad([t*6.2,8.6,12],[t*6.2,8.6,-17],[0,15.5,-17],[0,15.5,12],20),e.box(t>0?5.6:-9,t>0?9:-5.6,-4,5.4,-15,11,28),e.quad([t*9.4,5.2,11],[t*9.4,5.2,-15],[t*5.6,7.4,-15],[t*5.6,7.4,11],20);for(let n=0;n<6;n++){let r=-12+n*4.2;e.box(t>0?9:-9.7,t>0?9.7:-9,-3,4.6,r-.4,r+.4,23),e.quad([t*9.05,1.4,r+1.3],[t*9.05,1.4,r+2.7],[t*9.05,4.3,r+2.7],[t*9.05,4.3,r+1.3],3)}}e.tri([-5.6,9,12],[5.6,9,12],[0,15.3,12],28),e.tri([5.6,9,-17],[-5.6,9,-17],[0,15.3,-17],28),e.box(-3.2,3.2,-4,22,11,17.4,28);for(let t of[8.2,14.6,21.4])e.box(-3.5,3.5,t,t+.6,10.7,17.7,23);for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.column([[22,.7],[24.4,.6],[28,.05]],6,20,t*2.8,14.2+n*2.8);e.column([[22,3.3],[38,.08]],8,20,0,14.2,.39),e.box(-.09,.09,37.6,41,14.1,14.3,27),e.box(-.9,.9,39.4,39.6,14.1,14.3,27),e.quad([-1.3,.2,17.5],[1.3,.2,17.5],[1.3,4.6,17.5],[-1.3,4.6,17.5],7),e.quad([-1.1,9.6,17.5],[1.1,9.6,17.5],[1.1,13.4,17.5],[-1.1,13.4,17.5],3),e.quad([-1,16,17.5],[1,16,17.5],[1,20,17.5],[-1,20,17.5],3)},[[e,n(e,t,10),t,$f(200),1,.4]]),i(e,t,20,7,1.6)}{let[e,i]=Wf(`oeam`),a=[],o=[],s=[];for(let c=0;c<260&&a.length+o.length<52;c++){let l=Rl(c,1,310)*6.283,u=108*Math.sqrt(Rl(c,2,311)),d=e+Math.cos(l)*u,f=i+Math.sin(l)*u;if([...a,...o].some(e=>(e[0]-d)**2+(e[2]-f)**2<240)||Ml(d,f)<2)continue;let p=[d,n(d,f,5),f,$f(180+(Rl(c,3,312)-.5)*70),.85+.3*Rl(c,4,313),Rl(c,5,314)];(Rl(c,6,315)<.66?a:o).push(p);for(let e of[0,1.57,3.14])Rl(c,7+e,316)<.72&&s.push([d+Math.sin(p[3]+e)*-8,t(d,f),f+Math.cos(p[3]+e)*-8,p[3]+e,1,p[5]]);c%3==0&&r(d+6,f+6,2.6,.7)}this.put(e=>Yf(e,{w:9,l:4.6,wall:2.3,roof:2.4,over:1.1,base:.4,thatch:!0,lift:0}),a,this.mat,30),this.put(e=>{Yf(e,{w:11,l:5,wall:2.6,roof:2.7,over:1.2,base:.5}),Yf(e,{x:8,z:5,w:5,l:3.8,wall:2.2,roof:2,over:.9,base:.4})},o,this.mat,30),this.put(e=>e.box(-7,7,-2,1.4,-.4,.4,31),s,this.mat,30)}{let[e,t]=Wf(`gagwonsa`),r=n(e,t,12);this.put(e=>{e.box(-13,13,-7,1.6,-11,11,23),e.column([[1.6,7.4],[2.6,8],[3.6,6.6]],16,24),Xf(e,0,5.4,1.2,7.6,2.4,5.4,24,14),Xf(e,0,9.6,-.6,4.5,6,3.4,24,14),Xf(e,0,12.6,-.6,5.1,2.4,3,24,12);for(let t of[-1,1])Xf(e,t*4.7,9.4,.8,1.5,3.9,1.7,24),Xf(e,t*2.4,6.9,4,2.7,1,1.3,24,8),Xf(e,t*2.25,17.3,-.3,.4,1.5,.6,24,6);e.column([[13.6,1.6],[15.4,1.5]],10,24,0,-.4),Xf(e,0,17.3,-.2,2.3,2.7,2.3,24,12),Xf(e,0,20,-.5,1.2,.9,1.2,24,8)},[[e,r,t,$f(235),1,.5]]);let a=[[-46,24],[-34,-30]].map(([r,i])=>[e+r,n(e+r,t+i,9),t+i,$f(200),1,.4]);this.put(e=>Yf(e,{w:25,l:13,wall:5.6,roof:6,base:1.6,palace:!0}),a),i(e,t,15,6,1.8),i(e-40,t,26,6,1)}{let[e,n]=Wf(`mediterranean`),i=[];for(let r=-4;r<4;r++)for(let a=-3;a<4;a++){let o=e+r*13+6,s=n+a*14;Ml(o,s)>1&&i.push([o,t(o,s),s,a%2?0:3.14159,.9+.2*Rl(r,a,320),Rl(r,a,321)])}this.put(e=>{e.box(-4.6,4.6,-2,7.4,-4,4,36),e.box(-4.8,0,7.4,10,-4.1,2,36);for(let t of[-1,1])e.quad([t*5,7.3,4.4],[t*5,7.3,-4.4],[0,9.1,-4.4],[0,9.1,4.4],29);e.column([[10,2.2],[11.2,1.9],[12.2,.9],[12.5,.05]],10,29,-2.4,-1),e.box(-4.7,4.7,2.7,3,4,5,29)},i,this.mat,30);for(let t=-2;t<=2;t++)for(let i of[-1.5,.5,2.5])r(e+t*26,n+i*14,4,.9)}{let[e,n]=Wf(`yeonginsan`);this.put(e=>{for(let t of[-1,1])for(let n=0;n<10;n++){let r=e=>[t*(1.3+3.6*Math.sin(e*2.6)*(1-e*.4)),-3+e*33,1.5*(1-e)+.45],i=r(n/10),a=r((n+1)/10);e.box(Math.min(i[0],a[0])-.8,Math.max(i[0],a[0])+.8,i[1],a[1],-i[2],i[2],27)}e.column([[-3,7],[.8,6.4]],12,23)},[[e,t(e,n),n,.6,1,.5]]),i(e,n,9,4,1.6)}{let t=e.near(2,-10674,-7986);if(t&&t.d<700)for(let n of[-1,1]){let r=t.x+t.dx*118*n,i=t.z+t.dz*118*n,a=e.near(2,r,i),o=a.y;this.put(e=>{for(let t of[-1,1]){e.box(-2.4,2.4,-o-6,74,t*11-1.8,t*11+1.8,39);for(let n=1;n<=9;n++)for(let r of[-1,1])Zf(e,[0,26+n*5,t*10.4],[r*(14+n*10.6),.6,t*9.6],.17,38)}for(let t of[-5,24,68])e.box(-2,2,t,t+4,-11,11,31);for(let t of[-1,1])e.box(-.4,.4,74,76,t*11-.4,t*11+.4,34)},[[a.x,o,a.z,Math.atan2(-t.dz,t.dx),1,.5]])}}this.put(e=>{for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])Zf(e,[t*3,-3,n*3],[t*.3,40,n*.3],.22,27);for(let t=1;t<8;t++)e.box(-3+t*.36,3-t*.36,t*5,t*5+.3,-3+t*.36,3-t*.36,t%2?34:27);e.box(-.1,.1,40,50,-.1,.1,34)},[[6600,t(6600,230),230,0,1,.5],[6620,t(6620,120),120,.5,.8,.5]]);let c=new Float32Array(this.lampList);this.group.add(this.glow=Cf(c,Tf(c,4,20))),this.version++}update(){this.glow&&(this.glow.visible=Q.uLamp.value>.01)}};function tp(e,t){let n=((e+t*26/2)%26+26)%26;return n<9.8?`green`:n<11.8?`yellow`:`red`}function np(e){let t=[];for(let n=0;n<e.length;){let r=e[n]/100,i=e[n+1]===1,a=e[n+2],o=e[n+3];n+=4;let s=[],c=[],l=[0];for(let t=0;t<a;t++,n+=2){let r=e[n]/16,i=(e[n+1]>>1)/16;s.push([r,Ml(r,i),i]),c.push((e[n+1]&1)==1),t&&l.push(l[t-1]+Math.hypot(r-s[t-1][0],i-s[t-1][2]))}for(let e=0;e<a;e++){if(!c[e])continue;let t=e;for(;t+1<a&&c[t+1];)t++;let n=Math.max(0,e-1),r=Math.min(a-1,t+1),i=Math.max(2.6,s[n][1]),o=Math.max(2.6,s[r][1]),u=l[r]-l[n]||1;for(let r=e;r<=t;r++){let e=(l[r]-l[n])/u;s[r][1]=Math.max(2.8,i+(o-i)*e+Math.sin(e*Math.PI)*Math.min(3,u*.02))}e=t}let u=[];for(let t=0;t<o;t++,n+=2)u.push([e[n],e[n+1]&1,(e[n+1]>>1)/10]);t.push({way:{hw:r,pts:s,at:l,deck:c,stops:u.sort((e,t)=>e[0]-t[0])},one:i})}return t}var rp=[[1.85,1.45,4.5],[1.95,1.85,4.8],[2.3,2.9,7.4],[2.5,3.1,10.8]];function ip(e){let t=[],n=[],r=[],[i,a,o]=rp[e],s=i/2,c=o/2,l=(e,i,a,o,s)=>{let c=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],l=[o[0]-e[0],o[1]-e[1],o[2]-e[2]],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=Math.hypot(...u)||1;for(let c of[e,i,a,e,a,o])t.push(c[0],c[1],c[2]),n.push(u[0]/d,u[1]/d,u[2]/d),r.push(s)},u=(e,t,n,r,i,a,o,s,c,u,d=c)=>{l([-e,t,r],[e,t,r],[i,a,s],[-i,a,s],d),l([e,t,n],[-e,t,n],[-i,a,o],[i,a,o],d),l([e,t,r],[e,t,n],[i,a,o],[i,a,s],c),l([-e,t,n],[-e,t,r],[-i,a,s],[-i,a,o],c),l([-i,a,s],[i,a,s],[i,a,o],[-i,a,o],u)};e===0?(u(s,.28,-c,c,s*.97,.86,-c*.98,c*.97,0,0),u(s*.93,.86,-c*.8,c*.42,s*.74,a,-c*.5,c*.08,1,0)):e===1?(u(s,.32,-c,c,s*.98,1.02,-c*.99,c*.97,0,0),u(s*.95,1.02,-c*.97,c*.5,s*.82,a,-c*.86,c*.2,1,0)):e===2?(u(s*.9,.5,c*.52,c,s*.86,2.3,c*.56,c*.94,0,0,1),u(s,.75,-c,c*.48,s,a,-c,c*.48,3,3)):u(s,.4,-c,c,s*.97,a,-c*.99,c*.99,4,0);for(let i of[-c*.62,c*.62])for(let a of[-1,1]){let o=e>1?.48:.33;for(let e=0;e<6;e++){let c=e/6*6.2832,l=(e+1)/6*6.2832,u=a*(s+.03);for(let[e,s]of[[o,i],[o+Math.sin(c)*o,i+Math.cos(c)*o],[o+Math.sin(l)*o,i+Math.cos(l)*o]])t.push(u,e,s),n.push(a,0,0),r.push(2)}}let d=new lr;return d.setAttribute(`position`,new J(new Float32Array(t),3)),d.setAttribute(`normal`,new J(new Float32Array(n),3)),d.setAttribute(`aTone`,new J(new Float32Array(r),1)),d}var ap=1.15,op=e=>Eu(new Y({side:2,uniforms:{...Q},vertexShader:`
    attribute vec4 iPos, iDir; attribute float aTone;
    varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vK;
    void main() {
      vec3 f = normalize(iDir.xyz), r = normalize(cross(f, vec3(0.0, 1.0, 0.0))), u = cross(r, f);
      vec3 p = position * ${ap} * length(iDir.xyz); // 길이 = 멀리서 서서히 자라나는 정도
      vP = iPos.xyz + r * p.x + u * p.y + f * p.z;
      vN = r * normal.x + u * normal.y + f * normal.z;
      vL = position; vK = vec3(aTone, iPos.w, iDir.w);
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
    }`,fragmentShader:su+`
    varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vK;
    void main() {
      vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
      if (dot(N, V) < 0.0) N = -N;
      const float L = ${(rp[e][2]/2).toFixed(2)}, W = ${(rp[e][0]/2).toFixed(2)};
      float t = vK.y; int part = int(vK.x + 0.5);
      vec3 paint = t < 0.34 ? vec3(0.72) : t < 0.52 ? vec3(0.035, 0.037, 0.042) : t < 0.68 ? vec3(0.27, 0.285, 0.30) : t < 0.78 ? vec3(0.44, 0.030, 0.025) : t < 0.90 ? vec3(0.045, 0.13, 0.33) : vec3(0.36, 0.31, 0.23);
      vec3 a = paint; float gloss = 0.55; vec3 glow = vec3(0.0);
      if (part == 1) { a = vec3(0.025, 0.032, 0.040); gloss = 1.0; if (vL.y > 1.6 && W > 1.1) a = paint; }
      else if (part == 2) { a = vec3(0.025); gloss = 0.0; }
      else if (part == 3) { a = t < 0.5 ? vec3(0.60, 0.61, 0.60) : t < 0.75 ? vec3(0.07, 0.17, 0.36) : vec3(0.42, 0.30, 0.10); a *= 0.9 + 0.1 * step(0.12, fract(vL.z / 0.6)); gloss = 0.1; }
      else if (part == 4) { // 시내버스
        a = t < 0.5 ? vec3(0.08, 0.32, 0.16) : vec3(0.06, 0.20, 0.50);
        a = mix(a, vec3(0.72), step(vL.y, 1.15));
        float win = step(abs(vL.y - 2.05), 0.52) * step(0.10, fract(vL.z / 1.45));
        a = mix(a, vec3(0.03, 0.04, 0.05), win); glow += vec3(1.25, 1.15, 0.85) * win * uLamp * 0.8; gloss = 0.4;
      }
      // 전조등과 미등
      float lampY = ${e>1?`0.95`:`0.66`};
      float eye = step(abs(abs(vL.x) - W * 0.74), 0.20) * step(abs(vL.y - lampY), 0.13);
      if (vL.z > L * 0.93 && part != 2) { a = mix(a, vec3(0.7), eye); glow += vec3(7.0, 6.3, 4.8) * eye * uLamp; }
      if (vL.z < -L * 0.93 && part != 2) { a = mix(a, vec3(0.35, 0.02, 0.015), eye); glow += vec3(5.0, 0.16, 0.06) * eye * (uLamp * 0.7 + vK.z * 0.9); }
      float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * 0.12, N);
      vec3 c = a * (uLightCol * max(dot(N, uLightDir), 0.0) * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) + lampLight(vP, N));
      vec3 R = reflect(-V, N);
      c += (skyBase(vec3(R.x, abs(R.y) + 0.02, R.z)) * (0.05 + 0.5 * pow(1.0 - max(dot(N, V), 0.0), 3.0)) * nightFar(vP) + uLightCol * sh * 0.5 * pow(max(dot(R, uLightDir), 0.0), 40.0)) * gloss;
      gl_FragColor = vec4(applyFog(c + glow, vP), 1.0);
    }`})),sp=new Y({transparent:!0,depthWrite:!1,blending:2,uniforms:{...Q,uPx:{value:900}},vertexShader:`
    attribute vec4 aDir; uniform float uPx, uLamp; varying vec3 vC; varying vec3 vP;
    void main() {
      vP = position;
      vec3 to = cameraPosition - position; float d = length(to);
      float face = dot(to / d, aDir.xyz);
      int k = int(aDir.w + 0.5); // 0 전조등 1 미등 2 제동등 3 열차 앞머리 4 열차 뒤
      bool red = k == 1 || k == 2 || k == 4;
      float a = red ? smoothstep(-0.25, 0.5, face) : smoothstep(-0.05, 0.75, face);
      vC = (red ? vec3(1.0, 0.045, 0.02) * (k == 2 ? 2.6 : 1.3) : vec3(1.0, 0.90, 0.70) * (k == 3 ? 4.0 : 1.7)) * a * uLamp;
      float size = red ? 0.9 : k == 3 ? 3.4 : 1.7;
      gl_PointSize = a * uLamp < 0.01 ? 0.0 : clamp(size * uPx / d, red ? 1.6 : 2.0, 90.0);
      gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
      if (a * uLamp < 0.01) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    }`,fragmentShader:su+`
    varying vec3 vC; varying vec3 vP;
    void main() {
      float r = length(gl_PointCoord - 0.5) * 2.0;
      if (r > 1.0) discard;
      gl_FragColor = vec4(vC * (exp(-r * r * 9.0) * 1.4 + 0.18 * (1.0 - r) * (1.0 - r)) * (1.0 - fogAmount(vP, cameraPosition)), 1.0);
    }`}),cp=class{max;pos;dir;points;n=0;constructor(e){this.max=e;let t=new lr;t.setAttribute(`position`,this.pos=new J(new Float32Array(e*3),3).setUsage(He)),t.setAttribute(`aDir`,this.dir=new J(new Float32Array(e*4),4).setUsage(He)),this.points=new fi(t,sp),this.points.frustumCulled=!1}static pixels(e){sp.uniforms.uPx.value=e}begin(){this.n=0}add(e,t,n,r,i,a,o){this.n>=this.max||(this.pos.setXYZ(this.n,e,t,n),this.dir.setXYZW(this.n++,r,i,a,o))}end(){this.points.visible=this.n>0&&Q.uLamp.value>.01,this.points.geometry.setDrawRange(0,this.n),this.pos.clearUpdateRanges(),this.dir.clearUpdateRanges(),this.pos.addUpdateRange(0,this.n*3),this.dir.addUpdateRange(0,this.n*4),this.pos.needsUpdate=this.dir.needsUpdate=!0}};function lp(){let e=[],t=[],n=[],r=(r,i,a,o,s,c,l)=>{let u=[[[[r,a,c],[i,a,c],[i,o,c],[r,o,c]],[0,0,1]],[[[i,a,s],[r,a,s],[r,o,s],[i,o,s]],[0,0,-1]],[[[i,a,c],[i,a,s],[i,o,s],[i,o,c]],[1,0,0]],[[[r,a,s],[r,a,c],[r,o,c],[r,o,s]],[-1,0,0]],[[[r,o,c],[i,o,c],[i,o,s],[r,o,s]],[0,1,0]]];for(let[r,i]of u)for(let a of[0,1,2,0,2,3])e.push(...r[a]),t.push(...i),n.push(l)};r(-.12,.12,0,6.3,-.12,.12,0),r(-4.6,0,5.9,6.08,-.08,.08,0),r(-4.9,-2.7,5.45,6.2,-.16,.16,1),r(-.32,.32,2.4,3.6,.1,.34,4);for(let e=0;e<3;e++)r(-4.8+e*.7,-4.2+e*.7,5.54,6.12,.16,.2,5+e);let i=new lr;return i.setAttribute(`position`,new J(new Float32Array(e),3)),i.setAttribute(`normal`,new J(new Float32Array(t),3)),i.setAttribute(`aTone`,new J(new Float32Array(n),1)),i}var up=`
  // 0 초록 1 노랑 2 빨강
  int state(float ph) { float k = mod(uSig + ph * ${13 .toFixed(1)}, ${26 .toFixed(1)}); return k < ${9.8.toFixed(1)} ? 0 : k < ${11.8.toFixed(1)} ? 1 : 2; }
  vec3 tone(int s) { return s == 0 ? vec3(0.05, 1.0, 0.42) : s == 1 ? vec3(1.0, 0.55, 0.03) : vec3(1.0, 0.05, 0.025); }`,dp={value:0},fp=Eu(new Y({uniforms:{...Q,uSig:dp},vertexShader:`attribute vec4 iPos; attribute vec2 iVar; attribute float aTone; varying vec3 vP; varying vec3 vN; varying vec2 vK;
    void main() { float c = cos(iPos.w), s = sin(iPos.w); mat3 r = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); vP = iPos.xyz + r * position; vN = r * normal; vK = vec2(aTone, iVar.x); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:su+`uniform float uSig;`+up+`
    varying vec3 vP; varying vec3 vN; varying vec2 vK;
    void main() {
      vec3 N = normalize(vN), a = vK.x < 0.5 ? vec3(0.42, 0.44, 0.45) : vec3(0.025, 0.03, 0.03), glow = vec3(0.0);
      int s = state(vK.y);
      if (vK.x > 4.5) { int k = int(vK.x + 0.5) - 5; bool on = k == 2 - s; a = vec3(0.03); if (on) glow = tone(s) * mix(1.5, 4.5, uLamp); } // 왼쪽부터 빨강·노랑·초록
      else if (vK.x > 3.5) glow = (s == 2 ? tone(0) : tone(2)) * mix(0.4, 1.5, uLamp) * step(0.5, N.z * N.z + N.x * N.x) * 0.5; // 보행 신호
      float sh = cloudShadow(vP) * sunShadow(vP, N);
      vec3 c = a * (uLightCol * max(dot(N, uLightDir), 0.0) * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) + lampLight(vP, N)) + glow;
      gl_FragColor = vec4(applyFog(c, vP), 1.0);
    }`})),pp=new Y({transparent:!0,depthWrite:!1,blending:2,uniforms:{...Q,uSig:dp,uPx:sp.uniforms.uPx},vertexShader:`attribute vec4 aSig; uniform float uSig, uPx, uLamp; varying vec3 vC; varying vec3 vP;`+up+`
    void main() {
      vP = position; int s = state(aSig.w);
      vec3 to = cameraPosition - position; float d = length(to), f = smoothstep(-0.05, 0.4, dot(to / d, aSig.xyz));
      vec3 p = position + vec3(aSig.z, 0.0, -aSig.x) * (s == 0 ? 0.7 : s == 1 ? 0.0 : -0.7);
      vC = tone(s) * f * uLamp * 1.5;
      gl_Position = f * uLamp < 0.01 || d > 5200.0 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(p, 1.0);
      gl_PointSize = clamp(2.6 * uPx / d, 2.2, 70.0);
    }`,fragmentShader:su+`varying vec3 vC; varying vec3 vP;
    void main() { float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard; gl_FragColor = vec4(vC * (exp(-r * r * 8.0) + 0.15 * (1.0 - r)) * (1.0 - fogAmount(vP, cameraPosition)), 1.0); }`}),mp=class{radius;group=new cn;lanes=[];kit=[];beams;signs=[];scan=0;seed=1;per;count=0;constructor(e,t){this.radius=e,this.per=t;for(let e=0;e<4;e++){let n=ip(e),r=new la;for(let e of Object.keys(n.attributes))r.setAttribute(e,n.attributes[e]);let i=new Vr(new Float32Array(t*4),4).setUsage(He),a=new Vr(new Float32Array(t*4),4).setUsage(He);r.setAttribute(`iPos`,i),r.setAttribute(`iDir`,a),r.instanceCount=0,r.boundingSphere=new tr(new W,1e6);let o=new Lr(r,op(e));o.frustumCulled=!1,this.kit.push({mesh:o,pos:i,dir:a,n:0}),this.group.add(o)}this.beams=new cp(t*8),this.group.add(this.beams.points)}build(e,t,n){if(this.lanes.length)return;let r=(e,t,n,r)=>this.lanes.push({way:e,dir:t,off:n,speed:r,cars:[],lo:0,hi:0,on:!1});for(let{way:e,one:t}of n){let n=e.hw>6?16:e.hw>5?13:11;if(t)for(let t of e.hw>5?[-2,2]:[0])r(e,1,t,n);else for(let t of[1,-1])for(let i of e.hw>10?[1.8,5.1,8.5]:e.hw>6?[1.8,5.1]:[e.hw*.46])r(e,t,i,n)}for(let e of t)if(e.kind===2)for(let t of[-1.9,2])r({hw:4.6,pts:e.pts,at:e.at,deck:[],stops:[]},1,t,t<0?27:22);let i=e.sig.length/5,a=new Float32Array(i*6),o=new Float32Array(i*3),s=new Float32Array(i*4);for(let t=0;t<i;t++){let n=e.sig[t*5],r=e.sig[t*5+1],i=e.sig[t*5+2]/1e3,c=e.sig[t*5+3]/10+.9,l=e.sig[t*5+4],u=Math.sin(i),d=-Math.cos(i),f=-d,p=u,m=n+f*c,h=r+p*c,g=Ml(m,h)-.2,_=Math.atan2(-u,-d);a.set([m,g,h,_,l,t],t*6);let v=Math.cos(_),y=-Math.sin(_);o.set([m-v*3.8,g+5.85,h-y*3.8],t*3),s.set([-u,0,-d,l],t*4)}let c=lp(),l=new Map;for(let e=0;e<i;e++){let t=Math.floor(a[e*6]/1024)+`,`+Math.floor(a[e*6+2]/1024);(l.get(t)??l.set(t,[]).get(t)).push(e)}for(let e of l.values()){let t=new Float32Array(e.length*6),n=new W;e.forEach((e,r)=>{t.set(a.subarray(e*6,e*6+6),r*6),n.add(new W(a[e*6],a[e*6+1],a[e*6+2]))});let r=new la;for(let e of Object.keys(c.attributes))r.setAttribute(e,c.attributes[e]);let i=(n,r)=>{let i=new Float32Array(e.length*r);for(let a=0;a<e.length;a++)for(let e=0;e<r;e++)i[a*r+e]=t[a*6+n+e];return new Vr(i,r)};r.setAttribute(`iPos`,i(0,4)),r.setAttribute(`iVar`,i(4,2)),r.instanceCount=e.length,r.boundingSphere=new tr(n.divideScalar(e.length),800);let o=new Lr(r,fp);this.signs.push(o),this.group.add(o)}let u=new lr;u.setAttribute(`position`,new J(o,3)),u.setAttribute(`aSig`,new J(s,4));let d=new fi(u,pp);d.frustumCulled=!1,this.group.add(d)}car(e,t){let n=Rl(this.seed++,5,401),r=Rl(this.seed,9,402),i=n<.6?0:n<.8?1:n<.93?2:e.way.deck.length?3:2,a=e.speed*(.82+.32*r)*(i>1?.86:1);return{s:t,v:a,want:a,kind:i,len:rp[i][2]*ap,tint:Rl(this.seed,3,403),i:0}}window(e){let t=this.radius;for(let n of this.lanes){let{pts:r,at:i}=n.way,a=-1,o=-1;for(let n=0;n<r.length;n+=3)Math.abs(r[n][0]-e.x)<t&&Math.abs(r[n][2]-e.z)<t&&(a<0&&(a=n),o=n);if(a<0){n.on=!1,n.cars.length=0;continue}let s=i[i.length-1],c=n.dir>0?i[a]:s-i[Math.min(i.length-1,o+2)],l=n.dir>0?i[Math.min(i.length-1,o+2)]:s-i[a],u=n.way.deck.length?n.way.hw>6?62:84:74,d=(e,t)=>{for(let r=e+u*Rl(this.seed++,1,404);r<t;r+=u*(.45+1.1*Rl(this.seed++,2,405)))n.cars.push(this.car(n,r))};n.on?(n.cars=n.cars.filter(e=>e.s>c-60&&e.s<l+60),c<n.lo-6&&d(c,n.lo-6),l>n.hi+6&&d(n.hi+6,l)):(n.cars.length=0,d(c,l),n.on=!0),n.lo=c,n.hi=l,n.cars.sort((e,t)=>t.s-e.s);let f=n.cars[n.cars.length-1];(!f||f.s>c+u*(.5+Rl(this.seed++,4,406)))&&n.cars.push(this.car(n,c+.5))}}update(e,t,n){dp.value=t;for(let e of this.signs)e.visible=e.geometry.boundingSphere.center.distanceTo(n)<2200;(this.scan-=e)<=0&&(this.scan=.5,this.window(n));for(let e of this.kit)e.n=0;this.beams.begin(),this.count=0;let r=Q.uLamp.value>.01,i=Math.min(e,.1);if(n.y<1500)for(let e of this.lanes){if(!e.on)continue;let{pts:a,at:o,stops:s}=e.way,c=o[o.length-1],l=1/0,u=0,d=0;for(let f of e.cars){let p=l-d/2-f.len/2-f.s-2.2,m=f.want;p<26&&(m=Math.min(m,Math.max(0,p>0?u+(p-4)*.55:0)));for(let[n,r,i]of s)p=(e.dir>0?n:c-n)-i-5.4-f.len/2-f.s,p>-1.5&&p<34&&tp(t,r)!==`green`&&!(tp(t,r)===`yellow`&&p<9)&&(m=Math.min(m,p<.8?0:p*.62));let h=m<f.v-.4||f.v<.3;f.v+=Math.max(-9*i,Math.min(2.6*i,m-f.v)),f.v<0&&(f.v=0),f.s+=f.v*i,l=f.s,u=f.v,d=f.len;let g=e.dir>0?f.s:c-f.s;if(g<.5||g>c-.5)continue;let _=Math.min(a.length-2,f.i);for(;_>0&&o[_]>g;)_--;for(;_<a.length-2&&o[_+1]<g;)_++;f.i=_;let v=a[_],y=a[_+1],b=o[_+1]-o[_]||1,x=(g-o[_])/b,S=a[Math.min(a.length-1,_+2)],C=a[Math.max(0,_-1)],w=(y[0]-C[0])*(1-x)+(S[0]-v[0])*x,T=(y[2]-C[2])*(1-x)+(S[2]-v[2])*x,E=(Math.hypot(w,T)||1)*e.dir;w/=E,T/=E;let D=v[0]+(y[0]-v[0])*x-T*e.off,O=v[2]+(y[2]-v[2])*x+w*e.off,k=v[1]+(y[1]-v[1])*x+.1,A=(y[1]-v[1])/b*e.dir,ee=Math.hypot(D-n.x,O-n.z);if(ee>this.radius)continue;let j=this.kit[f.kind],te=Math.min(1,Math.max(.01,(this.radius*.98-ee)/(this.radius*.2)));if(j.n<this.per&&(j.pos.setXYZW(j.n,D,k,O,f.tint),j.dir.setXYZW(j.n++,w*te,A*te,T*te,+!!h),this.count++),r){let e=f.len/2+.1,t=rp[f.kind][0]*.42,n=k+(f.kind>1?1.1:.76);for(let r of ee<420?[-t,t]:[0])this.beams.add(D+w*e-T*r,n+A*e,O+T*e+w*r,w,0,T,0),this.beams.add(D-w*e-T*r,n-A*e,O-T*e+w*r,-w,0,-T,h?2:1)}}}for(let e of this.kit){e.mesh.geometry.instanceCount=e.n,e.mesh.visible=e.n>0;for(let t of[e.pos,e.dir])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*4),t.needsUpdate=!0}this.beams.end()}clear(){for(let e of this.lanes)e.on=!1,e.cars.length=0;this.scan=0}},hp=[5.4,5,4.6];function gp(e){let t=new Map;for(let n of e){let e=n.w??hp[n.kind],r=n.pts,i=e=>{let t=r[Math.max(0,e-1)],n=r[Math.min(r.length-1,e+1)],i=Math.hypot(n[0]-t[0],n[2]-t[2])||1;return[(n[0]-t[0])/i,(n[2]-t[2])/i]},a=0;for(let o=0;o<r.length-1;o++){let s=r[o],c=r[o+1];if(Ml((s[0]+c[0])/2,(s[2]+c[2])/2)>(s[1]+c[1])/2+2.5)continue;let l=Math.floor(s[0]/1536)+`,`+Math.floor(s[2]/1536),u=t.get(l);u||t.set(l,u={pos:[],nor:[],tag:[]});let[d,f]=i(o),[p,m]=i(o+1),h=(e,t,n,r)=>[e[0]-t[1]*n,e[1]+r,e[2]+t[0]*n],g=(e,t,r,i)=>{for(let a of[0,1,2,0,2,3])u.pos.push(...e[a]),u.nor.push(...t),u.tag.push(n.kind*10+r,i[a][0],i[a][1])},_=[d,f],v=[p,m],y=n.at[o],b=n.at[o+1];g([h(s,_,-e,0),h(s,_,e,0),h(c,v,e,0),h(c,v,-e,0)],[0,1,0],0,[[-e,y],[e,y],[e,b],[-e,b]]);for(let t of[-1,1])g([h(s,_,t*e,.9),h(c,v,t*e,.9),h(c,v,t*e,-1.7),h(s,_,t*e,-1.7)],[-f*t,0,d*t],1,[[.9,y],[.9,b],[-1.7,b],[-1.7,y]]),g([h(s,_,t*e,-1.7),h(c,v,t*e,-1.7),h(c,v,0,-2.6),h(s,_,0,-2.6)],[0,-1,0],1,[[0,y],[0,b],[0,b],[0,y]]);a+=b-y;let x=(e,t,n,r,i,a,o)=>{let s=(n,r,i)=>[e+d*n-f*r,i,t+f*n+d*r];for(let e of[-1,1])g([s(-n,e*r,i),s(n,e*r,i),s(n,e*r,a),s(-n,e*r,a)],[-f*e,0,d*e],o,[[0,i],[1,i],[1,a],[0,a]]),g([s(e*n,-r,i),s(e*n,r,i),s(e*n,r,a),s(e*n,-r,a)],[d*e,0,f*e],o,[[0,i],[1,i],[1,a],[0,a]])};if(a>34){a=0;let t=Ml(s[0],s[2]);if(s[1]-t>3.4&&x(s[0],s[2],1.1,2.2,Math.max(t-1,-6),s[1]-1.8,1),n.kind<2)for(let t of[-1,1])x(s[0]-f*e*.9*t,s[2]+d*e*.9*t,.11,.11,s[1],s[1]+6.4,2);else o%3==0&&x(s[0]-f*e*.98,s[2]+d*e*.98,.09,.09,s[1],s[1]+7,2)}if(n.kind<2)for(let t of[-.42,.42])g([h(s,_,e*t,5.7),h(c,v,e*t,5.7),h(c,v,e*t,5.78),h(s,_,e*t,5.78)],[0,0,1],2,[[0,0],[0,0],[0,0],[0,0]])}}let n=new Map;for(let[e,r]of t){let t=new lr;t.setAttribute(`position`,new J(new Float32Array(r.pos),3)),t.setAttribute(`normal`,new J(new Float32Array(r.nor),3)),t.setAttribute(`aTag`,new J(new Float32Array(r.tag),3)),t.computeBoundingSphere(),n.set(e,t)}return n}var _p=()=>Eu(new Y({side:2,uniforms:{...Q},vertexShader:`attribute vec3 aTag; varying vec3 vP; varying vec3 vN; varying vec3 vT; void main() { vP = position; vN = normal; vT = aTag; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:su+`
    varying vec3 vP; varying vec3 vN; varying vec3 vT; uniform float uCarR;
    void main() {
      vec3 N = normalize(vN), V = cameraPosition - vP; float dist = length(V); V /= dist;
      if (dot(N, V) < 0.0) N = -N;
      int tag = int(vT.x + 0.5), kind = tag / 10, part = tag - kind * 10;
      vec4 g = texture2D(uNoise, vP.xz / 9.0), k = texture2D(uNoise, vec2(vT.z, vP.y) / 19.0);
      vec3 a = vec3(0.44, 0.43, 0.41) * (0.8 + 0.35 * k.a), glow = vec3(0.0);
      float px = fwidth(vT.y) + 0.01;
      if (part == 2) a = vec3(0.30, 0.32, 0.33);
      else if (part == 0 && kind < 2) {
        // 자갈 도상과 두 선로
        float t = abs(abs(vT.y) - 2.3);
        a = vec3(0.235, 0.215, 0.195) * (0.7 + 0.6 * g.a);
        a = mix(a, vec3(0.36, 0.35, 0.33), step(t, 1.25) * step(fract(vT.z / 0.75), 0.42) * (1.0 - smoothstep(0.12, 0.4, fwidth(vT.z))));
        a = mix(a, vec3(0.42, 0.40, 0.39), 1.0 - smoothstep(0.06, 0.06 + px, abs(t - 0.72)));
      } else if (part == 0 && kind == 3) {
        a = vec3(0.066, 0.068, 0.074) * (0.8 + 0.4 * g.a);
        a = mix(a, vec3(0.55, 0.40, 0.05), (1.0 - smoothstep(0.10, 0.10 + px, abs(abs(vT.y) - 0.18))) * 0.7);
      } else if (part == 0) {
        a = vec3(0.060, 0.062, 0.068) * (0.8 + 0.4 * g.a);
        float lane = 1.0 - smoothstep(0.09, 0.09 + px, abs(abs(vT.y) - 3.9));
        lane = max(lane, (1.0 - smoothstep(0.08, 0.08 + px, abs(vT.y - 0.1))) * step(fract(vT.z / 10.0), 0.5));
        a = mix(a, vT.y < -3.0 ? vec3(0.62, 0.46, 0.06) : vec3(0.66), lane * 0.8);
        for (int i = 0; i < 2; i++) {
          float c = i == 0 ? -1.9 : 2.0, sp = i == 0 ? 25.0 : 20.0;
          float p = (vT.z - uTime * sp) / 37.0, q = floor(p), h = hash12(vec2(q, c + 9.0 + floor(vP.y * 0.0)));
          float x = (fract(p) - 0.5) * 37.0 + (h - 0.3) * 16.0, y = vT.y - c;
          float gone = smoothstep(uCarR * 0.85, uCarR, dist); // 가까이서는 입체 차가 달린다
          if (h < 0.55 && gone > 0.0) {
            bool big = fract(h * 91.0) < 0.22;
            float L = big ? 5.0 : 2.2, ht = fract(h * 37.0);
            float car = (1.0 - smoothstep(L, L + 0.3, abs(x))) * (1.0 - smoothstep(0.95, 0.95 + px, abs(y)));
            vec3 cc = big ? vec3(0.16, 0.30, 0.55) : ht < 0.4 ? vec3(0.66) : ht < 0.6 ? vec3(0.05) : ht < 0.75 ? vec3(0.42, 0.05, 0.04) : vec3(0.30, 0.32, 0.34);
            a = mix(a, cc, car * gone);
            glow += (vec3(0.9, 0.82, 0.62) * exp(-pow((x - L - 4.0) / 4.5, 2.0) - y * y * 0.8) + vec3(1.9, 0.08, 0.03) * exp(-pow((x + L) / 0.9, 2.0) - y * y)) * uLamp * gone * min(1.0 + dist * 0.0018, 4.0);
          }
        }
        glow += a * vec3(2.6, 1.6, 0.75) * uLamp * 0.8;
      }
      float sh = cloudShadow(vP) * sunShadow(vP, N);
      vec3 light = uLightCol * max(dot(N, uLightDir), 0.0) * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) + lampLight(vP, N);
      gl_FragColor = vec4(applyFog(a * light + glow, vP), 1.0);
    }`}));function vp(){let e=[],t=[],n=[[-.5,.12],[-.5,.72],[-.36,.96],[.36,.96],[.5,.72],[.5,.12]],r=[-.5,-.3,.3,.5];for(let i=0;i<3;i++)for(let a=0;a<6;a++){let[o,s]=n[a],[c,l]=n[(a+1)%6],u=[l-s,-(c-o),0],d=[[o,s,r[i]],[c,l,r[i]],[c,l,r[i+1]],[o,s,r[i+1]]];for(let n of[0,1,2,0,2,3])e.push(...d[n]),t.push(-u[0],-u[1],0)}for(let r of[-.5,.5])for(let i=1;i<5;i++)for(let a of[n[0],n[i],n[i+1]])e.push(a[0],a[1],r),t.push(0,0,Math.sign(r));let i=new lr;return i.setAttribute(`position`,new J(new Float32Array(e),3)),i.setAttribute(`normal`,new J(new Float32Array(t),3)),i}var yp=()=>Eu(new Y({side:2,uniforms:{...Q},vertexShader:`
    attribute vec4 iPos, iDir; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec2 vK;
    void main() {
      float L = iDir.w > 0.5 ? 12.2 : 12.8;
      vec3 p = position * vec3(3.0, 3.7, L);
      float nose = abs(iPos.w) * step(0.4, position.z * sign(iPos.w));
      if (iDir.w > 0.5) { p.y = mix(p.y, 0.5 + p.y * 0.32, nose); p.x *= 1.0 - 0.45 * nose; }
      vec3 f = normalize(iDir.xyz), r = normalize(cross(f, vec3(0.0, 1.0, 0.0))), u = cross(r, f);
      vP = iPos.xyz + r * p.x + u * p.y + f * p.z;
      vN = r * normal.x + u * normal.y + f * normal.z; vL = p; vK = vec2(iDir.w, iPos.w);
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
    }`,fragmentShader:su+`
    varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec2 vK;
    void main() {
      vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
      if (dot(N, V) < 0.0) N = -N;
      bool ktx = vK.x > 0.5;
      float win = step(abs(vL.y - 2.25), 0.42) * step(1.2, abs(vL.x)) * step(0.16, fract(vL.z / 1.5)) * step(abs(vL.z), 5.6);
      vec3 a = ktx ? mix(vec3(0.70, 0.72, 0.74), vec3(0.03, 0.11, 0.30), step(vL.y, 1.35) + step(1.75, vL.y) * step(vL.y, 2.75)) : mix(vec3(0.62, 0.63, 0.64), vec3(0.03, 0.13, 0.42), step(abs(vL.y - 1.35), 0.16) + step(abs(vL.y - 3.0), 0.09));
      a = mix(a, vec3(0.04, 0.05, 0.06), win);
      if (abs(vL.z) > 5.9 && vL.y > 1.9 && vL.y < 2.9 && abs(vK.y) > 0.5) a = vec3(0.03);
      float sh = cloudShadow(vP) * sunShadow(vP, N);
      vec3 c = a * (uLightCol * max(dot(N, uLightDir), 0.0) * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) + lampLight(vP, N));
      vec3 R = reflect(-V, N);
      c += skyBase(vec3(R.x, abs(R.y) + 0.02, R.z)) * (0.05 + 0.4 * pow(1.0 - max(dot(N, V), 0.0), 3.0)) * 0.7;
      // 객차 창: 환한 실내등이 창마다 조금씩 다르게
      float pane = hash12(vec2(floor(vL.z / 1.5), floor(vK.y * 3.0) + 2.0));
      c += (ktx ? vec3(2.7, 2.2, 1.35) : vec3(2.3, 2.45, 2.3)) * win * uLamp * (0.65 + 0.5 * pane) + vec3(4.0, 3.6, 2.6) * uLamp * step(6.0, vL.z * sign(vK.y)) * step(abs(vK.y), 1.1) * step(0.5, abs(vK.y)) * step(abs(vL.y - 1.1), 0.25) * step(0.5, abs(vL.x));
      gl_FragColor = vec4(applyFog(c, vP), 1.0);
    }`}));function bp(e){let t=[];for(let n of e){if(n.kind<2)continue;let e=0;for(let r=0;r<n.pts.length-1;r++){let[i,a,o]=n.pts[r],[s,,c]=n.pts[r+1],l=Math.hypot(s-i,c-o)||1;if(e+=l,e<(n.kind===2?46:26)||Ml(i,o)>a+2.5)continue;e=0;let u=(n.w??hp[n.kind])*.98;t.push(i-(c-o)/l*u,a+6.6,o+(s-i)/l*u,.8)}}return t}var xp=class{group=new cn;lines=[];trains=[];iPos;iDir;mesh=null;beams=new cp(1200);glows=[];lampList=[];lamps(e){if(this.group.visible)for(let t of this.lampList)e.push(t)}build(e,t){if(this.lines.length)return;for(let t=0;t<e.r.length;){let n=e.r[t+1],r=[],i=[0];for(let a=0;a<n;a++)r.push([e.r[t+2+a*3],e.r[t+4+a*3]/10,e.r[t+3+a*3]]),a&&i.push(i[a-1]+Math.hypot(r[a][0]-r[a-1][0],r[a][2]-r[a-1][2]));this.lines.push({kind:e.r[t],pts:r,at:i}),t+=2+n*3}for(let e of t)for(let t=0;t<e.pts.length;t++){if(!e.deck[t])continue;let n=t;for(;n+1<e.pts.length&&e.deck[n+1];)n++;let r=Math.max(0,t-1),i=Math.min(e.pts.length-1,n+1);this.lines.push({kind:3,w:e.hw,pts:e.pts.slice(r,i+1),at:e.at.slice(r,i+1).map(t=>t-e.at[r])}),t=n}this.lampList=bp(this.lines);let n=new Map;for(let e=0;e<this.lampList.length;e+=4){let t=Math.floor(this.lampList[e]/2048)+`,`+Math.floor(this.lampList[e+2]/2048);(n.get(t)??n.set(t,[]).get(t)).push(...this.lampList.slice(e,e+4))}for(let e of n.values()){let t=new Float32Array(e),n=Tf(t,4,20),r=Cf(t,n);this.glows.push({m:r,c:n.center}),this.group.add(r)}this.group.add(this.beams.points);let r=_p();for(let e of gp(this.lines).values())this.group.add(new Lr(e,r));for(let e of this.lines){let t=e.at[e.at.length-1];if(e.kind>1||t<3e3)continue;let n=+(e.kind===0),r=n?7e3:4200;for(let i=900,a=0;i<t;i+=r,a++)for(let a of[1,-1])this.trains.push({line:e,s:(i+(a<0?r/2:0))%t,v:a*(n?62:21),n:n?12:9,ktx:n})}let i=this.trains.reduce((e,t)=>e+t.n,0),a=vp(),o=new la;for(let e of Object.keys(a.attributes))o.setAttribute(e,a.attributes[e]);o.setAttribute(`iPos`,this.iPos=new Vr(new Float32Array(i*4),4)),o.setAttribute(`iDir`,this.iDir=new Vr(new Float32Array(i*4),4)),o.instanceCount=0,o.boundingSphere=new tr(new W,1e6),this.mesh=new Lr(o,yp()),this.mesh.frustumCulled=!1,this.group.add(this.mesh)}on(e,t,n){let r=e.at[e.at.length-1];if(t<0||t>=r)return!1;let i=0,a=e.at.length-1;for(;a-i>1;){let n=i+a>>1;e.at[n]<=t?i=n:a=n}let o=(t-e.at[i])/(e.at[a]-e.at[i]||1),s=e.pts[i],c=e.pts[a];for(let e=0;e<3;e++)n[e]=s[e]+(c[e]-s[e])*o,n[e+3]=c[e]-s[e];return!0}update(e,t){if(!this.mesh)return;let n=Q.uLamp.value>.01;for(let e of this.glows)e.m.visible=n;this.beams.begin();let r=0,i=[];for(let a of this.trains){let o=a.line.at[a.line.at.length-1],s=Math.sign(a.v);if(a.s+=a.v*e,a.s>o+200&&(a.s=-200),a.s<-200&&(a.s=o+200),!(!this.on(a.line,Math.min(o-1,Math.max(1,a.s)),i)||Math.hypot(i[0]-t.x,i[2]-t.z)>5200))for(let e=0;e<a.n;e++){if(!this.on(a.line,a.s-s*e*13.2,i))continue;let t=Math.hypot(i[3],i[5])||1,o=i[3]/t*s,c=i[5]/t*s;if(this.iPos.setXYZW(r,i[0]-c*2.3,i[1]+.25,i[2]+o*2.3,e===0?1:e===a.n-1?-1:0),this.iDir.setXYZW(r,o,i[4]/t*s,c,a.ktx),n&&(e===0||e===a.n-1)){let t=e===0?1:-1,n=6.5*t,r=i[0]-c*2.3+o*n,s=i[2]+o*2.3+c*n;for(let n of[-.8,.8])this.beams.add(r-c*n,i[1]+(a.ktx?1.3:1.5),s+o*n,o*t,0,c*t,e===0?3:4)}r++}}this.beams.end(),this.mesh.geometry.instanceCount=r,this.mesh.visible=r>0,this.iPos.needsUpdate=this.iDir.needsUpdate=!0}near(e,t,n){let r=null;for(let i of this.lines)i.kind===e&&i.pts.forEach((e,a)=>{let o=Math.hypot(e[0]-t,e[2]-n);if(r&&r.d<=o)return;let s=i.pts[Math.max(0,a-3)],c=i.pts[Math.min(i.pts.length-1,a+3)],l=Math.hypot(c[0]-s[0],c[2]-s[2])||1;r={x:e[0],y:e[1],z:e[2],dx:(c[0]-s[0])/l,dz:(c[2]-s[2])/l,d:o}});return r}};function Sp(){let e=new Y({uniforms:{...Q},transparent:!0,depthWrite:!0,blending:5,blendSrc:201,blendDst:205,vertexShader:`
      varying vec3 vP;
      void main() { vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:su+`
      uniform sampler2D uReflTex; uniform mat4 uReflMat; uniform float uReflOn;
      varying vec3 vP;
      vec2 slope(vec2 p, vec2 mv, float s) {
        vec2 q = p / s + mv;
        float e = 1.5 / 512.0;
        float a = texture2D(uNoise, q).g;
        return vec2(texture2D(uNoise, q + vec2(e, 0.0)).g - a, texture2D(uNoise, q + vec2(0.0, e)).g - a);
      }
      void main() {
        vec3 v = cameraPosition - vP;
        float dist = length(v);
        vec3 V = v / dist;
        // 물결은 늘 같은 쪽으로 느리게 흐른다. 손으로 일으킨 바람과는 묶지 않는다(반사는 빛과 카메라에만 반응)
        const vec2 FLOW = vec2(0.46, -0.30);
        vec2 w = FLOW * uTime;
        float gust = smoothstep(0.35, 0.75, texture2D(uNoise, vP.xz / 1500.0 - w * 0.0011).r);
        vec2 s = slope(vP.xz, -w * 0.0060, 170.0) * 1.0 + slope(vP.xz, -w * 0.0135 + 0.3, 61.0) * 0.9 + slope(vP.zx, w.yx * 0.021, 23.0) * 0.6;
        float amp = mix(0.28, 1.35, gust) * 0.95 / (1.0 + dist * 0.0022);
        vec3 N = normalize(vec3(-s.x * amp * 1.9, 1.0, -s.y * amp * 1.9));
        float ndv = max(dot(N, V), 0.0);
        float F = 0.05 + 0.95 * pow(1.0 - ndv, 3.7);
        F = mix(F, min(F, 0.72), smoothstep(300.0, 4000.0, dist) * 0.6);
        vec3 R = reflect(-V, N);
        R.y = abs(R.y) + 0.004;
        R = normalize(R);
        vec3 refl = skyBase(R);
        if (uReflOn > 0.001) {
          vec4 pc = uReflMat * vec4(vP, 1.0);
          vec2 uv = pc.xy / pc.w;
          uv += vec2(N.x * 0.35, N.z * 0.55 + abs(N.x) * 0.25) * (0.35 + 30.0 / (30.0 + dist));
          vec3 m = texture2D(uReflTex, clamp(uv, 0.002, 0.998)).rgb;
          refl = mix(refl, m, uReflOn);
        }
        // 윤슬
        vec3 Ns = normalize(vec3(N.x * 3.2, 1.0, N.z * 3.2));
        float sp = pow(max(dot(reflect(-V, Ns), uLightDir), 0.0), 260.0);
        float broad = pow(max(dot(R, uLightDir), 0.0), 90.0);
        float gl = texture2D(uNoise, vP.xz / 7.0 - w * 0.05).a * texture2D(uNoise, vP.xz / 11.0 + w * 0.04).a;
        float sparkle = smoothstep(0.30, 0.52, gl);
        float sh = cloudShadow(vP);
        vec3 spec = uLightCol * sh * (sp * (0.9 + 5.0 * sparkle) + broad * (0.10 + 0.9 * sparkle));
        vec3 c = refl * F + spec;
        float f = fogAmount(vP, cameraPosition);
        gl_FragColor = vec4(mix(c, fogColor(-V), f), mix(F, 1.0, f));
      }`}),t=new xi(ou*2.2,ou*2.2,24,24);t.rotateX(-Math.PI/2);let n=new Lr(t,e);return n.frustumCulled=!1,n.renderOrder=5,n}var Cp=class{target;cam=new sa;bias=new Nt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);constructor(){this.target=new At(4,4,{type:g,samples:0}),Q.uReflTex.value=this.target.texture}setSize(e,t){this.target.setSize(Math.max(4,Math.round(e)),Math.max(4,Math.round(t)))}render(e,t,n,r){let i=new W().setFromMatrixPosition(n.matrixWorld),a=new W(0,0,-1).transformDirection(n.matrixWorld),o=new W(0,1,0).transformDirection(n.matrixWorld);i.y=-i.y,a.y=-a.y,o.y=-o.y;let s=this.cam;s.position.copy(i),s.up.copy(o),s.lookAt(i.clone().add(a)),s.near=n.near,s.far=n.far,s.projectionMatrix.copy(n.projectionMatrix),s.projectionMatrixInverse.copy(n.projectionMatrixInverse),s.updateMatrixWorld(),Q.uReflMat.value.copy(this.bias).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let c=r.map(e=>e.visible);r.forEach(e=>e.visible=!1),Q.uMirror.value=1,Q.uReflTex.value=null,e.setRenderTarget(this.target),e.clear(),e.render(t,s),Q.uReflTex.value=this.target.texture,Q.uMirror.value=0,r.forEach((e,t)=>e.visible=c[t])}},wp=new URLSearchParams(location.search),Tp=(e,t)=>wp.has(e)?Number(wp.get(e)):t,Ep=ad(),Dp=document.getElementById(`scene`);if(!document.createElement(`canvas`).getContext(`webgl2`))throw document.getElementById(`ui`).textContent=nd.nogl[Ep],Error(`no webgl2`);var Op=matchMedia(`(pointer: coarse)`).matches,kp=e=>ol.includes(e),Ap={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},jp=[wp.get(`theme`),Ap.get(`windpath.theme`)].find(kp)??`asan`,Mp={asan:[-4260,-30,62,84],lake:[2270,4110,60,0],farm:[2270,4110,70,0],snow:[2270,4110,80,0]},Np=wp.get(`detail`)??`mid`,Pp=Tp(`seed`,7);al(Pp);var Fp=new zc({canvas:Dp,antialias:!1,powerPreference:`high-performance`,stencil:!1});Fp.autoClear=!1,Fp.setClearColor(new q(0,0,0),1),Fp.info.autoReset=!1;var Ip=new gn,Lp=new sa(55,1,1,16e3);Q.uNoise.value=Iu();var Rp=new lu({cloudSteps:Op?30:56,cloudScale:.5,msaa:Op?2:4,cloud3d:Lu()}),zp=new Cp,Bp=new Ff(Pp,`lake`),Vp=new $d(Bp),Hp=new uf(Bp,Op?1300:1900,lf[Np],Op?260:480),Up=new wf(Bp,7e3),Wp=new Pf(Bp,Op?4200:7600,Op?1500:2700),Gp=new Af(Bp,Op?520:900),Kp=new xp,qp=new ep,Jp=new mp(Op?620:1050,Op?260:700);Q.uCarR.value=Op?620:1050;var Yp=new Du(Op?1024:2048,Op?1024:2048,Op?6:3),Xp=new If(Op?1024:2048,Op?4096:6144),Zp=new Qu,Qp=new Hf(Op?1024:1536,1536),$p=Sp(),em=yu(),tm=new Nu,nm=new Rd;Ip.add(nm.group,$u(),Vp.group,Hp.group,Up.group,Wp.group,Gp.group,Kp.group,qp.group,Jp.group,$p,em,tm.mesh);var rm=()=>{let e=Mp[jp],t=Tp(`alt`,e[2]),n=Tp(`head`,e[3])*Math.PI/180;return{g:$l(Tp(`x`,e[0]),t,Tp(`z`,e[1]),n),wind:Ul(n,t)}},{g:$,wind:im}=rm(),am=wp.has(`freeze`),om=!1,sm=new Ju(Tp(`time`,qu($.y)));Gu(sm.t,Q);var cm=new nl,lm=0,um=0,dm=new _d,fm=new Xc(e=>_m.playing(e)),pm=()=>{cm.start(),fm.start(cm.context)},mm={sky:!1,land:!0},hm=!1,gm=0,_m=new gd(Ep,jp,om,{start:pm,wind:e=>cm.set(e),music:e=>fm.set(e),home:()=>{},place:e=>{jp=e,Ap.set(`windpath.theme`,e),mm={sky:mm?.sky??!1,land:!0}},night:e=>{om=e,mm={sky:!0,land:mm?.land??!1}},turn:()=>sm.turn()});async function vm(){let e=++gm;if(hm=!1,Vp.clear(),Hp.clear(),Up.clear(),Wp.clear(),Gp.clear(),jp===`asan`){_m.state(!0);try{let t=await Jf(Fp.capabilities.maxTextureSize);if(e!==gm)return;Bp.place(t)}catch{if(e!==gm)return;jp=`lake`,_m.at(jp),_m.state(!1,!0)}}if(ll(jp),Q.uTheme.value=sl[jp],Bp.reset(jp),Wp.active=jp===`asan`,Kp.group.visible=qp.group.visible=Jp.group.visible=jp===`asan`,jp===`asan`){let e=await Jf();if(!Kp.lines.length){let t=np(e.way);Kp.build(e,t.map(e=>e.way)),Jp.build(e,Kp.lines,t),qp.build(Kp),Qp.build(e.roads)}Jp.clear(),_m.state(!1)}else _m.state(!1,jp===`lake`&&!!document.querySelector(`.bad`));qp.version++;let t=rm();Object.assign($,t.g),Object.assign(Vm,$),Object.assign(im,t.wind),Rm.head=$.heading,Rm.pitch=Rm.bank=0,Yp.refresh(),$m=0,hm=!0}wp.get(`ui`)===`0`&&document.getElementById(`ui`).classList.add(`none`);var ym=0,bm=0,xm=new W,Sm=()=>Math.max(-.45,Math.min(.6,(im.alt-$.y)/260));function Cm(e,t,n=26){xm.set(e/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(Lp).sub(Lp.position).normalize();let r=xm.multiplyScalar(n+Math.random()*22).add(Lp.position).sub(em.position);r.y=Math.max(r.y,-3),r.x-=Math.sin(im.dirTo)*12,r.z+=Math.cos(im.dirTo)*12,cm.gust(.16),tm.gust(Km,r,im.dirTo,Sm(),im.power)}var wm=new Map;Dp.addEventListener(`pointerdown`,e=>{_m.hide(),wm.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp,moved:0}),Dp.setPointerCapture(e.pointerId)}),Dp.addEventListener(`pointermove`,e=>{let t=wm.get(e.pointerId);if(!t)return;let n=Math.min(innerWidth,innerHeight);Kl(im,(e.clientX-t.x)/n,(t.y-e.clientY)/n,(e.timeStamp-t.t)/1e3,$.heading,$.y);let r=Math.hypot(e.clientX-t.x,e.clientY-t.y)/n;wm.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp,moved:t.moved+r}),dm.add(e.clientX,e.clientY,e.pointerId),ym+=r,ym>.1&&(ym=0,Cm(e.clientX,e.clientY))});for(let e of[`pointerup`,`pointercancel`])Dp.addEventListener(e,t=>{let n=wm.get(t.pointerId);if(n){if(wm.delete(t.pointerId),pm(),e===`pointerup`&&n.moved<.03){ql(im,t.clientX/innerWidth*2-1,1-t.clientY/innerHeight*2,$.heading,$.y);for(let[e,n]of[[0,0],[-.1,.06],[.09,-.05]])Cm(t.clientX+e*innerWidth,t.clientY+n*innerHeight)}else if(im.sinceTouch<.3)for(let[e,t]of[[.3,.42],[.52,.28],[.72,.5]])Cm(innerWidth*e,innerHeight*t)}});var Tm=new Set;addEventListener(`keydown`,e=>{e.code.startsWith(`Arrow`)&&(Tm.add(e.code),_m.hide(),e.preventDefault())}),addEventListener(`keyup`,e=>Tm.delete(e.code)),addEventListener(`blur`,()=>Tm.clear()),document.addEventListener(`visibilitychange`,()=>{cm.sleep(document.hidden),fm.sleep(document.hidden)});var Em=devicePixelRatio||1,Dm=Math.min(wp.has(`res`)?Tp(`res`,1):Op?2:1.5,Em),Om=new Tu(Dm,Math.min(Dm,Op?1.25:.85),Math.min(Dm,1.5)),km=wp.has(`res`)?Dm:Math.min(Em,Op?2.5:2),Am=1,jm=1;function Mm(e=Om.ratio){let t=Fp.getSize(new U);(Fp.getPixelRatio()!==km||t.x!==innerWidth||t.y!==innerHeight)&&(Fp.setPixelRatio(km),Fp.setSize(innerWidth,innerHeight,!1));let n=new U(Math.round(innerWidth*e),Math.round(innerHeight*e));Rp.setSize(n.x,n.y),zp.setSize(n.x*.5,n.y*.5),Lp.aspect=innerWidth/innerHeight;let r=2*Math.atan(Math.tan(82*Math.PI/180/2)/Lp.aspect)*180/Math.PI;Lp.fov=Math.min(64,Math.max(46,r)),Lp.updateProjectionMatrix(),Am=1+.45*Math.min(1,Math.max(0,(1-Lp.aspect)/.5)),jm=Math.tan(Lp.fov*Math.PI/360)*Lp.aspect;let i=n.y/(2*Math.tan(Lp.fov*Math.PI/360));Up.setPixelScale(i),nm.setPixelScale(i),cp.pixels(i),dm.resize()}addEventListener(`resize`,()=>Mm()),addEventListener(`orientationchange`,()=>{for(let e of[120,450])setTimeout(()=>Mm(),e)}),Mm();var Nm=new W(0,1,0),Pm=new W(1,0,0),Fm=new W(0,0,1),Im=new dt,Lm=new dt,Rm={head:$.heading,pitch:0,bank:0},zm=1/120,Bm=0,Vm={...$},Hm=Q.uEye.value,Um=new W;function Wm(e){let t=e>0?1-Math.exp(-e/.75):1;Rm.head+=($.heading-Rm.head)*t,Rm.pitch+=($.pitch*.62-Rm.pitch)*t,Rm.bank+=($.bank*.34-Rm.bank)*t;let n=Bm/zm,r=(e,t)=>e+(t-e)*n;em.position.set(r(Vm.x,$.x),r(Vm.y,$.y),r(Vm.z,$.z)),em.quaternion.setFromAxisAngle(Nm,-r(Vm.heading,$.heading)).multiply(Im.setFromAxisAngle(Pm,r(Vm.pitch,$.pitch))).multiply(Lm.setFromAxisAngle(Fm,-r(Vm.bank,$.bank))),Lp.quaternion.setFromAxisAngle(Nm,-Rm.head).multiply(Im.setFromAxisAngle(Pm,Rm.pitch-.028)).multiply(Lm.setFromAxisAngle(Fm,-Rm.bank)),Lp.position.set(0,2.35*Am,9.4*Am).applyQuaternion(Lp.quaternion).add(em.position),Lp.position.y=Math.max(Lp.position.y,1.2),Lp.updateMatrixWorld(),Hm.copy(Lp.position),Um.set(Math.sin($.heading),0,-Math.cos($.heading))}var Gm=0,Km=100,qm=0,Jm=Q.uCloudOff.value,Ym=new U(Math.sin(im.dir)*6,-Math.cos(im.dir)*6),Xm=Q.uWind.value;function Zm(e){let t=+!!Tm.has(`ArrowRight`)-!!Tm.has(`ArrowLeft`),n=+!!Tm.has(`ArrowUp`)-!!Tm.has(`ArrowDown`);(t||n)&&(Kl(im,t*.75*e,n*.75*e,e,$.heading,$.y,.75),ym+=.75*e,ym>.075&&(ym=0,Cm(innerWidth*(.25+.5*Math.random()),innerHeight*(.3+.35*Math.random())))),Jl(im,$.x,$.y,$.z,Km,e),tu($,im,Km,nu,e),!wp.has(`time`)&&_m.flying&&(sm.step($.y,e),om!==sm.dark&&_m.sky(om=sm.dark))}function Qm(e){requestAnimationFrame(Qm);let t=Math.min(.1,(e-Gm)/1e3||0);if(Gm=e,am)Km+=t;else for(Bm+=t;Bm>=zm;)Object.assign(Vm,$),Zm(zm),Km+=zm,Bm-=zm;eh(t);let n=wp.has(`res`)?null:Om.update(t);n!==null&&qm>.99&&Mm(n)}var $m=0;function eh(e){Wm(am?0:e),Q.uTime.value=Km+Bm,Zp.update(e,Rm.head,Q.uNight.value);let{expo:t}=Gu(sm.t,Q);Rp.expo=t,Q.uAurora.value=Math.min(1,Math.max(0,($.y-1080)/140))*.85;let n=Math.sin(im.dir),r=-Math.cos(im.dir);Xm.x+=(n*(.45+1.5*im.power)-Xm.x)*Math.min(1,e*.6),Xm.y+=(r*(.45+1.5*im.power)-Xm.y)*Math.min(1,e*.6),Ym.x+=(n*6-Ym.x)*Math.min(1,e/40),Ym.y+=(r*6-Ym.y)*Math.min(1,e/40),Jm.x-=Ym.x*e,Jm.y-=Ym.y*e,hm&&(Vp.update(Hm),Hp.update(Hm,Ml(Hm.x,Hm.z)),Up.update(Hm),Wp.update(Hm),Gp.update(Hm),jp===`asan`&&(Kp.update(am?0:e,Hm),Jp.update(am?0:e,Km,Hm),qp.update())),Bp.pump(),fm.mood(jp,sm.t>2.5,e),$p.position.set(Math.round(Hm.x/200)*200,0,Math.round(Hm.z/200)*200),$p.updateMatrixWorld(),nm.update(e,Km,$,jm,sm.t),tm.update(Km,em.position,Um,im.dir,Sm()*.6,im.power),(Km>um||Km<um-1)&&(um=Km+.4,lm=hm?Ll($.x,$.y,$.z):0),cm.update(im.power,lm,Km),dm.draw(),im.sinceTouch<5&&Km>bm&&(bm=Km+.7,im.sinceTouch>.3&&Cm(innerWidth*(.12+.76*Math.random()),innerHeight*(.12+.5*Math.random()),16)),Fp.info.reset(),Xp.update(Fp,Lp,Hm,Up.version+Wp.version+qp.version,()=>{let e=[];return Up.lamps(e),Wp.lamps(e),qp.lamps(e),Kp.lamps(e),new Float32Array(e)}),hm&&jp===`asan`&&Qp.update(Fp,Hm),Hp.simple(!0),hm&&Yp.update(Fp,Ip,Hm,Um,Math.max(0,Ml(Hm.x,Hm.z)));let i=1-Math.min(1,Math.max(0,(Hm.y-420)/160));if(Q.uReflOn.value=i,i>0&&zp.render(Fp,Ip,Lp,[$p,tm.mesh]),Hp.simple(!1),$m=hm&&Bp.pending<6?$m+1:$m,mm){if(qm=Math.max(0,qm-e/.45),qm<=0){let e=mm;mm=null,(e.sky||e.land)&&(sm=new Ju(Tp(`time`,om?4:qu(Mp[jp][2])),om)),e.land?vm():$m=Math.min($m,1)}}else $m>3&&(qm=am?1:Math.min(1,qm+e/1.8));Rp.render(Fp,Ip,Lp,qm*qm*(3-2*qm))}requestAnimationFrame(Qm),Object.assign(window,{__wind:{g:$,wind:im,flyers:nm,meteors:Zp,sound:cm,spread:()=>jm,renderer:Fp,U:Q,jobs:Bp,scene:Ip,place:()=>jp,music:fm,traffic:Jp,sky:()=>sm.t,ready:()=>Bp.pending===0&&$m>10,ratio:()=>Om.ratio}});