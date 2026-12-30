(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,P=37489,ue=37490,de=37491,fe=37808,pe=37809,me=37810,he=37811,ge=37812,_e=37813,ve=37814,ye=37815,be=37816,xe=37817,Se=37818,Ce=37819,we=37820,Te=37821,Ee=36492,De=36494,Oe=36495,ke=36283,Ae=36284,je=36285,Me=36286,Ne=2300,Pe=2301,F=2302,Fe=2303,Ie=2400,Le=2401,I=2402,Re=3200,ze=`srgb`,L=`srgb-linear`,R=`linear`,Be=`srgb`,Ve=7680,He=35044,Ue=35048,We=`300 es`,Ge=2e3;function Ke(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qe(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Je(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ye(){let e=Je(`canvas`);return e.style.display=`block`,e}var Xe={};function Ze(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Qe(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=Qe(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $e(...e){let t=e.join(` `);t in Xe||(Xe[t]=!0,z(...e))}function et(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),it=Math.PI/180,at=180/Math.PI;function ot(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(rt[e&255]+rt[e>>8&255]+rt[e>>16&255]+rt[e>>24&255]+`-`+rt[t&255]+rt[t>>8&255]+`-`+rt[t>>16&15|64]+rt[t>>24&255]+`-`+rt[n&63|128]+rt[n>>8&255]+`-`+rt[n>>16&255]+rt[n>>24&255]+rt[r&255]+rt[r>>8&255]+rt[r>>16&255]+rt[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function st(e,t){return(e%t+t)%t}function ct(e,t,n){return(1-n)*e+n*t}function lt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ut(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dt(e,t){if(t.constructor===Float32Array)return e;let n=ut(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ft(e,t){if(t.constructor===Float32Array)return e;let n=ut(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ht.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ht.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mt.copy(this).projectOnVector(e),this.sub(mt)}reflect(e){return this.sub(mt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mt=new U,ht=new pt,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return $e(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(gt.makeScale(e,t)),this}rotate(e){return $e(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(gt.makeRotation(-e)),this}translate(e,t){return $e(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(gt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gt=new W,_t=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vt=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yt(){let e={enabled:!0,workingColorSpace:L,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=bt(e.r),e.g=bt(e.g),e.b=bt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=xt(e.r),e.g=xt(e.g),e.b=xt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?R:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[L]:{primaries:t,whitePoint:r,transfer:R,toXYZ:_t,fromXYZ:vt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:_t,fromXYZ:vt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),e}var G=yt();function bt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function xt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var St,Ct=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{St===void 0&&(St=Je(`canvas`)),St.width=e.width,St.height=e.height;let t=St.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=St}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Je(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=bt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(bt(t[e]/255)*255):t[e]=bt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},wt=0,Tt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wt++}),this.uuid=ot(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Et(r[t].image)):e.push(Et(r[t]))}else e=Et(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ct.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var Dt=0,Ot=new U,kt=class r extends nt{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dt++}),this.uuid=ot(),this.name=``,this.source=new Tt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ot).x}get height(){return this.source.getSize(Ot).y}get depth(){return this.source.getSize(Ot).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null,kt.DEFAULT_MAPPING=300,kt.DEFAULT_ANISOTROPY=1;var At=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jt=class extends nt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new kt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Tt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Mt=class extends jt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nt=class extends kt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pt=class extends kt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ft=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/It.setFromMatrixColumn(e,0).length(),i=1/It.setFromMatrixColumn(e,1).length(),a=1/It.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rt,e,zt)}lookAt(e,t,n){let r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Bt.crossVectors(n,Ht),Bt.lengthSq()===0&&(Math.abs(n.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Bt.crossVectors(n,Ht)),Bt.normalize(),Vt.crossVectors(Ht,Bt),r[0]=Bt.x,r[4]=Vt.x,r[8]=Ht.x,r[1]=Bt.y,r[5]=Vt.y,r[9]=Ht.y,r[2]=Bt.z,r[6]=Vt.z,r[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=It.set(r[0],r[1],r[2]).length(),o=It.set(r[4],r[5],r[6]).length(),s=It.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Lt.copy(this);let c=1/a,l=1/o,u=1/s;return Lt.elements[0]*=c,Lt.elements[1]*=c,Lt.elements[2]*=c,Lt.elements[4]*=l,Lt.elements[5]*=l,Lt.elements[6]*=l,Lt.elements[8]*=u,Lt.elements[9]*=u,Lt.elements[10]*=u,t.setFromRotationMatrix(Lt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ge,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},It=new U,Lt=new Ft,Rt=new U(0,0,0),zt=new U(1,1,1),Bt=new U,Vt=new U,Ht=new U,Ut=new Ft,Wt=new pt,Gt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ut.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ut,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wt.setFromEuler(this),this.setFromQuaternion(Wt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gt.DEFAULT_ORDER=`XYZ`;var Kt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},qt=0,Jt=new U,Yt=new pt,Xt=new Ft,Zt=new U,Qt=new U,$t=new U,en=new pt,tn=new U(1,0,0),nn=new U(0,1,0),rn=new U(0,0,1),an={type:`added`},on={type:`removed`},sn={type:`childadded`,child:null},cn={type:`childremoved`,child:null},ln=class e extends nt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qt++}),this.uuid=ot(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new Gt,r=new pt,i=new U(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new W}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Yt.setFromAxisAngle(e,t),this.quaternion.multiply(Yt),this}rotateOnWorldAxis(e,t){return Yt.setFromAxisAngle(e,t),this.quaternion.premultiply(Yt),this}rotateX(e){return this.rotateOnAxis(tn,e)}rotateY(e){return this.rotateOnAxis(nn,e)}rotateZ(e){return this.rotateOnAxis(rn,e)}translateOnAxis(e,t){return Jt.copy(e).applyQuaternion(this.quaternion),this.position.add(Jt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tn,e)}translateY(e){return this.translateOnAxis(nn,e)}translateZ(e){return this.translateOnAxis(rn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xt.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zt.copy(e):Zt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Qt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xt.lookAt(Qt,Zt,this.up):Xt.lookAt(Zt,Qt,this.up),this.quaternion.setFromRotationMatrix(Xt),r&&(Xt.extractRotation(r.matrixWorld),Yt.setFromRotationMatrix(Xt),this.quaternion.premultiply(Yt.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(on),cn.child=e,this.dispatchEvent(cn),cn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(an),sn.child=e,this.dispatchEvent(sn),sn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qt,e,$t),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qt,en,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};ln.DEFAULT_UP=new U(0,1,0),ln.DEFAULT_MATRIX_AUTO_UPDATE=!0,ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=class extends ln{constructor(){super(),this.isGroup=!0,this.type=`Group`}},dn={type:`move`},fn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},hn={h:0,s:0,l:0};function gn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ze){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=st(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gn(i,r,e+1/3),this.g=gn(i,r,e),this.b=gn(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=ze){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ze){let n=pn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bt(e.r),this.g=bt(e.g),this.b=bt(e.b),this}copyLinearToSRGB(e){return this.r=xt(e.r),this.g=xt(e.g),this.b=xt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ze){return G.workingToColorSpace(_n.copy(this),e),Math.round(V(_n.r*255,0,255))*65536+Math.round(V(_n.g*255,0,255))*256+Math.round(V(_n.b*255,0,255))}getHexString(e=ze){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(_n.copy(this),t);let n=_n.r,r=_n.g,i=_n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=ze){G.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,r=_n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mn),this.setHSL(mn.h+e,mn.s+t,mn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mn),e.getHSL(hn);let n=ct(mn.h,hn.h,t),r=ct(mn.s,hn.s,t),i=ct(mn.l,hn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new K;K.NAMES=pn;var vn=class extends ln{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gt,this.environmentIntensity=1,this.environmentRotation=new Gt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yn=new U,bn=new U,xn=new U,Sn=new U,Cn=new U,wn=new U,Tn=new U,En=new U,Dn=new U,On=new U,kn=new At,An=new At,jn=new At,Mn=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yn.subVectors(e,t),r.cross(yn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yn.subVectors(r,t),bn.subVectors(n,t),xn.subVectors(e,t);let a=yn.dot(yn),o=yn.dot(bn),s=yn.dot(xn),c=bn.dot(bn),l=bn.dot(xn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Sn)!==null&&Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Sn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Sn.x),s.addScaledVector(a,Sn.y),s.addScaledVector(o,Sn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return kn.setScalar(0),An.setScalar(0),jn.setScalar(0),kn.fromBufferAttribute(e,t),An.fromBufferAttribute(e,n),jn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(kn,i.x),a.addScaledVector(An,i.y),a.addScaledVector(jn,i.z),a}static isFrontFacing(e,t,n,r){return yn.subVectors(n,t),bn.subVectors(e,t),yn.cross(bn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),yn.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Cn.subVectors(r,n),wn.subVectors(i,n),En.subVectors(e,n);let s=Cn.dot(En),c=wn.dot(En);if(s<=0&&c<=0)return t.copy(n);Dn.subVectors(e,r);let l=Cn.dot(Dn),u=wn.dot(Dn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Cn,a);On.subVectors(e,i);let f=Cn.dot(On),p=wn.dot(On);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Tn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Tn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Cn,a).addScaledVector(wn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Nn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Fn):Fn.fromBufferAttribute(r,t),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),In.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),In.copy(e.boundingBox)),In.applyMatrix4(e.matrixWorld),this.union(In)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Un),Wn.subVectors(this.max,Un),Ln.subVectors(e.a,Un),Rn.subVectors(e.b,Un),zn.subVectors(e.c,Un),Bn.subVectors(Rn,Ln),Vn.subVectors(zn,Rn),Hn.subVectors(Ln,zn);let t=[0,-Bn.z,Bn.y,0,-Vn.z,Vn.y,0,-Hn.z,Hn.y,Bn.z,0,-Bn.x,Vn.z,0,-Vn.x,Hn.z,0,-Hn.x,-Bn.y,Bn.x,0,-Vn.y,Vn.x,0,-Hn.y,Hn.x,0];return!qn(t,Ln,Rn,zn,Wn)||(t=[1,0,0,0,1,0,0,0,1],!qn(t,Ln,Rn,zn,Wn))?!1:(Gn.crossVectors(Bn,Vn),t=[Gn.x,Gn.y,Gn.z],qn(t,Ln,Rn,zn,Wn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pn=[new U,new U,new U,new U,new U,new U,new U,new U],Fn=new U,In=new Nn,Ln=new U,Rn=new U,zn=new U,Bn=new U,Vn=new U,Hn=new U,Un=new U,Wn=new U,Gn=new U,Kn=new U;function qn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Kn.fromArray(e,a);let o=i.x*Math.abs(Kn.x)+i.y*Math.abs(Kn.y)+i.z*Math.abs(Kn.z),s=t.dot(Kn),c=n.dot(Kn),l=r.dot(Kn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Jn=new U,Yn=new H,Xn=0,q=class extends nt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=He,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:ut(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix3(e),this.setXY(t,Yn.x,Yn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix3(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?dt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.array):Math.round(e*t)}},Zn=class extends q{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Qn=class extends q{constructor(e,t,n){super(new Uint32Array(e),t,n)}},$n=class extends q{constructor(e,t,n){super(new Float32Array(e),t,n)}},er=new Nn,tr=new U,nr=new U,rr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?er.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(tr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(nr)),this.expandByPoint(tr.copy(e.center).sub(nr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ir=0,ar=new Ft,or=new ln,sr=new U,cr=new Nn,lr=new Nn,ur=new U,dr=class e extends nt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=ot(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ke(e)?Qn:Zn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ar.makeRotationFromQuaternion(e),this.applyMatrix4(ar),this}rotateX(e){return ar.makeRotationX(e),this.applyMatrix4(ar),this}rotateY(e){return ar.makeRotationY(e),this.applyMatrix4(ar),this}rotateZ(e){return ar.makeRotationZ(e),this.applyMatrix4(ar),this}translate(e,t,n){return ar.makeTranslation(e,t,n),this.applyMatrix4(ar),this}scale(e,t,n){return ar.makeScale(e,t,n),this.applyMatrix4(ar),this}lookAt(e){return or.lookAt(e),or.updateMatrix(),this.applyMatrix4(or.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new $n(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];cr.setFromBufferAttribute(n),this.morphTargetsRelative?(ur.addVectors(this.boundingBox.min,cr.min),this.boundingBox.expandByPoint(ur),ur.addVectors(this.boundingBox.max,cr.max),this.boundingBox.expandByPoint(ur)):(this.boundingBox.expandByPoint(cr.min),this.boundingBox.expandByPoint(cr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(cr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];lr.setFromBufferAttribute(n),this.morphTargetsRelative?(ur.addVectors(cr.min,lr.min),cr.expandByPoint(ur),ur.addVectors(cr.max,lr.max),cr.expandByPoint(ur)):(cr.expandByPoint(lr.min),cr.expandByPoint(lr.max))}cr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ur.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ur));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ur.fromBufferAttribute(a,t),o&&(sr.fromBufferAttribute(e,t),ur.add(sr)),r=Math.max(r,n.distanceToSquared(ur))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new q(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new q(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ur.fromBufferAttribute(e,t),ur.normalize(),e.setXYZ(t,ur.x,ur.y,ur.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new q(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=He,this.updateRanges=[],this.version=0,this.uuid=ot()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=pr(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pr(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ot()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var mr=new U,hr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ut(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix4(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyNormalMatrix(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.transformDirection(e),this.setXYZ(t,mr.x,mr.y,mr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Ze(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new q(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ze(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?dt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ft(e,this.data.array):Math.round(e*t)}},gr=new U,_r=new U,vr=new W,yr=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gr.subVectors(n,t).cross(_r.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vr.getNormalMatrix(e),r=this.coplanarPoint(gr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},br=0,xr=class extends nt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=ot(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ve,this.stencilZFail=Ve,this.stencilZPass=Ve,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new yr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Sr=new U,Cr=new U,wr=new U,Tr=new U,Er=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sr.copy(this.origin).addScaledVector(this.direction,t),Sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cr.copy(e).add(t).multiplyScalar(.5),wr.copy(t).sub(e).normalize(),Tr.copy(this.origin).sub(Cr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(wr),o=Tr.dot(this.direction),s=-Tr.dot(wr),c=Tr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cr).addScaledVector(wr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Sr.subVectors(e.center,this.origin);let n=Sr.dot(this.direction),r=Sr.dot(Sr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Sr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,P=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(le<0||P<0||ue<0)return null}else if((le<0||P<0||ue<0)&&(le>0||P>0||ue>0))return null;let de=le+P+ue;if(de===0)return null;let fe=N*(le*D+P*A+ue*te);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dr=class extends xr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Or=new Ft,kr=new Er,Ar=new rr,jr=new U,Mr=new U,Nr=new U,Pr=new U,Fr=new U,Ir=new U,Lr=new U,Rr=new U,zr=class extends ln{constructor(e=new dr,t=new Dr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Ir.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Fr.fromBufferAttribute(s,e),a?Ir.addScaledVector(Fr,r):Ir.addScaledVector(Fr.sub(t),r))}t.add(Ir)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),kr.copy(e.ray).recast(e.near),Ar.containsPoint(kr.origin)===!1&&(kr.intersectSphere(Ar,jr)===null||kr.origin.distanceToSquared(jr)>(e.far-e.near)**2)||(Or.copy(i).invert(),kr.copy(e.ray).applyMatrix4(Or),(n.boundingBox===null||kr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,kr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Vr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Vr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Vr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Vr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Br(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Rr.copy(s),Rr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Rr);return l<n.near||l>n.far?null:{distance:l,point:Rr.clone(),object:e}}function Vr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Mr),e.getVertexPosition(c,Nr),e.getVertexPosition(l,Pr);let u=Br(e,t,n,r,Mr,Nr,Pr,Lr);if(u){let e=new U;Mn.getBarycoord(Lr,Mr,Nr,Pr,e),i&&(u.uv=Mn.getInterpolatedAttribute(i,s,c,l,e,new H)),a&&(u.uv1=Mn.getInterpolatedAttribute(a,s,c,l,e,new H)),o&&(u.normal=Mn.getInterpolatedAttribute(o,s,c,l,e,new U),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new U,materialIndex:0};Mn.getNormal(Mr,Nr,Pr,t.normal),u.face=t,u.barycoord=e}return u}var Hr=class extends kt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ur=class extends q{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new rr,Gr=new H(.5,.5),Kr=new U,qr=class{constructor(e=new yr,t=new yr,n=new yr,r=new yr,i=new yr,a=new yr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ge,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476+Gr.distanceTo(e.center),Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Kr.x=r.normal.x>0?e.max.x:e.min.x,Kr.y=r.normal.y>0?e.max.y:e.min.y,Kr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jr=new Ft,Yr=class e{constructor(){this.coordinateSystem=Ge,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Jr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new qr),n[e].setFromProjectionMatrix(Jr,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new qr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Xr=class extends xr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zr=new U,Qr=new U,$r=new Ft,ei=new Er,ti=new rr,ni=new U,ri=new U,ii=class extends ln{constructor(e=new dr,t=new Xr){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Zr.fromBufferAttribute(t,e-1),Qr.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Zr.distanceTo(Qr);e.setAttribute(`lineDistance`,new $n(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ti.copy(n.boundingSphere),ti.applyMatrix4(r),ti.radius+=i,e.ray.intersectsSphere(ti)===!1)return;$r.copy(r).invert(),ei.copy(e.ray).applyMatrix4($r);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ai(this,e,ei,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ai(this,e,ei,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ai(this,e,ei,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ai(this,e,ei,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ai(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Zr.fromBufferAttribute(s,i),Qr.fromBufferAttribute(s,a),n.distanceSqToSegment(Zr,Qr,ni,ri)>r)return;ni.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(ni);if(!(c<t.near||c>t.far))return{distance:c,point:ri.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var oi=new U,si=new U,ci=class extends ii{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)oi.fromBufferAttribute(t,e),si.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+oi.distanceTo(si);e.setAttribute(`lineDistance`,new $n(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},li=class extends xr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ui=new Ft,di=new Er,fi=new rr,pi=new U,mi=class extends ln{constructor(e=new dr,t=new li){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fi.copy(n.boundingSphere),fi.applyMatrix4(r),fi.radius+=i,e.ray.intersectsSphere(fi)===!1)return;ui.copy(r).invert(),di.copy(e.ray).applyMatrix4(ui);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);pi.fromBufferAttribute(l,n),hi(pi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)pi.fromBufferAttribute(l,a),hi(pi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hi(e,t,n,r,i,a,o){let s=di.distanceSqToPoint(e);if(s<n){let n=new U;di.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gi=class extends kt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_i=class extends kt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Tt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},vi=class extends _i{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},yi=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bi=class e extends dr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new $n(c,3)),this.setAttribute(`normal`,new $n(l,3)),this.setAttribute(`uv`,new $n(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},xi=class e extends dr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new $n(i,3)),this.setAttribute(`normal`,new $n(i.slice(),3)),this.setAttribute(`uv`,new $n(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Si=class e extends xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Ci=class e extends dr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new $n(p,3)),this.setAttribute(`normal`,new $n(m,3)),this.setAttribute(`uv`,new $n(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},wi=class e extends dr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new $n(p,3)),this.setAttribute(`normal`,new $n(m,3)),this.setAttribute(`uv`,new $n(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ti(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Di(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Di(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ei(e){let t={};for(let n=0;n<e.length;n++){let r=Ti(e[n]);for(let e in r)t[e]=r[e]}return t}function Di(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Oi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ki(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var Ai={clone:Ti,merge:Ei},ji=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mi=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,J=class extends xr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ji,this.fragmentShader=Mi,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ti(e.uniforms),this.uniformsGroups=Oi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new At().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ft().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ni=class extends J{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Pi=class extends xr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Re,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fi=class extends xr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ii(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Li(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ri=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},zi=class extends Ri{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ie,endingEnd:Ie}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Le:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Le:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Bi=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Vi=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hi=class extends Ri{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Gi(n,t,g,y,r);i[p]=Ui(x,o,_,b,m)}return i}};function Ui(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Wi(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Gi(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ui(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Wi(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ki=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Ii(t,this.TimeBufferType),this.values=Ii(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ii(e.times,Array),values:Ii(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Li(e.settings)&&(n.settings={inTangents:Ii(e.settings.inTangents,Array),outTangents:Ii(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hi(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ne:t=this.InterpolantFactoryMethodDiscrete;break;case Pe:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case Fe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ne;case this.InterpolantFactoryMethodLinear:return Pe;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return Fe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Li(this.settings)&&(qi(this.settings.inTangents,e),qi(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Li(this.settings)&&(Ji(this.settings.inTangents,e),Ji(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&qe(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Li(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function qi(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ji(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ki.prototype.ValueTypeName=``,Ki.prototype.TimeBufferType=Float32Array,Ki.prototype.ValueBufferType=Float32Array,Ki.prototype.DefaultInterpolation=Pe;var Yi=class extends Ki{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName=`bool`,Yi.prototype.ValueBufferType=Array,Yi.prototype.DefaultInterpolation=Ne,Yi.prototype.InterpolantFactoryMethodLinear=void 0,Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}};Xi.prototype.ValueTypeName=`color`;var Zi=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}};Zi.prototype.ValueTypeName=`number`;var Qi=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)pt.slerpFlat(i,0,a,c-o,a,c,s);return i}},$i=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Qi(this.times,this.values,this.getValueSize(),e)}};$i.prototype.ValueTypeName=`quaternion`,$i.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends Ki{constructor(e,t,n){super(e,t,n)}};ea.prototype.ValueTypeName=`string`,ea.prototype.ValueBufferType=Array,ea.prototype.DefaultInterpolation=Ne,ea.prototype.InterpolantFactoryMethodLinear=void 0,ea.prototype.InterpolantFactoryMethodSmooth=void 0;var ta=class extends Ki{constructor(e,t,n,r){super(e,t,n,r)}};ta.prototype.ValueTypeName=`vector`;var na={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(ra(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!ra(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function ra(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ia=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},aa=class{constructor(e){this.manager=e===void 0?ia:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};aa.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var oa=new WeakMap,sa=class extends aa{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=na.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=oa.get(a);e===void 0&&(e=[],oa.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Je(`img`);function s(){l(),t&&t(this);let n=oa.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}oa.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),na.remove(`image:${e}`);let n=oa.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}oa.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),na.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ca=class extends aa{constructor(e){super(e)}load(e,t,n,r){let i=new kt,a=new sa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},la=new U,ua=new pt,da=new U,fa=class extends ln{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Ge,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(la,ua,da),da.x===1&&da.y===1&&da.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ua,da.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(la,ua,da),da.x===1&&da.y===1&&da.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ua,da.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pa=new U,ma=new H,ha=new H,ga=class extends fa{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=at*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(it*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return at*2*Math.atan(Math.tan(it*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pa.x,pa.y).multiplyScalar(-e/pa.z),pa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pa.x,pa.y).multiplyScalar(-e/pa.z)}getViewSize(e,t){return this.getViewBounds(e,ma,ha),t.subVectors(ha,ma)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(it*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},_a=class extends fa{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},va=class extends dr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ya=-90,ba=1,xa=class extends ln{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ga(ya,ba,e,t);r.layers=this.layers,this.add(r);let i=new ga(ya,ba,e,t);i.layers=this.layers,this.add(i);let a=new ga(ya,ba,e,t);a.layers=this.layers,this.add(a);let o=new ga(ya,ba,e,t);o.layers=this.layers,this.add(o);let s=new ga(ya,ba,e,t);s.layers=this.layers,this.add(s);let c=new ga(ya,ba,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sa=class extends ga{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ca=`\\[\\]\\.:\\/`,wa=RegExp(`[\\[\\]\\.:\\/]`,`g`),Ta=`[^\\[\\]\\.:\\/]`,Ea=`[^`+Ca.replace(`\\.`,``)+`]`,Da=`((?:WC+[\\/:])*)`.replace(`WC`,Ta),Oa=`(WCOD+)?`.replace(`WCOD`,Ea),ka=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Ta),Aa=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Ta),ja=RegExp(`^`+Da+Oa+ka+Aa+`$`),Ma=[`material`,`materials`,`bones`,`map`],Na=class{constructor(e,t,n){let r=n||Pa.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pa=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wa,``)}static parseTrackName(e){let t=ja.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Ma.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;B(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pa.Composite=Na,Pa.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Pa.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Pa.prototype.GetterByBindingType=[Pa.prototype._getValue_direct,Pa.prototype._getValue_array,Pa.prototype._getValue_arrayElement,Pa.prototype._getValue_toArray],Pa.prototype.SetterByBindingTypeAndVersioning=[[Pa.prototype._setValue_direct,Pa.prototype._setValue_direct_setNeedsUpdate,Pa.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pa.prototype._setValue_array,Pa.prototype._setValue_array_setNeedsUpdate,Pa.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pa.prototype._setValue_arrayElement,Pa.prototype._setValue_arrayElement_setNeedsUpdate,Pa.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pa.prototype._setValue_fromArray,Pa.prototype._setValue_fromArray_setNeedsUpdate,Pa.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fa=class extends fr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Ia(e,t,n,r){let i=La(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case P:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ee:case De:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*8;case je:case Me:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function La(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ra(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function za(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},Ba={basic:{uniforms:Ei([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:Ei([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:Ei([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:Ei([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:Ei([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new K(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:Ei([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:Ei([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:Ei([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:Ei([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:Ei([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:Ei([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:Ei([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:Ei([X.lights,X.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Ba.physical={uniforms:Ei([Ba.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var Va={r:0,b:0,g:0},Ha=new Ft,Ua=new W;Ua.set(-1,0,0,0,1,0,0,0,1);function Wa(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new zr(new bi(1,1,1),new J({name:`BackgroundCubeMaterial`,uniforms:Ti(Ba.backgroundCube.uniforms),vertexShader:Ba.backgroundCube.vertexShader,fragmentShader:Ba.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ha.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ua),l.material.toneMapped=G.getTransfer(i.colorSpace)!==Be,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new zr(new Ci(2,2),new J({name:`BackgroundMaterial`,uniforms:Ti(Ba.background.uniforms),vertexShader:Ba.background.vertexShader,fragmentShader:Ba.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==Be,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Va,ki(e)),n.buffers.color.setClear(Va.r,Va.g,Va.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ga(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ka(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function qa(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Ja(e){let t=this,n=null,r=0,i=!1,a=!1,o=new yr,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ya=class extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bi(5,5,5),i=new J({name:`CubemapFromEquirect`,uniforms:Ti(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new zr(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new xa(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Xa=256,Za=3,Qa=20,$a=256,eo=16,to=3,no=new U,ro=new K,io=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xa(1,10,null),this._boxMesh=new zr(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=no}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ro));let h=new xa(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xa,lt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Xa:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ao(e,!1,!1),n=Math.log2(e)-Za;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ao(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=fo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=so(),this._integrationMaterial=co());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/eo);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-to)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/($a*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lo());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ao(e,t,n){return new Ya(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:L,depthBuffer:n})}function oo(e,t,n){return new J({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function so(){return oo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$a}u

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
	`)}function co(){return oo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eo}},`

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
	`)}function lo(){return oo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qa}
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
	`)}function uo(){return oo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function fo(){return oo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function po(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new Ya(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new io(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new io(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function mo(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&$e(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ho(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Qn:Zn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function go(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function _o(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function vo(e,t,n){let r=new WeakMap,i=new At;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new Nt(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function yo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var bo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function xo(e,t,n,r,i,a){let o=new Mt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new dr;u.setAttribute(`position`,new $n([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new $n([0,2,0,0,2,0],2));let d=new Ni({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new zr(u,d),p=new _a(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Mt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new Mt(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new _i(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},G.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=bo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var So=new kt,Co=new _i(1,1),wo=new vi(1),To=new Nt,Eo=new Pt,Do=new gi,Oo=[],ko=[],Ao=new Float32Array(16),jo=new Float32Array(9),Mo=new Float32Array(4);function No(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Oo[i];if(a===void 0&&(a=new Float32Array(i),Oo[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Po(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Fo(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Io(e,t){let n=ko[t];n===void 0&&(n=new Int32Array(t),ko[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Lo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ro(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Po(n,t))return;e.uniform2fv(this.addr,t),Fo(n,t)}}function zo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Po(n,t))return;e.uniform3fv(this.addr,t),Fo(n,t)}}function Bo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Po(n,t))return;e.uniform4fv(this.addr,t),Fo(n,t)}}function Vo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Po(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Fo(n,t)}else{if(Po(n,r))return;Mo.set(r),e.uniformMatrix2fv(this.addr,!1,Mo),Fo(n,r)}}function Ho(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Po(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Fo(n,t)}else{if(Po(n,r))return;jo.set(r),e.uniformMatrix3fv(this.addr,!1,jo),Fo(n,r)}}function Uo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Po(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Fo(n,t)}else{if(Po(n,r))return;Ao.set(r),e.uniformMatrix4fv(this.addr,!1,Ao),Fo(n,r)}}function Wo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Go(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Po(n,t))return;e.uniform2iv(this.addr,t),Fo(n,t)}}function Ko(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Po(n,t))return;e.uniform3iv(this.addr,t),Fo(n,t)}}function qo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Po(n,t))return;e.uniform4iv(this.addr,t),Fo(n,t)}}function Jo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Yo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Po(n,t))return;e.uniform2uiv(this.addr,t),Fo(n,t)}}function Xo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Po(n,t))return;e.uniform3uiv(this.addr,t),Fo(n,t)}}function Zo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Po(n,t))return;e.uniform4uiv(this.addr,t),Fo(n,t)}}function Qo(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function $o(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Qo(Co):So,n.setTexture2D(t||a,i)}function es(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Eo,i)}function ts(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Qo(wo):Do,n.setTextureCube(t||a,i)}function ns(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||To,i)}function rs(e){switch(e){case 5126:return Lo;case 35664:return Ro;case 35665:return zo;case 35666:return Bo;case 35674:return Vo;case 35675:return Ho;case 35676:return Uo;case 5124:case 35670:return Wo;case 35667:case 35671:return Go;case 35668:case 35672:return Ko;case 35669:case 35673:return qo;case 5125:return Jo;case 36294:return Yo;case 36295:return Xo;case 36296:return Zo;case 35678:case 36198:case 36298:case 36306:case 35682:return $o;case 35679:case 36299:case 36307:return es;case 35680:case 36300:case 36308:case 36293:return ts;case 36289:case 36303:case 36311:case 36292:return ns}}function is(e,t){e.uniform1fv(this.addr,t)}function as(e,t){let n=No(t,this.size,2);e.uniform2fv(this.addr,n)}function os(e,t){let n=No(t,this.size,3);e.uniform3fv(this.addr,n)}function ss(e,t){let n=No(t,this.size,4);e.uniform4fv(this.addr,n)}function cs(e,t){let n=No(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ls(e,t){let n=No(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function us(e,t){let n=No(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ds(e,t){e.uniform1iv(this.addr,t)}function fs(e,t){e.uniform2iv(this.addr,t)}function ps(e,t){e.uniform3iv(this.addr,t)}function ms(e,t){e.uniform4iv(this.addr,t)}function hs(e,t){e.uniform1uiv(this.addr,t)}function gs(e,t){e.uniform2uiv(this.addr,t)}function _s(e,t){e.uniform3uiv(this.addr,t)}function vs(e,t){e.uniform4uiv(this.addr,t)}function ys(e,t,n){let r=this.cache,i=t.length,a=Io(n,i);Po(r,a)||(e.uniform1iv(this.addr,a),Fo(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Qo(Co):So;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function bs(e,t,n){let r=this.cache,i=t.length,a=Io(n,i);Po(r,a)||(e.uniform1iv(this.addr,a),Fo(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Eo,a[e])}function xs(e,t,n){let r=this.cache,i=t.length,a=Io(n,i);Po(r,a)||(e.uniform1iv(this.addr,a),Fo(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Qo(wo):Do;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ss(e,t,n){let r=this.cache,i=t.length,a=Io(n,i);Po(r,a)||(e.uniform1iv(this.addr,a),Fo(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||To,a[e])}function Cs(e){switch(e){case 5126:return is;case 35664:return as;case 35665:return os;case 35666:return ss;case 35674:return cs;case 35675:return ls;case 35676:return us;case 5124:case 35670:return ds;case 35667:case 35671:return fs;case 35668:case 35672:return ps;case 35669:case 35673:return ms;case 5125:return hs;case 36294:return gs;case 36295:return _s;case 36296:return vs;case 35678:case 36198:case 36298:case 36306:case 35682:return ys;case 35679:case 36299:case 36307:return bs;case 35680:case 36300:case 36308:case 36293:return xs;case 36289:case 36303:case 36311:case 36292:return Ss}}var ws=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rs(t.type)}},Ts=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cs(t.type)}},Es=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Ds=/(\w+)(\])?(\[|\.)?/g;function Os(e,t){e.seq.push(t),e.map[t.id]=t}function ks(e,t,n){let r=e.name,i=r.length;for(Ds.lastIndex=0;;){let a=Ds.exec(r),o=Ds.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Os(n,l===void 0?new ws(s,e,t):new Ts(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Es(s),Os(n,e)),n=e}}}var As=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ks(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function js(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ms=37297,Ns=0;function Ps(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Fs=new W;function Is(e){G._getMatrix(Fs,G.workingColorSpace,e);let t=`mat3( ${Fs.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case R:return[t,`LinearTransferOETF`];case Be:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ls(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ps(e.getShaderSource(t),r)}return i}function Rs(e,t){let n=Is(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var zs={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Bs(e,t){let n=zs[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Vs=new U;function Hs(){return G.getLuminanceCoefficients(Vs),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Vs.x.toFixed(4)}, ${Vs.y.toFixed(4)}, ${Vs.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Us(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ks).join(`
`)}function Ws(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Gs(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ks(e){return e!==``}function qs(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Js(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ys=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xs(e){return e.replace(Ys,Zs)}function Zs(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Xs(n)}var Qs=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $s(e){return e.replace(Qs,ec)}function ec(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function tc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var nc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function rc(e){return nc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ic={302:`ENVMAP_MODE_REFRACTION`};function ac(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ic[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var oc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function sc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:oc[e.combine]||`ENVMAP_BLENDING_NONE`}function cc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=rc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ac(n),d=sc(n),f=Us(n),p=Ws(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ks).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Ks).join(`
`),g.length>0&&(g+=`
`)):(h=[tc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ks).join(`
`),g=[tc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:Bs(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,Rs(`linearToOutputTexel`,n.outputColorSpace),Hs(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ks).join(`
`)),o=Xs(o),o=qs(o,n),o=Js(o,n),s=Xs(s),s=qs(s,n),s=Js(s,n),o=$s(o),s=$s(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=js(i,i.VERTEX_SHADER,v),x=js(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Ls(i,b,`vertex`),n=Ls(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new As(i,m),w=Gs(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Ms)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ns++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var lc=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dc(e),t.set(e,n)),n}},dc=class{constructor(e){this.id=lc++,this.code=e,this.usedTimes=0}};function fc(e){return e===1030||e===37490||e===36285}function pc(e,t,n,r,i,a){let o=new Kt,s=new uc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ba[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,P=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,we=ge&&!!i.iridescenceMap,Te=ge&&!!i.iridescenceThicknessMap,Ee=_e&&!!i.sheenColorMap,De=_e&&!!i.sheenRoughnessMap,Oe=!!i.specularMap,ke=!!i.specularColorMap,Ae=!!i.specularIntensityMap,je=ve&&!!i.transmissionMap,Me=ve&&!!i.thicknessMap,Ne=!!i.gradientMap,Pe=!!i.alphaMap,F=i.alphaTest>0,Fe=!!i.alphaHash,Ie=!!i.extensions,Le=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Le=e.toneMapping);let I=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?I.length-1:null,envMapSize:re?I[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&fc(i.normalMap.format),metalnessMap:P,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:_e,sheenColorMap:Ee,sheenRoughnessMap:De,specularMap:Oe,specularColorMap:ke,specularIntensityMap:Ae,transmission:ve,transmissionMap:je,thicknessMap:Me,gradientMap:Ne,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Pe,alphaTest:F,alphaHash:Fe,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:P&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:De&&p(i.sheenRoughnessMap.channel),specularMapUv:Oe&&p(i.specularMap.channel),specularColorMapUv:ke&&p(i.specularColorMap.channel),specularIntensityMapUv:Ae&&p(i.specularIntensityMap.channel),transmissionMapUv:je&&p(i.transmissionMap.channel),thicknessMapUv:Me&&p(i.thicknessMap.channel),alphaMapUv:Pe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Pe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ie&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ie&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ba[t];n=Ai.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new cc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function mc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function hc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _c(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||hc),r.length>1&&r.sort(t||gc),i.length>1&&i.sort(t||gc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function vc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new _c,e.set(t,[i])):n>=r.length?(i=new _c,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function yc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new K};break;case`SpotLight`:n={position:new U,direction:new U,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function bc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var xc=0;function Sc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Cc(e){let t=new yc,n=bc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new Ft,o=new Ft;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Sc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=xc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function wc(e){let t=new Cc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Tc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new wc(e),t.set(n,[a])):r>=i.length?(a=new wc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ec=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dc=`uniform sampler2D shadow_pass;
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
}`,Oc=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],kc=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ac=new Ft,jc=new U,Mc=new U;function Nc(e,t,n){let i=new qr,a=new H,s=new H,c=new At,l=new Pi,u=new Fi,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new J({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:Ec,fragmentShader:Dc}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new dr;y.setAttribute(`position`,new q(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new zr(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){z(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Mt(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new _i(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new Ya(a.x),p.map.depthTexture=new vi(a.x,m)):(p.map=new Mt(a.x,a.y),p.map.depthTexture=new _i(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),jc.setFromMatrixPosition(d.matrixWorld),e.position.copy(jc),Mc.copy(e.position),Mc.add(Oc[t]),e.up.copy(kc[t]),e.lookAt(Mc),e.updateMatrixWorld(),n.makeTranslation(-jc.x,-jc.y,-jc.z),Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Ac,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new Mt(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Pc(e,t){function n(){let t=!1,n=new At,r=null,i=new At(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new At().fromArray(ie),se=new At().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),P(e.CULL_FACE),ge(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(te&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function we(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function F(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function I(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function L(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new K(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:F,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:Re,uniformBlockBinding:ze,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:I,reset:L}}function Fc(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Je(`canvas`)}function O(e,t,n){let r=1,i=L(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?R:G.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),P(e)}function se(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function P(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(){ue=0}function fe(){return ue}function pe(e){ue=e}function me(){let e=ue;return e>=p.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e}function he(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ge(e,t){let n=f.get(e);if(e.isVideoTexture&&Re(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{De(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function _e(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))}function ve(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?De(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function ye(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Oe(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let be={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},xe={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},Se={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function Ce(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,be[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,be[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,be[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,xe[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,xe[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,Se[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function we(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=he(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function Te(e,t,n){return Math.floor(Math.floor(e/n)/t)}function Ee(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=Te(r.start,t.width,4),c=Te(n.start,t.width,4);r.start<=o+1&&s===c&&Te(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function De(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=we(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=G.getPrimaries(G.workingColorSpace),n=t.colorSpace===``?null:G.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=ze(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);Ce(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&Ee(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=Ia(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=Ia(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=L(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=L(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Oe(e,t,n){if(t.image.length!==6)return;let r=we(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=G.getPrimaries(G.workingColorSpace),o=t.colorSpace===``?null:G.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=ze(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);Ce(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=L(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ke(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Le(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ae(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;I(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Le(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Le(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);I(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Le(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Le(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function je(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?ye(t.depthTexture,0):ge(t.depthTexture,0);let o=i.__webglTexture,s=Le(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)I(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Me(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)je(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?je(t.__webglFramebuffer[0],e,0):je(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),Ae(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),Ae(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Ne(e,t,n){let r=f.get(e);t!==void 0&&ke(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Me(e)}function Pe(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&I(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Le(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),Ae(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),Ce(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ke(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ke(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),Ce(o,r),ke(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),Ce(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ke(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ke(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Me(e)}function F(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}}let Fe=[];function Ie(e){if(e.samples>0){if(I(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Fe.length=0,Fe.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Fe.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Fe))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Le(e){return Math.min(p.maxSamples,e.samples)}function I(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Re(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ze(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function L(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=me,this.resetTextureUnits=de,this.getTextureUnits=fe,this.setTextureUnits=pe,this.setTexture2D=ge,this.setTexture2DArray=_e,this.setTexture3D=ve,this.setTextureCube=ye,this.rebindTextures=Ne,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=I,this.dispose=se}function Ic(e,t){function n(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Lc=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rc=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new yi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new J({vertexShader:Lc,fragmentShader:Rc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zr(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends nt{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new zc,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new H,k=null,A=null,ee=new ga;ee.viewport=new At;let j=new ga;j.viewport=new At;let te=[ee,j],M=new Sa,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new fn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new fn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new fn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Mt(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new _i(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Mt(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=at*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new ga,o.layers.enable(n),o.viewport=new At,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new yi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let P=new Ra;P.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},Vc=new Ft,Hc=new W;Hc.set(-1,0,0,0,1,0,0,0,1);function Uc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ki(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Vc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Hc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Wc(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Gc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kc=null;function qc(){return Kc===null&&(Kc=new Hr(Gc,16,16,k,g),Kc.name=`DFG_LUT`,Kc.minFilter=o,Kc.magFilter=o,Kc.wrapS=t,Kc.wrapT=t,Kc.generateMipmaps=!1,Kc.needsUpdate=!0),Kc}var Jc=class{constructor(e={}){let{canvas:t=Ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=ze;let ce=0,le=0,P=null,ue=-1,de=null,fe=new At,pe=new At,me=null,he=new K(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new At(0,0,_e,ve),Ce=new At(0,0,_e,ve),we=!1,Te=new qr,Ee=new Yr,De=!1,Oe=!1,ke=new Ft,Ae=new U,je=new At,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Pe(){return P===null?ye:1}let F=n;function Fe(e,n){return t.getContext(e,n)}let Ie,Le,I,Re,L,R,Be,Ve,He,Ue,We,Ke,qe,Je,Xe,Qe,$e,tt,nt,rt,it,at,ot;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,ut,!1),F===null){let t=`webgl2`;if(F=Fe(t,e),F===null)throw Fe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}V()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),B(`WebGLRenderer: `+e.message),e}function V(){Ie=new mo(F),Ie.init(),it=new Ic(F,Ie),Le=new qa(F,Ie,e,it),I=new Pc(F,Ie),Le.reversedDepthBuffer&&h&&I.buffers.depth.setReversed(!0),ae=F.createFramebuffer(),oe=F.createFramebuffer(),se=F.createFramebuffer(),Re=new _o(F),L=new mc,R=new Fc(F,Ie,I,L,Le,it,Re),Be=new po(N),Ve=new za(F),at=new Ga(F,Ve),He=new ho(F,Ve,Re,at),Ue=new yo(F,He,Ve,at,Re),tt=new vo(F,Le,R),Xe=new Ja(L),We=new pc(N,Be,Ie,Le,at,Xe),Ke=new Uc(N,L),qe=new vc,Je=new Tc(Ie),$e=new Wa(N,Be,I,Ue,x,s),Qe=new Nc(N,Ue,Le),ot=new Wc(F,Re,Le,I),nt=new Ka(F,Ie,Re),rt=new go(F,Ie,Re),Re.programs=We.programs,N.capabilities=Le,N.extensions=Ie,N.properties=L,N.renderLists=qe,N.shadowMap=Qe,N.state=I,N.info=Re}S!==1009&&(ne=new xo(S,t.width,t.height,o,r,i));let st=new Bc(N,F);this.xr=st,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ie.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){st.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),I.viewport(fe.copy(Se).multiplyScalar(Pe()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),I.scissor(pe.copy(Ce).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){I.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=C.has(t)}if(e){let e=P.texture.type,t=w.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,F.clearBufferuiv(F.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,F.clearBufferiv(F.COLOR,0,E))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,ut,!1),$e.dispose(),qe.dispose(),Je.dispose(),R.dispose(),L.dispose(),Be.dispose(),Ue.dispose(),He.dispose(),at.dispose(),ot.dispose(),We.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,W),st.removeEventListener(`sessionend`,gt),_t.stop()};function ct(e){e.preventDefault(),Ze(`WebGLRenderer: Context Lost.`),re=!0}function lt(){Ze(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=Qe.enabled,n=Qe.autoUpdate,r=Qe.needsUpdate,i=Qe.type;V(),Re.autoReset=e,Qe.enabled=t,Qe.autoUpdate=n,Qe.needsUpdate=r,Qe.type=i}function ut(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),ft(t)}function ft(e){H(e),L.remove(e)}function H(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ot(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;at.setup(i,r,s,n,c);let h,g=nt;if(c!==null&&(h=Ve.get(c),g=rt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Pe()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Pe()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Ie.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function pt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),De===!0&&Xe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Je.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),Oe=this.localClippingEnabled,De=Xe.init(this.clippingPlanes,Oe),De===!0&&Xe.setGlobalState(this.clippingPlanes,t),ie!==null&&Qe.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pt(o,n,t,e),r.add(o)}else pt(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ie.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mt=null;function ht(e){mt&&mt(e)}function W(){_t.stop()}function gt(){_t.start()}let _t=new Ra;_t.setAnimationLoop(ht),typeof self<`u`&&_t.setContext(self),this.setAnimationLoop=function(e){mt=e,st.setAnimationLoop(e),e===null?_t.stop():_t.start()},st.addEventListener(`sessionstart`,W),st.addEventListener(`sessionend`,gt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(N,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,P),j=Je.get(e,M.length),j.init(t),j.state.textureUnits=R.getTextureUnits(),M.push(j),ke.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(ke,Ge,t.reversedDepth),Oe=this.localClippingEnabled,De=Xe.init(this.clippingPlanes,Oe),k=qe.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&vt(e,t,-1/0,N.sortObjects)}vt(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(be,xe),Ne=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ne&&$e.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),De===!0&&Xe.beginShadows();let i=j.state.shadowsArray;if(Qe.render(i,e,t),De===!0&&Xe.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];bt(n,r,e,a)}Ne&&$e.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yt(k,e,n,n.viewport)}}else r.length>0&&bt(n,r,e,t),Ne&&$e.render(e),yt(k,e,t)}P!==null&&le===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),at.resetDefaultState(),ue=-1,de=null,M.pop(),M.length>0?(j=M[M.length-1],R.setTextureUnits(j.state.textureUnits),De===!0&&Xe.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function vt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ke);let i=Ue.update(e),a=e.material;a.visible&&k.push(e,i,a,n,je.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(ke)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,je.z,s,t)}}else a.visible&&k.push(e,i,a,n,je.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vt(i[e],t,n,r)}function yt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),De===!0&&Xe.setGlobalState(N.clippingPlanes,n),r&&I.viewport(fe.copy(r)),i.length>0&&xt(i,t,n),a.length>0&&xt(a,t,n),o.length>0&&xt(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function bt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Ie.has(`EXT_color_buffer_half_float`)||Ie.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new Mt(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Le.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(he),ge=N.getClearAlpha(),ge<1&&N.setClearColor(16777215,.5),N.clear(),Ne&&$e.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),De===!0&&Xe.setGlobalState(N.clippingPlanes,r),xt(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Ie.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(he,ge),p!==void 0&&(r.viewport=p),N.toneMapping=f}function xt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=Me);let r=L.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Dt(e,s),d}else s.uniforms=We.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Xe.uniform),Dt(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=As.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Dt(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=Me),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?N.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:G.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),y=j.state.lights;if(De===!0&&(Oe===!0||e!==de)){let t=e===de&&r.id===ue;Xe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Xe.numPlanes||v.numIntersection!==Xe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Tt(r,t,i,s,h):wt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(I.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==ue&&(ue=r.id,w=!0),C||de!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(F,`projectionMatrix`,e.projectionMatrix),E.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(F,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&E.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(F,`sunShadowMap`,y.state.sunShadowMap,R),y.state.directionalShadowMap.length>0&&E.setValue(F,`directionalShadowMap`,y.state.directionalShadowMap,R),y.state.spotShadowMap.length>0&&E.setValue(F,`spotShadowMap`,y.state.spotShadowMap,R),y.state.pointShadowMap.length>0&&E.setValue(F,`pointShadowMap`,y.state.pointShadowMap,R)),i.isSkinnedMesh){E.setOptional(F,i,`bindMatrix`),E.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(E.setOptional(F,i,`batchingTexture`),E.setValue(F,`batchingTexture`,i._matricesTexture,R),E.setOptional(F,i,`batchingIdTexture`),E.setValue(F,`batchingIdTexture`,i._indirectTexture,R),E.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&tt.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=qc()),w){if(E.setValue(F,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&kt(O,T),a&&r.fog===!0&&Ke.refreshFogUniforms(O,a),Ke.refreshMaterialUniforms(O,r,ye,ve,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}As.upload(F,Et(v),O,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(As.upload(F,Et(v),O,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(F,`center`,i.center),E.setValue(F,`modelViewMatrix`,i.modelViewMatrix),E.setValue(F,`normalMatrix`,i.normalMatrix),E.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,S),ot.bind(n,S)}}return S}function kt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,I.viewport(fe),I.scissor(pe),I.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=ae),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(fe),I.scissor(pe),I.setScissorTest(me),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Nt(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){I.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,it.convert(c),it.convert(l),a)}finally{let e=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){I.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,it.convert(l),it.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=P===null?null:L.get(P).__webglFramebuffer;I.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await et(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=it.convert(t.format),_=it.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,oe),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,I.reset(),at.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ge}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}},Yc={bach:{ko:`바흐`,en:`J. S. Bach`,ja:`バッハ`},chopin:{ko:`쇼팽`,en:`Chopin`,ja:`ショパン`},schumann:{ko:`슈만`,en:`Schumann`,ja:`シューマン`},mendelssohn:{ko:`멘델스존`,en:`Mendelssohn`,ja:`メンデルスゾーン`},schubert:{ko:`슈베르트`,en:`Schubert`,ja:`シューベルト`},grieg:{ko:`그리그`,en:`Grieg`,ja:`グリーグ`},beethoven:{ko:`베토벤`,en:`Beethoven`,ja:`ベートーヴェン`},debussy:{ko:`드뷔시`,en:`Debussy`,ja:`ドビュッシー`},satie:{ko:`사티`,en:`Satie`,ja:`サティ`}},Xc=e=>({ko:e,en:e,ja:e}),Zc=Xc(`Musopen`),Qc={ko:`폴 피트먼`,en:`Paul Pitman`,ja:`ポール・ピットマン`},$c=(e,t,n)=>({ko:e,en:t,ja:n}),el=[{id:`goldberg-aria`,when:`day`,by:`bach`,name:$c(`골드베르크 변주곡 「아리아」`,`Goldberg Variations, Aria`,`ゴルトベルク変奏曲「アリア」`),play:$c(`이시자카 기미코`,`Kimiko Ishizaka`,`石坂紀美子`)},{id:`nocturne-9-2`,when:`day`,by:`chopin`,name:$c(`녹턴 Op.9-2`,`Nocturne Op. 9 No. 2`,`夜想曲 Op.9-2`),play:Zc},{id:`prelude-28-15`,when:`day`,by:`chopin`,name:$c(`전주곡 「빗방울」`,`Prelude “Raindrop”`,`前奏曲「雨だれ」`),play:Zc},{id:`prelude-28-13`,when:`day`,by:`chopin`,name:$c(`전주곡 Op.28-13`,`Prelude Op. 28 No. 13`,`前奏曲 Op.28-13`),play:Zc},{id:`waltz-a-minor`,when:`day`,by:`chopin`,name:$c(`왈츠 가단조`,`Waltz in A minor`,`ワルツ イ短調`),play:Zc},{id:`traumerei`,when:`day`,by:`schumann`,name:$c(`「트로이메라이」`,`“Träumerei”`,`「トロイメライ」`),play:Zc},{id:`gondola-30-6`,when:`day`,by:`mendelssohn`,name:$c(`「베네치아의 뱃노래」 Op.30-6`,`Venetian Boat Song Op. 30 No. 6`,`「ヴェネツィアの舟歌」Op.30-6`),play:Xc(`Membeth`)},{id:`schubert-664-2`,when:`day`,by:`schubert`,name:$c(`소나타 D.664 2악장`,`Sonata D. 664, II`,`ソナタ D.664 第2楽章`),play:Zc},{id:`grieg-concerto-2`,when:`day`,by:`grieg`,name:$c(`피아노 협주곡 2악장`,`Piano Concerto, II. Adagio`,`ピアノ協奏曲 第2楽章`),play:Zc},{id:`moonlight-1`,when:`night`,by:`beethoven`,name:$c(`「월광」 1악장`,`“Moonlight” Sonata, I`,`「月光」第1楽章`),play:Qc},{id:`pathetique-2`,when:`night`,by:`beethoven`,name:$c(`「비창」 2악장`,`“Pathétique” Sonata, II`,`「悲愴」第2楽章`),play:Qc},{id:`nocturne-27-2`,when:`night`,by:`chopin`,name:$c(`녹턴 Op.27-2`,`Nocturne Op. 27 No. 2`,`夜想曲 Op.27-2`),play:Zc},{id:`nocturne-9-1`,when:`night`,by:`chopin`,name:$c(`녹턴 Op.9-1`,`Nocturne Op. 9 No. 1`,`夜想曲 Op.9-1`),play:Zc},{id:`nocturne-c-sharp`,when:`night`,by:`chopin`,name:$c(`녹턴 올림다단조`,`Nocturne in C-sharp minor`,`夜想曲 嬰ハ短調`),play:Zc},{id:`nocturne-72-1`,when:`night`,by:`chopin`,name:$c(`녹턴 Op.72-1`,`Nocturne Op. 72 No. 1`,`夜想曲 Op.72-1`),play:Zc},{id:`child-asleep`,when:`night`,by:`schumann`,name:$c(`「잠드는 아이」`,`“Child Falling Asleep”`,`「眠りに入る子供」`),play:Zc},{id:`schubert-784-2`,when:`night`,by:`schubert`,name:$c(`소나타 D.784 2악장`,`Sonata D. 784, II`,`ソナタ D.784 第2楽章`),play:Zc},{id:`clair-de-lune`,when:`night`,by:`debussy`,name:$c(`「달빛」`,`“Clair de lune”`,`「月の光」`),play:$c(`라우런스 후드하르트 (CC BY 3.0)`,`Laurens Goedhart (CC BY 3.0)`,`Laurens Goedhart (CC BY 3.0)`)},{id:`gymnopedie-1`,when:`both`,by:`satie`,name:$c(`짐노페디 1번`,`Gymnopédie No. 1`,`ジムノペディ 第1番`),play:$c(`케빈 매클라우드 (CC BY 3.0)`,`Kevin MacLeod (CC BY 3.0)`,`Kevin MacLeod (CC BY 3.0)`)}],tl={asan:[`nocturne-9-2`,`schubert-664-2`,`grieg-concerto-2`,`clair-de-lune`,`nocturne-27-2`,`nocturne-72-1`],lake:[`gondola-30-6`,`prelude-28-15`,`moonlight-1`,`nocturne-9-1`,`nocturne-c-sharp`],farm:[`traumerei`,`waltz-a-minor`,`prelude-28-13`,`child-asleep`,`pathetique-2`],snow:[`goldberg-aria`,`gymnopedie-1`,`schubert-784-2`,`clair-de-lune`]};function nl(e,t,n,r=Math.random()){let i=el.filter(e=>e.when===`both`||e.when===`night`===t),a=i.filter(e=>!n.includes(e.id));a.length||(a=i.filter(e=>e.id!==n[n.length-1]));let o=a.filter(t=>tl[e]?.includes(t.id)),s=o.length?o:a;return s[Math.min(s.length-1,Math.floor(r*s.length))]}var rl=(e,t)=>`${Yc[e.by][t]} — ${e.name[t]} · ${e.play[t]}`,il=.8,al=class{show;el=new Audio;gain=null;ctx=null;heard=[];now=null;night=!1;place=`asan`;wrong=0;busy=!1;fails=0;on=!0;constructor(e){this.show=e,this.el.preload=`none`,this.el.addEventListener(`ended`,()=>void this.next(0)),this.el.addEventListener(`playing`,()=>{this.fails=0,this.show(this.now)}),this.el.addEventListener(`error`,()=>{this.now&&++this.fails<4&&setTimeout(()=>void this.next(0),3e3*this.fails)})}start(e){if(this.now)this.on&&this.el.paused&&!this.busy&&this.el.play().catch(()=>{});else{if(e){this.ctx=e;try{this.gain=e.createGain(),this.gain.gain.value=0,e.createMediaElementSource(this.el).connect(this.gain).connect(e.destination)}catch{this.gain=null}}this.next(0)}}mood(e,t,n){let r=e!==this.place;if(this.place=e,this.night=t,!this.now)return;let i=this.now.when!==`both`&&this.now.when===`night`!==t;this.wrong=i?this.wrong+n:0,(r||this.wrong>12)&&!this.busy&&(this.wrong=0,this.next(2.6))}set(e){this.on=e,this.level(e?il:0,.5),e?this.now&&!this.busy&&this.el.play().catch(()=>{}):setTimeout(()=>{this.on||this.el.pause()},900)}sleep(e){e?this.el.pause():this.on&&this.now&&!this.busy&&this.el.play().catch(()=>{})}level(e,t){this.gain&&this.ctx?this.gain.gain.setTargetAtTime(e,this.ctx.currentTime,t):this.el.volume=e}async next(e){if(this.busy)return;this.busy=!0,e&&(this.level(0,e/4),await new Promise(t=>setTimeout(t,e*1e3)));let t=nl(this.place,this.night,this.heard);if(this.heard.includes(t.id)&&(this.heard=[]),this.heard.push(t.id),this.now=t,this.el.src=`./music/`+t.id+`.m4a`,this.busy=!1,this.on){this.level(il,1.2);try{await this.el.play()}catch{}}}},ol=.3,sl=1.5,cl={field:`field-wind`,forest:`forest-wind`};function ll(e,t,n){let r=.5+.5*Math.sin(n*.43+1.3*Math.sin(n*.17));return Math.min(1.4,.8+.22*r+.22*Math.max(0,e)+.25*t)}function ul(e){let t=Math.min(1,Math.max(0,e))*Math.PI/2;return{field:Math.cos(t),forest:Math.sin(t)}}var dl=class{ctx=null;out;side={};asked=new Set;gustNow=0;woods=0;last=0;on=!0;get context(){return this.ctx}gust(e){this.gustNow=Math.min(1,this.gustNow+e)}start(){if(this.ctx)this.ctx.state===`suspended`&&this.ctx.resume();else try{let e=this.ctx=new AudioContext;this.out=e.createGain(),this.out.gain.value=0,this.out.connect(e.destination),this.load(`field`),this.set(this.on)}catch{this.ctx=null}}async load(e){let t=this.ctx;if(t&&!this.asked.has(e)){this.asked.add(e);try{let n=await fetch(`./sound/`+cl[e]+`.m4a`);if(!n.ok)throw Error(String(n.status));let r=await t.decodeAudioData(await n.arrayBuffer()),i=Math.floor(r.sampleRate*.06),a=Math.floor(r.sampleRate*sl),o=r.length-i-a;for(let e=0;e<r.numberOfChannels;e++){let t=r.getChannelData(e);for(let e=0;e<a;e++){let n=e/a*Math.PI/2;t[i+e]=t[i+e]*Math.sin(n)+t[o+e]*Math.cos(n)}}let s=t.createBufferSource(),c=t.createGain();s.buffer=r,s.loop=!0,s.loopStart=i/r.sampleRate,s.loopEnd=o/r.sampleRate,c.gain.value=0,s.connect(c).connect(this.out),s.start(0,s.loopStart),this.side[e]=c}catch{setTimeout(()=>this.asked.delete(e),15e3)}}}set(e){this.on=e,this.ctx&&this.out.gain.setTargetAtTime(e?ol:0,this.ctx.currentTime,.8)}update(e,t,n){if(!this.ctx)return;let r=this.ctx.currentTime,i=Math.min(.1,Math.max(0,n-this.last));this.last=n,this.gustNow*=Math.exp(-i/1.5),this.woods+=(t-this.woods)*(1-Math.exp(-i/2.5)),this.load(`field`),t>.02&&this.load(`forest`);let a=ll(e,this.gustNow,n),o=ul(this.side.forest?this.woods:0);for(let e of[`field`,`forest`])this.side[e]?.gain.setTargetAtTime(o[e]*a,r,.5)}sleep(e){e?this.ctx?.suspend():this.ctx?.resume()}},fl=new Uint8Array(512),pl=new Float32Array(256);function ml(e){let t=e>>>0||1,n=()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},r=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let t=Math.floor(n()*(e+1));[r[e],r[t]]=[r[t],r[e]]}for(let e=0;e<512;e++)fl[e]=r[e&255];for(let e=0;e<256;e++)pl[e]=n()}ml(7);var hl=[`asan`,`lake`,`farm`,`snow`],gl={lake:0,farm:1,snow:3,asan:4},_l=`lake`;function vl(e){_l=e}var yl=()=>_l,bl=()=>_l===`snow`?400:_l===`asan`?900:280,xl=null,Sl=new Map,Cl=null,wl=64,Tl=()=>_l===`asan`?xl:null,El=(e,t)=>Sl.get(e+`,`+t)??[];function Dl(e){xl=e,Bl=null,Ol=kl(e),jl=Ml(e),Nl=e.bed??=Il(e,jl),e.lanes??=Jl(e),Sl=new Map;for(let t=0;t<e.b.length;t+=6){let n=Math.floor((e.b[t]+e.x0)/1024)+`,`+Math.floor((e.b[t+1]+e.z0)/1024),r=Sl.get(n);r?r.push(t):Sl.set(n,[t])}}var Ol=null;function kl(e){let t=new Uint8Array(e.w*e.h),n=(n,r,i)=>{let a=(n-e.x0)/e.step-.5,o=(r-e.z0)/e.step-.5,s=i/e.step+.6;for(let n=Math.max(0,Math.floor(o-s-1));n<=Math.min(e.h-1,Math.ceil(o+s+1));n++)for(let r=Math.max(0,Math.floor(a-s-1));r<=Math.min(e.w-1,Math.ceil(a+s+1));r++){let i=n*e.w+r,c=Math.hypot(r-a,n-o)-s;c<1&&(t[i]=Math.max(t[i],c<=0?255:255*(1-c)))}};for(let t=0;t<e.b.length;t+=6)n(e.b[t]+e.x0,e.b[t+1]+e.z0,Math.hypot(e.b[t+3],e.b[t+4])/8);for(let[t,r,i]of e.clear)n(t,r,i);for(let t=0;t<e.r.length;t+=2+e.r[t+1]*3)for(let r=0;r<e.r[t+1];r++)n(e.r[t+2+r*3],e.r[t+3+r*3],12);return t}function Al(e,t){if(e.over)return e.over;let n=Il(e,t,!0),r=e.over=[],i=e.r,a=e.way,o=new Float32Array(i.length),s=new Map,c=(e,t,n,r,i)=>{for(let a=Math.floor(Math.min(e,n)/64);a<=Math.floor(Math.max(e,n)/64);a++)for(let e=Math.floor(Math.min(t,r)/64);e<=Math.floor(Math.max(t,r)/64);e++)i((a+4096)*8192+e+4096)},l=[];for(let e=0;e<i.length;e+=2+i[e+1]*3){l.push([e+2,i[e+1]]);for(let t=0,n=e+2;t+1<i[e+1];t++,n+=3)c(i[n],i[n+1],i[n+3],i[n+4],e=>{let t=s.get(e);t?t.push(n):s.set(e,[n])})}for(let l=0;l<a.length;){let u=a[l+2],d=a[l+3];l+=4;for(let d=0;d+1<u;d++){let u=l+d*2,f=a[u]/16,p=(a[u+1]>>1)/16,m=a[u+2]/16,h=(a[u+3]>>1)/16;if(a[u+1]&1||a[u+3]&1)continue;let g=Math.hypot(m-f,h-p),_=Math.max(1,Math.ceil(g/7));for(let a=0;a<_;a++){let l=f+(m-f)*(a+.5)/_,u=p+(h-p)*(a+.5)/_,d=NaN;c(l-9,u-9,l+9,u+9,a=>{for(let c of s.get(a)??[]){let a=i[c+3]-i[c],s=i[c+4]-i[c+1],f=Math.min(1,Math.max(0,((l-i[c])*a+(u-i[c+1])*s)/(a*a+s*s||1)));if(Math.hypot(i[c]+a*f-l,i[c+1]+s*f-u)>9)continue;d!==d&&(d=Rl(e,n,l,u),Ll<.5&&(d=Hl(t,e.w,e.h,(l-e.x0)/e.step-.5,(u-e.z0)/e.step-.5)));let p=(i[c+2]+(i[c+5]-i[c+2])*f)/10;if(p>d-3&&p<d+7)for(let e of[c,c+3])o[e]=Math.max(o[e],d+7-p);p<=d-3&&p>d-30&&!r.some(e=>Math.hypot(e[0]-l,e[1]-u)<20)&&r.push([l,u])}})}}l+=(u+d)*2}for(let e=0;e<4;e++){let e=new Map;for(let[e,t]of l)for(let n of[1,-1])for(let r=1;r<t;r++){let a=e+(n>0?r-1:t-r)*3,s=a+n*3;o[s]=Math.max(o[s],o[a]-Math.hypot(i[s]-i[a],i[s+1]-i[a+1])*.05)}let t=e=>(i[e]+32768)*65536+i[e+1]+32768;for(let[n,r]of l)for(let i=0;i<r;i++){let r=n+i*3;o[r]>0&&e.set(t(r),Math.max(e.get(t(r))??0,o[r]))}for(let[n,r]of l)for(let i=0;i<r;i++){let r=n+i*3;o[r]=Math.max(o[r],e.get(t(r))??0)}}for(let[e,t]of l)for(let n=0;n<t;n++)i[e+n*3+2]+=Math.round(o[e+n*3]*10);return r}var jl=null;function Ml(e){let t=e.hgt.slice(),n=new Float32Array(t.length),r=new Float32Array(t.length),i=new Float32Array(t.length),a=(t,n,r,i)=>{let a=(t-e.x0)/e.step-.5,o=(n-e.z0)/e.step-.5,s=r/e.step;for(let t=Math.max(0,Math.ceil(o-s));t<=Math.min(e.h-1,Math.floor(o+s));t++)for(let n=Math.max(0,Math.ceil(a-s));n<=Math.min(e.w-1,Math.floor(a+s));n++)i(t*e.w+n,(n-a)*e.step,(t-o)*e.step)};for(let t=0;t<e.b.length;t+=6){let o=e.b[t+3]/8,s=e.b[t+4]/8;if(Math.max(o,s)<12)continue;let c=e.b[t]+e.x0,l=e.b[t+1]+e.z0,u=(e.b[t+2]&1023)/1023*Math.PI,d=Math.cos(u),f=Math.sin(u),p=(e,t)=>Math.hypot(Math.max(0,Math.abs(e*d+t*f)-o),Math.max(0,Math.abs(-e*f+t*d)-s)),m=0,h=0;a(c,l,Math.hypot(o,s)+24,(t,n,r)=>{p(n,r)<20&&(m+=e.hgt[t],h++)}),h&&a(c,l,Math.hypot(o,s)+88,(e,t,a)=>{let o=1-Z(24,84,p(t,a));o>0&&(n[e]+=o*o*m/h,r[e]+=o*o,i[e]=Math.max(i[e],o))})}for(let e=0;e<t.length;e++)r[e]>0&&(t[e]+=(n[e]/r[e]-t[e])*i[e]);let o=Al(e,t),s=t.slice();for(let n=0;n<e.r.length;){let r=e.r[n+1];for(let i=0;i<r;i++){let r=e.r[n+2+i*3],c=e.r[n+3+i*3],l=e.r[n+4+i*3]/10,u=Hl(t,e.w,e.h,(r-e.x0)/e.step-.5,(c-e.z0)/e.step-.5);u<l-1.5||u>l+22||o.some(e=>Math.hypot(e[0]-r,e[1]-c)<115)||a(r,c,112,(e,n,r)=>{let i=1-Z(50,110,Math.hypot(n,r));s[e]=Math.min(s[e],t[e]+Math.min(0,l-1.6-t[e])*i)})}n+=2+r*3}return s}var Nl=null,Pl=-32768,Fl=2.6;function Il(e,t,n=!1){let r=e.w*2,i=e.h*2,a=e.step/2,o=new Int16Array(r*i).fill(Pl),s=e.roads?.seg;if(!s)return o;let c=.76,l=0,u=0,d=0;for(let e=0;e<s.length;e+=7)l+=Math.hypot(s[e+2]-s[e],s[e+3]-s[e+1])/10+1;let f=new Int32Array(l),p=new Float32Array(l),m=new Float32Array(l),h=new Float32Array(l),g=[],_=()=>{u>(g.length?g[g.length-1]:0)&&g.push(u)};for(let n=0;n<s.length;n+=7){s[n+6]===0&&(_(),d=0);let o=s[n],c=s[n+1],l=Math.hypot(s[n+2]-o,s[n+3]-c),g=(s[n+2]-o)/l,v=(s[n+3]-c)/l;for(;d<l;d+=10){let n=(o+g*d-e.x0)/a-.5,s=(c+v*d-e.z0)/a-.5,l=Math.floor(n),y=Math.floor(s),b=y*r+l,x=n-l,S=s-y;l<0||y<0||l>r-2||y>i-2||(e.wat[b]*(1-x)+e.wat[b+1]*x)*(1-S)+(e.wat[b+r]*(1-x)+e.wat[b+r+1]*x)*S<130?_():(f[u]=b,p[u]=x,m[u]=S,h[u++]=Math.max(Fl,Hl(t,e.w,e.h,(n+.5)/2-.5,(s+.5)/2-.5)))}d-=l}_();let v=new Float32Array(r*i),y=new Float32Array(r*i);for(let e=0;e<(n?1:2);e++){let t=0;for(let e of g){for(let n=0;n<2;n++){for(let n=t+1;n<e;n++)h[n]=h[n-1]*c+h[n]*.24;for(let n=e-2;n>=t;n--)h[n]=h[n+1]*c+h[n]*.24}t=e}e&&(v.fill(0),y.fill(0));for(let e=0;e<u;e++){let t=f[e],n=p[e],i=m[e],a=h[e],o=(1-n)*(1-i)+.02,s=n*(1-i)+.02,c=(1-n)*i+.02,l=n*i+.02;v[t]+=o*a,v[t+1]+=s*a,v[t+r]+=c*a,v[t+r+1]+=l*a,y[t]+=o,y[t+1]+=s,y[t+r]+=c,y[t+r+1]+=l}for(let e=0;e<u;e++){let t=f[e],n=p[e],i=m[e];h[e]=(v[t]/y[t]*(1-n)+v[t+1]/y[t+1]*n)*(1-i)+(v[t+r]/y[t+r]*(1-n)+v[t+r+1]/y[t+r+1]*n)*i}}for(let e=0;e<o.length;e++)y[e]>0&&(o[e]=Math.round(v[e]/y[e]*50));for(let t=n?2:0;t<2;t++){let t=[];for(let n=1;n<i-1;n++)for(let i=n*r+1,a=i+r-2;i<a;i++){if(o[i]!==Pl||e.road[i]>250)continue;let n=0,a=0;for(let e=0;e<8;e++){let t=o[i+(e===0?-1:e===1?1:e===2?-r:e===3?r:e===4?-r-1:e===5?1-r:e===6?r-1:r+1)];t!==Pl&&(n+=t,a++)}a&&t.push(i,Math.round(n/a))}for(let e=0;e<t.length;e+=2)o[t[e]]=t[e+1]}return o}var Ll=0;function Rl(e,t,n,r){let i=e.w*2,a=e.h*2,o=(n-e.x0)*2/e.step-.5,s=(r-e.z0)*2/e.step-.5;if(Ll=0,o<0||s<0||o>=i-1||s>=a-1)return 0;let c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,f=l*i+c,p=0,m=(e,n)=>{t[e]!==Pl&&(p+=t[e]*n,Ll+=n)};return m(f,(1-u)*(1-d)),m(f+1,u*(1-d)),m(f+i,(1-u)*d),m(f+i+1,u*d),Ll>0?p/Ll/50:0}function zl(e,t,n,r,i){let a=Math.cos(n),o=Math.sin(n),s=Math.min(12,Math.max(2,Math.ceil(r/9))),c=Math.min(12,Math.max(2,Math.ceil(i/9))),l=1/0,u=-1/0;for(let n=0;n<=s;n++)for(let d=0;d<=c;d++){let f=(n/s-.5)*r,p=(d/c-.5)*i,m=iu(e+f*a-p*o,t+f*o+p*a);m<l&&(l=m),m>u&&(u=m)}return[l,u]}var Bl=null;function Vl(){let e=xl;if(!e)return;let t=e.w*e.step/wl,n=Math.ceil(e.h*e.step/wl),r=new Float32Array(t*n),i=(i,a,o,s)=>{for(let c=Math.max(0,Math.floor((a-o-e.z0)/wl));c<=Math.min(n-1,Math.floor((a+o-e.z0)/wl));c++)for(let n=Math.max(0,Math.floor((i-o-e.x0)/wl));n<=Math.min(t-1,Math.floor((i+o-e.x0)/wl));n++)r[c*t+n]=Math.max(r[c*t+n],s)};for(let t=0;t<e.b.length;t+=6)i(e.b[t]+e.x0,e.b[t+1]+e.z0,Math.max(e.b[t+3],e.b[t+4])/8,(e.b[t+5]&511)/2+2);for(let t=0;t<e.r.length;){let n=e.r[t+1];for(let r=0;r<n;r++){let n=e.r[t+2+r*3],a=e.r[t+3+r*3];i(n,a,6,e.r[t+4+r*3]/10-iu(n,a)+7)}t+=2+n*3}for(let[t,n,r,a]of e.clear)a&&i(t,n,r*.7,a);Cl=new Float32Array(t*n);for(let e=0;e<n;e++)for(let i=0;i<t;i++){let a=0;for(let o=-1;o<2;o++)for(let s=-1;s<2;s++)a=Math.max(a,r[Math.min(n-1,Math.max(0,e+o))*t+Math.min(t-1,Math.max(0,i+s))]);Cl[e*t+i]=a}}function Hl(e,t,n,r,i){r<0?r=-1-r:r>t-1&&(r=2*t-1-r),i<0?i=-1-i:i>n-1&&(i=2*n-1-i),r=Math.min(t-1.001,Math.max(0,r)),i=Math.min(n-1.001,Math.max(0,i));let a=Math.floor(r),o=Math.floor(i),s=o*t+a,c=r-a,l=i-o;return(e[s]*(1-c)+e[s+1]*c)*(1-l)+(e[s+t]*(1-c)+e[s+t+1]*c)*l}var Ul=(e,t,n,r)=>Hl(t,e.w,e.h,(n-e.x0)/e.step-.5,(r-e.z0)/e.step-.5)/255,Wl=(e,t,n,r)=>Hl(t,e.w*2,e.h*2,(n-e.x0)*2/e.step-.5,(r-e.z0)*2/e.step-.5)-128,Gl=(e,t)=>{let n=Tl();return n?Wl(n,n.road,e,t)/8:99},Kl=256,ql=12;function Jl(e){let t=e.roads?.seg??new Float32Array,n=e.w*e.step/Kl,r=Math.ceil(e.h*e.step/Kl),i=new Int32Array(n*r+1),a=i=>{for(let a=0;a<t.length;a+=7){let o=t[a+4]+ql,s=Math.max(0,Math.floor((Math.min(t[a],t[a+2])-o-e.x0)/Kl)),c=Math.min(n-1,Math.floor((Math.max(t[a],t[a+2])+o-e.x0)/Kl)),l=Math.max(0,Math.floor((Math.min(t[a+1],t[a+3])-o-e.z0)/Kl)),u=Math.min(r-1,Math.floor((Math.max(t[a+1],t[a+3])+o-e.z0)/Kl));for(let t=l;t<=u;t++)for(let r=s;r<=c;r++)i(t*n+r,a,e.x0+r*Kl,e.z0+t*Kl)}};a(e=>{i[e+1]++});for(let e=0;e<n*r;e++)i[e+1]+=i[e];let o=new Int16Array(i[n*r]*5),s=i.slice(),c=e=>Math.max(-32e3,Math.min(32e3,Math.round(e*16)));return a((e,n,r,i)=>{let a=s[e]++*5;o[a]=c(t[n]-r),o[a+1]=c(t[n+1]-i),o[a+2]=c(t[n+2]-r),o[a+3]=c(t[n+3]-i),o[a+4]=c(t[n+4])}),{at:i,d:o}}var Yl=()=>{let e=Tl();return e&&[e.x0,e.x0+e.w*e.step,e.z0,e.z0+e.h*e.step]},Xl=()=>{let e=Tl();return e&&[e.x0+3500,e.x0+e.w*e.step-3500,e.z0+3e3,e.z0+e.h*e.step-3e3]};function Zl(e,t,n){let r=e.w*e.step,i=e.h*e.step,a=t-e.x0,o=n-e.z0,s=Math.min(e.w-2,Math.max(1,(a<0?-a:a>r?2*r-a:a)/e.step-.5)),c=Math.min(e.h-2,Math.max(1,(o<0?-o:o>i?2*i-o:o)/e.step-.5)),l=Math.round(s),u=Math.round(c),d=s-l,f=c-u,p=.5*(.5-d)**2,m=.75-d*d,h=.5*(.5+d)**2,g=jl??e.hgt,_=t=>{let n=Math.min(e.h-1,Math.max(0,t))*e.w+Math.min(e.w-2,Math.max(1,l));return g[n-1]*p+g[n]*m+g[n+1]*h},v=_(u-1)*.5*(.5-f)**2+_(u)*(.75-f*f)+_(u+1)*.5*(.5+f)**2,y=Z(22,110,v),b=Wl(e,e.road,t,n)/8,x=Z(0,9,b);if(y>0){let r=(.1+.9*Z(0,15.5,b))*(Ol?1-Ul(e,Ol,t,n):1);r>.001&&(v+=(nu(t/260+4.1,n/260-8.3)-.3)*26*y*r)}v+=(tu(t/70,n/70,2)-.5)*.7*x;let S=Wl(e,e.wat,t,n)/2;if(v=S<0?Math.max(-9,.4+S*.25):.4+(Math.max(1.4,v)-.4)*Z(0,26,S),Nl&&b<15&&S>-1){let r=Rl(e,Nl,t,n),i=Ll*(1-Z(5.5,15,b))*Z(-1.6,3.5,S);v+=(r-v)*i}return v}var Ql=0,$l=0;function eu(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=n&255,s=r&255,c=fl[o]+s,l=fl[o+1&255]+s,u=pl[fl[c&511]],d=pl[fl[l&511]],f=pl[fl[c+1&511]],p=pl[fl[l+1&511]],m=i*i*i*(i*(i*6-15)+10),h=a*a*a*(a*(a*6-15)+10),g=30*i*i*(i*(i-2)+1),_=30*a*a*(a*(a-2)+1),v=u-d-f+p;return Ql=g*(d-u+v*h),$l=_*(f-u+v*m),u+(d-u)*m+(f-u)*h+v*m*h}function tu(e,t,n){let r=0,i=.5,a=0;for(let o=0;o<n;o++){r+=i*eu(e,t),a+=i,i*=.5;let n=1.6*e-1.2*t+17.3;t=1.2*e+1.6*t-9.1,e=n}return r/a}var Z=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function nu(e,t){let n=0,r=.5,i=0,a=0;for(let o=0;o<8;o++){let o=eu(e,t);i+=Ql,a+=$l,n+=r*o/(1+i*i+a*a),r*=.5;let s=1.6*e-1.2*t;t=1.2*e+1.6*t,e=s}return n}function ru(e,t){let n=e+420*(tu(e/1100+7.3,t/1100+2.1,2)-.5),r=t+420*(tu(e/1100-4.7,t/1100+9.4,2)-.5);return Math.abs(tu(n/3400+3.7,r/3400+1.9,3)-.5)}function iu(e,t){if(_l===`asan`&&xl)return Zl(xl,e,t);let n=ru(e,t),r=(tu(e/340+3.3,t/340+8.8,4)-.32)*44;if(_l===`farm`){let i=Z(.008,.04,n),a=(tu(e/1150+3.3,t/1150+8.8,2)-.34)*120,o=Z(.08,.24,n)*Z(.5,.72,tu(e/5200+31.2,t/5200-17.9,2)),s=o>0?nu(e/820+11.1,t/820-5.3):0;return-14+(7+a*Z(.02,.12,n)+r*.16+o*s*420+14)*i}let i=nu(e/820+11.1,t/820-5.3),a=Z(.3,.6,tu(e/4300+31.2,t/4300-17.9,2));if(_l===`snow`){let e=Z(.012,.065,n),t=Z(.03,.17,n)*(.4+.6*a);return-20+(5+r+t*(i*1080+40*i*i)+20)*e}let o=Z(.035,.2,n)*(.22+.78*a),s=Z(.012,.075,n);return-20+(5+r+o*(i*760+25*i*i)+20)*s}function au(e,t){if(_l!==`asan`||!xl||!Cl)return 0;let n=xl.w*xl.step/wl;return Hl(Cl,n,Cl.length/n,(e-xl.x0)/wl-.5,(t-xl.z0)/wl-.5)}var ou=(e,t)=>Math.max(0,iu(e,t))+au(e,t);function su(e,t,n,r){return _l!==`farm`||n<2?0:Z(2.5,5,n)*(1-Z(95,130,n))*(1-Z(.035,.08,r))*Z(.3,.38,tu(e/1500+2.2,t/1500+7.7,2))}function cu(e,t,n,r){if(n<2)return 0;let i=Tl();if(i)return Z(.36,.62,Ul(i,i.wood,e,t)+(tu(e/90,t/90,2)-.5)*.45)*(1-Z(.36,.55,r))*Z(.5,5,Wl(i,i.road,e,t)/8);let a=bl()-280,o=Z(.36,.54,tu(e/460-12.2,t/460+4.4,3));return _l===`farm`&&(o=o*(1-su(e,t,n,r))*.8),o*Z(2,6,n)*(1-Z(185+a,275+a,n))*(1-Z(.26,.46,r))}function lu(e,t,n){let r=t-iu(e,n);if(r>320)return 0;let i=0;for(let[t,r]of[[0,0],[90,0],[-90,0],[0,90],[0,-90]]){let a=e+t,o=n+r,s=iu(a,o),c=(iu(a+6,o)-s)/6,l=(iu(a,o+6)-s)/6;i+=cu(a,o,s,1-1/Math.sqrt(1+c*c+l*l))}return Z(.2,.6,i/5)*(1-Z(140,320,r))}function uu(e,t,n){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,1274126177);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}var du=.38,fu=4,pu=1300,mu=14,hu=(e,t)=>({dir:e,dirTo:e,power:du,alt:t,sinceTouch:99,turn:0,nextTurn:6,nextAlt:0,wave:0}),gu=(e,t,n)=>Math.min(n,Math.max(t,e)),_u=(e,t)=>Math.atan2(Math.sin(e-t),Math.cos(e-t));function vu(e,t,n,r,i,a,o){e.dirTo=i+gu(_u(e.dirTo,i)+t*1.5,-1.75,1.75),Math.abs(n)>1e-5&&(e.alt=gu(gu(e.alt,a-420,a+420)+n*(260+450*Z(40,500,a)),4,pu));let s=Math.hypot(t,n),c=o??.12+.88*Z(.25,2,s/Math.max(r,1/240));e.power+=(c-e.power)*(1-Math.exp(-s/.12)),e.sinceTouch=0}function yu(e,t,n,r,i){e.dirTo=r+gu(t,-1,1)*1.1,e.alt=gu(i+gu(n,-1,1)*(70+130*Z(40,500,i)),4,pu),e.power=Math.max(e.power,.62),e.sinceTouch=0}function bu(e,t,n,r,i,a,o=Math.random){e.sinceTouch+=a;let s=du+.08*Math.sin(i*.13)+.05*Math.sin(i*.31+2);if(e.sinceTouch>fu&&(e.power+=(s-e.power)*(1-Math.exp(-a/9))),e.sinceTouch>7){e.nextTurn-=a,e.nextTurn<=0&&(e.turn=(o()-.5)*.075,e.nextTurn=14+o()*22);let i=1-Z(150,420,n);e.dirTo+=(e.turn*(1-.6*i)+xu(t,r,e.dirTo)*.085*i)*a}let c=Xl();if(c){let n=Math.max(c[0]-t,t-c[1],c[2]-r,r-c[3]);n>0&&(e.dirTo+=_u(Math.atan2((c[0]+c[1])/2-t,r-(c[2]+c[3])/2),e.dirTo)*(1-Math.exp(-a*(.12+n/1500))))}let l=e.sinceTouch>6?(9+.09*Math.min(n,700))*(Math.sin(i*.23)+.6*Math.sin(i*.146+1.7)):0;if(e.wave+=(l-e.wave)*(1-Math.exp(-a/4)),e.sinceTouch>mu){if(e.nextAlt-=a,e.nextAlt<=0){let t=o(),r=o(),i=6+84*r*r,a=200+320*r,s=600+480*r;e.alt=n<170?t<.52?a:t<.68?s:i:n<560?t<.62?i:t<.84?s:a:t<.6?i:a,e.nextAlt=Math.abs(e.alt-n)/8+9+o()*13+(e.alt<60?24:0)}}else e.nextAlt=0;e.dir+=_u(e.dirTo,e.dir)*(1-Math.exp(-a/1.6))}function xu(e,t,n){let r=r=>{let i=0;for(let a of[260,560,980])i+=Math.max(-6,iu(e+Math.sin(n+r)*a,t-Math.cos(n+r)*a));return i};return gu((r(-.5)-r(.5))/160,-1,1)}var Su=28*Math.PI/180,Cu=15*Math.PI/180,wu=12*Math.PI/180,Tu=(e,t,n,r)=>({x:e,y:t,z:n,heading:r,bank:0,pitch:0,speed:29,lean:0,rise:0}),Eu=(e,t)=>1-Math.exp(-e/t);function Du(e,t,n,r,i){let a=.55+.6*t.power,o=Math.max(-1,Math.min(1,_u(t.dir,e.heading)*1.25))*Math.min(1,a);e.lean+=(o-e.lean)*Eu(i,.7);let s=(Math.sin(n*.83)*.6+Math.sin(n*1.71+1)*.4)*(.015+.05*t.power);e.bank+=(e.lean*Su+s-e.bank)*Eu(i,.8),e.heading+=9.8*Math.tan(e.bank)/e.speed*.95*i;let c=Math.sin(e.heading),l=-Math.cos(e.heading),u=-1;for(let t of[.4,1.4,2.8,4.6,7,10]){let n=e.speed*t;u=Math.max(u,Math.atan2(r(e.x+c*n,e.z+l*n)-e.y,n))}let d=Math.max(-1,Math.min(1,(Math.max(t.alt+t.wave,20)-e.y)/75));e.rise+=(d-e.rise)*Eu(i,1.1);let f=e.rise>=0?e.rise*Cu*Math.min(1,a+.15):e.rise*wu;f=Math.max(f+Math.sin(n*.47)*.012,Math.min(u,.6)),e.pitch+=(f-e.pitch)*Eu(i,u>e.pitch?.5:1.1);let p=20+24*t.power+14*Z(120,800,e.y);e.speed+=(p-Math.sin(e.pitch)*7-e.speed)*Eu(i,2.6);let m=Math.max(0,e.rise)*3.2*a,h=Math.cos(e.pitch)*e.speed;e.x+=c*h*i,e.z+=l*h*i,e.y+=(Math.sin(e.pitch)*e.speed+m)*i;let g=r(e.x,e.z);e.y<g&&(e.y+=(g-e.y)*Eu(i,.28))}function Ou(e,t){let n=iu(e,t),r=au(e,t);if(n<1)return 3.2+Math.max(0,n)*2+(r>1?r+6:0);let i=1-1/Math.hypot((iu(e+5,t)-n)/5,1,(iu(e,t+5)-n)/5);return r>1?n+9+r:n+5.5+15*Z(.02,.3,cu(e,t,n,i))}var ku=32,Au=1024,ju=256,Mu=16,Nu=ju/Mu,Pu=(e,t)=>(e+4096)*8192+t+4096,Fu=class{boxes=[];grid=new Map;done=new Set;trees=new Map;treeSource=null;clear(){this.boxes=[],this.grid=new Map,this.done.clear(),this.trees.clear()}box(e,t,n,r,i,a,o=-1e9){let s=Math.cos(n),c=Math.sin(n),l=Math.abs(r*s)+Math.abs(i*c)+10,u=Math.abs(r*c)+Math.abs(i*s)+10,d=this.boxes.length;this.boxes.push(e,t,s,c,r,i,a,o);for(let n=Math.floor((e-l)/ku);n<=Math.floor((e+l)/ku);n++)for(let e=Math.floor((t-u)/ku);e<=Math.floor((t+u)/ku);e++){let t=this.grid.get(Pu(n,e));t?t.push(d):this.grid.set(Pu(n,e),[d])}}decks(e,t){for(let t of e)for(let e=0;e+1<t.pts.length;e++){let n=t.pts[e],r=t.pts[e+1],i=(n[0]+r[0])/2,a=(n[2]+r[2])/2,o=(n[1]+r[1])/2,s=Math.hypot(r[0]-n[0],r[2]-n[2]);if(s<.1||iu(i,a)>o+2.5)continue;let c=Math.min(n[1],r[1])-2.7,l=iu(i,a);this.box(i,a,Math.atan2(r[2]-n[2],r[0]-n[0]),s/2+1,t.w??5.2,Math.max(n[1],r[1])+(t.kind<2?7.5:5),c>Math.max(0,l)+(l<.3?4.7:6.6)?c:-1e9)}for(let e=0;e<t.length;e+=3)this.box(t[e],t[e+1],0,2,2,t[e+2])}load(e,t){let n=Tl();if(n)for(let r=Math.floor((t-300)/Au);r<=Math.floor((t+300)/Au);r++)for(let t=Math.floor((e-300)/Au);t<=Math.floor((e+300)/Au);t++){let e=t+`,`+r;if(!this.done.has(e)){this.done.add(e);for(let e of El(t,r)){let t=n.b[e]+n.x0,r=n.b[e+1]+n.z0,i=(n.b[e+5]&511)/2,a=(n.b[e+2]&1023)/1023*Math.PI;this.box(t,r,a,n.b[e+3]/8,n.b[e+4]/8,zl(t,r,a,n.b[e+3]/4,n.b[e+4]/4)[1]+i+(i>24?6:2.5))}}}}landmarks(){for(let[e,t,n,r]of Tl()?.clear??[])r&&this.box(e,t,0,n*.8,n*.8,iu(e,t)+r+3)}village(e,t,n){if(!this.done.has(`v`+e+`,`+t)){this.done.add(`v`+e+`,`+t);for(let[r,i,a]of[[`houses`,7,10],[`church`,12,27],[`boats`,5,12],[`barns`,13,14],[`silos`,5,19],[`mills`,13,27],[`turbines`,34,104]]){let o=n[r];for(let n=0;n<o.length;n+=6){let r=Math.max(1,o[n+4]);this.box(o[n]+e*Au,o[n+2]+t*Au,0,i*r,i*r,o[n+1]+a*r)}}}}grow(e,t,n){let r=Array.from({length:256},()=>[]);for(let[e,t]of[[n.broad,.48],[n.conifer,.24]])for(let n=0;n<e.length;n+=6){let i=e[n+3]*t,a=i+3;for(let t=Math.max(0,Math.floor((e[n+2]-a)/Mu));t<=Math.min(15,Math.floor((e[n+2]+a)/Mu));t++)for(let o=Math.max(0,Math.floor((e[n]-a)/Mu));o<=Math.min(15,Math.floor((e[n]+a)/Mu));o++)r[t*Nu+o].push(e[n],e[n+2],i,e[n+1]+e[n+3]*1.04)}this.trees.set(e+`,`+t,r.map(e=>new Float32Array(e)))}fell(e,t){this.trees.delete(e+`,`+t)}at(e,t,n,r,i){let a=iu(e,t);i.water=a<.3,i.ground=Math.max(0,a),i.lo=i.over=-99,i.ceil=1e9,i.near=0;let o=this.grid.get(Pu(Math.floor(e/ku),Math.floor(t/ku))),s=this.boxes;if(o)for(let a of o){let o=e-s[a],c=t-s[a+1],l=Math.abs(o*s[a+2]+c*s[a+3])-s[a+4],u=Math.abs(-o*s[a+3]+c*s[a+2])-s[a+5],d=l>0&&u>0?Math.hypot(l,u):Math.max(l,u);d>10||(s[a+7]>-1e8?d<Math.max(3,r+1.5)&&(i.over=Math.max(i.over,s[a+6]),i.ceil=Math.min(i.ceil,s[a+7])):d<r?i.lo=Math.max(i.lo,s[a+6]):s[a+6]>n-2&&(i.near=Math.max(i.near,(10-d)/(10-r))))}let c=Math.floor(e/ju),l=Math.floor(t/ju),u=this.trees.get(c+`,`+l);if(!u&&this.treeSource&&(this.grow(c,l,this.treeSource(c,l)),u=this.trees.get(c+`,`+l)),u){let n=e-c*ju,a=t-l*ju,o=u[Math.min(15,Math.floor(a/Mu))*Nu+Math.min(15,Math.floor(n/Mu))],s=Math.min(3,r);for(let e=0;e<o.length;e+=4)o[e+3]>i.lo&&Math.hypot(o[e]-n,o[e+1]-a)<o[e+2]+s&&(i.lo=o[e+3])}return i}},Iu=()=>({ground:0,water:!1,lo:-99,over:-99,ceil:1e9,near:0}),Lu=36*Math.PI/180,Ru=9.8,zu=6.5,Bu=.25,Vu=zu/Bu,Hu=.36,Uu=.24,Wu=[0,.12,-.12,.28,-.28,.5,-.5,.75,-.75,1,-1],Gu=2.7,Ku=2.7,qu=.16,Ju=.9,Yu=(e,t)=>1-Math.exp(-e/t),Xu=(e,t,n)=>Math.min(n,Math.max(t,e)),Zu=class{solid;low=!1;duck=0;skim=0;roll=0;yTo=0;squeeze=0;under=!1;wait=0;hold=0;roof=1e9;look=0;pull=0;s=Iu();ahead=Iu();want=new Float32Array(27);lid=new Float32Array(27);constructor(e){this.solid=e}reset(){this.low=!1,this.duck=this.skim=this.roll=this.squeeze=this.wait=this.hold=this.look=this.pull=0,this.roof=1e9,this.under=!1}step(e,t,n,r){this.skim+=((this.low&&this.s.water&&e.y<6?1:0)-this.skim)*Yu(r,1.5);let i=Math.max(0,iu(e.x,e.z)),a=this.low?20:0,o=e.y-i<105+a&&t.alt-i<100+a;if(o&&!this.low&&(this.wait=0,this.roll=Xu(e.bank/Lu,-1,1)),this.low=o,!o){this.duck+=(0-this.duck)*Yu(r,.6),Du(e,t,n,Ou,r);return}(this.wait-=r)<=0&&(this.wait=.2,this.solid.load(e.x,e.z),this.plan(e,t)),t.sinceTouch>4?(t.dirTo+=_u(e.heading,t.dirTo)*Yu(r,4),(this.look-=r)<=0&&(this.look=3,this.lure(e,n)),t.dirTo+=this.pull*.22*r):this.pull=this.look=0;let s=(14.5+9*t.power)*(1-.3*this.squeeze);e.speed+=(s-e.speed)*Yu(r,s<e.speed?1.3:2.2);let c=(Math.sin(n*.83)*.6+Math.sin(n*1.71+1)*.4)*.02;e.lean+=(this.roll-e.lean)*Yu(r,.35),e.bank+=(e.lean*Lu+c-e.bank)*Yu(r,.45),e.heading+=Ru*Math.tan(e.bank)/e.speed*r;for(let t of[.45,.9]){let n=this.solid.at(e.x+Math.sin(e.heading)*e.speed*t,e.z-Math.cos(e.heading)*e.speed*t,e.y,2,this.ahead);if(n.ceil<1e8&&e.y<n.ceil+Ku&&n.lo+2<n.ceil){this.roof=n.ceil-1.9,this.hold=1.1;break}}let l=Xu(Math.atan2(Math.min(this.yTo,this.roof)-e.y,e.speed*.9),this.roof<1e8?-.4:-.24,.5);e.pitch+=(l-e.pitch)*Yu(r,l>e.pitch?.3:.5),e.rise+=(Xu(e.pitch*3,-1,1)-e.rise)*Yu(r,1);let u=Math.cos(e.pitch)*e.speed;e.x+=Math.sin(e.heading)*u*r,e.z-=Math.cos(e.heading)*u*r,e.y+=Math.sin(e.pitch)*e.speed*r;let d=this.solid.at(e.x,e.z,e.y,2,this.s),f=d.ceil<1e8&&e.y<d.ceil+(this.hold>0?Ku:0),p=Math.max(d.ground+(d.water?1.5:3),d.lo+2,f||d.over<0?-99:d.over+2);e.y<p&&(e.y+=(p-e.y)*Yu(r,.25),e.pitch=Math.max(e.pitch,0)),f&&e.y>d.ceil-1.6&&(e.y+=(d.ceil-1.6-e.y)*Yu(r,.16)),f&&(this.roof=d.ceil-1.9),this.under||f?this.hold=1.1:(this.hold-=r)<=0&&(this.roof=1e9),this.duck+=(+(this.hold>0)-this.duck)*Yu(r,.35)}lure(e,t){let n=Math.sin(t/26)>-.35,r=.6;this.pull=0;for(let t of[0,.3,-.3,.6,-.6,.95,-.95,1.4,-1.4]){let i=0;for(let r of[180,320,520,800,1150,1600]){let a=e.x+Math.sin(e.heading+t)*r,o=e.z-Math.cos(e.heading+t)*r;i+=(n?Z(14,40,au(a,o)):+(iu(a,o)<.3))*(1-r/2600)}i-=Math.abs(t)*.35,i>r&&(r=i,this.pull=Xu(t*1.4,-1,1))}}plan(e,t){let n=1-Z(1.5,6,t.sinceTouch),r=this.s,i=e.speed,a=Math.max(0,iu(e.x,e.z)),o=Math.max(0,t.alt+t.wave*.5-a-34),s=1/0;for(let a of Wu)for(let c of a?[a,0,-a]:[0]){let l=e.x,u=e.z,d=e.heading,f=e.bank/Lu,p=0,m=e.y,h=0,g=0,_=0,v=0,y=0,b=0,x=0,S=0;for(let n=0;n<=Vu;n++){n&&(f+=((n*Bu<2.6?a:c)-f)*(1-Math.exp(-.25/.75)),d+=Ru*Math.tan(f*Lu)/i*Bu,l+=Math.sin(d)*i*Bu,u-=Math.cos(d)*i*Bu,p+=i*Bu),this.solid.at(l,u,e.y,4.2,r);let s=r.water?2.4:r.ground+8.5,C=Math.max(s+o,r.lo>-99?r.lo+4:-99),w=1e9;if(r.ceil<1e8){let t=Math.max(r.ground+(r.water?2.1:4),r.lo>-99?r.lo+3:-99);o<12&&r.ceil-Gu>=t&&(e.y-qu*Math.max(0,p-Ju*i)<=r.ceil-Gu||p<26&&e.y<r.ceil-.3)?(w=r.ceil-Gu,C=Math.min(Math.max(t,s),w),r.water&&(x=1)):C=Math.max(C,r.over+3.5)}this.want[n]=C,this.lid[n]=w,m=Math.min(n*Bu>.5?m+Hu*i*Bu:m,Math.max(w,e.y-qu*Math.max(0,p-Ju*i)));let T=1-.5*n/Vu;h=Math.max(h,C-1.5-m),g+=Math.min(4,Math.max(0,Math.max(r.lo,w<1e8?-99:r.over)-r.ground-13)/9)*T,_+=r.near*T,r.water?v++:n%2==0&&Gl(l,u)<1&&(y+=2,au(l,u)>18&&(b+=2)),n===13&&(S=.5*(1-Math.cos(_u(d,t.dir))))}S+=.8*(1-Math.cos(_u(d,t.dir)));let C=1-n,w=h*6+g/27*3.2+_/27*1.3+S*(.9+2.2*n)+a*a*.22+Math.abs(a-this.roll)*.24-C*(v/27*.9+y/27*.8+b/27*1.5+x*.6);if(w>=s)continue;s=w,this.roll=a;let T=-99,E=1e9;this.under=!1;for(let e=0;e<=Vu;e++)T=Math.max(T,this.want[e]-Uu*Math.max(0,e*Bu-.6)*i),this.lid[e]<1e8&&(E=Math.min(E,this.lid[e]+qu*Math.max(0,e*Bu-Ju-.6)*i),e*Bu<1.8&&(this.under=!0));this.yTo=Math.min(T,E),this.squeeze=Xu(_/27*1.4+Math.max(0,h)*.1,0,1)}}},Qu={asan:[-3900,5100,-2200,1700]},$u=([e,t,n,r])=>[e+(t-e)*.25,e+(t-e)*.75,n+(r-n)*.25,n+(r-n)*.75];function ed(e,t,n=Math.random){let[r,i,a,o]=e,s=null,c=1/0;for(let e=0;e<40;e++){let e=r+(i-r)*n(),l=a+(o-a)*n(),u=n()*Math.PI*2,d=Math.sin(u),f=-Math.cos(u),p=0,m=0;for(let t=0;t<=1500;t+=50){let n=Ou(e+d*t,l+f*t);t<=250&&(p=Math.max(p,n)),m=Math.max(m,n-t*.05)}let h=Math.max(t,p+28),g=Math.max(0,m-h)*3+Math.max(0,h-t);if(g<c&&(c=g,s={x:e,z:l,y:h,head:u}),g<=15)break}return s}var td={follow:{turn:0,far:1,high:1,tilt:-.028,side:0},close:{turn:.16,far:.62,high:.42,tilt:0,side:.9},side:{turn:1.38,far:1.1,high:.42,tilt:-.13,side:-1.4},front:{turn:2.72,far:1.25,high:.62,tilt:-.06,side:1.2},below:{turn:.3,far:.8,high:-.5,tilt:.17,side:.8},above:{turn:-.35,far:1.9,high:.9,tilt:-.68,side:0},wide:{turn:.5,far:2.5,high:1.9,tilt:-.1,side:0},orbit:{turn:0,far:1.7,high:1.5,tilt:-.09,side:0}},nd={follow:[9,15],close:[7,10],side:[10,15],front:[8,11],below:[7,11],above:[8,11],wide:[11,16],orbit:[22,22]},rd=(e,t)=>1-Math.exp(-e/t);function id(e){return e.duck>.2?[[`follow`,1]]:e.tight>.35?[[`follow`,2],[`close`,1.4],[`below`,1.6]]:e.landmark&&e.height>30?[[`orbit`,4],[`side`,1],[`wide`,1]]:e.skim>.5?[[`side`,3],[`front`,1.6],[`close`,1],[`follow`,1]]:e.height<45?[[`follow`,1.4],[`side`,1.6],[`front`,1.2],[`close`,1],[`below`,1.2]]:e.height<320?[[`follow`,1.4],[`side`,1.2],[`front`,1.1],[`above`,1.4],[`wide`,1.2]]:[[`wide`,2.2],[`side`,1.4],[`front`,1.4],[`orbit`,1],[`follow`,1]]}var ad=class{solid;rnd;shot=`follow`;hold=null;now={...td.follow};go={turn:0,far:0,high:0,tilt:0,side:0};left=12;hand=1;spin=0;reach=1;s=Iu();q=new pt;e=new Gt(0,0,0,`YXZ`);v=new U;constructor(e,t=Math.random){this.solid=e,this.rnd=t}reset(){this.shot=`follow`,this.left=11,this.reach=1,this.spin=0,Object.assign(this.now,td.follow);for(let e of Object.keys(this.go))this.go[e]=0}heading(e){return e+this.now.turn}pick(e){let t=id(e).filter(([e])=>e!==this.shot||e===`follow`),n=t.reduce((e,[,t])=>e+t,0),r=this.rnd()*n,i=`follow`;for(let[e,n]of t)if(i=e,(r-=n)<=0)break;this.shot=i;let[a,o]=nd[i];this.left=a+(o-a)*this.rnd(),this.rnd()<.5&&(this.hand=-this.hand),this.spin=0}free(e,t,n,r){for(let i of[.35,.7,1,1.12]){let a=e.x+t*i,o=e.y+n*i,s=e.z+r*i,c=this.solid.at(a,s,o,2,this.s);if(o<c.ground+1||o<c.lo+.8||c.ceil<1e8&&o>c.ceil-.6&&o<c.over-2)return!1}return!0}place(e,t,n){let r=n.play&&n.touch>5;this.hold?this.shot=this.hold:r?(this.left-=n.dt)<=0?this.pick(n):this.shot!==`follow`&&!id(n).some(([e])=>e===this.shot)&&n.tight+n.duck>.35&&(this.shot=`follow`,this.left=5):(this.shot=`follow`,this.left=Math.max(this.left,4));let i=td[this.shot],a=this.now,o=this.go;this.spin=this.shot===`orbit`?this.spin+n.dt*.29*this.hand:0;let s={...i,turn:this.shot===`orbit`?this.spin:i.turn*this.hand,side:i.side*this.hand};for(this.shot===`follow`?(s.high*=1-.62*Math.max(n.duck,.7*n.skim),s.tilt-=.075*n.skim,s.far+=(1.4-Math.min(1.4,n.back))*.7*n.skim/n.back):this.shot!==`orbit`&&(s.high*=1-.5*n.duck);a.turn-s.turn>Math.PI;)a.turn-=Math.PI*2;for(;s.turn-a.turn>Math.PI;)a.turn+=Math.PI*2;if(n.dt<=0)Object.assign(a,s);else{let e=!r||n.tight>.35||n.duck>.2?2.4:.95,t=Math.min(n.dt,.05);for(let n of Object.keys(o)){if(o[n]+=((s[n]-a[n])*e*e-2*e*o[n])*t,n===`turn`){let e=r?.6:1.15;o[n]=Math.max(-e,Math.min(e,o[n]))}a[n]+=o[n]*t}}let c=1-Math.min(1,Math.abs(Math.sin(a.turn))),l=Math.cos(a.turn);this.q.setFromEuler(this.e.set(n.pitch*l+a.tilt,-n.head-a.turn,-n.bank*c*Math.sign(l||1)));let u=this.v.set(a.side,2.35*n.back*a.high,9.4*n.back*a.far).applyQuaternion(this.q),d=1;if(n.height<260)for(;d>.3&&!this.free(t,u.x*d,u.y*d,u.z*d);)d-=.1;this.reach+=(d-this.reach)*(n.dt>0?rd(n.dt,d<this.reach?.09:1.4):1),this.reach=Math.min(this.reach,d+.1),d<.75&&this.shot!==`follow`&&!this.hold&&(this.shot=`follow`,this.left=6),e.quaternion.copy(this.q),e.position.copy(t).addScaledVector(u,this.reach)}},od=new _a(-1,1,1,-1,0,1),sd=new class extends dr{constructor(){super(),this.setAttribute(`position`,new $n([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new $n([0,2,0,0,2,0],2))}},cd=class{constructor(e){this._mesh=new zr(sd,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,od)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ld=12e3,Q={uZenith:{value:new K},uMid:{value:new K},uHorA:{value:new K},uHorS:{value:new K},uGlow:{value:new K},uLightCol:{value:new K},uAmbSky:{value:new K},uAmbGnd:{value:new K},uSunDir:{value:new U(0,1,0)},uMoonDir:{value:new U(0,1,0)},uLightDir:{value:new U(0,1,0)},uFog:{value:0},uMist:{value:0},uCover:{value:.5},uNight:{value:0},uTime:{value:0},uNoise:{value:null},uCloudOff:{value:new H},uEye:{value:new U},uHeavy:{value:0},uVeil:{value:0},uWhite:{value:0},uWet:{value:0},uMirror:{value:0},uWind:{value:new H(1,0)},uAurora:{value:0},uLamp:{value:0},uLampTex:{value:null},uLampBox:{value:new U(0,0,1/6144)},uShadA:{value:null},uShadB:{value:null},uShadMA:{value:new Ft},uShadMB:{value:new Ft},uShadK:{value:new U(1,1,0)},uTheme:{value:0},uPlaceTex:{value:null},uRoadTex:{value:null},uSigns:{value:null},uRoadA:{value:null},uRoadB:{value:null},uRoadABox:{value:new U},uRoadBBox:{value:new U},uPlaceBox:{value:new At},uCarR:{value:1e3},uTreeR:{value:1900},uReflTex:{value:null},uReflMat:{value:new Ft},uReflOn:{value:0}},ud=`
uniform vec3 uZenith, uMid, uHorA, uHorS, uGlow, uLightCol, uAmbSky, uAmbGnd;
uniform vec3 uSunDir, uMoonDir, uLightDir, uEye;
uniform float uFog, uMist, uCover, uNight, uTime, uMirror;
/** 날씨: 비구름의 두께, 쌓인 눈, 젖은 땅, 안개(0~1) */
uniform float uHeavy, uWhite, uWet, uVeil;
uniform sampler2D uNoise;
uniform vec2 uCloudOff, uWind;
/** 0 호수 마을 1 농장 2 도시 3 설산 4 실제 장소 */
uniform int uTheme;
uniform highp sampler2DShadow uShadA, uShadB; uniform mat4 uShadMA, uShadMB; uniform vec3 uShadK;
uniform sampler2D uLampTex; uniform vec3 uLampBox; uniform float uLamp;
const float CLOUD_BASE = ${430 .toFixed(1)};
const float CLOUD_TOP = ${620 .toFixed(1)};
const float VIEW_R = ${ld.toFixed(1)};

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

/** 유리에 비친 것: 위로는 하늘과 구름, 수평선 언저리에는 건너편 건물, 아래로는 땅. fine = 구름까지 비출지(0~1) */
vec3 glassView(vec3 R, vec3 wp, float fine) {
  vec3 day = uLightCol * max(uLightDir.y, 0.0) * 0.55 + uAmbSky;
  vec3 low = mix(day * vec3(0.19, 0.19, 0.18), day * vec3(0.085, 0.095, 0.065), smoothstep(-0.05, -0.45, R.y));
  if (R.y < -0.10) return low;
  vec3 sky = skyBase(vec3(R.x, max(R.y, 0.02), R.z));
  if (fine > 0.0 && R.y > 0.05) sky = mix(sky, uLightCol * 0.34 + uAmbSky * 0.75, cloudCover(wp.xz + R.xz / max(R.y, 0.12) * max(CLOUD_BASE - wp.y, 0.0)) * 0.7 * fine * smoothstep(0.05, 0.22, R.y));
  float roof = 0.01 + 0.17 * smoothstep(0.40, 0.62, textureLod(uNoise, normalize(R.xz + vec2(1e-5)) * 0.21 + wp.xz / 2600.0, 3.0).r);
  return mix(low, sky, smoothstep(roof - 0.05, roof + 0.05, R.y));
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
`,dd=`out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fd=`
  uniform mat4 uInvProj, uCamW; uniform highp sampler2D uDepth;
  void rayAt(vec2 uv, out vec3 ro, out vec3 rd) {
    vec4 vf = uInvProj * vec4(uv * 2.0 - 1.0, 1.0, 1.0);
    rd = normalize(mat3(uCamW) * normalize(vf.xyz / vf.w)); ro = uCamW[3].xyz;
    if (abs(rd.y) < 1e-4) rd.y = 1e-4;
  }
  float sceneAt(vec2 uv) {
    float z = texture(uDepth, uv).r;
    if (z >= 1.0) return 1e6;
    vec4 p = uInvProj * vec4(uv * 2.0 - 1.0, z * 2.0 - 1.0, 1.0); return length(p.xyz / p.w);
  }
  vec2 layer(vec3 ro, vec3 rd) {
    float a = (CLOUD_BASE - ro.y) / rd.y, b = (TOP - ro.y) / rd.y;
    return vec2(max(min(a, b), 0.0), min(max(a, b), VIEW_R));
  }`,pd=class{scale;now;hist;next;mMarch;mStack;mPut;quad=new cd;prevVP=new Ft;prevOff=new H;prevEye=new U;frame=0;fresh=!0;constructor(e,n,i,a){this.scale=n;let s=e=>new Mt(4,4,{count:e,type:g,depthBuffer:!1,minFilter:o,magFilter:o,wrapS:t,wrapT:t});this.now=s(2),this.now.textures[1].minFilter=this.now.textures[1].magFilter=r,this.hist=s(1),this.next=s(1);let c={uInvProj:{value:new Ft},uCamW:{value:new Ft},uDepth:{value:a}},l={vertexShader:dd,depthTest:!1,depthWrite:!1,blending:0,glslVersion:We},u=ud+`const float TOP = 760.0;
`+fd;this.mMarch=new J({...l,defines:{STEPS:e},uniforms:{...Q,...c,uCloud3:{value:i},uFrame:{value:0}},fragmentShader:u+`
        precision highp sampler3D;
        uniform sampler3D uCloud3; uniform float uFrame;
        in vec2 vUv;
        layout(location = 0) out vec4 oColor; layout(location = 1) out vec4 oDist;

        /** fine: 0 빛 계산용, 1 보통, 2 가까운 구름(잔결까지) */
        float dens(vec3 p, int fine) {
          float h = (p.y - CLOUD_BASE) / (TOP - CLOUD_BASE);
          if (h <= 0.0 || h >= 1.0) return 0.0;
          // 높이에 따라 옆으로 비틀어 둔다(그대로 쌓으면 옆면에 세로 줄이 흘러내린 듯 보인다)
          vec2 lean = vec2(0.80, -0.55) * h * 260.0 + vec2(sin(h * 9.0 + p.x * 0.006), cos(h * 8.0 + p.z * 0.006)) * 34.0;
          float c = cloudCover(p.xz + lean * 0.6);
          if (c <= 0.01) return 0.0;
          vec2 g = p.xz + uCloudOff + lean;
          float lump = textureLod(uNoise, g / 3100.0 + 0.61, 0.0).b, knob = textureLod(uNoise, g / 1250.0 + 0.17, 0.0).g;
          // 봉우리마다 높이가 다르게. 비구름은 두껍고 고르게 덮는다
          float top = mix(c * (0.16 + 0.80 * smoothstep(0.25, 0.85, lump * 0.62 + knob * 0.38)), 0.50 + 0.30 * lump, uHeavy * smoothstep(0.2, 0.9, c));
          vec3 q = p + vec3(uCloudOff.x, uTime * 0.7, uCloudOff.y);
          float n = textureLod(uCloud3, q / 330.0, 0.0).r;
          // 봉우리 높이만 따르면 원뿔처럼 뾰족해진다. 덩어리만큼 불룩하게 내민다
          float d = clamp((top - h + (n - 0.5) * 0.42 * smoothstep(0.10, 0.4, h)) * 3.0, 0.0, 1.0) * smoothstep(0.0, 0.07 + 0.05 * lump, h) * smoothstep(0.0, 0.35, c);
          if (d <= 0.0) return 0.0;
          if (fine > 0) {
            float e = textureLod(uCloud3, q / 87.0, 0.0).r;
            // 아래쪽은 실오라기처럼 풀리고 위쪽은 몽글몽글 뭉친다
            n = n * 0.66 + 0.34 * mix(1.0 - e, e, smoothstep(0.02, 0.22, h));
            if (fine > 1) n += (textureLod(uCloud3, q / 29.0, 0.0).r - 0.45) * 0.17;
          }
          return clamp((d - (1.0 - n) * 0.76) * 2.6, 0.0, 1.0);
        }

        void main() {
          vec3 ro, rd; rayAt(vUv, ro, rd);
          float sd = sceneAt(vUv);
          vec2 L2 = layer(ro, rd);
          float t0 = L2.x, t1 = L2.y, clipped = 0.0;
          // 구름층 안에 솟은 산만 구름을 자른다. 앞을 가린 나무나 비행기는 합칠 때 가른다(뒤 구름이 끊기지 않아 테두리가 깨끗하다)
          if (sd > max(t0, 40.0) && sd < t1) { t1 = sd; clipped = 1.0; }
          oColor = vec4(0.0); oDist = vec4(t0 + 300.0, clipped, 0.0, 1.0);
          if (t1 <= t0) return;
          float L = min(t1 - t0, t0 <= 0.0 ? 5600.0 : 8000.0);

          float mu = dot(rd, uLightDir);
          vec3 ph;
          for (int k = 0; k < 3; k++) {
            float s = k == 0 ? 1.0 : k == 1 ? 0.55 : 0.28, a = 0.74 * s, b = -0.24 * s;
            ph[k] = mix((1.0 - b * b) / pow(1.0 + b * b - 2.0 * b * mu, 1.5), (1.0 - a * a) / pow(1.0 + a * a - 2.0 * a * mu, 1.5), 0.45) * 0.30 + 0.30;
          }
          vec3 ambTop = uAmbSky * 0.95 + uMid * 0.18, ambBot = mix(uAmbSky, uAmbGnd, 0.35) * 0.46;
          vec3 ls = uLightDir; ls.y = max(ls.y, 0.12); ls = normalize(ls);

          float jit = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * uFrame, vec2(0.06711056, 0.00583715))));
          float T = 1.0, dSum = 0.0, wSum = 0.0; vec3 C = vec3(0.0);
          float pw = L > 900.0 ? 1.5 : 1.1, tp = t0;
          for (int i = 0; i < STEPS; i++) {
            float u1 = pow((float(i) + 1.0) / float(STEPS), pw) * L + t0, dt = u1 - tp, t = tp + dt * jit;
            tp = u1;
            vec3 p = ro + rd * t;
            float d = dens(p, t < 1500.0 ? 2 : t < 5000.0 ? 1 : 0);
            if (d < 0.004) continue;
            float h = (p.y - CLOUD_BASE) / (TOP - CLOUD_BASE);
            // 빛이 여기까지 오는 동안 지나온 구름. 여러 번 튕긴 빛은 덜 어두워지고 덜 쏠린다(세 겹 어림)
            float od = dens(p + ls * 14.0, 1) * 20.0 + dens(p + ls * 42.0, 0) * 34.0 + dens(p + ls * 96.0, 0) * 62.0 + dens(p + ls * 190.0, 0) * 100.0;
            float sun = 0.62 * ph.x * exp(-od * 0.034) + 0.30 * ph.y * exp(-od * 0.0105) + 0.17 * ph.z * exp(-od * 0.0032);
            float powder = mix(1.0, 1.0 - exp(-d * 5.0), 0.45);
            float roof = exp(-dens(p + vec3(0.0, 46.0, 0.0), 0) * 0.9);
            vec3 col = uLightCol * sun * powder * 1.50 + mix(ambBot, ambTop, smoothstep(0.0, 0.7, h)) * mix(0.62, 1.0, roof);
            col *= 1.0 - 0.42 * uHeavy * (1.0 - smoothstep(0.0, 0.6, h));
            float ex = exp(-d * 0.038 * dt), w = T * (1.0 - ex);
            C += col * w; dSum += t * w; wSum += w;
            T *= ex;
            if (T < 0.015) { T = 0.0; break; }
          }
          float A = 1.0 - T;
          if (A > 0.001) {
            float t = dSum / max(wSum, 1e-5);
            // 비구름은 온 하늘을 덮어 밑면과 지평선이 자로 그은 듯 갈린다. 낮은 하늘로 갈수록 빗발에 흐려지게
            float haze = uHeavy * step(0.0, rd.y) * (1.0 - smoothstep(0.0, 0.42, rd.y)) * (0.55 + 0.45 * (1.0 - smoothstep(0.0, 0.10, rd.y)));
            // 먼 구름은 옆에서 보아 몇 점으로 납작해져 가로 줄로 쌓인다. 실제처럼 먼 공기 빛에 녹인다
            C = mix(C, fogColor(rd) * A, max(max(fogAmount(ro + rd * t, ro), 0.97 * smoothstep(1800.0, 7000.0, t)), haze));
            oDist.x = t;
          }
          oColor = vec4(C, A);
        }`}),this.mStack=new J({...l,uniforms:{...c,uCloudOff:Q.uCloudOff,tNow:{value:null},tDist:{value:null},tHist:{value:null},uPrevVP:{value:this.prevVP},uMoved:{value:new H},uKeep:{value:0}},fragmentShader:`
        uniform mat4 uInvProj, uCamW, uPrevVP; uniform sampler2D tNow, tHist; uniform highp sampler2D tDist; uniform vec2 uMoved; uniform float uKeep;
        in vec2 vUv; out vec4 o;
        /** 앞 장면을 뭉개지 않고 읽기(캣멀롬 다섯 번). 그냥 읽으면 장면마다 조금씩 번진다 */
        vec4 sharp(vec2 uv) {
          vec2 size = vec2(textureSize(tHist, 0)), p = uv * size, c = floor(p - 0.5) + 0.5, f = p - c;
          vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w12 = w1 + w2;
          vec2 a = (c - 1.0) / size, b = (c + w2 / w12) / size, d = (c + 2.0) / size;
          vec4 s = texture(tHist, vec2(b.x, a.y)) * w12.x * w0.y + texture(tHist, vec2(a.x, b.y)) * w0.x * w12.y + texture(tHist, b) * w12.x * w12.y + texture(tHist, vec2(d.x, b.y)) * w3.x * w12.y + texture(tHist, vec2(b.x, d.y)) * w12.x * w3.y;
          return max(s / (w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y), 0.0);
        }
        void main() {
          ivec2 at = ivec2(gl_FragCoord.xy), hi = textureSize(tNow, 0) - 1;
          vec4 c = texelFetch(tNow, at, 0), m = vec4(0.0), s = vec4(0.0);
          for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec4 q = texelFetch(tNow, clamp(at + ivec2(i, j), ivec2(0), hi), 0); m += q; s += q * q; }
          m /= 9.0; s = sqrt(max(s / 9.0 - m * m, 0.0));
          vec4 cur = mix(m, c, 0.35);
          vec4 vf = uInvProj * vec4(vUv * 2.0 - 1.0, 1.0, 1.0);
          vec3 p = uCamW[3].xyz + normalize(mat3(uCamW) * normalize(vf.xyz / vf.w)) * texelFetch(tDist, at, 0).x;
          p.xz += uMoved; // 구름은 바람에 떠간다
          vec4 pc = uPrevVP * vec4(p, 1.0);
          vec2 uv = pc.xy / pc.w * 0.5 + 0.5;
          float ok = uKeep * step(0.0, pc.w) * step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
          vec4 h = clamp(sharp(uv), m - s * 2.2 - 0.004, m + s * 2.2 + 0.004);
          o = mix(ok > 0.5 ? cur : m, h, ok * 0.93);
        }`}),this.mPut=new J({...l,uniforms:{...Q,...c,tScene:{value:null},tCloud:{value:null},tDist:{value:null}},fragmentShader:u+`
        uniform sampler2D tScene, tCloud; uniform highp sampler2D tDist; in vec2 vUv; out vec4 o;
        void main() {
          vec3 s = texture(tScene, vUv).rgb, ro, rd; rayAt(vUv, ro, rd);
          float sd = sceneAt(vUv); vec2 L = layer(ro, rd);
          float gate = max(L.x, 40.0);
          bool cut = sd > gate && sd < L.y; // 구름층 안에 솟은 산
          vec2 low = vec2(textureSize(tCloud, 0)), st = vUv * low - 0.5, at = floor(st), f = st - at;
          vec4 sum = vec4(0.0); float w = 0.0;
          for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) {
            vec2 uv = (at + 0.5 + vec2(float(i), float(j))) / low;
            float k = (i == 0 ? 1.0 - f.x : f.x) * (j == 0 ? 1.0 - f.y : f.y) + 1e-3, z = texture(tDist, uv).y;
            if (cut) k *= 1e-3 + z * exp(-abs(sceneAt(uv) - sd) / (sd * 0.06 + 1.0)); else k *= 1.0 - 0.999 * z;
            sum += texture(tCloud, uv) * k; w += k;
          }
          vec4 c = sum / w;
          // 가장자리 픽셀에는 앞 물체와 뒤 하늘이 섞여 있다. 섞인 만큼만 뒤 구름을 얹는다
          vec2 px = 1.0 / vec2(textureSize(uDepth, 0)); float open = 0.0;
          for (int i = 0; i < 4; i++) open += step(gate, sceneAt(vUv + px * (i == 0 ? vec2(1.0, 0.0) : i == 1 ? vec2(-1.0, 0.0) : i == 2 ? vec2(0.0, 1.0) : vec2(0.0, -1.0))));
          c *= sd > gate ? 1.0 - (4.0 - open) * 0.2 : open * 0.25;
          o = vec4(min(s * (1.0 - c.a) + c.rgb, vec3(60.0)), 1.0);
        }`})}setSize(e,t){let n=Math.max(2,Math.round(e*this.scale)),r=Math.max(2,Math.round(t*this.scale));for(let e of[this.now,this.hist,this.next])e.setSize(n,r);this.fresh=!0}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}render(e,t,n,r){for(let e of[this.mMarch,this.mStack,this.mPut])e.uniforms.uInvProj.value.copy(t.projectionMatrixInverse),e.uniforms.uCamW.value.copy(t.matrixWorld);let i=Q.uCloudOff.value,a=new U().setFromMatrixPosition(t.matrixWorld);a.distanceTo(this.prevEye)>200&&(this.fresh=!0),this.frame=(this.frame+1)%64,this.mMarch.uniforms.uFrame.value=this.frame,this.pass(e,this.mMarch,this.now);let o=this.mStack.uniforms;o.tNow.value=this.now.textures[0],o.tDist.value=this.now.textures[1],o.tHist.value=this.hist.texture,o.uKeep.value=+!this.fresh,o.uMoved.value.copy(i).sub(this.prevOff),this.pass(e,this.mStack,this.next),[this.hist,this.next]=[this.next,this.hist],this.prevVP.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.prevOff.copy(i),this.prevEye.copy(a),this.fresh=!1;let s=this.mPut.uniforms;s.tScene.value=n,s.tCloud.value=this.hist.texture,s.tDist.value=this.now.textures[1],this.pass(e,this.mPut,r)}},md=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,hd=class{opt;scene;cloud;comp;chain=[];mCloud;mComp;mDown;mUp;mFinal;quad=new cd;clouds;useStack=!0;expo=1;bare=!1;constructor(e){this.opt=e;let n=new _i(4,4,m);n.minFilter=n.magFilter=r,this.scene=new Mt(4,4,{type:g,samples:e.msaa,depthTexture:n});let i=()=>new Mt(4,4,{type:g,depthBuffer:!1,minFilter:o,magFilter:o,wrapS:t,wrapT:t});this.cloud=i(),this.comp=i();for(let e=0;e<6;e++)this.chain.push(i());let a={uInvProj:{value:new Ft},uCamW:{value:new Ft},uDepth:{value:n}},s={vertexShader:md,depthTest:!1,depthWrite:!1,blending:0};this.clouds=e.stack?new pd(e.cloudSteps,e.cloudScale,e.cloud3d,n):null,this.mCloud=new J({...s,defines:{STEPS:e.cloudSteps},uniforms:{...Q,...a,uCloud3:{value:e.cloud3d}},fragmentShader:ud+`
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
        }`}),this.mComp=new J({...s,uniforms:{...a,tScene:{value:null},tCloud:{value:null},uLow:{value:new H},uNF:{value:new H(1,16e3)}},fragmentShader:`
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
        }`}),this.mDown=new J({...s,uniforms:{t:{value:null},uPx:{value:new H},uFirst:{value:0}},fragmentShader:`
        uniform sampler2D t; uniform vec2 uPx; uniform float uFirst; varying vec2 vUv;
        vec3 S(vec2 o) { vec3 c = texture2D(t, vUv + o * uPx).rgb; if (uFirst > 0.5) { float l = max(max(c.r, c.g), c.b); c *= max(l - 0.85, 0.0) / max(l, 1e-4); c = min(c, vec3(8.0)); } return c; }
        void main() { gl_FragColor = vec4(S(vec2(0.0)) * 0.5 + (S(vec2(-1.0)) + S(vec2(1.0)) + S(vec2(-1.0, 1.0)) + S(vec2(1.0, -1.0))) * 0.125, 1.0); }`}),this.mUp=new J({...s,uniforms:{t:{value:null},b:{value:null},uPx:{value:new H}},fragmentShader:`
        uniform sampler2D t, b; uniform vec2 uPx; varying vec2 vUv;
        void main() {
          vec3 c = vec3(0.0);
          c += texture2D(t, vUv + uPx * vec2(-1.0, 0.0)).rgb + texture2D(t, vUv + uPx * vec2(1.0, 0.0)).rgb + texture2D(t, vUv + uPx * vec2(0.0, 1.0)).rgb + texture2D(t, vUv + uPx * vec2(0.0, -1.0)).rgb;
          c = c * 2.0 + texture2D(t, vUv + uPx * vec2(-0.5)).rgb + texture2D(t, vUv + uPx * vec2(0.5)).rgb + texture2D(t, vUv + uPx * vec2(-0.5, 0.5)).rgb + texture2D(t, vUv + uPx * vec2(0.5, -0.5)).rgb;
          gl_FragColor = vec4(c / 12.0 + texture2D(b, vUv).rgb, 1.0);
        }`}),this.mFinal=new J({...s,uniforms:{t:{value:null},b:{value:null},uExpo:{value:1},uAsp:{value:1},uFade:{value:0},uCrisp:Q.uNight,uPx:{value:new H(1,1)}},fragmentShader:`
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
        }`})}setSize(e,t){this.scene.setSize(e,t),this.comp.setSize(e,t),this.clouds?.setSize(e,t);let n=this.opt.cloudScale;this.cloud.setSize(Math.max(2,Math.round(e*n)),Math.max(2,Math.round(t*n))),this.mComp.uniforms.uLow.value.set(this.cloud.width,this.cloud.height),this.chain.forEach((n,r)=>n.setSize(Math.max(2,e>>r+1),Math.max(2,t>>r+1))),this.mFinal.uniforms.uAsp.value=e/t,this.mFinal.uniforms.uPx.value.set(1/e,1/t)}pass(e,t,n){this.quad.material=t,e.setRenderTarget(n),this.quad.render(e)}render(e,t,n,r){e.setRenderTarget(this.scene),e.clear(),e.render(t,n),this.bare||(this.clouds&&this.useStack?this.clouds.render(e,n,this.scene.texture,this.comp):this.oldClouds(e,n));let i=this.bare?this.scene:this.comp,a=i;this.chain.forEach((t,n)=>{this.mDown.uniforms.t.value=a.texture,this.mDown.uniforms.uFirst.value=+(n===0),this.mDown.uniforms.uPx.value.set(1/a.width,1/a.height),this.pass(e,this.mDown,t),a=t});for(let t=this.chain.length-2;t>=0;t--){let n=this.chain[t],r=this.up(t,n);this.mUp.uniforms.t.value=a.texture,this.mUp.uniforms.b.value=n.texture,this.mUp.uniforms.uPx.value.set(1/a.width,1/a.height),this.pass(e,this.mUp,r),a=r}this.mFinal.uniforms.t.value=i.texture,this.mFinal.uniforms.b.value=a.texture,this.mFinal.uniforms.uExpo.value=this.expo,this.mFinal.uniforms.uFade.value=r,this.pass(e,this.mFinal,null)}oldClouds(e,t){for(let e of[this.mCloud,this.mComp])e.uniforms.uInvProj.value.copy(t.projectionMatrixInverse),e.uniforms.uCamW.value.copy(t.matrixWorld);this.mComp.uniforms.uNF.value.set(t.near,t.far),this.pass(e,this.mCloud,this.cloud),this.mComp.uniforms.tScene.value=this.scene.texture,this.mComp.uniforms.tCloud.value=this.cloud.texture,this.pass(e,this.mComp,this.comp)}ups=[];up(e,t){let n=this.ups[e]??=t.clone();return(n.width!==t.width||n.height!==t.height)&&n.setSize(t.width,t.height),n}},gd=[];function _d(e){return e.userData.twin=new J({vertexShader:e.vertexShader,defines:{...e.defines},uniforms:e.uniforms,side:2,fragmentShader:`void main() { gl_FragColor = vec4(1.0); }`,polygonOffset:!0,polygonOffsetFactor:1.5,polygonOffsetUnits:3}),gd.push(e),e}var vd=(e,t)=>{let n=new _i(e,e,m);return t&&(n.compareFunction=515),n.minFilter=n.magFilter=t?o:r,new Mt(e,e,{depthTexture:n})},yd=class{movers;prepare;levels;base;bias=new Ft().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);frame=0;light=new U;stage=new vn;quad=new cd(new J({glslVersion:We,uniforms:{t:{value:null}},depthFunc:1,colorWrite:!1,vertexShader:`out vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`uniform highp sampler2D t; in vec2 vUv; out vec4 o; void main() { gl_FragDepth = texture(t, vUv).r; o = vec4(1.0); }`}));constructor(e,t,n,r){this.movers=n,this.prepare=r,this.base=vd(e,!1),this.stage.matrixWorldAutoUpdate=!1,this.levels=[[e,190,`uShadMA`,`uShadA`,10,0,.5],[t,1050,`uShadMB`,`uShadB`,20,5,1.1]].map(([e,t,n,r,i,a,o])=>({rt:vd(e,!0),half:t,wide:0,mat:n,tex:r,every:i,phase:a,reach:o,cam:new _a(-t,t,t,-t,1,7e3),at:new U(NaN)}))}get rt(){return this.levels[1].rt}busy=!1;update(e,t,n,r,i){let a=Q.uShadK.value,o=Q.uLightDir.value.clone();o.y<.15&&(o.y=.15,o.normalize());let s=this.frame===0;this.light.dot(o)<.999976&&(this.light.copy(o),s=!0),o.copy(this.light);let c=n.y-i;if(a.z=+(c<1500),this.busy=!1,!a.z){this.frame=0;return}let l=this.movers();this.levels.forEach((u,d)=>{let f=u.half+c*u.reach,p=f>u.wide||f<u.wide*.68?f*1.2:u.wide,m=new U(n.x+r.x*p*.62,i,n.z+r.z*p*.62),h=Math.hypot(m.x-u.at.x,m.z-u.at.z);if(!s&&p===u.wide&&this.frame%u.every!==u.phase&&h<p*.14)return;u.wide=p,u.at.copy(m),this.busy=!0;let g=u.cam;g.right!==p&&(g.left=g.bottom=-p,g.right=g.top=p,g.updateProjectionMatrix()),g.position.copy(o),g.lookAt(0,0,0),g.updateMatrixWorld();let _=2*p/u.rt.width,v=m.applyMatrix4(g.matrixWorldInverse);v.x=Math.round(v.x/_)*_,v.y=Math.round(v.y/_)*_,v.applyMatrix4(g.matrixWorld),g.position.copy(v).addScaledVector(o,3500),g.updateMatrixWorld(),this.prepare(d);let y=[],b=p*2.3+250;t.traverseVisible(e=>{let t=e;if(!t.isMesh||!t.material.userData.twin||l.includes(t))return;let r=t.frustumCulled?t.geometry.boundingSphere:null,i=t.matrixWorld.elements;(!r||Math.hypot(r.center.x+i[12]-n.x,r.center.z+i[14]-n.z)<b+r.radius)&&y.push(t)}),this.cast(e,d===0?this.base:u.rt,u,y,!0),Q[u.tex].value=u.rt.depthTexture,Q[u.mat].value.copy(this.bias).multiply(g.projectionMatrix).multiply(g.matrixWorldInverse),d===0?a.x=_:a.y=_}),this.overlay(e,l.filter(e=>e.visible&&e.parent.visible)),this.frame++}cast(e,t,n,r,i){let a=r.map(e=>e.material);for(let e of r)e.material=e.material.userData.twin;Q[n.tex].value=null,e.setRenderTarget(t),i&&e.clear(),this.stage.children=r,e.render(this.stage,n.cam),this.stage.children=[],r.forEach((e,t)=>e.material=a[t])}overlay(e,t){let n=this.levels[0];Q[n.tex].value=null,e.setRenderTarget(n.rt),this.quad.material.uniforms.t.value=this.base.depthTexture,this.quad.render(e),t.length&&this.cast(e,n.rt,n,t,!1),Q[n.tex].value=n.rt.depthTexture}refresh(){this.frame=0}},bd=class{r;view;shade;main=new vn;depth=new vn;step=0;constructor(e,t,n,r){this.r=e,this.view=n,this.shade=r;let i=new dr;i.setAttribute(`position`,new q(new Float32Array(9),3));let a=new Map;for(let e of gd)a.set(e,!1);t.traverse(e=>{let t=e.material;t&&a.set(t,!!e.isPoints)});for(let[e,t]of a){let n=(e,n)=>{let r=t?new mi(i,n):new zr(i,n);r.frustumCulled=!1,e.add(r)};n(this.main,e),e.userData.twin&&n(this.depth,e.userData.twin)}}run(e){if(this.step>13)return!0;if(this.step++,this.step!==1&&this.step!==13)return!1;let t=this.r.getRenderTarget();for(let[t,n]of[[this.main,this.view],[this.depth,this.shade()]])this.r.setRenderTarget(n),this.step===1?this.r.compile(t,e):this.r.render(t,e);return this.r.setRenderTarget(t),!1}},xd=new class{m=new Ft;p=new Float64Array(20);x=0;y=0;z=0;fx=0;fy=0;fz=-1;set(e){let t=this.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).elements,n=e.matrixWorld.elements;this.x=n[12],this.y=n[13],this.z=n[14],this.fx=-n[8],this.fy=-n[9],this.fz=-n[10];for(let e=0;e<5;e++){let n=e<2?0:e<4?1:2,r=e%2?-1:1,i=e*4;for(let e=0;e<4;e++)this.p[i+e]=t[3+e*4]+r*t[n+e*4];let a=Math.hypot(this.p[i],this.p[i+1],this.p[i+2])||1;for(let e=0;e<4;e++)this.p[i+e]/=a}}sees(e,t,n,r){let i=this.p;for(let a=0;a<20;a+=4)if(i[a]*e+i[a+1]*t+i[a+2]*n+i[a+3]<-r)return!1;return!0}},Sd=[0,0,-5],Cd=[-.35,0,4],wd=[.35,0,4],Td=[-4.5,.75,4],Ed=[4.5,.75,4],Dd=[0,-1.3,4],Od=[[Sd,Cd,Td],[Sd,Ed,wd],[Sd,Dd,Cd],[Sd,wd,Dd]],kd=[[Sd,Cd],[Sd,wd]],Ad=.22;function jd(){let e=[],t=[];for(let[n,r,i]of Od){let a=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],o=[i[0]-n[0],i[1]-n[1],i[2]-n[2]],s=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=1/Math.hypot(s[0],s[1],s[2]);for(let a of[n,r,i])e.push(...a),t.push(s[0]*c,s[1]*c,s[2]*c)}let n=new dr;n.setAttribute(`position`,new q(new Float32Array(e),3)),n.setAttribute(`normal`,new q(new Float32Array(t),3));let r=new J({side:2,uniforms:{...Q},polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:2,vertexShader:`
      uniform float uTime; varying vec3 vP; varying vec3 vN; varying vec3 vL;
      void main() {
        vL = position;
        vec3 p = position;
        p.y += 0.05 * abs(p.x) * sin(uTime * 7.0 + p.z) * step(0.5, abs(p.x)) * 0.35; // 날개 끝 떨림
        vP = (modelMatrix * vec4(p, 1.0)).xyz;
        vN = mat3(modelMatrix) * normal;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:ud+`
      varying vec3 vP; varying vec3 vN; varying vec3 vL;
      void main() {
        vec3 V = normalize(cameraPosition - vP);
        vec3 N = normalize(vN);
        if (dot(N, V) < 0.0) N = -N;
        float d = dot(N, uLightDir);
        float front = max(d, 0.0);
        float through = max(-d, 0.0);
        vec4 g = texture2D(uNoise, vL.xz * 0.21), h = texture2D(uNoise, vec2(vL.x * 0.55 + vL.y, vL.z * 0.9));
        // 종이 결과 살짝 운 자리
        N = normalize(N + vec3(g.r - 0.5, 0.0, g.b - 0.5) * 0.10 + vec3(h.r - 0.5, 0.0, h.g - 0.5) * 0.06);
        d = dot(N, uLightDir); front = max(d, 0.0); through = max(-d, 0.0);
        vec3 paper = vec3(0.90, 0.875, 0.82) * (0.93 + 0.07 * g.a + 0.06 * h.a);
        // 안으로 접어 넣은 종이: 겹친 데는 덜 비치고, 접힌 끝을 따라 옅은 턱이 진다
        float wing = step(0.35, abs(vL.x)), ang = abs(vL.x) / (vL.z + 5.2), f = fwidth(ang) + 1e-4;
        float lap = 1.0 - smoothstep(0.255 - f, 0.255 + f, ang);
        through *= mix(1.0, 0.55, lap);
        paper *= 1.0 - wing * (0.10 * (1.0 - smoothstep(0.0, 0.045, ang - 0.255)) * (1.0 - lap) + 0.05 * (1.0 - smoothstep(0.004, 0.004 + f, abs(ang - 0.135))) * min(1.0, 0.008 / f));
        vec3 light = uLightCol * (front * 0.46 + 0.09) + uLightCol * vec3(1.0, 0.86, 0.66) * through * 0.22
          + mix(uAmbGnd * 1.2, uAmbSky, N.y * 0.5 + 0.5) * 0.72;
        light *= mix(1.0, 0.62, (1.0 - smoothstep(0.0, 0.5, abs(vL.x))) * smoothstep(-5.0, 4.0, vL.z));
        gl_FragColor = vec4(paper * light + uLightCol * 0.03, 1.0);
      }`}),i=[];for(let[e,t]of kd)i.push(...e,...t);let a=new dr;a.setAttribute(`position`,new q(new Float32Array(i),3));let o=new ci(a,new Xr({color:`#4a4640`,transparent:!0,opacity:.28})),s=new un;return s.add(new zr(n,r),o),s.scale.setScalar(Ad),s}var Md=60,Nd=1/55,Pd=1/58,Fd=1/47,Id=1/28,Ld=.15,Rd=4;function zd(e,t){let n=[{ratio:e,fine:1.6},{ratio:e,fine:1.25},{ratio:e,fine:1},{ratio:e,fine:.75}];for(let r=e-Ld;r>t+.01;r-=Ld)n.push({ratio:r,fine:.75});return t<e&&n.push({ratio:t,fine:.75}),n.push({ratio:t,fine:.55}),n}var Bd=class{steps;n=0;sum=0;calm=0;need=Rd;raised=!1;i;first;fps=60;constructor(e,t,n=e){this.steps=zd(e,t),this.i=this.steps.findIndex(e=>e.fine<=1&&e.ratio<=n+.01),this.first=this.i}get now(){return this.steps[this.i]}reset(){return this.i=this.first,this.n=this.sum=this.calm=0,this.need=Rd,this.raised=!1,this.now}skip(){this.n=this.sum=this.calm=0}update(e){if(this.sum+=Math.min(e,Id),++this.n<Md)return null;let t=this.sum/this.n;return this.fps=1/t,this.n=this.sum=0,this.calm=t<Pd?this.calm+1:0,t>Nd&&this.i<this.steps.length-1?(this.raised&&(this.need=Math.min(120,this.need*2)),this.move(t>Fd?2:1)):this.calm>=this.need&&this.i>0?this.move(-1):null}move(e){return this.raised=e<0,this.i=Math.min(this.steps.length-1,this.i+e),this.calm=0,this.now}},Vd=class{group=new un;kit=[];was=new U(NaN);cam=new U;constructor(e,t){for(let[n,r,i]of[[0,e,new U(56,40,56)],[1,t,new U(44,32,44)]]){let e=new va,t=new Float32Array(r*4);for(let e=0;e<t.length;e++)t[e]=e%4==3?e/t.length:Math.random();e.setAttribute(`position`,new q(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setAttribute(`iSeed`,new Ur(t,4)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=r,e.boundingSphere=new rr(new U,1e6);let a=new U,o=new U,s=new J({defines:n?{SNOW:1}:{},side:2,transparent:!0,depthWrite:!1,uniforms:{...Q,uBox:{value:i},uRun:{value:o},uVel:{value:a},uAmt:{value:0},uPix:{value:.001}},vertexShader:ud+`
          attribute vec4 iSeed; uniform vec3 uBox, uRun, uVel; uniform float uAmt, uPix; varying vec2 vQ; varying float vA; varying vec3 vP;
          void main() {
            vec3 s = iSeed.xyz * uBox + uRun;
            #ifdef SNOW
              s += vec3(sin(uTime * 0.9 + iSeed.w * 40.0), 0.3 * sin(uTime * 1.3 + iSeed.x * 40.0), cos(uTime * 0.8 + iSeed.w * 60.0)) * 0.7;
            #endif
            vec3 p = mod(s - cameraPosition, uBox) - uBox * 0.5, c = p + cameraPosition;
            float d = length(p), edge = 1.0 - smoothstep(0.36, 0.49, max(max(abs(p.x) / uBox.x, abs(p.z) / uBox.z), abs(p.y) / uBox.y));
            vec3 V = p / max(d, 0.01), along = uVel * (1.0 / length(uVel));
            #ifdef SNOW
              float w = max((0.018 + 0.026 * iSeed.w * iSeed.w), d * uPix * 0.9), l = w + length(uVel) * 0.0022;
              vA = 0.95;
            #else
              float w = max(0.007, d * uPix * 0.75), l = 0.42 + 0.35 * iSeed.w;
              vA = 0.62 * min(1.0, 0.012 / w + 0.45);
            #endif
            vec3 side = normalize(cross(along, V) + vec3(1e-4, 0.0, 0.0));
            #ifdef SNOW
              vec3 up = normalize(cross(V, side));
            #else
              vec3 up = along;
            #endif
            vP = c + side * position.x * w + up * position.y * l;
            vA *= edge * smoothstep(1.6, 5.0, d) * smoothstep(iSeed.w, iSeed.w + 0.08, uAmt * 1.08) * smoothstep(0.0, 0.08, uAmt);
            // 구름 위로 오르면 그친다
            vA *= 1.0 - smoothstep(CLOUD_BASE + 60.0, CLOUD_BASE + 190.0, c.y);
            vQ = position.xy;
            gl_Position = vA < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(vP, 1.0);
          }`,fragmentShader:ud+`
          varying vec2 vQ; varying float vA; varying vec3 vP;
          void main() {
            #ifdef SNOW
              float a = 1.0 - smoothstep(0.35, 1.0, length(vQ));
              vec3 c = uAmbSky * 1.15 + uAmbGnd * 0.3 + uLightCol * 0.22 + lampLight(vP, vec3(0.0, 1.0, 0.0)) * 0.5;
            #else
              float a = (1.0 - vQ.x * vQ.x) * (1.0 - vQ.y * vQ.y);
              vec3 c = uAmbSky * 1.5 + uLightCol * 0.25 + lampLight(vP, vec3(0.0, 1.0, 0.0)) * 0.7;
            #endif
            gl_FragColor = vec4(c, a * vA);
          }`}),c=new zr(e,s);c.frustumCulled=!1,c.renderOrder=9,c.visible=!1,this.kit.push({m:c,mat:s,n:r,vel:a,run:o,box:i}),this.group.add(c)}}update(e,t,n,r,i){(Number.isNaN(this.was.x)||t.distanceTo(this.was)>60)&&this.was.copy(t),e>0&&this.cam.lerp(t.clone().sub(this.was).divideScalar(e),Math.min(1,e*3)),this.was.copy(t);let a=Q.uWind.value;this.kit.forEach((t,o)=>{let s=o?r:n,c=o?1.3+.7*s:11.5+5*s;if(t.m.visible=s>.01,!t.m.visible)return;t.mat.uniforms.uAmt.value=s,t.m.geometry.instanceCount=Math.min(t.n,Math.ceil(t.n*s*1.08)),t.mat.uniforms.uPix.value=i;let l=a.x*(o?1.6:2.6),u=a.y*(o?1.6:2.6);t.run.set(t.run.x+l*e,t.run.y-c*e,t.run.z+u*e);for(let e of[`x`,`y`,`z`])t.run[e]%=t.box[e];t.vel.set(l-this.cam.x*.3,-c-this.cam.y*.3,u-this.cam.z*.3)})}},Hd=[`clear`,`cloud`,`rain`,`snowy`,`fog`],Ud=e=>Hd.includes(e)?e:e===`few`||e===`some`||e===`many`?`cloud`:null,Wd={clear:{cover:.06,gray:0,thick:0,fog:.85,veil:0,rain:0,snow:0,white:0,wet:0},cloud:{cover:.56,gray:0,thick:0,fog:1,veil:0,rain:0,snow:0,white:0,wet:0},rain:{cover:.98,gray:.85,thick:1,fog:2.3,veil:0,rain:1,snow:0,white:0,wet:1},snowy:{cover:.92,gray:.7,thick:.8,fog:2.1,veil:0,rain:0,snow:1,white:1,wet:0},fog:{cover:.4,gray:.72,thick:.2,fog:1.3,veil:1,rain:0,snow:0,white:0,wet:.25}},Gd=[.47,.78];function Kd(e){let t=Math.min(1,Math.max(0,(e-.58)/.2)),n=t*t*(3-2*t);return{...Wd.cloud,cover:e,gray:.38*n,thick:.28*n,fog:1+.28*n}}var qd={cover:11,gray:10,thick:10,fog:12,veil:11,rain:2.5,snow:3.5,white:34,wet:14},Jd={clear:[[`cloud`,.82],[`fog`,.18]],cloud:[[`clear`,.4],[`rain`,.28],[`snowy`,.17],[`fog`,.15]],rain:[[`cloud`,1]],snowy:[[`cloud`,1]],fog:[[`clear`,.5],[`cloud`,.5]]},Yd=class{now;auto;rnd;air;force=.6;goal=.6;hold=12;amount;drift;clock=0;left;constructor(e,t,n=Math.random){this.now=e,this.auto=t,this.rnd=n,this.amount=this.roll(),this.drift=45+45*n(),this.air={...this.goalAir()},this.left=90+70*n()}roll(){return Gd[0]+(Gd[1]-Gd[0])*this.rnd()}goalAir(){return this.now===`cloud`?Kd(this.amount):Wd[this.now]}pick(e){this.auto=!e,e&&(e===`cloud`&&this.now!==`cloud`&&(this.amount=this.roll()),this.now=e),this.left=60+60*this.rnd()}jump(){Object.assign(this.air,this.goalAir())}surge(e){if(this.clock+=e,(this.hold-=e)<=0){let e=this.rnd(),t=e<.34?.1+.18*this.rnd():e<.68?.38+.24*this.rnd():.78+.22*this.rnd();this.goal=Math.abs(t-this.goal)<.18?this.goal>.5?.16:.9:t,this.hold=14+20*this.rnd()}this.force+=(this.goal-this.force)*(1-Math.exp(-e/6));let t=1+.16*Math.sin(this.clock*.9)*Math.sin(this.clock*.37+1)+.08*Math.sin(this.clock*1.7);return Math.min(1,Math.max(.08,this.force*t))}step(e,t=!1){let n=!1;if(this.auto&&(this.left-=e)<=0){let e=this.rnd(),r=this.now;for(let[t,n]of Jd[this.now])if(r=t,(e-=n)<=0)break;t&&r===`rain`&&(r=`snowy`),r===`cloud`&&(this.amount=this.roll()),this.now=r,n=!0,this.left=(r===`rain`||r===`snowy`?75:95)+70*this.rnd()}(this.drift-=e)<=0&&(this.drift=45+45*this.rnd(),this.amount=this.roll());let r=this.air,i=this.goalAir(),a=this.surge(e),o=i.rain+i.snow>0;for(let t of Object.keys(qd)){let n=(t===`rain`||t===`snow`)&&i[t]>0?i[t]*a*Math.min(1,Math.max(0,(r.cover-.76)/.1)):t===`fog`&&o?i.fog*(.72+.42*this.force):t===`veil`&&i.veil>0?.8+.2*this.force:i[t];r[t]+=(n-r[t])*(1-Math.exp(-e/qd[t])),Math.abs(n-r[t])<.001&&(r[t]=n)}return n}},Xd=new K;function Zd(e,t,n){let r=Math.min(1,Math.max(0,(n-560)/240)),i=r*r*(3-2*r),a=t=>e[t].value,o=t.gray*(1-i);e.uCover.value=t.cover+(e.uCover.value-.5)*.4*(t.cover>.2);let s=t.veil*(1-i);if(e.uFog.value=e.uFog.value*(t.fog+(1-t.fog)*i)*(1+14*s*s),e.uMist.value=e.uMist.value*(1+5*s*s),e.uVeil.value=s,e.uHeavy.value=t.thick,e.uWhite.value=t.white,e.uWet.value=t.wet,o<=0)return;let c=a(`uHorA`),l=a(`uMid`),u=(c.r+c.g+c.b)/3*.45+(l.r+l.g+l.b)/3*.35;Xd.setRGB(u*.95,u*1,u*1.08);for(let[e,t]of[[`uZenith`,1.05],[`uMid`,1.12],[`uHorA`,1.12],[`uHorS`,1.12]])a(e).lerp(Xd,Math.min(1,o*t));a(`uGlow`).multiplyScalar(1-o*.95);for(let[e,t,n]of[[`uLightCol`,1.05,.8],[`uAmbSky`,.95,0],[`uAmbGnd`,.6,0]]){let r=a(e),i=(r.r+r.g+r.b)/3;Xd.setRGB(i*.96,i,i*1.06),r.lerp(Xd,Math.min(1,o*t)).multiplyScalar(1-o*n)}}var Qd=16,$d=34,ef=50,tf=44,nf=6.5,rf=class{mesh;pos=new Ur(new Float32Array(200),4);dir=new Ur(new Float32Array(200),4);kind=new Ur(new Float32Array(150),3);end=new Float32Array(ef);mat;slot=0;constructor(){let e=new va,t=new Float32Array(270),n=[];for(let e=0;e<=tf;e++)t.set([e/tf,-1,0,e/tf,1,0],e*6),e<tf&&n.push(e*2,e*2+1,e*2+2,e*2+2,e*2+1,e*2+3);e.setAttribute(`position`,new q(t,3)),e.setIndex(n),e.setAttribute(`iPos`,this.pos),e.setAttribute(`iDir`,this.dir),e.setAttribute(`iKind`,this.kind),e.instanceCount=ef,this.mat=new J({transparent:!0,depthWrite:!1,side:2,uniforms:{...Q,uPlane:{value:new U}},vertexShader:`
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
        }`}),this.mesh=new zr(e,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=9;for(let e=0;e<Qd;e++)this.end[e]=-1}put(e,t,n,r,i,a,o,s,c,l,u){this.pos.setXYZW(e,t,n,r,i),this.dir.setXYZW(e,a,o,Math.random(),s),this.kind.setXYZ(e,c,l,u),this.pos.needsUpdate=this.dir.needsUpdate=this.kind.needsUpdate=!0}gust(e,t,n,r,i){let a=Qd+this.slot++%$d;this.put(a,t.x,t.y,t.z,e,Math.sin(n),-Math.cos(n),nf,1,r,i)}update(e,t,n,r,i,a){this.mat.uniforms.uPlane.value.copy(t);let o=Math.sin(r),s=-Math.cos(r),c=Math.round(3+13*Math.min(1,a*1.1));for(let r=0;r<Qd;r++){if(e<this.end[r])continue;if(r>=c){this.end[r]=e+.8;continue}let l=(6.6+Math.random()*2.4)*(1.2-.62*a),u=45+Math.random()*105,d=(Math.random()-.5)*95,f=this.end[r]<0;this.put(r,t.x+n.x*u-n.z*d-o*35,Math.max(3,t.y-8+Math.random()*22),t.z+n.z*u+n.x*d-s*35,f?e-Math.random()*l*.7:e,o,s,l,0,i,a),this.end[r]=e+l+Math.random()*2.5*(1-a)}}};function af(e,t,n){let r=new Float32Array(t*t),i=n;for(let e=0;e<r.length;e++)i=Math.imul(i,1664525)+1013904223>>>0,r[e]=(i>>>8)/16777216;let a=new Float32Array(e*e);for(let n=0;n<e;n++){let i=n/e*t,o=Math.floor(i),s=i-o;s=s*s*s*(s*(s*6-15)+10);let c=o%t*t,l=(o+1)%t*t;for(let i=0;i<e;i++){let o=i/e*t,u=Math.floor(o),d=o-u;d=d*d*d*(d*(d*6-15)+10);let f=u%t,p=(u+1)%t,m=r[c+f]+(r[c+p]-r[c+f])*d,h=r[l+f]+(r[l+p]-r[l+f])*d;a[n*e+i]=m+(h-m)*s}}return a}function of(e,t,n,r){let i=new Float32Array(e*e),a=1;for(let o=0;o<n&&t<=e/2;o++){let n=af(e,t,r+o*77);for(let e=0;e<i.length;e++)i[e]+=n[e]*a;a*=.5,t*=2}let o=1/0,s=-1/0;for(let e of i)e<o&&(o=e),e>s&&(s=e);for(let e=0;e<i.length;e++)i[e]=(i[e]-o)/(s-o);return i}function sf(){let t=[of(512,5,6,11),of(512,7,6,222),of(512,9,5,3333),of(512,40,3,44444)],n=new Uint8Array(1048576);for(let e=0;e<262144;e++)for(let r=0;r<4;r++)n[e*4+r]=Math.round(t[r][e]*255);let r=new Hr(n,512,512,w);return r.wrapS=r.wrapT=e,r.magFilter=o,r.minFilter=c,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,r}function cf(t=64){let n=new Uint8Array(t*t*t),r=new Float32Array(t*t*t),i=.625;for(let e of[4,8,16]){let n=new Float32Array(e**3*3),a=9176+e;for(let e=0;e<n.length;e++)a=Math.imul(a,1664525)+1013904223>>>0,n[e]=(a>>>8)/16777216;let o=0;for(let a=0;a<t;a++)for(let s=0;s<t;s++)for(let c=0;c<t;c++,o++){let l=c/t*e,u=s/t*e,d=a/t*e,f=Math.floor(l),p=Math.floor(u),m=Math.floor(d),h=9;for(let t=-1;t<=1;t++)for(let r=-1;r<=1;r++)for(let i=-1;i<=1;i++){let a=(((m+t+e)%e*e+(p+r+e)%e)*e+(f+i+e)%e)*3,o=f+i+n[a]-l,s=p+r+n[a+1]-u,c=m+t+n[a+2]-d,g=o*o+s*s+c*c;g<h&&(h=g)}r[o]+=i*Math.max(0,1-Math.sqrt(h))}i*=.5}for(let e=0;e<n.length;e++)n[e]=Math.min(255,Math.round(r[e]*290));let a=new Pt(n,t,t,t);return a.format=D,a.wrapS=a.wrapT=a.wrapR=e,a.minFilter=a.magFilter=o,a.unpackAlignment=1,a.needsUpdate=!0,a}var lf=[{zenith:`#2f76cc`,mid:`#7dbdf0`,horA:`#cfe8f8`,horS:`#f3f3e6`,glow:`#ffe9bf`,light:`#fff0d2`,lightI:3.3,sky:`#9cc6f0`,skyI:1.15,gnd:`#66734f`,elev:34,fog:11e-5,mist:4e-4,cover:.44,expo:1.16},{zenith:`#3567ae`,mid:`#86aedb`,horA:`#ecd3bd`,horS:`#ffd591`,glow:`#ffc06a`,light:`#ffce8c`,lightI:3.4,sky:`#a9b9de`,skyI:.9,gnd:`#6b5d43`,elev:13,fog:16e-5,mist:.0016,cover:.56,expo:1.08},{zenith:`#33539c`,mid:`#98709f`,horA:`#dc9a9e`,horS:`#ff9240`,glow:`#ff7a2c`,light:`#ff8b4a`,lightI:3.2,sky:`#8a7dba`,skyI:.8,gnd:`#5b3f46`,elev:3.2,fog:16e-5,mist:.002,cover:.66,expo:1},{zenith:`#141b4c`,mid:`#46397c`,horA:`#574a88`,horS:`#c4698a`,glow:`#74303c`,light:`#c0607a`,lightI:.35,sky:`#5650a0`,skyI:.85,gnd:`#2a2240`,elev:-4,fog:1e-4,mist:.0012,cover:.6,expo:1.15},{zenith:`#050a20`,mid:`#0c1a40`,horA:`#1a2d58`,horS:`#22335f`,glow:`#000000`,light:`#a9c0ff`,lightI:1,sky:`#263e78`,skyI:.66,gnd:`#0b1226`,elev:-18,fog:11e-5,mist:.0012,cover:.5,expo:1.35}],uf=lf.map(e=>({zenith:new K(e.zenith),mid:new K(e.mid),horA:new K(e.horA),horS:new K(e.horS),glow:new K(e.glow),light:new K(e.light),sky:new K(e.sky),gnd:new K(e.gnd)})),df=(e,t,n)=>e+(t-e)*n,ff=Math.PI/180,pf=38*ff,mf=14*ff,hf=(e,t,n)=>n.set(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t));function gf(e,t){let n=Math.min(3.9999,Math.max(0,e)),r=Math.floor(n),i=n-r,a=lf[r],o=lf[r+1],s=(e,n,a=1,o=1)=>{let s=t[n].value,c=uf[r][e],l=uf[r+1][e];s.setRGB(df(c.r*a,l.r*o,i),df(c.g*a,l.g*o,i),df(c.b*a,l.b*o,i))};s(`zenith`,`uZenith`),s(`mid`,`uMid`),s(`horA`,`uHorA`),s(`horS`,`uHorS`),s(`glow`,`uGlow`),s(`sky`,`uAmbSky`,a.skyI,o.skyI),s(`gnd`,`uAmbGnd`,a.skyI,o.skyI);let c=df(a.elev,o.elev,i)*ff;hf(0,c,t.uSunDir.value),hf(pf,mf,t.uMoonDir.value);let l=t.uLightDir.value,u=t.uLightCol.value;if(n<3)hf(0,Math.max(c,3*ff),l),s(`light`,`uLightCol`,a.lightI,r===2?0:o.lightI);else{hf(pf,mf,l);let e=uf[4].light,t=i*lf[4].lightI;u.setRGB(e.r*t,e.g*t,e.b*t)}let d=(e,n)=>{t[e].value=n};return d(`uFog`,df(a.fog,o.fog,i)),d(`uMist`,df(a.mist,o.mist,i)),d(`uCover`,df(a.cover,o.cover,i)),d(`uLamp`,Math.min(1,Math.max(0,(n-1.75)/.8))),d(`uNight`,Math.min(1,Math.max(0,(n-2.35)/1.3))),{expo:df(a.expo,o.expo,i)}}var _f=[[0,0],[160,.12],[360,.8],[600,1.6],[740,2],[860,2.35],[1010,3.1],[1150,4]];function vf(e){if(e<=_f[0][0])return _f[0][1];for(let t=1;t<_f.length;t++)if(e<=_f[t][0])return df(_f[t-1][1],_f[t][1],(e-_f[t-1][0])/(_f[t][0]-_f[t-1][0]));return 4}var yf=class{t;dark;left;hand=!1;constructor(e,t=e>3.6){this.t=e,this.dark=t,this.left=180}turn(e=!this.dark){this.dark=e,this.left=180,this.hand=!0}step(e,t){this.left-=t,this.left<=0&&(this.turn(),this.hand=!1);let n=vf(e);!this.dark&&!this.hand&&n>3&&this.t>3.6&&(this.dark=!0,this.left=180),this.t=bf(this.t,this.dark?4:this.hand?0:n,t,this.hand?4:1)}};function bf(e,t,n,r=1){let i=(t-e)*(1-Math.exp(-n*r/7)),a=.085*n*r;return e+Math.min(a,Math.max(-a,i))}var xf=3,Sf={uMetA:{value:Array.from({length:xf},()=>new At(0,1,0,-1))},uMetB:{value:Array.from({length:xf},()=>new At(0,1,0,0))}},Cf=class{rnd;wait=3;burst=0;life=new Float32Array(xf).fill(1);constructor(e=Math.random){this.rnd=e}update(e,t,n){let{rnd:r}=this;if(Sf.uMetA.value.forEach((t,n)=>{t.w>=0&&(t.w+=e/this.life[n])>1&&(t.w=-1)}),n<.6||(this.wait-=e)>0)return;let i=Sf.uMetA.value.findIndex(e=>e.w<0);if(i<0)return;this.burst>0?this.burst--:r()<.12&&(this.burst=3+Math.floor(r()*4)),this.wait=this.burst>0?.35+r()*.9:4+r()*8;let a=t+(r()-.5)*1.1,o=.22+r()*.2,s=r()<.5?-1:1,c=.16+r()*.24,l=.2+r()*.45,u=(e,t,n,r)=>e.set(Math.sin(t)*Math.cos(n),Math.sin(n),-Math.cos(t)*Math.cos(n),r);u(Sf.uMetA.value[i],a,o,0),u(Sf.uMetB.value[i],a+s*c*Math.cos(l)/Math.cos(o),o-c*Math.sin(l),r()<.14?2.6:.7+r()*.8),this.life[i]=.7+c*2.2}};function wf(){let e=new J({side:1,depthWrite:!1,uniforms:{...Q,...Sf},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position * 100.0, 1.0)).xyww; // 가장 먼 깊이: 다 그린 뒤 빈 곳만 칠한다
      }`,fragmentShader:ud+`
      uniform float uAurora; uniform vec4 uMetA[${Sf.uMetA.value.length}], uMetB[${Sf.uMetA.value.length}];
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
        vec3 c = skyBase(d), bare = fogColor(d);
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
          for (int i = 0; i < ${Sf.uMetA.value.length}; i++) {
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
        // 안개 속에서는 해·달·별이 묻힌다. 머리 위로 갈수록 조금 비친다
        c = mix(c, bare, uVeil * mix(1.0, 0.86, smoothstep(0.25, 0.9, d.y)));
        gl_FragColor = vec4(c, 1.0);
      }`}),t=new zr(new wi(1,48,32),e);return t.frustumCulled=!1,t.renderOrder=8,t}var Tf=[`ko`,`en`,`ja`],Ef=`woomars.lang`,Df={title:{ko:`바람길`,en:`Wind Path`,ja:`風の道`},sub:{ko:`손끝으로 바람을 쓸어 주세요`,en:`Brush the wind with your fingertip`,ja:`指先で風をなでてください`},side:{ko:`좌우로 쓸면 바람의 방향`,en:`Sideways to turn the wind`,ja:`左右で風向き`},up:{ko:`위로 쓸면 노을과 밤하늘로`,en:`Upward to sunset and night`,ja:`上へなでると夕焼けと夜空へ`},start:{ko:`바람 불기`,en:`Begin`,ja:`はじめる`},sound:{ko:`바람 소리`,en:`Wind sound`,ja:`風の音`},nogl:{ko:`이 기기에서는 풍경을 그릴 수 없습니다 (WebGL2 필요)`,en:`This device cannot draw the scenery (WebGL2 required)`,ja:`この端末では風景を描けません（WebGL2が必要）`},music:{ko:`배경 음악`,en:`Music`,ja:`音楽`},home:{ko:`첫 화면`,en:`Start screen`,ja:`はじめの画面`},day:{ko:`낮`,en:`Day`,ja:`昼`},night:{ko:`밤`,en:`Night`,ja:`夜`},moves:{ko:`카메라 연출`,en:`Moving camera`,ja:`カメラ演出`},still:{ko:`뒤에서 보기`,en:`Camera behind`,ja:`後ろから見る`},weather:{ko:`날씨`,en:`Weather`,ja:`天気`},auto:{ko:`날씨 저절로`,en:`Changing weather`,ja:`天気おまかせ`},clear:{ko:`맑음`,en:`Clear`,ja:`晴れ`},cloud:{ko:`구름`,en:`Clouds`,ja:`雲`},rain:{ko:`비`,en:`Rain`,ja:`雨`},snowy:{ko:`눈`,en:`Snowfall`,ja:`雪`},fog:{ko:`안개`,en:`Fog`,ja:`霧`},turn:{ko:`낮과 밤 바꾸기`,en:`Switch day and night`,ja:`昼と夜を切り替える`},when:{ko:`낮과 밤`,en:`Day or night`,ja:`昼と夜`},real:{ko:`한국의 풍경`,en:`Places in Korea`,ja:`韓国の風景`},dream:{ko:`상상 풍경`,en:`Imagined places`,ja:`想像の風景`},soon:{ko:`추가 예정`,en:`Coming soon`,ja:`追加予定`},asan:{ko:`아산·천안`,en:`Asan · Cheonan`,ja:`牙山・天安`},seoul:{ko:`서울`,en:`Seoul`,ja:`ソウル`},busan:{ko:`부산`,en:`Busan`,ja:`釜山`},jeju:{ko:`제주도`,en:`Jeju`,ja:`済州島`},lake:{ko:`호수`,en:`Lake`,ja:`湖`},farm:{ko:`농장`,en:`Farm`,ja:`農場`},snow:{ko:`설산`,en:`Snow`,ja:`雪山`},loading:{ko:`풍경을 불러오는 중`,en:`Loading the scenery`,ja:`風景を読み込み中`},measuring:{ko:`속도를 재는 중입니다. 1분쯤 걸리니 화면을 켜 두세요.`,en:`Measuring speed. Keep the screen on for about a minute.`,ja:`速度を測っています。1分ほど画面をつけたままにしてください。`},copy:{ko:`결과 복사`,en:`Copy result`,ja:`結果をコピー`},copied:{ko:`복사했습니다`,en:`Copied`,ja:`コピーしました`},failed:{ko:`이 풍경을 불러오지 못했습니다`,en:`Could not load this place`,ja:`この風景を読み込めませんでした`}},Of=e=>e===`ko`||e===`en`||e===`ja`;function kf(e,t,n){let r=new URLSearchParams(e).get(`lang`);return Of(r)?r:Of(t)?t:n.startsWith(`ko`)?`ko`:n.startsWith(`ja`)?`ja`:`en`}function Af(){let e=null;try{e=localStorage.getItem(Ef)}catch{}let t=kf(location.search,e,navigator.language||`en`);return new URLSearchParams(location.search).has(`lang`)&&jf(t),t}function jf(e){try{localStorage.setItem(Ef,e)}catch{}}var Mf={ko:`<svg viewBox="-36 -24 72 48" aria-hidden="true"><rect x="-36" y="-24" width="72" height="48" fill="#fff"/><g transform="rotate(-56.31)"><path d="M-6-25H6M-6-22H6M-6-19H6M-6 19H6M-6 22H6M-6 25H6" stroke="#000" stroke-width="2"/><path d="M0 17v10" stroke="#fff"/><circle r="12" fill="#cd2e3a"/><path d="M0-12A6 6 0 0 0 0 0A6 6 0 0 1 0 12A12 12 0 0 1 0-12Z" fill="#0047a0"/></g><g transform="rotate(-123.69)"><path d="M-6-25H6M-6-22H6M-6-19H6M-6 19H6M-6 22H6M-6 25H6" stroke="#000" stroke-width="2"/><path d="M0-23.5v3M0 17v3.5M0 23.5v3" stroke="#fff"/></g></svg>`,en:`<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#b22234"/><path d="M0 2.31H30M0 5.38H30M0 8.46H30M0 11.54H30M0 14.62H30M0 17.69H30" stroke="#fff" stroke-width="1.54"/><rect width="12" height="10.77" fill="#3c3b6e"/><g fill="#fff"><circle cx="2" cy="1.8" r=".55"/><circle cx="6" cy="1.8" r=".55"/><circle cx="10" cy="1.8" r=".55"/><circle cx="4" cy="4.1" r=".55"/><circle cx="8" cy="4.1" r=".55"/><circle cx="2" cy="6.4" r=".55"/><circle cx="6" cy="6.4" r=".55"/><circle cx="10" cy="6.4" r=".55"/><circle cx="4" cy="8.7" r=".55"/><circle cx="8" cy="8.7" r=".55"/></g></svg>`,ja:`<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/></svg>`},Nf={ko:`한국어`,en:`English`,ja:`日本語`},Pf=(e,t,n)=>{let r=document.createElement(e);return r.className=t,n.append(r),r},Ff=()=>window.WoomarsIOS,If={wind:`<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/>`,music:`<path d="M9 18V6l10-2v12"/><circle cx="6.6" cy="18" r="2.4"/><circle cx="16.6" cy="16" r="2.4"/>`,home:`<path d="M4 11.5 12 5l8 6.5M6.5 10v9h11v-9"/>`,sun:`<circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>`,moon:`<path d="M19.5 14.6A8 8 0 1 1 10 4.4a6.4 6.4 0 0 0 9.5 10.2z"/><path d="M17 4.2v3M15.5 5.7h3"/>`,cam:`<rect x="3" y="7.5" width="12" height="9.5" rx="2"/><path d="M15 11l5.5-3v8.5L15 13.5zM6.5 4.5h5"/>`,auto:`<path d="M4.5 12a7.5 7.5 0 0 1 13-5.1M19.5 12a7.5 7.5 0 0 1-13 5.1M17.8 3.4v3.7h-3.7M6.2 20.6v-3.7h3.7"/>`,clear:`<circle cx="12" cy="12" r="4.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7"/>`,cloud:`<path d="M6.6 18.4h10.6a3.9 3.9 0 0 0 .4-7.8 5.6 5.6 0 0 0-10.8 1 3.4 3.4 0 0 0-.2 6.8z"/>`,fog:`<path d="M7 11.4h9.6a3.2 3.2 0 0 0 .3-6.4 4.8 4.8 0 0 0-9.1.9 2.8 2.8 0 0 0-.8 5.5zM4 15h11M18 15h2M4 18.4h3M10 18.4h10"/>`,rain:`<path d="M6.2 14.4h10.2a3.4 3.4 0 0 0 .3-6.8 5 5 0 0 0-9.6.9 3 3 0 0 0-.9 5.9zM8.4 17.4l-1 3M12.4 17.4l-1 3M16.4 17.4l-1 3"/>`,snowy:`<path d="M6.2 13.6h10.2a3.4 3.4 0 0 0 .3-6.8 5 5 0 0 0-9.6.9 3 3 0 0 0-.9 5.9z"/><path d="M8 17.3v.1M12 17.3v.1M16 17.3v.1M10 20.6v.1M14 20.6v.1" stroke-width="2.4"/>`},Lf=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${If[e]}</svg>`,Rf=[`asan`],zf=[`seoul`,`busan`,`jeju`],Bf=[`lake`,`farm`,`snow`],Vf=class{lang;place;dark;air;moves;hooks;root=document.getElementById(`ui`);intro=Pf(`div`,`intro`,this.root);now=Pf(`p`,`now`,this.root);tools=Pf(`div`,`tools`,this.root);track=null;busy=!1;bad=!1;constructor(e,t,n,r,i,a){this.lang=e,this.place=t,this.dark=n,this.air=r,this.moves=i,this.hooks=a,this.draw(),Ff()||addEventListener(`woomars-ios-ready`,()=>this.draw(),{once:!0});for(let e of[`home`,`sky`,`air`,`cam`,`music`,`wind`]){let t=Pf(`button`,`tool`,this.tools);t.innerHTML=Lf(e===`sky`?this.dark?`sun`:`moon`:e===`air`?this.air??`auto`:e),t.dataset.k=e,e===`cam`&&t.classList.toggle(`off`,!this.moves);let n=!0;t.addEventListener(`click`,()=>{if(e===`home`)this.root.classList.remove(`fly`),this.draw(),this.hooks.home();else if(e===`sky`)this.hooks.turn();else if(e===`cam`)this.moves=!this.moves,t.classList.toggle(`off`,!this.moves),this.names(),this.hooks.camera(this.moves),this.say(this.t(this.moves?`moves`:`still`));else if(e===`air`){let e=[null,...Hd];this.setAir(e[(e.indexOf(this.air)+1)%e.length]),this.say(this.t(this.air??`auto`))}else n=!n,t.classList.toggle(`off`,!n),t.setAttribute(`aria-pressed`,String(n)),this.hooks[e](n)}),(e===`music`||e===`wind`)&&t.setAttribute(`aria-pressed`,`true`)}this.names()}t=e=>Df[e][this.lang];names(){for(let e of this.tools.querySelectorAll(`button`)){let t=e.dataset.k===`air`?this.t(`weather`)+`: `+this.t(this.air??`auto`):this.t({home:`home`,sky:`turn`,cam:this.moves?`moves`:`still`,music:`music`,wind:`sound`}[e.dataset.k]);e.title=t,e.setAttribute(`aria-label`,t)}this.now.textContent=this.track?`♪ `+rl(this.track,this.lang):``}playing(e){this.track=e,this.names()}state(e,t=!1){(e!==this.busy||t!==this.bad)&&(this.busy=e,this.bad=t,this.draw())}sky(e){e!==this.dark&&(this.dark=e,this.tools.querySelector(`[data-k=sky]`).innerHTML=Lf(e?`sun`:`moon`),this.flying||this.draw())}setAir(e){this.air=e,this.tools.querySelector(`[data-k=air]`).innerHTML=Lf(e??`auto`),this.names(),this.hooks.weather(e)}hush=0;say(e){let t=this.root.querySelector(`.say`)??Pf(`p`,`say`,this.root);t.textContent=e,t.classList.add(`on`),clearTimeout(this.hush),this.hush=window.setTimeout(()=>t.classList.remove(`on`),1600)}get flying(){return this.root.classList.contains(`fly`)}at(e){e!==this.place&&(this.place=e,this.draw())}draw(){let e=this.t;document.documentElement.lang=this.lang,document.title=e(`title`);for(let t of[`apple-mobile-web-app-title`,`application-name`])document.querySelector(`meta[name="${t}"]`)?.setAttribute(`content`,e(`title`));document.querySelector(`link[rel="manifest"]`)?.setAttribute(`href`,this.lang===`ko`?`manifest.webmanifest`:`manifest.${this.lang}.webmanifest`),this.names(),this.intro.replaceChildren();let t=Pf(`div`,`flags`,this.intro);for(let e of Tf){let n=Pf(`button`,`flag`,t);n.innerHTML=Mf[e],n.title=Nf[e],n.setAttribute(`aria-label`,Nf[e]),n.setAttribute(`aria-pressed`,String(e===this.lang)),n.addEventListener(`click`,()=>{this.lang=e,jf(e),this.draw()})}Pf(`h1`,``,this.intro).textContent=e(`title`),Pf(`p`,`sub`,this.intro).textContent=e(`sub`);let n=(t,n,r)=>{let i=Pf(`div`,`places`,this.intro);i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,e(t)),Pf(`span`,`cap`,i).textContent=e(t);let a=Pf(`div`,`row`,i);for(let t of n){let n=Pf(`button`,`chip`,a);n.textContent=e(t),n.setAttribute(`aria-pressed`,String(t===this.place)),n.addEventListener(`click`,()=>{t!==this.place&&(this.place=t,this.draw(),this.hooks.place(t))})}for(let t of r){let n=Pf(`button`,`chip soon`,a);n.disabled=!0,n.textContent=e(t),Pf(`small`,``,n).textContent=e(`soon`)}};n(`real`,Rf,zf),n(`dream`,Bf,[]);let r=Pf(`div`,`skies`,this.intro),i=Pf(`div`,`when`,r);i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,e(`when`));for(let t of[!1,!0]){let n=Pf(`button`,``,i);n.innerHTML=Lf(t?`moon`:`sun`),Pf(`span`,``,n).textContent=e(t?`night`:`day`),n.setAttribute(`aria-pressed`,String(t===this.dark)),n.addEventListener(`click`,()=>{t!==this.dark&&(this.sky(t),this.hooks.night(t))})}let a=Pf(`div`,`airs`,r);a.setAttribute(`role`,`group`),a.setAttribute(`aria-label`,e(`weather`));for(let t of[null,...Hd]){let n=Pf(`button`,``,a);n.innerHTML=Lf(t??`auto`),n.title=e(t??`auto`),n.setAttribute(`aria-label`,e(t??`auto`)),n.setAttribute(`aria-pressed`,String(t===this.air)),n.addEventListener(`click`,()=>{t!==this.air&&(this.setAir(t),this.draw())})}Pf(`span`,`name`,a).textContent=e(this.air??`auto`);let o=Pf(`button`,`go`,this.intro);o.textContent=e(this.busy?`loading`:`start`),o.disabled=this.busy,o.addEventListener(`click`,()=>this.hide());let s=Pf(`p`,`tips`,this.intro);if(this.bad)Pf(`span`,`bad`,s).textContent=e(`failed`);else for(let t of[`side`,`up`])Pf(`span`,``,s).textContent=e(t);let c=Pf(`p`,`foot`,this.intro);if(this.place===`asan`){let e=Pf(`a`,``,c);e.href=`https://www.openstreetmap.org/copyright`,e.target=`_blank`,e.rel=`noopener`,e.textContent=`© OpenStreetMap contributors`}let l=Ff();if(l?.isIOS){let e=Pf(`button`,`report`,c);e.textContent=l.reportLabel(),e.addEventListener(`click`,()=>l.report())}}hide(){this.busy||this.flying||(this.root.classList.add(`fly`),this.hooks.start())}},Hf=class{cv=document.getElementById(`brush`);g=this.cv.getContext(`2d`);pts=[];dirty=!1;add(e,t,n){this.pts.push({x:e,y:t,t:performance.now(),id:n})}resize(){let e=Math.min(2,devicePixelRatio||1);this.cv.width=innerWidth*e,this.cv.height=innerHeight*e,this.g.setTransform(e,0,0,e,0,0)}draw(){let e=performance.now();if(this.pts=this.pts.filter(t=>e-t.t<900),!this.pts.length&&!this.dirty)return;this.dirty=this.pts.length>0;let t=this.g;t.clearRect(0,0,innerWidth,innerHeight),t.lineCap=t.lineJoin=`round`;for(let[n,r,i]of[[0,5,.34],[7,1.6,.4],[-8,1.3,.3]])for(let a=2;a<this.pts.length;a++){let o=this.pts[a-2],s=this.pts[a-1],c=this.pts[a];if(o.id!==c.id)continue;let l=1-(e-s.t)/900,u=c.x-o.x,d=c.y-o.y,f=Math.hypot(u,d)||1,p=n*(1.6-l),m=-d/f*p,h=u/f*p;t.strokeStyle=`rgba(255,255,255,${i*l*l})`,t.lineWidth=r*(.3+.7*l),t.beginPath(),t.moveTo((o.x+s.x)/2+m,(o.y+s.y)/2+h),t.quadraticCurveTo(s.x+m,s.y+h,(s.x+c.x)/2+m,(s.y+c.y)/2+h),t.stroke()}}},Uf=class{pos=[];nor=[];part=[];wing=[];vane=[];tri(e,t,n,r,i=[0,1,0],a,o=[0,0,0],s=1,c){let l=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],u=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],d=[l[1]*u[2]-l[2]*u[1],l[2]*u[0]-l[0]*u[2],l[0]*u[1]-l[1]*u[0]],f=Math.hypot(...d);if(f<1e-9)return;let p=(d[0]*i[0]+d[1]*i[1]+d[2]*i[2]<0?-1:1)/f;d=[d[0]*p,d[1]*p,d[2]*p],[e,t,n].forEach((e,t)=>{this.pos.push(...e),this.nor.push(...a?a[t]:d),this.part.push(r),this.wing.push(o[t],s),this.vane.push(...c?c[t]:[-1,0])})}quad(e,t,n,r,i,a,o=[0,0,0,0],s=1){this.tri(e,t,n,i,a,void 0,[o[0],o[1],o[2]],s),this.tri(e,n,r,i,a,void 0,[o[0],o[2],o[3]],s)}tube(e,t,n,r=0){let i=(e,n)=>{let i=n/t*Math.PI*2;return[r+Math.cos(i)*e[1],e[3]+Math.sin(i)*e[2],e[0]]},a=(n,r)=>{let i=r/t*Math.PI*2,a=e[Math.max(0,n-1)],o=e[Math.min(e.length-1,n+1)],s=-(o[1]-a[1])/(Math.abs(o[0]-a[0])+1e-6),c=Math.hypot(1,s);return[Math.cos(i)/c,Math.sin(i)/c,s/c]};for(let r=0;r<e.length-1;r++)for(let o=0;o<t;o++){let t=i(e[r],o),s=i(e[r],o+1),c=i(e[r+1],o+1),l=i(e[r+1],o);this.tri(t,s,c,n,void 0,[a(r,o),a(r,o+1),a(r+1,o+1)]),this.tri(t,c,l,n,void 0,[a(r,o),a(r+1,o+1),a(r+1,o)])}}foil(e,t,n,r,i,a,o=!1){let s=o?[1,0,0]:[0,1,0],c=[-s[0],-s[1],0],l=(e,t,n,r)=>[e[0]+s[0]*n*i*r,e[1]+s[1]*n*i*r,e[2]+t*.32],u=Math.min(1,r/t+.15),d=[e[0],e[1],e[2]+t],f=[n[0],n[1],n[2]+r];for(let[i,o]of[[1,s],[-1,c]]){let s=l(e,t,i,.5),c=l(n,r,i,.5*u);this.quad(e,n,c,s,a,o),this.quad(s,c,f,d,a,o)}}foils(e,t,n,r,i,a){this.foil(e,t,n,r,i,a),this.foil([-e[0],e[1],e[2]],t,[-n[0],n[1],n[2]],r,i,a)}rod(e,t,n,r){this.quad([e[0],e[1],e[2]-n],[e[0],e[1],e[2]+n],[t[0],t[1],t[2]+n],[t[0],t[1],t[2]-n],r,[1,0,0]),this.quad([e[0]-n,e[1],e[2]],[e[0]+n,e[1],e[2]],[t[0]+n,t[1],t[2]],[t[0]-n,t[1],t[2]],r,[0,0,1])}done(){let e=new dr;return e.setAttribute(`position`,new q(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new q(new Float32Array(this.nor),3)),e.setAttribute(`aPart`,new q(new Float32Array(this.part),1)),e.setAttribute(`aWing`,new q(new Float32Array(this.wing),2)),this.vane.some((e,t)=>t%2==0&&e>=0)&&e.setAttribute(`aVane`,new q(new Float32Array(this.vane),2)),e}};function Wf(e){let t=new Uf,n=e.body,r=e.fat,i=r*.6,a=e.neck>0;t.tube(a?[[-n*.86,r*.3,r*.3,.012],[-n*.7,r*.6,r*.62,.004],[-n*.4,r*.94,r*.96,-.006],[-n*.05,r,r,-.006],[n*.35,r*.8,r*.76,0],[n*.68,r*.46,r*.4,.006],[n*.95,r*.16,r*.12,.012]]:[[-n*1,r*.22,r*.22,.016],[-n*.93,r*.5,r*.52,.02],[-n*.8,r*.6,r*.62,.021],[-n*.66,r*.6,r*.62,.012],[-n*.42,r*.92,r*.94,0],[-n*.08,r,r,-.004],[n*.35,r*.8,r*.74,0],[n*.68,r*.46,r*.38,.006],[n*.95,r*.16,r*.12,.012]],9,0);let o=-n;a&&(o=-n*.8-e.neck,t.tube([[-n*.72,r*.52,r*.54,.006],[-n*.86,r*.36,r*.38,.012],[-n*.86-e.neck*.35,.025,.026,.016],[o+.05,.02,.021,.02]],7,3),t.tube([[o+.06,.02,.021,.02],[o+.03,.031,.032,.026],[o,.03,.031,.027],[o-.028,.016,.017,.022]],7,3),o-=.02);let s=e.legs>0?.13:a?.075:e.fat>.09&&e.size!==`small`?.07:.045;t.tube([[o-s,.002,.002,.006],[o-s*.4,.009,.01,.014],[o+.015,.015,.016,.018]],5,3);let c=n*.55,l=n*.85+e.tail,u=e.tail*.5;if(e.fork)for(let n of[1,-1]){let r=[n*.004,.012,c],i=[0,.01,l-e.tail*.62];t.tri(r,[n*u*.5,.01,l-e.tail*.42],i,1,void 0,void 0,void 0,1,[[.9,.2],[.9,.8],[.8,.8]]),t.tri([n*u*.25,.012,c+.05],[n*u,.008,l],[n*u*.42,.01,l-e.tail*.46],2,void 0,void 0,void 0,1,[[.9,.3],[.95,1],[.9,.8]])}else for(let n=0;n<6;n++){let r=t=>{let n=t/3-1;return[n*u,.012-.012*n*n,l-e.tail*.1*n*n]},i=r(n+.5);t.tri([(n/3-1)*u*.16,.012,c],[(n+1)/3*u*.16-u*.16,.012,c],r(n+1),1,void 0,void 0,void 0,1,[[n/6,.4],[(n+1)/6,.4],[(n+1)/6,.96]]),t.tri([(n/3-1)*u*.16,.012,c],r(n+1),r(n),1,void 0,void 0,void 0,1,[[n/6,.4],[(n+1)/6,.96],[n/6,.96]]),t.tri(r(n),r(n+1),[i[0],i[1],i[2]+e.tail*.06],1,void 0,void 0,void 0,1,[[n/6,.96],[(n+1)/6,.96],[(n+.5)/6,1]])}if(e.legs>0)for(let r of[1,-1])t.rod([r*.02,-.03,n*.5],[r*.02,-.02,n*.8+e.legs],.01,3);let d=e.chord,f=e.inner,p=e.outer,m=f+p,h=-d*.5,g=h-f*.12,_=e.tip>=.45,v=t=>t<f?h+(g-h)*Math.sin(t/f*1.5708):g+e.sweep*((t-f)/p)**1.55,y=t=>{let n=Math.max(0,(t-f)/p);return d*(1-.1*Math.min(1,t/f))*(1-(1-e.tip)*n**1.25)*(_?1:Math.sqrt(1-.92*n**5))*(1+.05*Math.cos(t/m*40))},b=_?f+p*.62:m,x=f+p*.55,S=[0,.33,.67,1].map(e=>e*f).concat([.2,.4,.6,.8,.93,1].map(e=>f+(b-f)*e)),C=[0,.28,1],w=[0,.055,0],T=[[0,.75,-.66],[0,1,0],[0,.97,.24]];for(let e of[1,-1]){let n=(t,n,r)=>[e*(i+t),.02+r*d,v(t)+n*y(t)];for(let e=0;e<S.length-1;e++)for(let r=0;r<2;r++){let i=S[e],a=S[e+1],o=[n(i,C[r],w[r]),n(a,C[r],w[r]),n(a,C[r+1],w[r+1]),n(i,C[r+1],w[r+1])],s=[i,a,a,i],c=[T[r],T[r],T[r+1],T[r+1]],l=[[i/m,C[r]],[a/m,C[r]],[a/m,C[r+1]],[i/m,C[r+1]]],u=(i+a)/2>x?2:1;for(let[e,n,r]of[[0,1,2],[0,2,3]])t.tri(o[e],o[n],o[r],u,void 0,[c[e],c[n],c[r]],[s[e],s[n],s[r]],f,[l[e],l[n],l[r]])}if(_)for(let r=0;r<6;r++){let a=r/6,o=(r+.86)/6,s=(m-b)*(1-.085*r*r/2.4),c=v(b)+(a+o)/2*y(b),l=.05+r*.105,u=c+l*s*1.6,p=b+s,h=.02+.03*(1-r/5)*d,g=[n(b,a,0),[e*(i+b+s*.7),h,u-d*.06-l*s*.35],[e*(i+p),h+.01,u],[e*(i+b+s*.7),h,u+d*.045-l*s*.35],n(b,o,0)],_=[b,b+s*.7,p,b+s*.7,b],x=[[b/m,.5],[.93,.5],[1,.75],[.93,1],[b/m,1]];for(let[e,n,r]of[[0,1,4],[1,3,4],[1,2,3]])t.tri(g[e],g[n],g[r],2,void 0,void 0,[_[e],_[n],_[r]],f,[x[e],x[n],x[r]])}}return t.done()}function Gf(e){let t=new Uf,n=e?35:32;t.tube([[-n,.02,.02,-.8],[-n+.7,.95,.9,-.7],[-n+2.4,1.85,1.8,-.45],[-n+5.2,2.65,2.6,-.15],[-n+9,3,3,0],[n-19,3,3,0],[n-11,2.5,2.45,.45],[n-4.5,1.35,1.35,1.15],[n,.35,.4,1.7]],18,0),e&&t.tube([[-n+3.4,.05,.05,1.3],[-n+6,1.5,1.4,1.75],[-n+9.5,2.2,2.3,2.1],[-6,2.2,2.3,2.1],[0,1.4,1.2,2.1],[4,.1,.1,2.4]],14,0),t.tube([[-9,.1,.1,-2.3],[-6,2.9,1.3,-2.2],[5,2.9,1.3,-2.2],[9,.1,.1,-2.3]],10,2);let r=e?32:30,i=11.5;t.foils([2.2,-1.7,-8],13,[11,-.75,-1.2],7.6,1.5,2),t.foils([11,-.75,-1.2],7.6,[r,1.6,i],2.5,.8,2);for(let e of[1,-1])t.foil([e*r,1.6,i],2.5,[e*(r+.9),4.2,13.7],1,.25,1,!0);let a=e?[[11.5,-3,-5.5],[21,-1.9,1.3]]:[[10.6,-3.1,-6]];for(let[n,r,i]of a)for(let a of[1,-1]){let o=e?1.45:1.85;t.tube([[i+.35,.02,.02,r],[i+.3,o*.84,o*.84,r]],14,6,a*n),t.tube([[i,o*.88,o*.88,r],[i+.5,o,o,r],[i+3,o*.98,o*.98,r],[i+5.2,o*.7,o*.7,r],[i+6.8,o*.3,o*.3,r]],14,3,a*n),t.foil([a*n,r+o*.8,i+1.6],5,[a*n,r+o+.9,i+4.4],5,.35,2,!0)}return t.foils([1.1,1.2,n-8.5],6,[11.2,2.3,n-1.6],2.2,.5,2),t.foil([0,2.3,n-13],10,[0,12.6,n-2.8],3.6,.6,1,!0),{geo:t.done(),hub:[0,0],tail:n*.6,engines:a.map(e=>e[0]),lights:[[-r,1.7,i,0],[r,1.7,i,1],[-r-.4,2,13.9,2],[r+.4,2,13.9,2],[0,1.9,n,2],[0,-3.4,0,3],[0,e?4.6:3.3,-4,3]]}}function Kf(e){let t=new Uf;t.tube([[-3.35,.2,.2,0],[-3.1,.5,.48,0],[-2.1,.6,.6,.02],[-.8,.66,.7,.08],[.9,.62,.66,.12],[2.3,.4,.42,.24],[4.9,.1,.16,.42]],12,0),t.tube([[-1.75,.2,.06,.62],[-1.1,.54,.5,.72],[.6,.54,.52,.72],[2.2,.12,.08,.6]],10,5),t.foils([0,1.24,-1.05],1.65,[5.6,1.44,-.9],1.15,.2,2);for(let e of[1,-1])t.rod([e*.55,-.2,-.4],[e*2.8,1.26,-.3],.05,2);t.foils([.05,.42,3.9],1,[1.8,.44,4.15],.7,.09,1),t.foil([0,.45,3.6],1.35,[0,1.9,4.5],.75,.1,1,!0);for(let n of[1,-1])e===`seaplane`?(t.tube([[-3.3,.03,.03,-1.35],[-2.6,.27,.22,-1.5],[0,.32,.3,-1.55],[2.6,.06,.1,-1.4]],8,4,n*1.15),t.rod([n*.45,-.3,-1.3],[n*1.15,-1.35,-1.5],.05,2),t.rod([n*.45,-.3,.7],[n*1.15,-1.35,.6],.05,2)):(t.rod([n*.4,-.35,-.3],[n*1.1,-1.05,-.2],.05,2),t.tube([[-.48,.03,.05,-1.12],[-.38,.09,.2,-1.12],[-.02,.09,.2,-1.12],[.08,.03,.05,-1.12]],8,6,n*1.12));return e===`prop`&&(t.rod([0,-.4,-2.5],[0,-1.1,-2.7],.05,2),t.tube([[-2.92,.05,.05,-1.15],[-2.8,.08,.16,-1.15],[-2.55,.08,.16,-1.15],[-2.45,.04,.05,-1.15]],7,6)),qf(t,-3.42,0,1),{geo:t.done(),hub:[0,0],tail:0,engines:[],lights:[[-5.6,1.45,-.6,0],[5.6,1.45,-.6,1],[0,1.95,4.9,3]]}}function qf(e,t,n,r){e.tube([[t-.25,.01,.01,n],[t,.16,.16,n]],8,1);for(let i of[1,-1])e.quad([-.07,n,t],[.07,n,t],[.09,n+i*r,t+.03],[-.04,n+i*r,t-.03],7,[0,0,-1])}function Jf(){let e=new Uf;e.tube([[-2.9,.5,.5,0],[-2.75,.62,.62,0],[-2.1,.62,.62,0],[-.5,.52,.6,.02],[1.2,.42,.5,.05],[4.1,.08,.16,.2]],12,0),e.tube([[-2.95,.02,.02,0],[-2.92,.48,.48,0]],12,6),e.tube([[.1,.05,.05,.5],[.3,.22,.22,.62],[.65,.2,.2,.62],[.9,.03,.03,.5]],7,5),e.foils([0,1.35,-2],1.35,[4.7,1.45,-1.9],1.15,.14,2),e.foils([.3,-.38,-1.5],1.3,[4.4,-.2,-1.4],1.1,.14,2);for(let t of[1,-1]){for(let n of[-1.6,-.8])e.rod([t*3.4,-.25,n+.4],[t*3.5,1.4,n],.045,4),e.rod([t*.45,.4,n],[t*.75,1.36,n],.04,4);e.rod([t*.35,-.4,-1.5],[t*.85,-1.1,-1.7],.05,4),e.tube([[-2.05,.03,.06,-1.15],[-1.95,.08,.26,-1.15],[-1.5,.08,.26,-1.15],[-1.4,.03,.06,-1.15]],9,6,t*.9)}return e.foils([.05,.25,3.2],1,[1.6,.25,3.45],.7,.08,1),e.foil([0,.25,3],1.3,[0,1.35,3.6],.8,.09,1,!0),qf(e,-3.05,0,1.1),{geo:e.done(),hub:[0,0],tail:0,engines:[],lights:[[-4.7,1.45,-1.4,0],[4.7,1.45,-1.4,1]]}}function Yf(){let e=new Uf;return e.tube([[-2.9,.02,.02,-.1],[-2.5,.22,.24,-.05],[-1.4,.33,.42,0],[0,.3,.38,.05],[1.3,.14,.18,.14],[4.3,.07,.1,.2]],12,0),e.tube([[-2.45,.03,.03,.12],[-1.9,.22,.24,.17],[-1.1,.25,.3,.2],[-.35,.05,.06,.3]],9,5),e.foils([.1,.32,-.75],1,[5.2,.5,-.65],.8,.13,2),e.foils([5.2,.5,-.65],.8,[9.2,.95,-.35],.35,.09,2),e.foil([0,.2,3.5],.95,[0,1.55,4],.6,.08,1,!0),e.foils([0,1.55,3.95],.6,[1.5,1.6,4.1],.35,.06,2),{geo:e.done(),hub:[0,0],tail:0,engines:[],lights:[]}}var Xf=e=>e===`jet`||e===`jumbo`?Gf(e===`jumbo`):e===`biplane`?Jf():e===`sailplane`?Yf():Kf(e),Zf={gull:{shape:{inner:.42,outer:.58,chord:.24,tip:.18,body:.36,fat:.085,neck:0,legs:0,tail:.14,sweep:.26},col:[`#f4f3ee`,`#b9c0c6`,`#3a3d42`,`#e0952f`,`#ffffff`],size:1.25,n:[6,11],flap:8.5,amp:.5,glide:.6,pace:.72,mode:`orbit`,gap:15},goose:{shape:{inner:.44,outer:.52,chord:.3,tip:.3,body:.42,fat:.115,neck:.3,legs:0,tail:.14,sweep:.2},col:[`#8a7460`,`#7b6a5b`,`#3d3531`,`#4a3c33`,`#d8cdbd`],size:1.6,n:[9,17],flap:7.4,amp:.55,glide:0,pace:.9,mode:`vee`,gap:3.1},crane:{shape:{inner:.46,outer:.54,chord:.3,tip:.45,body:.34,fat:.085,neck:.42,legs:.42,tail:.1,sweep:.12},col:[`#f6f4ee`,`#f3f1ea`,`#26262a`,`#33302f`,`#ffffff`],size:2.1,n:[3,6],flap:4.3,amp:.5,glide:.25,pace:.8,mode:`vee`,gap:5.2},eagle:{shape:{inner:.45,outer:.5,chord:.36,tip:.6,body:.36,fat:.095,neck:0,legs:0,tail:.24,sweep:.1},col:[`#5a4029`,`#4b3522`,`#2b2019`,`#d8a23a`,`#7a5a3a`],size:2,n:[1,3],flap:4.6,amp:.42,glide:.93,pace:.55,mode:`orbit`,gap:26},swallow:{shape:{inner:.3,outer:.7,chord:.22,tip:.08,body:.32,fat:.085,neck:0,legs:0,tail:.36,fork:!0,sweep:.42,size:`small`},col:[`#26324f`,`#28314a`,`#1c2130`,`#7b3a26`,`#efe6d8`],size:.62,n:[9,16],flap:15,amp:.62,glide:.5,pace:.86,mode:`swarm`,gap:15},finch:{shape:{inner:.4,outer:.55,chord:.34,tip:.35,body:.34,fat:.12,neck:0,legs:0,tail:.2,sweep:.16,size:`small`},col:[`#6e5136`,`#5b4431`,`#3a2d23`,`#c79a55`,`#d6c3a0`],size:.46,n:[26,40],flap:21,amp:.7,glide:.35,pace:.88,mode:`swarm`,gap:6.5}},Qf=48,$f=[`#f2f3f5`,`#2f6db5`,`#c3c8ce`,`#dfe3e8`,`#2f6db5`,`#1c2430`,`#15171b`,`#333333`],ep=[[`#2467b3`,`#2467b3`],[`#c7452f`,`#e2a13b`],[`#1f8a7d`,`#1f8a7d`],[`#5b3f95`,`#d678a8`],[`#e08a2a`,`#40566e`]],tp={jet:{col:$f,liveries:ep,scale:1.25,speed:118,big:!0,win:[.55,-24,15,1.15]},jumbo:{col:$f,liveries:ep,scale:1.25,speed:112,big:!0,win:[.45,-27,18,1.15],w2:[2.6,-27,-7,1.15]},prop:{col:[`#f5f2ea`,`#c23b2e`,`#f1eee6`,`#8c9096`,`#c23b2e`,`#25323f`,`#1b1b1d`,`#2a2a2c`],scale:1.6,speed:46,big:!1},seaplane:{col:[`#f0b73a`,`#1f4f7c`,`#f4eedd`,`#8c9096`,`#e9e4d8`,`#25323f`,`#1b1b1d`,`#2a2a2c`],scale:1.6,speed:43,big:!1},biplane:{col:[`#b8352b`,`#f3e6c4`,`#f3e6c4`,`#8c9096`,`#6b4a2e`,`#3a2c22`,`#1b1b1d`,`#4a3524`],scale:1.7,speed:38,big:!1},sailplane:{col:[`#fbfbf8`,`#d8503a`,`#fbfbf8`,`#8c9096`,`#d8503a`,`#2b3947`,`#1b1b1d`,`#2a2a2c`],scale:1.6,speed:33,big:!1}},np=Object.keys(Zf),rp=Object.keys(tp),ip={gull:`if (wing) { a = mix(a, vec3(0.86), smoothstep(0.86, 0.92, v.y) * step(v.x, 0.72)); a = mix(a, vec3(0.85), step(0.93, v.x) * step(0.4, v.y) * (1.0 - smoothstep(0.018, 0.024, abs(v.x - 0.965)))); } if (p == 1 && v.x > 0.0 && vL.z > 0.15 && abs(vL.x) < 0.09) a = vec3(0.86); if (p == 3) a = mix(a, vec3(0.45, 0.03, 0.02), smoothstep(-0.405, -0.415, vL.z) * 0.8);`,goose:`if (wing) a = mix(a, vec3(0.42, 0.37, 0.30), rows * 0.75 * step(v.y, 0.62)); if (p == 0) { a = mix(a, vec3(0.70, 0.68, 0.64), smoothstep(0.20, 0.27, vL.z)); a *= 1.0 - 0.45 * smoothstep(0.35, 0.65, texture2D(uNoise, vL.zx * vec2(9.0, 1.5)).a) * step(0.2, vUnder * -1.0); } if (p == 3 && vL.z < -0.66) a = mix(vec3(0.50, 0.17, 0.05), vec3(0.75), smoothstep(-0.720, -0.700, vL.z) * smoothstep(-0.675, -0.69, vL.z));`,crane:`if (wing) a = mix(vec3(0.88, 0.87, 0.83), vec3(0.022), step(v.x, 0.47) * smoothstep(0.46, 0.50, v.y) * step(abs(vL.x), 1.2) * step(0.06, abs(vL.x))); if (p == 3) { a = vL.z > 0.2 ? vec3(0.03) : vL.z < -0.72 ? vec3(0.30, 0.28, 0.20) : mix(vec3(0.030), vec3(0.82), smoothstep(-0.50, -0.58, vL.z) * step(vUnder, 0.75)); a = mix(a, vec3(0.62, 0.03, 0.02), smoothstep(0.55, 0.75, vUnder) * smoothstep(-0.655, -0.665, vL.z) * step(-0.73, vL.z)); }`,eagle:`if (wing) { a = mix(a, vec3(0.24, 0.165, 0.085), rows * 0.35 * step(v.y, 0.5)); a *= 1.0 - 0.38 * smoothstep(0.35, 0.65, 0.5 + 0.5 * sin(v.y * 34.0)) * smoothstep(0.5, 0.6, v.y); } if (p == 0) a = mix(a, vec3(0.40, 0.25, 0.10), smoothstep(-0.18, -0.30, vL.z)); if (p == 1 && abs(vL.x) < 0.1 && vL.z > 0.2) a = mix(vec3(0.55, 0.50, 0.42), a, smoothstep(0.30, 0.40, vL.z));`,swallow:`if (p == 0) a = mix(a, vec3(0.36, 0.075, 0.030), smoothstep(-0.18, -0.24, vL.z) * smoothstep(0.35, -0.1, vUnder)); sheen = 0.8;`,finch:`if (wing) { a = mix(a, vec3(0.55, 0.48, 0.38), (1.0 - smoothstep(0.02, 0.035, abs(v.y - 0.40))) * step(v.x, 0.55) * (under ? 0.0 : 1.0)); a = mix(a, vec3(0.05, 0.035, 0.025), barb * 0.5); } if (p == 0) { a = mix(a, vec3(0.20, 0.085, 0.040), smoothstep(-0.20, -0.25, vL.z) * smoothstep(0.1, 0.4, vUnder)); a *= 1.0 - 0.6 * smoothstep(0.3, 0.7, 0.5 + 0.5 * sin(vL.x * 160.0)) * smoothstep(0.3, 0.7, vUnder) * smoothstep(-0.22, -0.12, vL.z); }`},ap=(e,t)=>new J({side:2,uniforms:{...Q,uCol:{value:t.map(e=>new K(e))}},vertexShader:`
    attribute float aPart; attribute vec2 aWing, aVane; attribute vec4 iA; attribute vec4 iB; attribute float iS;
    varying vec3 vP; varying vec3 vN; varying float vPart; varying float vUnder; varying vec3 vL; varying vec2 vV;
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
      vP = iA.xyz + p; vN = n; vPart = aPart; vUnder = normal.y; vL = position; vV = aVane;
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
    }`,fragmentShader:ud+`
    uniform vec3 uCol[5];
    varying vec3 vP; varying vec3 vN; varying float vPart; varying float vUnder; varying vec3 vL; varying vec2 vV;
    void main() {
      int p = int(vPart + 0.5);
      vec3 N = normalize(vN), V = normalize(cameraPosition - vP);
      bool wing = p == 1 || p == 2;
      bool under = wing && dot(N, V) < 0.0;
      if (under) N = -N;
      vec2 v = vV;
      // 깃: 앞쪽은 비늘처럼 겹친 덮깃, 뒤쪽은 길게 뻗은 날개깃
      vec2 fw = fwidth(v) + 1e-4;
      float seen = 1.0 - smoothstep(0.012, 0.05, max(fw.x, fw.y * 0.4)), sheen = 0.0;
      float cover = v.y * 7.0, rows = smoothstep(0.55, 1.0, fract(cover - 0.35 * abs(fract(v.x * 26.0 + 0.5 * floor(cover)) - 0.5))) * seen;
      float barb = smoothstep(0.34, 0.48, abs(fract(v.x * 24.0) - 0.5)) * smoothstep(0.42, 0.50, v.y) * seen;
      vec3 a = p == 0 ? mix(uCol[0], uCol[4], smoothstep(0.1, -0.5, vUnder)) : p == 1 ? uCol[1] : p == 2 ? uCol[2] : uCol[3];
      ${ip[e]}
      if (wing) {
        a *= (1.0 - 0.38 * barb) * mix(1.0, 0.78 + 0.34 * rows, step(v.y, 0.5) * seen) * (1.0 - 0.18 * smoothstep(0.9, 1.0, v.y));
        if (under) a = mix(a, uCol[4] * 0.85, p == 1 ? 0.45 : 0.18);
      } else a *= 0.86 + 0.28 * texture2D(uNoise, vec2(vL.z * 2.2, vL.x * 5.0 + vL.y * 5.0)).a;
      float d = dot(N, uLightDir);
      float through = wing ? max(-d, 0.0) * 0.35 : 0.0;
      vec3 light = uLightCol * (max(d, 0.0) * 0.8 + through) * cloudShadow(vP) + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) + lampLight(vP, N);
      vec3 c = a * light + skyBase(reflect(-V, N)) * sheen * vec3(0.10, 0.16, 0.34) * pow(1.0 - max(dot(N, V), 0.0), 2.0);
      gl_FragColor = vec4(applyFog(c, vP), 1.0);
    }`}),op=(e,t)=>new J({side:2,uniforms:{...Q,uCol:{value:t.col.map(e=>new K(e))},uWin:{value:new At(...t.win??[0,0,0,0])},uWin2:{value:new At(...t.w2??[0,0,0,0])},uNose:{value:t.win?t.win[1]:0}},vertexShader:`
    attribute float aPart; uniform float uTime;
    varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vPart;
    void main() {
      vec3 p = position;
      if (aPart > 6.5) { float a = uTime * 47.0, c = cos(a), s = sin(a); p.xy = vec2(p.x * c - p.y * s, p.x * s + p.y * c); }
      vL = p; vPart = aPart;
      vP = (modelMatrix * vec4(p, 1.0)).xyz; vN = mat3(modelMatrix) * normal;
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
    }`,fragmentShader:ud+`
    uniform vec3 uCol[8]; uniform vec4 uWin, uWin2; uniform float uNose;
    varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vPart;
    float seam(float x, float w) { float f = fwidth(x) + 1e-4; return (1.0 - smoothstep(w, w + f, abs(x))) * min(1.0, w * 2.0 / f); }
    float bw(float a, float b, float x) { float f = fwidth(x) + 1e-4; return smoothstep(a - f, a + f, x) - smoothstep(b - f, b + f, x); }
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
      vec3 a = uCol[p]; float x = abs(vL.x), y = vL.y, z = vL.z, metal = 0.0;
      float win = 0.0, gloss = p == 5 ? 1.0 : p == 0 || p == 1 || p == 3 ? 0.35 : 0.15;
      if (p == 0 && uWin.w > 0.0) {
        a = mix(a, uCol[4], smoothstep(-0.95, -1.05, vL.y) * 0.85);
        float glass = step(vL.z, uNose - 3.6) * step(uNose - 6.2, vL.z) * smoothstep(0.35, 0.45, vL.y - (vL.z - uNose + 6.2) * 0.32) * step(vL.y, 1.55 + uWin2.x * 0.4);
        win = max(windows(uWin), windows(uWin2));
        a = mix(a, uCol[5], max(win, glass));
        gloss = mix(gloss, 1.0, glass);
        // 문, 동체 이음매, 회색 배, 앞유리 살
        float door = 0.0;
        for (int k = 0; k < 3; k++) { float c = k == 0 ? uNose + 0.4 : k == 1 ? uWin.z + 1.6 : uNose * 0.12 - 2.0; vec2 q = abs(vec2(z - c, y - 0.05)) - (k == 2 ? vec2(0.36, 0.62) : vec2(0.52, 1.02)); door = max(door, seam(max(q.x, q.y), 0.035)); }
        a *= 1.0 - 0.45 * door - 0.14 * seam(mod(z + 2.0, 4.0) - 2.0, 0.02) - 0.10 * seam(y + 0.55, 0.015);
        a = mix(a, vec3(0.42, 0.44, 0.47), smoothstep(-1.9, -2.2, y) * 0.8);
        a = mix(a, uCol[0] * 0.8, glass * max(seam(x - 0.05, 0.05), seam(x - 0.95, 0.05)));
        a = mix(a, vec3(0.10), smoothstep(uNose - 7.35, uNose - 7.45, z) * 0.25);
      } else if (p == 0) {
        a = mix(a, uCol[4], smoothstep(0.05, 0.0, abs(vL.y + 0.06) - 0.09));
        a *= 1.0 - 0.30 * max(max(seam(z + 2.1, 0.012), seam(z - 0.9, 0.012)), seam(z - 2.3, 0.010)) - 0.12 * seam(mod(z, 0.55) - 0.27, 0.008) ${e===`biplane`?`* 2.0`:``};
        ${e===`prop`||e===`seaplane`?`vec2 q = abs(vec2(z + 0.15, y - 0.10)) - vec2(0.52, 0.46); a *= 1.0 - 0.45 * seam(max(q.x, q.y), 0.014); a = mix(a, vec3(0.02), step(z, -2.95) * step(abs(y - 0.10), 0.12) * step(abs(x - 0.24), 0.13)); a *= 1.0 - 0.35 * smoothstep(0.3, 0.0, abs(y + 0.45)) * smoothstep(-2.3, -1.4, z) * smoothstep(1.4, -1.0, z);`:``}
      } else if (p == 2) {
        ${e===`jet`||e===`jumbo`?`
        // 날개: 앞전의 맨 금속, 플랩과 에일러론의 틈, 점검판
        float T = ${e===`jumbo`?`32.0`:`30.0`}, k1 = clamp((x - 2.2) / 8.8, 0.0, 1.0), k2 = clamp((x - 11.0) / (T - 11.0), 0.0, 1.0);
        bool main_ = z < 14.2 && y < 1.9 && x > 2.0 && y > -2.2;
        float le = x < 11.0 ? mix(-8.0, -1.2, k1) : mix(-1.2, 11.5, k2), ch = x < 11.0 ? mix(13.0, 7.6, k1) : mix(7.6, 2.5, k2), fr = (z - le) / ch;
        if (main_ && abs(N.y) > 0.5) {
          metal = 1.0 - smoothstep(0.05, 0.07, fr);
          float flap = seam((fr - 0.74) * ch, 0.05) * step(x, T * 0.93), cut = max(max(seam(x - 11.0, 0.05), seam(x - 20.5, 0.05)), seam(x - 6.4, 0.05)) * step(0.74, fr);
          a *= 1.0 - 0.45 * max(flap, cut) - 0.22 * seam((fr - 0.60) * ch, 0.03) * step(x, 20.0) - 0.10 * seam(mod(x, 2.4) - 1.2, 0.025) - 0.12 * seam((fr - 0.18) * ch, 0.025);
          a *= 0.92 + 0.12 * texture2D(uNoise, vec2(x * 0.05, z * 0.012)).a;
        } else a *= 1.0 - 0.3 * seam(z - 28.6 - (x - 2.0) * 0.35, 0.04);`:`
        // 천이나 얇은 판을 씌운 날개: 갈비뼈 자국과 뒤쪽 조종면
        float rib = seam(mod(x, ${e===`biplane`?`0.38`:`0.62`}) - 0.19, 0.012);
        if (abs(N.y) > 0.6) a *= 1.0 - ${e===`biplane`?`0.22`:`0.12`} * rib;
        ${e===`sailplane`?`a *= 1.0 - 0.30 * max(seam(z - 0.02 - x * 0.012, 0.012) * step(2.0, x), seam(x - 5.2, 0.012)); a = mix(a, uCol[1], smoothstep(8.5, 8.6, x) * step(z, 1.5));`:`a *= 1.0 - 0.40 * step(0.3, y + step(3.0, z)) * max(seam(z - `+(e===`biplane`?`-1.02`:`0.18 + x * 0.045`)+`, 0.014) * step(0.7, x), seam(x - 2.9, 0.014) * step(`+(e===`biplane`?`-1.02`:`0.18`)+`, z)); a = mix(a, uCol[1], smoothstep(`+(e===`biplane`?`4.15, 4.2`:`4.9, 4.95`)+`, x) * 0.9);`}`}
      } else if (p == 1) {
        ${e===`jet`||e===`jumbo`?`if (x < 2.0) { // 수직 꼬리: 두 빛깔 물결과 방향타
          float L = ${e===`jumbo`?`35.0`:`32.0`}, wave = z - L + 13.0 - (y - 2.3) * 0.62 - 1.2 * sin(y * 0.55);
          a = mix(a, uCol[4], smoothstep(5.2, 5.3, wave) * 0.9); a = mix(a, vec3(0.80), seam(wave - 4.9, 0.16));
          a *= 1.0 - 0.45 * seam(z - L + 13.0 - (y - 2.3) * 0.79 - 7.3 + (y - 2.3) * 0.32, 0.05); }`:`a *= 1.0 - 0.4 * seam(z - 4.42 - max(y - 0.5, 0.0) * 0.25, 0.012);`}
      } else if (p == 3) {
        ${e===`jet`||e===`jumbo`?`float lip = z + ${e===`jumbo`?`(x > 16.0 ? -1.3 : 5.5)`:`6.0`}; metal = max(1.0 - smoothstep(0.42, 0.48, lip), smoothstep(5.1, 5.2, lip)); a = mix(a, uCol[1], bw(1.2, 1.55, lip) * 0.0); a *= 1.0 - 0.35 * max(seam(lip - 1.6, 0.03), seam(lip - 3.2, 0.03)); if (lip > 5.2) a *= 0.5;`:``}
      } else if (p == 5) {
        ${e===`sailplane`||e===`biplane`?`a = mix(a, uCol[0] * 0.8, seam(z + 1.55, 0.03) * `+(e===`biplane`?`0.0`:`1.0`)+`);`:`a = mix(a, uCol[0] * 0.75, max(max(seam(z + 0.72, 0.045), seam(z - 0.45, 0.045)), max(seam(x, 0.03) * step(z, -0.7), step(1.10, y))));`}
      } else if (p == 6) {
        ${e===`jet`||e===`jumbo`?`// 엔진 속 팬 날개
          float E = ${e===`jumbo`?`(x > 16.0 ? 21.0 : 11.5)`:`10.6`}, F = ${e===`jumbo`?`(x > 16.0 ? -1.9 : -3.0)`:`-3.1`}; vec2 q = vec2(x - E, y - F); float r = length(q);
          a = mix(vec3(0.035), vec3(0.17, 0.18, 0.19), 0.5 + 0.5 * sin(atan(q.y, q.x) * 22.0 + r * 3.0)) * smoothstep(0.30, 0.5, r); a = mix(a, vec3(0.30), step(r, 0.34)); gloss = 0.3;`:`float r = fract(length(vL.yz - vec2(-1.13, -0.2)) * 1.0); a *= 0.8 + 0.3 * r;`}
      }
      a = mix(a, vec3(0.52, 0.54, 0.56), metal); gloss = mix(gloss, 0.9, metal);
      float d = max(dot(N, uLightDir), 0.0);
      vec3 light = uLightCol * d * cloudShadow(vP) + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) + lampLight(vP, N);
      vec3 R = reflect(-V, N);
      float fr = mix(0.05, 0.55, metal) + 0.95 * (1.0 - metal * 0.5) * pow(1.0 - max(dot(N, V), 0.0), 5.0);
      vec3 c = a * light + skyBase(vec3(R.x, abs(R.y), R.z)) * fr * gloss + uLightCol * pow(max(dot(R, uLightDir), 0.0), 60.0) * gloss * 1.6;
      c += vec3(2.3, 1.55, 0.75) * win * uLamp;
      gl_FragColor = vec4(applyFog(c, vP), 1.0);
    }`}),sp=()=>new J({side:2,transparent:!0,depthWrite:!1,uniforms:{...Q,uLen:{value:0},uFade:{value:1},uTail:{value:20}},vertexShader:`
    attribute vec3 aT; uniform float uLen, uTail; varying vec3 vP; varying vec2 vU;
    void main() {
      vec3 p = (modelMatrix * vec4(aT.z, 0.0, uTail + aT.x * uLen, 1.0)).xyz;
      vec3 dir = normalize(mat3(modelMatrix) * vec3(0.0, 0.0, 1.0));
      vec3 side = normalize(cross(dir, cameraPosition - p) + vec3(0.0, 1e-4, 0.0));
      vP = p + side * aT.y * (1.0 + 20.0 * pow(aT.x * uLen / 2600.0, 0.7));
      vU = aT.xy;
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
    }`,fragmentShader:ud+`
    uniform float uFade, uLen; varying vec3 vP; varying vec2 vU;
    void main() {
      float n = texture2D(uNoise, vP.xz / 190.0).g * 0.6 + texture2D(uNoise, vP.xz / 47.0).a * 0.4;
      float e = max(0.0, 1.0 - vU.y * vU.y);
      float a = e * e * smoothstep(0.0, 0.012, vU.x) * pow(max(1.0 - vU.x, 0.0), 1.2) * mix(0.95, smoothstep(0.25, 0.7, n), smoothstep(0.05, 0.6, vU.x)) * 0.75 * uFade;
      vec3 c = uLightCol * 0.42 + uAmbSky * 0.75;
      gl_FragColor = vec4(applyFog(c, vP), clamp(a, 0.0, 1.0));
    }`}),cp=new J({transparent:!0,depthWrite:!1,blending:2,uniforms:{...Q,uPx:{value:800}},vertexShader:`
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
    void main() { float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vC * (exp(-r * r * 14.0) * 2.2 + exp(-r * r * 3.0) * 0.18) * step(r, 1.0), 1.0); }`}),lp=620,up=class{rnd;group=new un;flocks=[];crafts=[];herd=new Map;nextBird=2.5;nextPlane=9;lastBird=null;bag=[];warm=4;constructor(e=Math.random){this.rnd=e;for(let e of np){let t=Wf(Zf[e].shape),n=new va;for(let e of Object.keys(t.attributes))n.setAttribute(e,t.attributes[e]);let r=new Float32Array(192),i=new Float32Array(192),a=new Float32Array(Qf);for(let[e,t,o]of[[`iA`,r,4],[`iB`,i,4],[`iS`,a,1]]){let r=new Ur(t,o);r.setUsage(Ue),n.setAttribute(e,r)}let o=new zr(n,ap(e,Zf[e].col));o.frustumCulled=!1,this.group.add(o),this.herd.set(e,{geo:n,a:r,b:i,s:a,mesh:o})}for(let e of rp){let t=tp[e],n=Xf(e),r=op(e,t),i=new un;if(i.add(new zr(n.geo,r)),n.lights.length){let e=new dr;e.setAttribute(`position`,new q(new Float32Array(n.lights.flatMap(e=>e.slice(0,3))),3)),e.setAttribute(`aK`,new q(new Float32Array(n.lights.map(e=>e[3])),1));let t=new mi(e,cp);t.renderOrder=8,i.add(t)}i.scale.setScalar(t.scale);let a=null;t.big&&(a=new zr(hp(n.engines.flatMap(e=>[e,-e]).map(e=>e*t.scale)),sp()),a.frustumCulled=!1,a.renderOrder=7,this.group.add(a)),this.group.add(i),this.crafts.push({kind:e,spec:t,shape:n,body:i,trail:a,mat:r,on:!1,x:0,y:-900,z:0,head:0,turn:0,speed:0,age:0,smoke:!1,far:0})}}setPixelScale(e){cp.uniforms.uPx.value=e}update(e,t,n,r,i){if(this.nextBird-=e,this.nextPlane-=e,this.nextBird<=0&&this.flocks.length<3){let e=this.pickBird(n,i);e&&this.callBird(e,n,r),this.nextBird=(i>3.2?34:9)+this.rnd()*(i>3.2?30:13)}this.nextPlane<=0&&(this.callPlane(this.pickPlane(i),n,r),this.nextPlane=22+this.rnd()*22);for(let t=this.flocks.length-1;t>=0;t--){let r=this.flocks[t];this.moveFlock(r,e);let i=r.x-n.x,a=r.z-n.z,o=Math.hypot(i,a),s=i*Math.sin(n.heading)-a*Math.cos(n.heading);(o>lp||s<-90&&o>130)&&this.flocks.splice(t,1)}for(let t of this.crafts)t.on&&this.moveCraft(t,e,n);this.place(t)}callBird(e,t,n,r=150+this.rnd()*110){let i=Zf[e],a=this.flocks.reduce((t,n)=>t+(n.kind===e?n.n:0),0),o=Math.min(Qf-a,i.n[0]+Math.floor(this.rnd()*(i.n[1]-i.n[0]+1)));if(o<=0)return;let s=(this.rnd()<.5?-1:1)*Math.max(14,r*n*(.2+.5*this.rnd())),c=Math.sin(t.heading),l=-Math.cos(t.heading),u=t.x+c*r-l*s,d=t.z+l*r+c*s,f=e===`eagle`?14+this.rnd()*30:e===`swallow`||e===`finch`?-6+this.rnd()*16:-4+this.rnd()*24,p=Math.max(0,ou(u,d)),m=Math.max(t.y+f,p+14);this.flocks.push({kind:e,n:o,x:u,y:m,z:d,want:t.y+f,age:0,spin:this.rnd()<.5?-1:1,turn:(this.rnd()-.5)*.03,head:t.heading+(i.mode===`vee`?-Math.sign(s)*(.04+.16*this.rnd()):(this.rnd()-.5)*.5),speed:t.speed*i.pace,seed:Array.from({length:o*3},()=>this.rnd())})}callPlane(e,t,n,r=this.rnd()<.35+.35*Math.min(1,n)?`cross`:`over`){let i=this.crafts.find(t=>t.kind===e),{big:a,speed:o,liveries:s}=i.spec,c=Math.sin(t.heading),l=-Math.cos(t.heading),u=this.rnd()<.5?-1:1,d;if(r===`cross`){let e=a?420+this.rnd()*420:130+this.rnd()*170,r=e*n*1.35+(a?130:45),s=r/o;i.head=t.heading-u*(Math.PI/2+(this.rnd()-.6)*.5);let f=t.x+c*(e+t.speed*s),p=t.z+l*(e+t.speed*s);i.x=f-Math.sin(i.head)*r,i.z=p+Math.cos(i.head)*r,d=a?5200:1600}else{let e=a?420:90,n=u*(a?90+this.rnd()*90:26+this.rnd()*26);i.head=t.heading-u*(.02+.1*this.rnd()),i.x=t.x-c*e-l*n,i.z=t.z-l*e+c*n,d=a?6500:2200}if(i.turn=a?0:e===`sailplane`?u*.05:(this.rnd()-.5)*.03,i.speed=a?o:Math.max(o,r===`over`?t.speed+9:0),i.y=a?t.y+(t.y<380?85+this.rnd()*90:-30+this.rnd()*130):t.y+8+this.rnd()*34,a)for(let e=0;e<d*1.9;e+=60)i.y=Math.max(i.y,ou(i.x+Math.sin(i.head)*e,i.z-Math.cos(i.head)*e)+130);else i.y=Math.max(i.y,this.ridge(i,500)+30);if(i.on=!0,i.age=0,i.far=d,i.smoke=a&&i.y>560,s){let[e,t]=s[Math.floor(this.rnd()*s.length)],n=i.mat.uniforms.uCol.value;n[1].set(e),n[4].set(t)}return i}pickBird(e,t){let n=iu(e.x+Math.sin(e.heading)*220,e.z-Math.cos(e.heading)*220),r;r=t>3.2?[`goose`]:e.y>620?[`goose`,`goose`,`crane`]:e.y>260?[`goose`,`eagle`,`crane`,`swallow`]:n<0?[`gull`,`gull`,`crane`,`goose`,`swallow`]:[`finch`,`swallow`,`eagle`,`goose`,`crane`];let i=r.filter(e=>e!==this.lastBird),a=(i.length?i:r)[Math.floor(this.rnd()*(i.length||r.length))];return this.lastBird=a,a}pickPlane(e){this.bag.length||(this.bag=[...rp,`jet`,`jumbo`].map(e=>[this.rnd(),e]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]));let t=t=>!this.crafts.find(e=>e.kind===t).on&&(e<3||tp[t].big),n=this.bag.findIndex(t);return n>=0?this.bag.splice(n,1)[0]:rp.find(t)??`jet`}ridge(e,t){let n=0;for(let r=0;r<=t;r+=50)n=Math.max(n,ou(e.x+Math.sin(e.head)*r,e.z-Math.cos(e.head)*r));return n}moveFlock(e,t){e.age+=t,e.head+=e.turn*t,e.x+=Math.sin(e.head)*e.speed*t,e.z-=Math.cos(e.head)*e.speed*t;let n=Math.max(e.want,this.ridge(e,200)+24);e.y+=Math.max(-4,Math.min(30,(n-e.y)*.9))*t,e.y=Math.max(e.y,ou(e.x,e.z)+10)}moveCraft(e,t,n){e.age+=t,e.head+=e.turn*t,e.x+=Math.sin(e.head)*e.speed*t,e.z-=Math.cos(e.head)*e.speed*t,e.spec.big||(e.y+=Math.max(0,Math.min(30,(this.ridge(e,600)+30-e.y)*.8))*t,e.y=Math.max(e.y,ou(e.x,e.z)+14)),Math.hypot(e.x-n.x,e.z-n.z)>e.far&&e.age>5&&(e.on=!1)}q=new pt;o=new U;o2=new U;o3=new U;place(e){let t=this.warm>0;t&&this.warm--;for(let n of this.crafts){if(n.body.visible=n.on||t,n.trail&&(n.trail.visible=n.on&&n.smoke||t),!n.on)continue;let r=Math.atan(n.turn*n.speed/9.8)+(n.spec.big?0:.05*Math.sin(e*.7+n.speed));if(n.body.position.set(n.x,n.y+(n.spec.big?0:.8*Math.sin(e*.6)),n.z),n.body.quaternion.setFromAxisAngle(fp,-n.head).multiply(this.q.setFromAxisAngle(dp,n.spec.big?.035:.02)).multiply(this.q.setFromAxisAngle(pp,-r)),n.trail&&n.smoke){n.trail.position.copy(n.body.position),n.trail.quaternion.setFromAxisAngle(fp,-n.head);let e=n.trail.material.uniforms;e.uLen.value=Math.min(2600,700+n.age*n.speed),e.uTail.value=n.shape.tail*n.spec.scale,e.uFade.value=Math.min(1,n.age/2)}}for(let[n,r]of this.herd){let i=Zf[n],a=0;for(let t of this.flocks)if(t.kind===n)for(let n=0;n<t.n&&a<Qf;n++,a++){let o=t.seed[n*3],s=t.seed[n*3+1];mp(t,i,n,t.age,this.o),mp(t,i,n,t.age+.08,this.o2),mp(t,i,n,t.age+.5,this.o3);let c=this.o2.x-this.o.x,l=this.o2.y-this.o.y,u=this.o2.z-this.o.z,d=Math.atan2(c,-u),f=Math.atan2(this.o3.x-this.o2.x,-(this.o3.z-this.o2.z)),p=Math.atan2(Math.sin(f-d),Math.cos(f-d));r.a.set([this.o.x,this.o.y,this.o.z,d],a*4);let m=Math.min(1,Math.max(0,.5+4*(.5+.5*Math.sin(e*(.5+.35*s)+o*40)-i.glide))),h=i.amp*(i.glide>0?.05+.95*m:.88+.12*o);r.b.set([Math.max(-.95,Math.min(.95,p*1.1)),Math.max(-.5,Math.min(.5,Math.atan2(l,Math.hypot(c,u)))),e*i.flap*(.93+.14*o)+o*6.28+n*.35,h],a*4),r.s[a]=i.size*(.9+.2*s)*Math.min(1,.25+t.age*.8)}if(r.geo.instanceCount=t?Math.max(1,a):a,r.mesh.visible=t||a>0,a)for(let e of[`iA`,`iB`,`iS`])r.geo.getAttribute(e).needsUpdate=!0}}},dp=new U(1,0,0),fp=new U(0,1,0),pp=new U(0,0,1);function mp(e,t,n,r,i){let a=e.seed[n*3],o=e.seed[n*3+1],s=e.seed[n*3+2],c=Math.sin(e.head),l=Math.cos(e.head),u,d,f;if(t.mode===`vee`){let e=n+1>>1;u=(n%2?1:-1)*e*t.gap+Math.sin(r*.7+a*6)*.35,f=e*t.gap*.82+Math.sin(r*.53+o*6)*.45,d=Math.sin(r*.8-e*.5)*.5+(s-.5)*.8}else if(t.mode===`orbit`){let n=t.gap*(.55+.9*a),i=r*(e.spin*9.5/n)+o*6.283;u=Math.cos(i)*n+Math.sin(r*.21+s*6)*n*.4,f=Math.sin(i)*n,d=(s-.5)*t.gap*.8+Math.sin(r*.45+a*6)*1.6}else{let e=t.gap,n=.55+.35*a;u=e*(.75*Math.sin(r*n+a*9)+.4*Math.sin(r*n*2.1+o*9))+e*.6*Math.sin(r*.4),d=e*.34*(Math.sin(r*n*1.3+o*11)+.5*Math.sin(r*n*2.7+s*9)),f=e*(.8*Math.sin(r*n*.9+s*12)+.3*Math.sin(r*n*1.9+a*5))}let p=e.speed*(r-e.age);i.set(e.x+c*p+l*u-c*f,e.y+d,e.z-l*p+c*u+l*f)}function hp(e){let t=[],n=[];for(let r of e){let e=t.length/3;for(let e=0;e<=48;e++)for(let n of[-1,1])t.push((e/48)**1.6,n,r);for(let t=0;t<48;t++){let r=e+t*2;n.push(r,r+1,r+2,r+2,r+1,r+3)}}let r=new dr,i=new q(new Float32Array(t),3);return r.setAttribute(`position`,i),r.setAttribute(`aT`,i),r.setIndex(n),r}var gp=[[`town`,2600,-300,60,90,0],[`night`,2600,-300,110,90,4],[`river`,-4260,-30,60,180,0],[`forest`,-9e3,6e3,80,90,0]],_p=20,vp=class{r;h;lang;ratio;box=document.body.appendChild(document.createElement(`div`));out=[];beats=null;js=[];constructor(e,t,n,r){this.r=e,this.h=t,this.lang=n,this.ratio=r,this.box.style.cssText=`position:fixed;inset:auto 12px calc(16px + env(safe-area-inset-bottom));font:600 13px/1.5 monospace;color:#fff;background:#000a;padding:12px;border-radius:10px;white-space:pre-wrap;user-select:text;-webkit-user-select:text;z-index:9`,this.say(Df.measuring[n]);try{new PerformanceObserver(e=>this.long.push(...e.getEntries())).observe({type:`longtask`})}catch{}this.run()}beat(e,t){if(!this.beats)return;this.beats.push(e),this.js.push(t);let n={t:performance.now(),js:t,load:this.h.load(),level:this.h.level()},r=this.was;r&&e>.034&&this.slow.push({gap:e,from:r.t,to:n.t,text:`${(e*1e3).toFixed(0)}ms @${((r.t-this.from)/1e3).toFixed(1)}s js${(r.js*1e3).toFixed(0)}${[`p`,`g`,`t`].map((e,t)=>r.load[t]-r.old[t]?` ${e}+${r.load[t]-r.old[t]}`:``).join(``)}${r.level===r.oldLevel?``:` ${r.oldLevel}>${r.level}`}`}),this.was={...n,old:r?.load??n.load,oldLevel:r?.level??n.level}}was=null;long=[];block(e,t){let n=this.long.filter(n=>n.startTime<t&&n.startTime+n.duration>e).reduce((e,t)=>e+t.duration,0);return n?` main${n.toFixed(0)}`:``}slow=[];from=0;say(e){this.box.textContent=e}async settle(){let e=performance.now()+25e3;for(await yp(400);!this.h.ready()&&performance.now()<e;)await yp(200);await yp(600)}async share(e){let t=[];for(let n=0;n<3;n++){let n=await this.cost(1);e(!0);let r=await this.cost(1);e(!1),t.push((n+await this.cost(1))/2-r)}return t.sort((e,t)=>e-t)[1].toFixed(1)}async cost(e=3){let t=this.r.getContext(),n=new Uint8Array(4),r=[];for(let i=0;i<e;i++){await new Promise(e=>requestAnimationFrame(e));let e=()=>{this.r.setRenderTarget(null),t.readPixels(0,0,1,1,t.RGBA,t.UNSIGNED_BYTE,n)};e();let i=performance.now();for(let t=0;t<20;t++)this.h.draw(),t%5==4&&e();r.push((performance.now()-i)/20)}return r.sort((e,t)=>e-t)[r.length>>1]}async run(){let e=this.r.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`);this.out.push(`${innerWidth}x${innerHeight} dpr${devicePixelRatio} res${this.ratio.toFixed(2)}`,String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER)).slice(0,60));for(let[e,t,n,r,i,a]of gp){this.say(`${Df.measuring[this.lang]}\n${e}`),this.h.fly(!1),this.h.res(this.ratio),this.h.go(t,n,r,i,a),await this.settle();let o=await this.cost(),s=[];for(let e of[`mirror`,`shade`,`cloud`])s.push(`${e} ${await this.share(t=>{this.h.cut[e]=t})}`);s.push(`-res ${await this.share(e=>this.h.res(e?this.ratio-.25:this.ratio))}`),this.out.push(`${e} ${o.toFixed(1)}ms (${s.join(`, `)})`),await yp(400),this.h.fly(!0),await yp(1500),this.beats=[],this.js=[],this.slow=[],this.was=null,this.from=performance.now(),await yp(_p*1e3);let c=this.beats.sort((e,t)=>e-t),l=this.js.sort((e,t)=>e-t);this.beats=null;let u=c.reduce((e,t)=>e+t,0),d=(e,t)=>e[Math.min(e.length-1,Math.floor(e.length*t))]*1e3;this.out.push(`  fly ${(c.length/u).toFixed(0)}fps p95 ${d(c,.95).toFixed(0)} max ${d(c,1).toFixed(0)}ms js ${d(l,.5).toFixed(1)}/${d(l,.95).toFixed(1)} ${this.h.level()}`);for(let e of this.slow.sort((e,t)=>t.gap-e.gap).slice(0,3))this.out.push(`    ${e.text}${this.block(e.from,e.to)}`)}let n=this.out.join(`
`);this.say(n+`
`);let r=this.box.appendChild(document.createElement(`button`));r.textContent=Df.copy[this.lang],r.style.cssText=`margin-top:8px;padding:8px 14px;border:0;border-radius:8px;background:#fff;color:#123;font:600 14px sans-serif`,r.addEventListener(`click`,()=>{navigator.clipboard?.writeText(n).then(()=>{r.textContent=Df.copied[this.lang]},()=>{})})}},yp=e=>new Promise(t=>setTimeout(t,e));function bp(e=1){let t=[],n=(e,t)=>t*49+e;for(let r=0;r<48;r+=e)for(let i=0;i<48;i+=e)t.push(n(i,r),n(i,r+e),n(i+e,r),n(i+e,r),n(i,r+e),n(i+e,r+e));let r=(n,r,i)=>{for(let a=0;a<48;a+=e){let o=r(a),s=r(a+e),c=2401+n*49+a,l=c+e;i?t.push(o,c,s,s,c,l):t.push(o,s,c,s,l,c)}};return r(0,e=>n(e,0),!1),r(1,e=>n(e,48),!0),r(2,e=>n(0,e),!0),r(3,e=>n(48,e),!1),new Uint16Array(t)}var xp=1024,Sp=[`houses`,`church`,`boats`,`posts`,`barns`,`silos`,`mills`,`turbines`,`bales`],Cp=1024,wp=[`sheep`,`cow`,`horse`,`deer`,`rabbit`];function Tp(e){return e.matrixAutoUpdate=!1,e.updateMatrixWorld=()=>{},e}function Ep(t,n,r,i,a,s){let l=new Uint8Array(t*t*4);for(let e=0;e<l.length;e+=4)l[e]=l[e+1]=128,l[e+2]=40;let u=s,d=()=>(u=Math.imul(u,1664525)+1013904223>>>0,(u>>>8)/16777216);for(let e=0;e<n;e++){let o=(e+1)/n,s=d()*t,c=d()*t,u=Math.PI/2+(d()-.5)*a,f=Math.cos(u),p=Math.sin(u),m=r*(.7+.6*d()),h=i*(.7+.6*d()),g=(d()-.5)*1.1,_=(d()-.5)*1.1,v=(.34+.5*o)*(.78+.44*d()),y=Math.ceil(m);for(let e=-y;e<=y;e++)for(let n=-y;n<=y;n++){let r=(n*f+e*p)/m,i=(e*f-n*p)/h,a=(1-r*r)*(1-.35*r);if(r<=-1||r>=1||Math.abs(i)>a)continue;let u=i/a,d=(((Math.floor(c)+e)%t+t)%t*t+((Math.floor(s)+n)%t+t)%t)*4,y=u*.55;l[d]=255*Math.min(1,Math.max(0,.5+.5*(g-p*y))),l[d+1]=255*Math.min(1,Math.max(0,.5+.5*(_+f*y))),l[d+2]=255*Math.min(1,v*(Math.abs(u)<.12?1.12:1)),l[d+3]=255*o}}let f=new Hr(l,t,t,w);return f.wrapS=f.wrapT=e,f.magFilter=o,f.minFilter=c,f.generateMipmaps=!0,f.anisotropy=2,f.needsUpdate=!0,f}var Dp=()=>Ep(512,1500,21,9.5,6.283,71),Op=()=>Ep(256,2600,15,1.7,1.5,913),kp=3072,Ap=192,jp=1.6,Mp=`
  /** 잎이 물든 정도: 숲 바닥과 나무가 같은 값을 쓴다 */
  float autumn(vec2 p) {
    if (uTheme == 3) return 0.0;
    float a = textureLod(uNoise, p / 2900.0 + 0.11, 0.0).b;
    float b = textureLod(uNoise, p / 610.0 + 0.53, 0.0).g;
    return smoothstep(0.52, 0.74, a * 0.6 + b * 0.4);
  }
`;function Np(){return _d(new J({uniforms:{...Q},vertexShader:`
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
      }`,fragmentShader:ud+Mp+`
      varying vec3 vP; varying vec3 vN; varying float vForest; varying float vZone;
      uniform float uTreeR; uniform sampler2D uPlaceTex, uRoadTex, uRoadA, uRoadB; uniform vec4 uPlaceBox; uniform vec3 uRoadABox, uRoadBBox; uniform float uCarR;

      float hash2i(ivec2 p, int k) {
        uint h = uint(p.x) * 374761393u ^ uint(p.y) * 668265263u ^ uint(k) * 1274126177u;
        h = (h ^ (h >> 13)) * 1274126177u;
        return float(h ^ (h >> 16)) / 4294967296.0;
      }

      // 밭 한 뙈기(height.ts plotAt 과 같은 식). edge = 가장자리까지
      // 키 있는 작물의 옆면: 해를 보는 가장자리는 밝고, 반대쪽은 그늘진다. out = 밭 바깥쪽
      float brim(vec2 outward, float edge, float px) {
        float side = dot(outward, uLightDir.xz);
        return 1.0 + (side > 0.0 ? 0.32 : 0.62) * side * (1.0 - smoothstep(0.3, 1.2 + px, edge)) * min(1.0, 0.9 / px);
      }
      vec3 fieldColor(vec2 w, vec3 grass, vec4 n1, vec4 n2, vec4 n3, vec4 n4, float fine, float dist, out float edge) {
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
        vec2 o = min(f.x, size.x - f.x) < min(f.y, size.y - f.y) ? vec2(f.x < size.x * 0.5 ? -1.0 : 1.0, 0.0) : vec2(0.0, f.y < size.y * 0.5 ? -1.0 : 1.0);
        if (c != 5) r *= (1.0 + (n4.a * 0.6 + n4.r * 0.4 - 0.5) * 1.5 * fine) * (c == 3 ? 1.0 : brim(vec2(0.955 * o.x - 0.296 * o.y, 0.296 * o.x + 0.955 * o.y), edge - 3.2, max(dist * 0.0016, 0.12)));
        vec3 lane = mix(vec3(0.30, 0.235, 0.160), vec3(0.24, 0.185, 0.125), n3.r) * (1.0 + (n4.a - 0.5) * 0.5 * fine);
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
      vec3 placeColor(vec3 ground, vec2 w, vec3 lawn, vec4 m, vec4 way, vec4 n1, vec4 n2, vec4 n3, vec4 n4, float fine, float dist, out vec3 glow) {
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
          if (c < 0.58) { // 누렇게 익은 벼: 덜 익은 데는 푸른 기가 남는다
            r = mix(vec3(0.415, 0.290, 0.072), vec3(0.525, 0.375, 0.118), tone) * (0.80 + 0.18 * row + 0.34 * (n3.a - 0.5) + 0.4 * (n2.a - 0.5));
            r = mix(r, vec3(0.265, 0.265, 0.060), smoothstep(0.52, 0.74, n1.b * 0.6 + n2.r * 0.4) * 0.55);
          }
          else if (c < 0.74) r = mix(vec3(0.20, 0.235, 0.048), vec3(0.33, 0.31, 0.070), tone) * (0.85 + 0.2 * row + 0.3 * (n3.a - 0.5));
          else if (c < 0.90) { // 벼를 벤 논과 하얀 볏짚 말이
            r = mix(soil, vec3(0.40, 0.325, 0.185), 0.45 + 0.35 * row);
            vec2 b = fract(a / vec2(17.0, 11.3)) - 0.5;
            float on = step(0.45, hash2i(ivec2(floor(a / vec2(17.0, 11.3))), 23));
            r = mix(r, vec3(0.74, 0.76, 0.76), on * (1.0 - smoothstep(0.75, 0.75 + px, length(b * vec2(17.0, 11.3)))) * step(3.0, edge));
          } else r = mix(soil, vec3(0.095, 0.185, 0.045), 0.25 + 0.65 * row); // 채소밭
          // 포기마다 이삭이 흔들리는 결, 논 가장자리의 키
          float tuft = n4.a * 0.6 + n4.r * 0.4, hill = 0.5 + 0.5 * cos(a.y / 0.3 * 6.2832);
          r *= 1.0 + ((tuft - 0.5) * 1.35 + (hill - 0.5) * 0.35 * (1.0 - smoothstep(0.25, 0.7, fwidth(a.y) / 0.3))) * fine;
          vec2 o = min(f.x, size.x - f.x) - 1.2 < min(f.y, size.y - f.y) ? vec2(f.x < size.x * 0.5 ? -1.0 : 1.0, 0.0) : vec2(0.0, f.y < size.y * 0.5 ? -1.0 : 1.0);
          float rim = brim(vec2(cos(an) * o.x - sin(an) * o.y, sin(an) * o.x + cos(an) * o.y), edge, px);
          if (c < 0.74) r *= rim;
          vec3 bund = mix(lawn, vec3(0.30, 0.245, 0.165), 0.45) * (c < 0.74 ? min(rim, 1.0) : 1.0);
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
          glow += (h < 0.5 ? vec3(1.5, 0.12, 0.05) : vec3(1.3, 1.15, 0.85)) * on * busy * uLamp * tw * smoothstep(uCarR * 0.6, uCarR, dist) * exp(-dot(fract(g) - 0.5, fract(g) - 0.5) * 60.0) * 1.6;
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
        vec4 n4 = texture2D(uNoise, vP.xz / 4.3 + 0.31 + vec2(sin(vP.z * 0.093) + 0.7 * sin(vP.x * 0.041 + 1.0), sin(vP.x * 0.107) + 0.7 * sin(vP.z * 0.037 + 2.0)) * 0.42); // 넓은 결로 살짝 비틀어 같은 무늬가 바둑판처럼 되풀이되지 않게
        vec4 nw = texture2D(uNoise, vP.xz / 2300.0 + 0.7);
        float fine = 1.0 - smoothstep(25.0, 240.0, dist);
        N = normalize(N + vec3(n4.r - 0.5, 0.0, n4.b - 0.5) * 0.85 * fine); // 풀포기와 흙덩이의 올록볼록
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
        grass *= 0.74 + 0.52 * mix(n3.a, 0.5, smoothstep(40.0, 260.0, dist)) + 0.16 * (n2.a - 0.5) + (n4.a - 0.5) * 1.15 * fine;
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
        float town = 0.0, dry_ = 1.0;
        vec3 glow = vec3(0.0);
        if (uTheme == 1 && vZone > 0.02) {
          float edge;
          vec3 fc = fieldColor(vP.xz, lawn, n1, n2, n3, n4, fine, dist, edge);
          ground = mix(ground, fc, smoothstep(0.30, 0.42, vZone + (n2.r - 0.5) * 0.1));
        } else if (uTheme == 4) {
          vec2 pu = (vP.xz - uPlaceBox.xy) * uPlaceBox.zw;
          if (pu.x > 0.0 && pu.y > 0.0 && pu.x < 1.0 && pu.y < 1.0) {
            vec4 way = roadInfo(vP.xz, (texture2D(uRoadTex, pu).r * 255.0 - 128.0) / 8.0);
            dry_ = max(smoothstep(0.0, 1.6, way.x), 1.0 - smoothstep(0.2, 0.9, h)); // 물가의 길은 모래로 덮지 않는다
            ground = placeColor(ground, vP.xz, lawn, texture2D(uPlaceTex, pu), way, n1, n2, n3, n4, fine, dist, glow);
          }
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

        // 날씨: 쌓인 눈과 젖은 땅
        if (uWhite > 0.004) {
          float lie = smoothstep(0.0, 0.55, uWhite * 1.5 - 0.5 * n3.a - 0.35 * n2.r) * (1.0 - smoothstep(0.26, 0.50, slope + (n2.b - 0.5) * 0.14));
          if (uTheme == 4) { vec2 pu = (vP.xz - uPlaceBox.xy) * uPlaceBox.zw; lie *= mix(0.22, 1.0, smoothstep(-0.4, 1.8, (texture2D(uRoadTex, pu).r * 255.0 - 128.0) / 8.0)); }
          ground = mix(ground, vec3(0.78, 0.83, 0.91) * (0.92 + 0.12 * n3.r), lie * mix(0.94, 0.55, forest * (1.0 - far)));
        }
        ground *= 1.0 - 0.34 * uWet;

        // 물가: 젖은 자갈과 모래
        float shore = 1.0 - smoothstep(0.4, 2.3, h + (n2.r - 0.5) * 2.0 + (n1.g - 0.45) * 2.4);
        vec3 sand = mix(vec3(0.21, 0.185, 0.140), vec3(0.33, 0.295, 0.225), n3.r) * (0.85 + 0.3 * n3.a);
        shore *= dry_;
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
          vec3 body = (uTheme == 4 ? vec3(0.022, 0.066, 0.068) : vec3(0.008, 0.072, 0.098)) * (uLightCol * 0.45 * sh * max(uLightDir.y, 0.1) + uAmbSky * 0.9);
          c = c * exp(-dep * vec3(0.62, 0.17, 0.13) * 1.25) + body * (1.0 - exp(-dep * 0.30));
        } else {
          float foam = smoothstep(0.34, 0.0, h) * smoothstep(0.35, 0.75, texture2D(uNoise, vP.xz / 9.0 + uTime * 0.012).r + 0.25 * sin(uTime * 0.7 + n2.r * 20.0));
          c = mix(c, (uLightCol * 0.3 * sh + uAmbSky) * 0.7, foam * 0.5 * (1.0 - smoothstep(150.0, 700.0, dist)));
        }
        gl_FragColor = vec4(applyFog(c, vP), 1.0);
      }`}))}var Pp=class{jobs;group=Tp(new un);mat=Np();fine=bp();coarse=bp(2);index=new q(Uint16Array.from([...this.fine,...this.coarse]),1);seen=[];roots=new Map;live=new Set;frame=0;constructor(e){this.jobs=e}update(e){this.frame++;for(let e of this.seen)e.visible=!1;this.seen=[];let t=Math.ceil(ld/kp),n=Math.floor(e.x/kp),r=Math.floor(e.z/kp);for(let i=-t;i<=t;i++)for(let a=-t;a<=t;a++){let t=n+a+`,`+(r+i),o=(n+a)*kp,s=(r+i)*kp;if(this.dist(o,s,kp,e,!1)>12e3)continue;let c=this.roots.get(t);c||this.roots.set(t,c={x:o,z:s,size:kp,mesh:null,asked:!1,used:0,kids:null,maxY:0}),this.visit(c,e)}if(this.frame%60==0)for(let e of this.live)this.frame-e.used>600&&e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh=null,e.asked=!1,this.live.delete(e))}simple(e){for(let t of this.seen)t.geometry.setDrawRange(e?this.fine.length:0,e?this.coarse.length:this.fine.length)}clear(){this.seen=[];for(let e of this.live)e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose());this.live.clear(),this.roots.clear()}dist(e,t,n,r,i=!0){let a=Math.max(e-r.x,0,r.x-e-n),o=Math.max(t-r.z,0,r.z-t-n),s=i?Math.max(r.y-320,0):0;return Math.sqrt(a*a+o*o+s*s)}visit(e,t){e.used=this.frame;let n=this.dist(e.x,e.z,e.size,t);if(e.size>Ap&&n<e.size*jp){if(!e.kids){let t=e.size/2;e.kids=[0,1,2,3].map(n=>({x:e.x+(n&1)*t,z:e.z+(n>>1)*t,size:t,mesh:null,asked:!1,used:0,kids:null,maxY:0}))}let n=!0;for(let r of e.kids)r.used=this.frame,r.mesh||(n=!1,this.ask(r,t));if(n){for(let n of e.kids)this.visit(n,t);return}}e.mesh?(e.mesh.visible=!0,this.seen.push(e.mesh)):this.ask(e,t)}ask(e,t){if(e.asked)return;e.asked=!0;let n=e.size===kp?1e9:e.size*2*jp,r=this.dist(e.x,e.z,e.size,t)-e.size*4;this.jobs.add({k:`chunk`,x:e.x,z:e.z,size:e.size,morphEnd:n},r,t=>{let n=new dr;n.setAttribute(`position`,new q(t.pos,3)),n.setAttribute(`normal`,new q(t.nor,3)),n.setAttribute(`aNorC`,new q(t.norC,3)),n.setAttribute(`aDat`,new q(t.dat,4)),n.setIndex(this.index),n.setDrawRange(0,this.fine.length);let r=(t.minY+t.maxY)/2;n.boundingSphere=new rr(new U(e.size/2,r,e.size/2),Math.hypot(e.size*.71,(t.maxY-t.minY)/2+20));let i=new zr(n,this.mat);i.position.set(e.x,0,e.z),i.updateMatrixWorld(),i.matrixAutoUpdate=!1,i.visible=!1,i.renderOrder=4,e.mesh=i,e.maxY=t.maxY,this.live.add(e),this.group.add(i)})}},Fp=[200,420,1e3],Ip=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]};function Lp(e,t,n){let r=null;for(let i=0;i<e.length;i+=3){let[a,o,s]=[e[i],e[i+1],e[i+2]],c=[o.p[0]-a.p[0],o.p[1]-a.p[1],o.p[2]-a.p[2]],l=[s.p[0]-a.p[0],s.p[1]-a.p[1],s.p[2]-a.p[2]],u=[n[1]*l[2]-n[2]*l[1],n[2]*l[0]-n[0]*l[2],n[0]*l[1]-n[1]*l[0]],d=c[0]*u[0]+c[1]*u[1]+c[2]*u[2];if(Math.abs(d)<1e-9)continue;let f=[t[0]-a.p[0],t[1]-a.p[1],t[2]-a.p[2]],p=(f[0]*u[0]+f[1]*u[1]+f[2]*u[2])/d,m=[f[1]*c[2]-f[2]*c[1],f[2]*c[0]-f[0]*c[2],f[0]*c[1]-f[1]*c[0]],h=(n[0]*m[0]+n[1]*m[1]+n[2]*m[2])/d;if(p<-1e-4||h<-1e-4||p+h>1.0002)continue;let g=(l[0]*m[0]+l[1]*m[1]+l[2]*m[2])/d;if(g<=0||r&&g<=r.k)continue;let _=(e,t,n)=>e*(1-p-h)+t*p+n*h;r={k:g,at:{p:[t[0]+n[0]*g,t[1]+n[1]*g,t[2]+n[2]*g],n:Ip([_(a.n[0],o.n[0],s.n[0]),_(a.n[1],o.n[1],s.n[1]),_(a.n[2],o.n[2],s.n[2])]),t:_(a.t,o.t,s.t)}}}return r}var Rp=[[0,.61,0,.32],[.2,.47,.1,.24],[-.18,.51,-.13,.25],[.03,.43,-.21,.21],[-.09,.44,.2,.2],[.12,.74,-.09,.2],[-.1,.77,.07,.18]],zp=[.01,.53,-.03];function Bp(e,t=1){let n={v:[],blob:[]};Rp.forEach(([r,i,a,o],s)=>{let c=new Si(1,s<4?e:e-1).getAttribute(`position`);for(let e=0;e<c.count;e++){let l=c.getX(e),u=c.getY(e),d=c.getZ(e),f=(1+.15*Math.sin(l*5.1+i*9)*Math.cos(d*4.7+r*7)+.09*Math.sin(u*9.3+l*6)+.07*Math.sin(d*11+u*5))*t,p=i+u*o*f*.95;n.v.push({p:[r+l*o*f,p,a+d*o*f],n:Ip([l+r*1.4,u+.15+(i-.5)*1.6,d+a*1.4]),t:Math.min(1,Math.max(0,p)),s:[l,u,d]}),n.blob.push(s)}});for(let e=0;e<5;e++){let t=e/5*6.283,r=(e+1)/5*6.283,i=.035;for(let[e,a]of[[t,0],[t,.4],[r,0],[r,0],[t,.4],[r,.4]])n.v.push({p:[Math.cos(e)*i,a,Math.sin(e)*i],n:[Math.cos(e),0,Math.sin(e)],t:-1,s:[Math.cos(e),0,Math.sin(e)]}),n.blob.push(-1)}return n}function Vp(e,t){let n=t.v.filter(e=>e.t>=0),r=new Si(1,e).getAttribute(`position`),i=[];for(let e=0;e<r.count;e++)i.push(Lp(n,zp,Ip([r.getX(e),r.getY(e),r.getZ(e)])).at);let a=0,o=0;for(let e=0;e<300;e++){let t=1-(2*e+1)/300,r=e*2.39996,s=Math.sqrt(1-t*t),c=[Math.cos(r)*s,t,Math.sin(r)*s];a+=Lp(n,zp,c).k/Lp(i,zp,c).k,o++}for(let e of i)for(let t=0;t<3;t++)e.p[t]=zp[t]+(e.p[t]-zp[t])*(a/o);return{v:i,blob:i.map(()=>0)}}function Hp(e=7,t=8){let n=[];for(let r=0;r<e;r++){let i=.1+r/e*.78,a=r===e-1?1:i+.19+.19*(1-r/e),o=.185*(1-r/(e+.35))**.82,s=r*.7;for(let e=0;e<t;e++){let r=e/t*Math.PI*2+s,c=(e+1)/t*Math.PI*2+s,l=(r+c)/2,u=o*(e%2?.74:1.08),d=o*((e+1)%t%2?.74:1.08);n.push({p:[Math.cos(r)*u,i-(e%2?0:.025),Math.sin(r)*u],n:Ip([Math.cos(r),.35,Math.sin(r)]),t:i*.7,s:[e/t,0]}),n.push({p:[0,a,0],n:Ip([Math.cos(l)*.7,.8,Math.sin(l)*.7]),t:Math.min(1,a),s:[(e+.5)/t,1]}),n.push({p:[Math.cos(c)*d,i-((e+1)%2?0:.025),Math.sin(c)*d],n:Ip([Math.cos(c),.35,Math.sin(c)]),t:i*.7,s:[(e+1)/t,0]})}}return{v:n,blob:n.map(()=>0)}}function Up(e,t,n){let r=(e,t)=>{let n=0,r=0,i=0,a=0;for(let o=0;o<24;o++){let s=o/24*6.28319+.01,c=Lp(e,[0,t,0],[Math.cos(s),0,Math.sin(s)]);c&&(n+=c.k,r+=c.at.t,a+=c.at.n[1],i++)}return{r:i?n/i:0,t:i?r/i:t,ny:i?a/i:.5}},i=6.28319/t/2/Math.tan(Math.PI/t)/Math.cos(Math.PI/t)**.5,a=e.map(e=>{let t=0,a=0,o=0;for(let i of[-.06,-.03,0,.03,.06]){let s=r(n.v,Math.max(.105,Math.min(.97,e+i)));t+=s.r/5,a+=s.t/5,o+=s.ny/5}return{y:e,r:t*i,t:a,ny:o}});a[0].y=.085;let o=[],s=(e,n)=>{let r=n/t*6.28319+.4;if(e===a.length)return{p:[0,1,0],n:Ip([Math.cos(r)*.7,.8,Math.sin(r)*.7]),t:1};let i=a[e],o=Math.sqrt(1-i.ny*i.ny);return{p:[Math.cos(r)*i.r,i.y,Math.sin(r)*i.r],n:[Math.cos(r)*o,i.ny,Math.sin(r)*o],t:i.t}};for(let e=0;e<a.length;e++)for(let n=0;n<t;n++)o.push(s(e,n),s(e+1,n),s(e,n+1)),e+1<a.length&&o.push(s(e+1,n),s(e+1,n+1),s(e,n+1));return{v:o,blob:o.map(()=>0)}}var Wp=(e,t)=>e.v.map((n,r)=>{let i=e.blob[r];if(i<0)return n;let a=[Rp[i][0],Rp[i][1],Rp[i][2]],o=Lp(t.v.filter((e,n)=>t.blob[n]===i),a,Ip([n.p[0]-a[0],n.p[1]-a[1],n.p[2]-a[2]]));return o?o.at:n}),Gp=(e,t)=>e.v.map(e=>{if(e.t<0)return{p:zp,n:e.n,t:-1};let n=Lp(t.v,zp,Ip([e.p[0]-zp[0],e.p[1]-zp[1],e.p[2]-zp[2]]));return n?n.at:e}),Kp=(e,t)=>e.v.map(e=>{let n=Math.max(.0855,Math.min(.9995,e.p[1])),r=Math.hypot(e.p[0],e.p[2])>1e-4?e.p:e.n,i=e.p[1]>.9995?null:Lp(t.v,[0,n,0],Ip([r[0],0,r[2]]));return i?i.at:{p:e.p,n:e.n,t:e.t}});function qp(e,t){let n=new Map,r=[],i=[],a=[],o=[],s=[],c=[],l=[];e.forEach((e,u)=>{let d=t?t[u]:e,f=[...e.p,...e.n,e.t,...d.p,...d.n,d.t,...e.s??[]].map(e=>Math.round(e*2e3)).join(),p=n.get(f);p===void 0&&(n.set(f,p=o.length),i.push(...e.p),a.push(...e.n),o.push(e.t),l.push(...e.s??[]),s.push(...d.p,d.t),c.push(...d.n)),r.push(p)});let u=new dr,d=(e,t,n)=>u.setAttribute(e,new q(new Float32Array(t),n));return d(`position`,i,3),d(`normal`,a,3),d(`aTone`,o,1),e[0].s&&d(`aSkirt`,l,e[0].s.length),t&&(d(`aTo`,s,4),d(`aToN`,c,3)),u.setIndex(r),u}function Jp(){let e=Bp(2),t=Bp(1,1.035),n=Vp(1,e),r=Vp(0,e),i=Hp(),a=Up([.085,.38,.68],5,i),o=Up([.085],5,i),s=0,c=0;for(let e=.12;e<.95;e+=.05)for(let t=0;t<12;t++){let n=[Math.cos(t*.5236),0,Math.sin(t*.5236)];s+=Lp(i.v,[0,e,0],n)?.k??0,c+=Lp(o.v,[0,e,0],n)?.k??0}for(let e of o.v)e.p[0]*=s/c,e.p[2]*=s/c;return{broad:[e,t,n,r],pine:[i,a,o],broadTo:[Wp(e,t),Gp(t,n),Gp(n,r)],pineTo:[Kp(i,a),Kp(a,o)]}}var Yp=(e,t,n)=>n.map((n,r)=>{let i=[t[r*3],t[r*3+1],t[r*3+2]],a=1/(Math.hypot(...i)||1);return{p:[e[r*3],e[r*3+1],e[r*3+2]],n:[i[0]*a,i[1]*a,i[2]*a],t:n}});function Xp(){let e=[],t=[],n=[];for(let[r,i,a,o]of[[0,.32,0,.5],[.42,.24,.16,.36],[-.36,.22,-.24,.38]]){let s=new Si(1,1).getAttribute(`position`);for(let c=0;c<s.count;c++){let l=s.getX(c),u=s.getY(c),d=s.getZ(c),f=1+.2*Math.sin(l*5+r*9)*Math.cos(d*6)+.12*Math.sin(u*8);e.push(r+l*o*f,Math.max(-.1,i+u*o*f*.8),a+d*o*f),t.push(l+r,u+.3,d+a),n.push(Math.min(1,Math.max(.1,i+u*o+.25)))}}return qp(Yp(e,t,n))}function Zp(){let e=[],t=[],n=[],r=new Si(1,1).getAttribute(`position`),i=Array.from({length:r.count},(e,t)=>{let n=r.getX(t),i=r.getY(t),a=r.getZ(t),o=.62+.16*Math.sin(n*3.1+1)*Math.cos(a*2.7)+.1*Math.sin(i*5+n*4);return[n*o*1.1,i*o*.72+.12,a*o*.9]});for(let r=0;r<i.length;r+=3){let[a,o,s]=[i[r],i[r+1],i[r+2]],c=[o[0]-a[0],o[1]-a[1],o[2]-a[2]],l=[s[0]-a[0],s[1]-a[1],s[2]-a[2]],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=1/(Math.hypot(u[0],u[1],u[2])||1);for(let r of[a,o,s])e.push(...r),t.push(u[0]*d*.7+r[0]*.4,u[1]*d*.7+r[1]*.4,u[2]*d*.7+r[2]*.4),n.push(.5)}return qp(Yp(e,t,n))}function Qp(e){return _d(new J({side:2,uniforms:{...Q,uLowR:e.low,uUp:e.up},vertexShader:`
      attribute vec4 iPos; attribute vec2 iVar; uniform vec3 uEye; uniform float uLowR, uUp;
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vR;
      void main() {
        float c = cos(iVar.y), s = sin(iVar.y);
        mat3 rot = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
        vec3 p = rot * (position * vec3(0.8 + 0.5 * iVar.x, 0.75 + 0.5 * fract(iVar.x * 7.0), 1.0)) * iPos.w;
        p *= 1.0 - smoothstep(uLowR * 0.35, uLowR * 0.98, length(vec2(length((modelMatrix * vec4(iPos.xyz, 1.0)).xz - uEye.xz), uUp)));
        vP = (modelMatrix * vec4(iPos.xyz + p, 1.0)).xyz;
        vN = rot * normal; vL = position * iPos.w + iVar.x * 9.0; vR = iVar.x;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:ud+`
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vR;
      void main() {
        vec3 N = normalize(vN);
        vec4 a = texture2D(uNoise, vL.xz / 7.0 + vL.y / 9.0), b = texture2D(uNoise, vL.zy / 2.6);
        N = normalize(N + vec3(a.r - 0.5, b.g - 0.5, a.b - 0.5) * 0.9);
        vec3 c = mix(vec3(0.150, 0.145, 0.142), vec3(0.300, 0.285, 0.262), a.r * 0.6 + b.a * 0.4) * (0.8 + 0.4 * vR);
        float top = smoothstep(0.35, 0.85, N.y + (a.a - 0.5) * 0.5);
        c = uTheme == 3 || uWhite > 0.01 ? mix(c, vec3(0.80, 0.85, 0.93), top * (uTheme == 3 ? 1.0 : uWhite)) : mix(c, vec3(0.095, 0.120, 0.040), top * smoothstep(0.4, 0.6, a.g) * 0.75);
        float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * 0.8, N);
        vec3 light = uLightCol * max(dot(N, uLightDir), 0.0) * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) * mix(0.55, 1.0, clamp(N.y + 0.6, 0.0, 1.0)) + lampLight(vP, N);
        gl_FragColor = vec4(applyFog(c * light, vP), 1.0);
      }`}))}var $p={broad:{value:Dp()},pine:{value:Op()}};function em(e,t,n,r){return _d(new J({side:2,defines:{...e?{BROAD:1}:{},...t.near?{NEAR:1}:{},...t.morph?{MORPH:1}:{},...t.low?{LOW:1}:{}},uniforms:{...Q,uTreeR:r.radius,uPlain:r.plain,uUp:r.up,uFine:r.fine,uLowR:r.low,uBand:{value:new H(...n)},uLeaf:e?$p.broad:$p.pine},vertexShader:ud+Mp+`
      attribute vec4 iPos; attribute vec2 iVar; attribute float aTone;
      #ifdef MORPH
        attribute vec4 aTo; attribute vec3 aToN;
      #endif
      uniform float uTreeR, uPlain, uUp, uFine, uLowR; uniform vec2 uBand;
      #ifdef NEAR
        varying vec3 vO;
        #if defined(BROAD) && !defined(LOW)
          attribute vec3 aSkirt;
        #elif !defined(BROAD)
          attribute vec2 aSkirt;
        #endif
      #endif
      varying vec3 vP; varying vec3 vN; varying float vTone; varying vec3 vCol; varying vec3 vL;
      void main() {
        vec3 base = (modelMatrix * vec4(iPos.xyz, 1.0)).xyz;
        float d = length(base.xz - uEye.xz), away = length(vec2(d, uUp));
        vec3 q = position, n = normal; float tone = aTone;
        #ifdef LOW
          float grow = 1.0 - smoothstep(uLowR * 0.35, uLowR * 0.98, away);
        #else
          float grow = 1.0 - smoothstep(uTreeR * 0.62, uTreeR * 0.985, d);
          // 한 그루씩 제 거리에서 모양을 바꾼다. 그 앞에서 이미 다음 모양의 겉면으로 다 옮겨 놓았으므로 바뀌는 순간이 보이지 않는다
          if (uPlain < 0.5) {
            float e = away / uFine * (1.0 + 0.16 * (fract(iVar.x * 13.7) - 0.5));
            grow *= step(uBand.x, e) * (1.0 - step(uBand.y, e));
            #ifdef MORPH
              float m = smoothstep(uBand.y * 0.45, uBand.y * 0.98, e);
              q = mix(q, aTo.xyz, m); n = normalize(mix(n, aToN, m)); tone = tone < 0.0 ? tone : mix(tone, aTo.w, m);
            #endif
          }
        #endif
        float c = cos(iVar.y), s = sin(iVar.y);
        mat3 rot = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
        vec3 p = rot * q * iPos.w;
        p.xz *= 0.88 + 0.35 * fract(iVar.x * 7.3);
        float sway = q.y * q.y * iPos.w * 0.022;
        float ph = dot(base.xz, vec2(0.80, 0.60)) * 0.035 - uTime * 1.3; // 바람 방향이 바뀌어도 흔들리는 차례는 그대로
        p.xz += uWind * sway * (0.6 + sin(ph) + 0.4 * sin(ph * 2.7 + iVar.y));
        p *= grow;
        vP = base + p;
        vN = rot * n;
        vTone = tone;
        vL = position * iPos.w + iVar.y * 3.0;
        #ifdef NEAR
          #if defined(LOW)
            vO = normal;
          #elif defined(BROAD)
            vO = aSkirt;
          #else
            vO = vec3(aSkirt, iPos.w);
          #endif
        #endif
        float au = autumn(base.xz);
        float r = iVar.x;
        #ifdef BROAD
          vec3 green = mix(vec3(0.036, 0.074, 0.022), vec3(0.086, 0.114, 0.034), r);
          vec3 fall = mix(vec3(0.40, 0.105, 0.020), vec3(0.50, 0.29, 0.045), fract(r * 5.7));
          vCol = r >= 2.0 ? mix(vec3(0.62, 0.40, 0.022), vec3(0.74, 0.54, 0.045), fract(r)) : mix(green, fall, smoothstep(0.15, 0.6, au + (r - 0.5) * 0.5));
        #else
          vec3 green = mix(vec3(0.018, 0.058, 0.026), vec3(0.042, 0.092, 0.026), r);
          vec3 fall = mix(vec3(0.33, 0.165, 0.025), vec3(0.42, 0.26, 0.040), fract(r * 5.7));
          vCol = mix(green, fall, smoothstep(0.45, 0.85, au + (r - 0.5) * 0.7));
        #endif
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:ud+`
      varying vec3 vP; varying vec3 vN; varying float vTone; varying vec3 vCol; varying vec3 vL; uniform float uFine; uniform sampler2D uLeaf;
      #ifdef NEAR
        varying vec3 vO;
      #endif
      #if defined(NEAR) && defined(BROAD)
      /** 잎 그림을 겉면에 입힌다. 세 방향 가운데 많이 보이는 둘만 읽는다. xyz = 기울기, w = 높이, tone = 밝기 */
      vec4 leaves(vec3 p, vec3 px, vec3 py, vec3 o, out float tone) {
        vec2 w; vec4 a, b; vec3 A, B;
        if (o.x <= o.y && o.x <= o.z) { w = o.yz; a = textureGrad(uLeaf, p.xz, px.xz, py.xz); b = textureGrad(uLeaf, p.xy, px.xy, py.xy); A = vec3(a.x - 0.5, 0.0, a.y - 0.5); B = vec3(b.xy - 0.5, 0.0); }
        else if (o.y <= o.z) { w = o.xz; a = textureGrad(uLeaf, p.zy, px.zy, py.zy); b = textureGrad(uLeaf, p.xy, px.xy, py.xy); A = vec3(0.0, a.y - 0.5, a.x - 0.5); B = vec3(b.xy - 0.5, 0.0); }
        else { w = o.xy; a = textureGrad(uLeaf, p.zy, px.zy, py.zy); b = textureGrad(uLeaf, p.xz, px.xz, py.xz); A = vec3(0.0, a.y - 0.5, a.x - 0.5); B = vec3(b.x - 0.5, 0.0, b.y - 0.5); }
        w = pow(clamp((w - 0.5773) / 0.4227, 0.0, 1.0), vec2(1.0)) * (vec2(a.w, b.w) + 0.08) + 1e-3; w *= w; w *= w; w /= w.x + w.y; // 더 높은 잎이 이긴다: 두 그림이 뭉개져 섞이지 않게
        tone = a.z * w.x + b.z * w.y;
        return vec4(A * w.x + B * w.y, a.w * w.x + b.w * w.y);
      }
      #endif
      void main() {
        vec3 N = normalize(vN);
        vec3 V = cameraPosition - vP;
        float dist = length(V);
        V /= dist;
        // 가까이서는 잎 뭉치가 보인다: 가장자리를 들쭉날쭉 뜯어내고 안쪽은 얼룩덜룩하게
        float close = 0.0, leaf = 0.5, mottle = 1.0;
        // 먼 나무도 매끈한 공이 아니라 잎 덩어리로 보이게
        vec4 c1 = texture2D(uNoise, vL.xy / 24.0 + vL.z / 31.0), c2 = texture2D(uNoise, vL.zy / 10.0 + vL.x / 12.7);
        float clump = c1.a * 0.55 + c2.a * 0.45;
        #ifdef NEAR
        close = 1.0 - smoothstep(90.0 * uFine, 330.0 * uFine, dist);
        if (close > 0.0 && vTone >= 0.0) {
          #ifdef BROAD
            // 잎 한 장 한 장(3.4m 무늬)과 잎 덩어리(15m 무늬)
            vec3 o = abs(normalize(vO)), px = dFdx(vL), py = dFdy(vL); float t1, t2;
            vec4 a = leaves(vL / 3.4, px / 3.4, py / 3.4, o, t1), b = leaves(vL / 15.0 + 0.37, px / 15.0, py / 15.0, o, t2);
            leaf = a.w * 0.6 + b.w * 0.4;
            // 가장자리에서는 위로 솟은 잎만 남아 윤곽이 잎 모양으로 갈라진다
            if (leaf < 0.80 * close * (1.0 - smoothstep(0.02, 0.62, abs(dot(N, V))))) discard;
            N = normalize(N + (a.xyz * 1.5 + b.xyz * 1.1) * close);
            mottle = mix(1.0, (0.22 + 1.20 * t1) * (0.40 + 0.95 * t2) * mix(0.40, 1.0, smoothstep(0.05, 0.45, a.w)), close);
          #else
            // 층마다 가지 끝이 갈라지고, 위층에 덮인 안쪽은 어둡다
            float side = vO.x * 11.0, tip = abs(fract(side) - 0.5) * 2.0, up = vO.y;
            vec4 a = texture2D(uLeaf, vec2(vO.x * 5.0, up * 2.6 * max(vO.z, 6.0) / 12.0) + vL.y * 0.013);
            leaf = a.w;
            if (up < (0.13 * tip * tip + 0.10 * (1.0 - leaf)) * close) discard;
            N = normalize(N + vec3(a.x - 0.5, (a.y - 0.5) + 0.25 - up * 0.8, a.x - 0.5) * 1.1 * close);
            mottle = mix(1.0, (0.40 + 1.25 * a.z) * mix(1.45, 0.52, smoothstep(0.0, 0.36, up + tip * 0.12)) * mix(1.12, 0.58, tip * tip * (1.0 - up)), close);
          #endif
        }
        #endif
        if (vTone >= 0.0) {
          N = normalize(N + (vec3(c1.r, c1.g, c1.b) - 0.5 + (vec3(c2.g, c2.r, c2.b) - 0.5) * 0.9) * 1.25 * (1.0 - close));
          mottle *= mix(clamp(0.18 + 1.64 * clump, 0.35, 1.6), 1.0, close);
          leaf = mix(clump, leaf, close);
        }
        float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * 2.6, N);
        float t = clamp(vTone, 0.0, 1.0);
        float ao = mix(0.28, 1.0, smoothstep(0.05, 0.85, t));
        float wrap = clamp((dot(N, uLightDir) + 0.35) / 1.35, 0.0, 1.0);
        float back = pow(max(dot(-V, uLightDir), 0.0), 3.0);
        vec3 light = uLightCol * sh * (wrap * mix(0.45, 1.0, t) + back * 0.55 * t) + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) * ao + lampLight(vP, N) * 1.25;
        vec3 col = vTone < 0.0 ? vec3(0.09, 0.065, 0.05) : vCol * mix(0.75, 1.25, t) * mottle;
        // 눈 쌓인 가지
        float pile = uTheme == 3 ? 1.0 : uWhite;
        col *= 1.0 - 0.22 * uWet;
        if (pile > 0.0 && vTone >= 0.0) col = mix(col, vec3(0.80, 0.86, 0.95), 0.9 * pile * smoothstep(0.30, 0.72, N.y * 0.55 + (leaf - 0.5) * 0.8 * close + t * 0.42));
        gl_FragColor = vec4(applyFog(col * light, vP), 1.0);
      }`}))}function tm(e,t,n,r=0,i=-1){let a=new va;for(let t of Object.keys(e.attributes))a.setAttribute(t,e.attributes[t]);a.setIndex(e.index);let o=t instanceof Float32Array?new Fa(t,6):t;return a.setAttribute(`iPos`,new hr(o,4,r*6)),a.setAttribute(`iVar`,new hr(o,2,r*6+4)),a.instanceCount=i<0?o.array.length/6:i,a.boundingSphere=n,a}var nm=new rr(new U,1e6),rm=320,im=class{jobs;group=new un;full=Tp(new un);plain=Tp(new un);geo;shared;mats;band;cells=new Map;grown=null;felled=null;close=[];frame=0;wantFine=1;constructor(e,t,n){this.jobs=e,this.shared={radius:{value:t},plain:{value:0},up:{value:0},fine:{value:1},low:{value:n}},Q.uTreeR.value=t,this.group.add(this.full,this.plain),this.plain.visible=!1;let r=Jp(),[i,a,o]=Fp;this.geo={broad:r.broad.map((e,t)=>qp(e.v,r.broadTo[t])),pine:r.pine.map((e,t)=>qp(e.v,r.pineTo[t])),bush:Xp(),rock:Zp()},this.band={broad:[[0,i],[i,a],[a,o],[o,1e6]],pine:[[0,640],[640,o],[o,1e6]]},this.mats={broad:this.band.broad.map((e,t)=>em(!0,{near:t<2,morph:t<3},e,this.shared)),pine:this.band.pine.map((e,t)=>em(!1,{near:t<1,morph:t<2},e,this.shared)),low:em(!0,{near:!0,low:!0},[0,1e6],this.shared),rock:Qp(this.shared)};for(let[e,t]of[[`broad`,2],[`pine`,1]])for(let n=0;n<t;n++){let t=new Fa(new Float32Array(6144),6).setUsage(Ue),r=new zr(tm(this.geo[e][n],t,nm,0,0),this.mats[e][n]);r.frustumCulled=!1,r.visible=!1,r.updateMatrixWorld(),this.close.push({pine:e===`pine`,a:this.band[e][n][0],b:this.band[e][n][1],geo:this.geo[e][n],mesh:r,ib:t,n:0}),this.full.add(r)}}set fine(e){this.wantFine=e}get fine(){return this.shared.fine.value}simple(e){if(this.shared.plain.value=+!!e,this.full.visible=!e,this.plain.visible=!!e,!e)return;let t=e===`near`?Fp[2]*this.shared.fine.value:e===`far`?0:rm;for(let e of this.cells.values())if(e.plain){let n=e.near<t?0:1;for(let t of e.shell[n])t.visible=!0;for(let t of e.shell[1-n])t.visible=!1}}seen={x:NaN,y:0,z:0,fx:0,fy:0,fz:0,f:0};gather(e,t,n){let r=this.seen,i=xd;if(Math.hypot(i.x-r.x,i.y-r.y,i.z-r.z)<1.5&&i.fx*r.fx+i.fy*r.fy+i.fz*r.fz>.99985&&r.f===n&&this.frame%2)return;Object.assign(r,{x:i.x,y:i.y,z:i.z,fx:i.fx,fy:i.fy,fz:i.fz,f:n});for(let e of this.close)e.n=0;let a=Math.max(Fp[1],640)*n*1.09+6;for(let r of this.cells.values())if(!(r.used!==this.frame||r.near>a))for(let{pine:a,d:o,ball:s}of r.stand){let c=(a?640:Fp[1])*n*1.09+6;if(!(r.near>c||!i.sees(r.x+s.center.x,s.center.y,r.z+s.center.z,s.radius+6)))for(let s=0;s<o.length;s+=6){let l=o[s]+r.x,u=o[s+2]+r.z,d=Math.sqrt((l-e.x)**2+(u-e.z)**2+t*t);if(d>c)continue;let f=o[s+3],p=o[s+1],m=o[s+4]*13.7;if(!i.sees(l,p+f*.5,u,f*.62+2.5+d*.018))continue;let h=d/n*(1+.16*(m-Math.floor(m)-.5)),g=3/n;for(let e of this.close){if(e.pine!==a||h+g<e.a||h-g>e.b)continue;e.n*6+6>e.ib.array.length&&this.grow(e);let t=e.n++*6,n=e.ib.array;n[t]=l,n[t+1]=p,n[t+2]=u,n[t+3]=f,n[t+4]=o[s+4],n[t+5]=o[s+5]}}}for(let e of this.close)e.mesh.geometry.instanceCount=e.n,e.mesh.visible=e.n>0,e.ib.clearUpdateRanges(),e.ib.addUpdateRange(0,e.n*6),e.ib.needsUpdate=!0}grow(e){let t=new Float32Array(e.ib.array.length*2);t.set(e.ib.array),e.mesh.geometry.dispose(),e.ib=new Fa(t,6).setUsage(Ue),e.mesh.geometry=tm(e.geo,e.ib,nm,0,0)}at=new U;shown(e,t){let n=this.at,r=this.shared.up.value,i=Math.hypot(Math.max(e.x0-n.x,0,n.x-e.x1),Math.max(e.z0-n.z,0,n.z-e.z1),r)/t,a=Math.hypot(Math.max(Math.abs(e.x0-n.x),Math.abs(e.x1-n.x)),Math.max(Math.abs(e.z0-n.z),Math.abs(e.z1-n.z)),r)/t;return i*.92<e.b&&a*1.08>=e.a}update(e,t,n){this.frame++,this.at.copy(e);let r=this.shared.up.value+=(Math.max(0,e.y-t-60)-this.shared.up.value)*.04,i=this.shared.fine.value+=Math.max(-.05*n,Math.min(.05*n,this.wantFine-this.shared.fine.value)),a=this.shared.radius.value,o=Math.floor(e.x/256),s=Math.floor(e.z/256),c=Math.ceil(a/256);for(let t=-c;t<=c;t++)for(let n=-c;n<=c;n++){let c=(o+n)*256,l=(s+t)*256,u=Math.hypot(Math.max(c-e.x,0,e.x-c-256),Math.max(l-e.z,0,e.z-l-256));if(u>a)continue;let d=o+n+`,`+(s+t),f=this.cells.get(d);if(!f){let e={x:c,z:l,parts:[],shell:[[],[]],low:[],stand:[],used:this.frame,near:u,plain:!1,lowOn:!1};this.cells.set(d,f=e),this.jobs.add({k:`trees`,x:o+n,z:s+t},u+300,t=>this.fill(e,t))}f.used=this.frame,f.near=Math.hypot(u,r);for(let e of f.parts)this.show(e,this.shown(e,i));this.showRest(f,!0,f.near<this.shared.low.value)}this.gather(e,r,i);for(let[e,t]of this.cells)if(t.used!==this.frame){for(let e of t.parts)this.show(e,!1);this.showRest(t,!1,!1),this.frame-t.used>400&&this.drop(e,t)}}show(e,t){e.on!==t&&(e.on=t,t?this.full.add(e.m??=e.make()):this.full.remove(e.m))}showRest(e,t,n){if(e.plain!==t&&e.shell[0].length){for(let n of e.shell)t?this.plain.add(...n):this.plain.remove(...n);e.plain=t}e.lowOn!==n&&e.low.length&&(n?this.full.add(...e.low):this.full.remove(...e.low),e.lowOn=n)}drop(e,t){this.felled?.(t.x/256,t.z/256);for(let e of t.parts)this.show(e,!1),e.m?.geometry.dispose();this.showRest(t,!1,!1);for(let e of[...t.shell.flat(),...t.low])e.geometry.dispose();this.cells.delete(e)}clear(){for(let[e,t]of this.cells)this.drop(e,t)}fill(e,t){this.grown?.(e.x/256,e.z/256,t);let n=(t,n)=>{let r=new zr(t,n);return r.position.set(e.x,0,e.z),r.updateMatrixWorld(),r.matrixAutoUpdate=!1,r},r=(e,t,n,r,i,a)=>{let o=1/0,s=-1/0;for(let r=t;r<n;r++)o=Math.min(o,e[r*6+1]),s=Math.max(s,e[r*6+1]);return new rr(new U(r+a/2,(o+s)/2+8,i+a/2),Math.hypot(a*.71,(s-o)/2+12))};for(let i of[`broad`,`pine`]){let a=i===`broad`?t.broad:t.conifer,o=a.length/6;if(!o)continue;let s=new Fa(a,6),c=r(a,0,o,0,0,256),l=this.geo[i],u=this.mats[i],d=this.band[i],f=d.length-1;e.stand.push({pine:i===`pine`,d:a,ball:c});for(let t of[f-1,f])e.shell[t-f+1].push(n(tm(l[t],s,c),u[t])),e.parts.push({make:()=>n(tm(l[t],s,c),u[t]),m:null,on:!1,a:d[t][0],b:d[t][1],x0:e.x,z0:e.z,x1:e.x+256,z1:e.z+256})}for(let[i,a,o]of[[t.bush,this.geo.bush,this.mats.low],[t.rock,this.geo.rock,this.mats.rock]])i.length&&e.low.push(n(tm(a,i,r(i,0,i.length/6,0,0,256)),o))}},am={hyeonchungsa:[8,244,324,149],museum:[664,521,727,82],independence:[694,244,431,138],ktx:[8,409,843,96],onyang:[1021,8,484,162],asanstn:[1521,8,295,162],tangjeong:[1141,244,295,98],bongmyeong:[1452,244,295,98],dujeong:[867,409,279,93],sinchang:[475,621,499,72],ssangyong:[990,621,499,71],baebang:[477,712,195,65],cheonan:[1781,409,232,71],jiksan:[1768,521,217,67],seonghwan:[1505,621,217,67],shinsegae:[8,8,183,220],arario:[1238,712,258,62],express:[8,712,453,67],asanterm:[688,712,534,65],lottemart:[1162,409,292,90],cinema:[1470,409,295,75],himart:[1407,521,345,75],wedding:[8,795,380,55],modern:[404,795,262,53],spao:[1512,712,190,62],ashley:[682,795,262,53],insect:[348,244,330,139],science:[8,621,451,75],samsung:[207,8,798,200],ktxside:[1191,795,153,50],sancheon:[1072,795,103,51],korail:[1738,621,201,66],korailblue:[1360,795,147,49],dest:[1832,8,180,75],onyangbus:[1718,712,224,61],asanled:[1763,244,260,74],eleccity:[1523,795,328,45],cheonanbus:[8,866,444,44],hyundai:[960,795,96,52],digits:[8,521,640,84]};function om(e){let[t,n,r,i]=am[e];return[t/2048,n/1024,(t+r)/2048,(n+i)/1024]}var sm=e=>am[e][3]/am[e][2],cm=class{pos=[];nor=[];part=[];uv=[];tri(e,t,n,r,i=[0,0,0,0,0,0]){let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],s=[a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]],c=1/(Math.hypot(s[0],s[1],s[2])||1);[e,t,n].forEach((e,t)=>{this.pos.push(...e),this.nor.push(s[0]*c,s[1]*c,s[2]*c),this.part.push(r),this.uv.push(i[t*2],i[t*2+1])})}quad(e,t,n,r,i){this.tri(e,t,n,i,[-1,-1,1,-1,1,1]),this.tri(e,n,r,i,[-1,-1,1,1,-1,1])}sign(e,t,n,r=0,i=41){let[a,o,s,c]=om(e),l=n*sm(e)/2,u=Math.cos(r)*n/2,d=-Math.sin(r)*n/2,f=(e,n)=>[t[0]+u*e,t[1]+l*n,t[2]+d*e];this.tri(f(-1,-1),f(1,-1),f(1,1),i,[a,c,s,c,s,o]),this.tri(f(-1,-1),f(1,1),f(-1,1),i,[a,c,s,o,a,o])}box(e,t,n,r,i,a,o){this.quad([e,n,a],[t,n,a],[t,r,a],[e,r,a],o),this.quad([t,n,i],[e,n,i],[e,r,i],[t,r,i],o),this.quad([t,n,a],[t,n,i],[t,r,i],[t,r,a],o),this.quad([e,n,i],[e,n,a],[e,r,a],[e,r,i],o),this.quad([e,r,a],[t,r,a],[t,r,i],[e,r,i],o)}gable(e,t,n,r,i){this.quad([-e,0,t],[e,0,t],[e,n,t],[-e,n,t],0),this.quad([e,0,-t],[-e,0,-t],[-e,n,-t],[e,n,-t],0),this.quad([e,0,t],[e,0,-t],[e,n,-t],[e,n,t],0),this.quad([-e,0,-t],[-e,0,t],[-e,n,t],[-e,n,-t],0),this.tri([-e,n,t],[e,n,t],[0,r-.2,t],0),this.tri([e,n,-t],[-e,n,-t],[0,r-.2,-t],0);let a=n-i*((r-n)/e)*.8,o=t+i,s=e+i,c=.22;for(let e of[1,-1])this.quad([e*s,a,e*o],[e*s,a,-e*o],[0,r,-e*o],[0,r,e*o],2),this.quad([e*s,a-c,o],[e*s,a,o],[0,r,o],[0,r-c,o],11),this.quad([e*s,a,-o],[e*s,a-c,-o],[0,r-c,-o],[0,r,-o],11),this.quad([e*s,a-c,-o],[e*s,a-c,o],[e*s,a,o],[e*s,a,-o],11)}winZ(e,t,n,r,i,a=!1){for(let o of[1,-1])if(this.quad([(e-n)*o,t-r,i*o],[(e+n)*o,t-r,i*o],[(e+n)*o,t+r,i*o],[(e-n)*o,t+r,i*o],3),a)for(let a of[-1,1]){let s=e+a*n*1.55,c=n*.48;this.quad([(s-c)*o,t-r,(i+.03)*o],[(s+c)*o,t-r,(i+.03)*o],[(s+c)*o,t+r,(i+.03)*o],[(s-c)*o,t+r,(i+.03)*o],8)}}winX(e,t,n,r,i,a=!1){for(let o of[1,-1])if(this.quad([i*o,t-r,e+n*o],[i*o,t-r,e-n*o],[i*o,t+r,e-n*o],[i*o,t+r,e+n*o],3),a)for(let a of[-1,1]){let s=e+a*n*1.55,c=n*.48,l=i+.03;this.quad([l*o,t-r,s+c*o],[l*o,t-r,s-c*o],[l*o,t+r,s-c*o],[l*o,t+r,s+c*o],8)}}column(e,t,n,r=0,i=0,a=0){for(let o=0;o<e.length-1;o++)for(let s=0;s<t;s++){let c=(e,n)=>{let o=n/t*6.28318+a;return[r+Math.cos(o)*e[1],e[0],i-Math.sin(o)*e[1]]};this.quad(c(e[o],s),c(e[o],s+1),c(e[o+1],s+1),c(e[o+1],s),typeof n==`number`?n:n(s))}}done(){let e=new dr;return e.setAttribute(`position`,new q(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new q(new Float32Array(this.nor),3)),e.setAttribute(`aTone`,new q(new Float32Array(this.part),1)),e.setAttribute(`aUV`,new q(new Float32Array(this.uv),2)),e}};function lm(){let e=new cm;e.gable(3.2,4.6,3.4,6.4,.6),e.box(.9,1.7,4,7.1,1.6,2.4,1),e.box(.8,1.8,7.1,7.35,1.5,2.5,11);for(let t of[-1.5,1.5])e.winZ(t,1.95,.52,.7,4.64,!0);e.winZ(0,4.6,.42,.5,4.64),e.quad([-.5,.35,4.66],[.5,.35,4.66],[.5,2.55,4.66],[-.5,2.55,4.66],7),e.box(-.8,.8,0,.42,4.6,5.4,1),e.quad([-.95,2.7,5.5],[.95,2.7,5.5],[.95,3.15,4.6],[-.95,3.15,4.6],2);for(let t of[-.85,.85])e.box(t-.06,t+.06,0,2.75,5.3,5.42,6);for(let t of[-2.8,0,2.8])e.winX(t,1.95,.52,.7,3.24,!0);return e.done()}function um(){let e=new cm;e.gable(4.4,9,6.5,11.5,.5);for(let t of[-6,-2,2,6]){e.winX(t,3.8,.55,1.7,4.45);for(let n of[1,-1])e.box(n>0?4.4:-5,n>0?5:-4.4,0,5,t+1.7,t+2.3,1)}e.box(-2.3,2.3,0,17,8.5,13.1,0);for(let t of[6.2,11.6,16.6])e.box(-2.45,2.45,t,t+.35,8.35,13.25,11);let t=[0,27,10.8],n=[[-2.7,16.95,13.5],[2.7,16.95,13.5],[2.7,16.95,8.1],[-2.7,16.95,8.1]];for(let r=0;r<4;r++)e.tri(n[r],n[(r+1)%4],t,2);e.box(-.06,.06,26.8,28.8,10.74,10.86,10),e.box(-.5,.5,28,28.14,10.74,10.86,10),e.quad([-.9,0,13.15],[.9,0,13.15],[.9,3.4,13.15],[-.9,3.4,13.15],7),e.quad([-.7,12.5,13.15],[.7,12.5,13.15],[.7,15,13.15],[-.7,15,13.15],3),e.quad([-.6,7.6,13.15],[.6,7.6,13.15],[.6,9.6,13.15],[-.6,9.6,13.15],3);for(let t of[1,-1])e.quad([2.35*t,12.5,10.8+.7*t],[2.35*t,12.5,10.8-.7*t],[2.35*t,15,10.8-.7*t],[2.35*t,15,10.8+.7*t],3);return e.done()}function dm(){let e=new cm,t=[[-3.75,.03,.35,1.22],[-3.1,.4,-.1,1.08],[-2.1,.8,-.38,.95],[-.8,1.08,-.5,.86],[.8,1.15,-.5,.82],[2.1,1.02,-.4,.85],[3.1,.8,-.12,.92]],n=([e,t,n,r],i)=>[[i*t,r,e],[i*t*.97,r*.55+n*.2,e],[i*t*.66,n*.7,e],[0,n,e]];for(let r=0;r<t.length-1;r++)for(let i of[1,-1]){let a=n(t[r],i),o=n(t[r+1],i);for(let t=0;t<3;t++)e.quad(a[t],o[t],o[t+1],a[t+1],6);let s=.07,c=a[0],l=o[0];e.quad([c[0],c[1]+s,c[2]],[l[0],l[1]+s,l[2]],[l[0],l[1]-s,l[2]],[c[0],c[1]-s,c[2]],11),e.quad([c[0],c[1]+.02,c[2]],[l[0],l[1]+.02,l[2]],[0,l[1]+.06,l[2]],[0,c[1]+.06,c[2]],6)}let r=n(t[6],1),i=n(t[6],-1);for(let t=0;t<3;t++)e.quad(i[t],r[t],r[t+1],i[t+1],6);e.box(-.62,.62,.8,1.42,-1.75,.35,11),e.box(-.7,.7,1.42,1.5,-1.85,.45,6);for(let t of[-1.25,-.6,0])e.winX(t,1.14,.2,.15,.64);e.box(-.055,.055,.8,8.3,-.75,-.64,6),e.box(-.045,.045,1.95,2.05,-.65,2.75,6);let a=(e,t)=>{let n=3.25*(1-t)**.85;return[.62*Math.sin(Math.PI*Math.min(1,e*.8+.1))*(1-t*.75)*(n/3.25+.15),2.15+t*5.95,-.62+e*n]},o=(e,t)=>{let n=2.5*(1-t);return[.42*Math.sin(Math.PI*e)*(1-t),1.5+t*5.5-e*.1,-3.45+t*2.7+e*n]};for(let[t,n,r]of[[a,4,6],[o,3,5]])for(let i=0;i<n;i++)for(let a=0;a<r;a++){let o=[t(i/n,a/r),t((i+1)/n,a/r),t((i+1)/n,(a+1)/r),t(i/n,(a+1)/r)];e.quad(o[0],o[1],o[2],o[3],5)}e.box(-.14,.14,1.75,2.15,2.85,3.13,4),e.box(-.03,.03,.9,1.75,2.97,3.03,10),e.box(-.03,.03,-.45,.95,3.1,3.42,6);for(let t of[-1.4,.1,1.6])for(let n of[1,-1])e.column([[.32,.04],[.38,.09],[.72,.09],[.78,.04]],6,11,n*1.2,t);return fm(e,.35,.86,1.9),e.done()}function fm(e,t,n,r){e.box(t-.17,t+.17,n,n+.2,r-.32,r+.14,53),e.column([[n+.16,.16],[n+.36,.19],[n+.62,.17],[n+.7,.07]],7,63,t,r),e.column([[n+.68,.05],[n+.74,.1],[n+.86,.11],[n+.95,.05]],7,64,t,r)}function pm(){let e=new cm,t=[[-5.3,.05,.75,2.15],[-4.5,.62,.1,1.86],[-3.2,1.1,-.35,1.5],[-1.5,1.38,-.5,1.2],[.8,1.45,-.5,1.1],[2.8,1.41,-.45,1.1],[4.5,1.3,-.35,1.12]],n=([e,t,n,r],i)=>[[i*t,r,e],[i*t*.93,r*.5+n*.3,e],[i*t*.68,n*.7,e],[0,n,e]];for(let r=0;r<t.length-1;r++)for(let i of[1,-1]){let a=n(t[r],i),o=n(t[r+1],i),s=a[0],c=o[0],l=.88;for(let t=0;t<3;t++)e.quad(a[t],o[t],o[t+1],a[t+1],61);e.quad([s[0],s[1],s[2]],[c[0],c[1],c[2]],[c[0]*l,c[1],c[2]],[s[0]*l,s[1],s[2]],60),e.quad([s[0]*l,s[1],s[2]],[c[0]*l,c[1],c[2]],[c[0]*l,c[1]-.48,c[2]],[s[0]*l,s[1]-.48,s[2]],62),e.quad([s[0]*l,s[1]-.48,s[2]],[c[0]*l,c[1]-.48,c[2]],[0,c[1]-.46,c[2]],[0,s[1]-.46,s[2]],62)}let r=n(t[6],1),i=n(t[6],-1);for(let t=0;t<3;t++)e.quad(i[t],r[t],r[t+1],i[t+1],61);e.box(-.86,.86,.62,2.62,.7,2.9,11),e.box(-1,1,2.62,2.74,.4,3.05,60),e.quad([.76,1.72,.65],[-.76,1.72,.65],[-.76,2.42,.65],[.76,2.42,.65],3);for(let t of[1.25,2.15])e.winX(t,2.06,.34,.33,.91);e.quad([-.34,.66,2.95],[.34,.66,2.95],[.34,2.36,2.95],[-.34,2.36,2.95],7),e.column([[2.74,.055],[4.7,.035]],5,10,0,1.7),e.box(-.7,.7,3.62,3.68,1.67,1.73,10),e.box(-.42,.42,3.05,3.17,1.3,1.5,11),e.box(-.09,.09,4.66,4.9,1.61,1.79,4);for(let t of[1,-1])e.column([[.95,.05],[2.5,.045]],5,10,t*.85,-2.7);e.box(-.9,.9,2.46,2.55,-2.75,-2.65,10),e.column([[1,.2],[1.5,.2]],8,10,.5,-1.75),e.column([[.62,.62],[.86,.55],[1.06,.3],[1.12,.05]],9,65,-.4,-.9),e.box(.3,1,.62,.98,-.6,.1,60),e.box(-1.05,-.45,.62,.92,3.3,4,60);for(let[t,n]of[[.75,3.5],[.95,3.85],[.5,3.95],[-1,-2]])e.column([[.64,.05],[.72,.15],[.86,.18],[1,.13],[1.06,.03]],8,63,t,n);for(let t of[-2.2,-.2,1.8,3.4])for(let n of[1,-1])e.box(n*1.44-.07,n*1.44+.07,.42,.86,t-.16,t+.16,46);return fm(e,.35,.9,-.35+.2),e.done()}function mm(){let e=new cm;return e.column([[0,.17],[.5,.15],[.6,.075],[4,.06],[4.1,.16]],6,10),e.box(-.2,.2,4.1,4.6,-.2,.2,4),e.column([[4.6,.32],[4.85,.05]],6,10),e.done()}function hm(){let e=new cm,t=[[5,0],[5,4],[3.5,6.9],[0,8.6]];for(let n of[1,-1])for(let r=0;r<3;r++){let[i,a]=t[r],[o,s]=t[r+1],c=8+(r?.5:0),l=r?.12:0;e.quad([n*(i+(r===1?.35:0)),a+l-(r===1?.5:0),c*n],[n*(i+(r===1?.35:0)),a+l-(r===1?.5:0),-c*n],[n*o,s+l,-c*n],[n*o,s+l,c*n],r?2:0)}for(let t of[1,-1]){e.quad([-5*t,0,8*t],[5*t,0,8*t],[5*t,4,8*t],[-5*t,4,8*t],0),e.quad([-5*t,4,8*t],[5*t,4,8*t],[3.5*t,6.9,8*t],[-3.5*t,6.9,8*t],0),e.tri([-3.5*t,6.9,8*t],[3.5*t,6.9,8*t],[0,8.6,8*t],0);for(let n of[-1.35,1.35])e.quad([(n-1.3)*t,.1,8.06*t],[(n+1.3)*t,.1,8.06*t],[(n+1.3)*t,3.5,8.06*t],[(n-1.3)*t,3.5,8.06*t],7);e.quad([-.8*t,5.1,8.06*t],[.8*t,5.1,8.06*t],[.8*t,6.7,8.06*t],[-.8*t,6.7,8.06*t],7)}for(let t of[-5,-1.7,1.7,5])e.winX(t,2.2,.55,.6,5.04);return e.box(-.8,.8,8.4,9.6,-.8,.8,0),e.tri([-1.1,9.6,1.1],[1.1,9.6,1.1],[0,10.7,0],2),e.tri([1.1,9.6,1.1],[1.1,9.6,-1.1],[0,10.7,0],2),e.tri([1.1,9.6,-1.1],[-1.1,9.6,-1.1],[0,10.7,0],2),e.tri([-1.1,9.6,-1.1],[-1.1,9.6,1.1],[0,10.7,0],2),e.done()}function gm(){let e=new cm;return e.column([[0,2.4],[12,2.4]],16,10),e.column([[12,2.5],[13,2.1],[13.8,1.2],[14.1,.05]],16,10),e.box(2.35,2.8,0,12.3,-.3,.3,10),e.done()}function _m(){let e=new cm;e.column([[0,4.3],[5,3.75]],8,0,0,0,.39),e.column([[5,5.2],[5.2,5.2],[5.21,3.7]],8,6,0,0,.39),e.column([[5.2,3.7],[13.2,2.5]],8,12,0,0,.39),e.column([[13.2,2.75],[15,2.6],[16.6,1.5],[17.2,.05]],8,2,0,0,.39),e.quad([-.65,0,4.12],[.65,0,4.12],[.65,2.5,3.88],[-.65,2.5,3.88],7),e.box(-.25,.25,14.75,15.25,1.5,4.7,6);for(let t=0;t<4;t++){let n=t*1.5708+.4,r=Math.cos(n),i=Math.sin(n),a=(e,t,n)=>[r*e-i*t,15+i*e+r*t,n];e.quad(a(0,-.12,4.6),a(0,.12,4.6),a(11.5,.09,4.6),a(11.5,-.09,4.6),9),e.quad(a(2.2,.1,4.55),a(2.2,1.9,4.85),a(11.3,1.9,4.75),a(11.3,.1,4.55),9)}return e.done()}function vm(){let e=new cm;e.column([[0,2],[20,1.7],[61,1.05]],12,11),e.box(-1.4,1.4,60.7,63.4,-3.2,3.2,11),e.column([[60.9,1.1],[63.1,1.1]],8,11,0,3.8);for(let t=0;t<3;t++){let n=t*2.0944+.5,r=Math.cos(n),i=Math.sin(n),a=(e,t,n)=>[r*e-i*t,62+i*e+r*t,n],o=[[.6,-.5,.5],[5,-.6,1.7],[18,-.4,1],[32,-.1,.15]];for(let t=0;t<3;t++)e.quad(a(o[t][0],o[t][1],4.6),a(o[t][0],o[t][2],5.1),a(o[t+1][0],o[t+1][2],4.95),a(o[t+1][0],o[t+1][1],4.6),9)}return e.done()}function ym(){let e=new cm,t=1.25,n=1.05;for(let r=0;r<12;r++){let i=r/12*6.28318,a=(r+1)/12*6.28318,o=[Math.cos(i)*t,t+Math.sin(i)*t,0],s=[Math.cos(a)*t,t+Math.sin(a)*t,0];e.quad([o[0],o[1],n],[o[0],o[1],-1.05],[s[0],s[1],-1.05],[s[0],s[1],n],12);for(let r of[n,-1.05])e.tri([0,t,r],[o[0],o[1],r],[s[0],s[1],r],12,[0,0,Math.cos(i),Math.sin(i),Math.cos(a),Math.sin(a)])}return e.done()}function bm(e,t=0,n=0){return _d(new J({side:2,uniforms:{...Q,uKind:{value:e},uSpin:{value:new U(t,n,0)}},vertexShader:`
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
        if (uKind != 6 && uKind != 7) p *= 1.0 - smoothstep(2700.0, 4800.0, distance((modelMatrix * vec4(iPos.xyz, 1.0)).xz, uEye.xz)); // 한두 점 크기가 될 만큼 먼 곳에서만 사라진다
        if (uKind == 2) {
          float r = 0.055 * sin(uTime * 0.9 + iPos.x);
          p = vec3(p.x * cos(r) - p.y * sin(r), p.x * sin(r) + p.y * cos(r) + 0.10 * sin(uTime * 1.1 + iPos.z), p.z);
        }
        vP = (modelMatrix * vec4(iPos.xyz + rot * p, 1.0)).xyz;
        vN = rot * n; vPart = aTone; vR = iVar.y; vU = aUV;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:ud+`
      uniform int uKind; uniform sampler2D uSigns;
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
#define bw59(v, a, b) (step(a, v) * step(v, b))
        vec2 sx = dFdx(vU), sy = dFdy(vU);
        vec4 sign = vec4(0.0);
        if (p == 40 || p == 41) { // 간판 글자: 멀어질수록 문턱을 낮춰 가는 획이 사라지지 않게
          sign = textureGrad(uSigns, vU, sx, sy);
          if (sign.a < mix(0.5, 0.22, smoothstep(1.0, 5.0, length(sx * vec2(2048.0, 1024.0)) + length(sy * vec2(2048.0, 1024.0))))) discard;
        }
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
        if (p == 20 || p == 42 || p == 44) { // 기와지붕: 골과 줄. 20 회색 42 현충사의 청록 44 독립기념관의 푸른 회색
          float f = fwidth(wide / 0.62), s0 = 1.0 - smoothstep(0.25, 0.7, f);
          a = (p == 42 ? vec3(0.075, 0.165, 0.170) : p == 44 ? vec3(0.135, 0.175, 0.205) : vec3(0.115, 0.122, 0.130)) * (0.75 + 0.5 * g.a) * mix(1.0, 0.55 + 0.75 * (0.5 + 0.5 * cos(wide / 0.62 * 6.2832)), s0);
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
        else if (p == 26 || p == 28 || p == 36 || p == 48 || p == 50 || p == 55 || p == 57) {
          // 유리벽(48 청록 50 파랑 57 온실) · 벽돌 · 크림색 벽 · 55 흰 회벽
          bool pane = p == 26 || p == 48 || p == 50 || p == 57;
          vec2 c2 = pane ? vec2(u.x / 2.6, u.y / 3.1) : vec2(u.x / 3.2, u.y / 3.4);
          vec2 f = abs(fract(c2) - 0.5), fw = fwidth(c2) + 0.01;
          float s0 = 1.0 - smoothstep(0.35, 0.9, max(fw.x, fw.y)), id = hash12(floor(c2) + floor(vR * 50.0 + 0.25));
          float w = pane ? (1.0 - smoothstep(0.45, 0.45 + fw.x, f.x)) * (1.0 - smoothstep(0.44, 0.44 + fw.y, f.y)) : (1.0 - smoothstep(0.17, 0.17 + fw.x, f.x)) * (1.0 - smoothstep(0.24, 0.24 + fw.y, f.y));
          if (p == 28) w = 0.0;
          w = mix(pane ? 0.8 : p == 28 ? 0.0 : 0.15, w, s0);
          a = p == 57 ? vec3(0.72) : pane ? vec3(0.40, 0.42, 0.44) : p == 55 ? vec3(0.80, 0.79, 0.75) * (0.9 + 0.14 * g.a) : p == 36 ? vec3(0.70, 0.66, 0.58) * (0.88 + 0.2 * g.a) : brick(u, vec2(0.5, 0.2), vec3(0.34, 0.12, 0.075), vec3(0.45, 0.19, 0.12), vec3(0.42, 0.37, 0.33)) * (0.85 + 0.3 * k.r);
          if (m.y < 0.6) {
            a = mix(a, (p == 48 ? vec3(0.040, 0.150, 0.140) : p == 50 ? vec3(0.018, 0.085, 0.205) : p == 57 ? vec3(0.30, 0.36, 0.34) : vec3(0.035, 0.075, 0.10)) * (0.8 + 0.5 * id), w); gloss = w * (p == 57 ? 0.6 : 1.0);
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
        else if (p == 40 || p == 41) { a = pow(sign.rgb, vec3(2.2)); bool ink = p == 41 && dot(a, vec3(0.33)) < 0.075 && a.r > a.b * 0.8; extra = (ink ? vec3(1.15, 1.0, 0.78) : (a + 0.02) * (p == 41 ? 1.5 : 0.7)) * uLamp; if (p == 41) a *= 1.0 - 0.75 * uLamp; } // 검은 글자는 밤에 뒤에서 빛이 난다
        else if (p == 43) a = vec3(0.64, 0.625, 0.585) * (0.90 + 0.16 * g.a) * (1.0 - 0.16 * ln(vL.y, 2.4, 0.03)); // 흰 화강석 기둥
        else if (p == 45) { // 백화점 외벽: 폭이 제각각인 베이지색 세로 판
          float f = fwidth(wide / 1.3), q = floor(wide / 1.3), s0 = 1.0 - smoothstep(0.3, 0.8, f);
          a = vec3(0.60, 0.545, 0.47) * mix(1.0, 0.84 + 0.30 * hash12(vec2(q, 3.0)), s0) * (1.0 - 0.35 * ln(wide, 1.3, 0.07)) * (1.0 - 0.10 * ln(vL.y, 5.4, 0.05)) * (0.94 + 0.12 * g.a);
          extra = a * vec3(1.5, 1.1, 0.65) * uLamp * (0.10 + 0.75 * exp(-max(vL.y - 4.0, 0.0) / 9.0));
        } else if (p == 46) a = vec3(0.060, 0.042, 0.034) * (0.7 + 0.6 * g.a) * (1.0 - 0.4 * ln(vL.y, 0.9, 0.14)); // 짙은 갈색 쇠
        else if (p == 47) { a = vec3(0.66, 0.675, 0.68) * (0.94 + 0.1 * g.a) * (1.0 - 0.30 * ln(vL.y, 1.15, 0.12)) * (1.0 - 0.2 * ln(wide, 5.2, 0.05)); gloss = 0.15; } // 가로줄 판
        else if (p == 49) { a = vec3(0.76, 0.77, 0.79) * (0.95 + 0.08 * g.a); extra = vec3(0.95, 0.34, 1.35) * uLamp * (0.55 + 0.45 * smoothstep(2.0, 22.0, vL.y)); gloss = 0.25; } // 한내다리: 밤에는 보랏빛
        else if (p == 51) { a = vec3(0.105, 0.108, 0.115) * (0.88 + 0.24 * g.a) * (1.0 - 0.4 * ln(wide, 0.6, 0.04)); gloss = 0.2; } // 짙은 회색 골판
        else if (p == 52) a = vec3(0.30, 0.095, 0.070) * (0.8 + 0.35 * g.a) * (1.0 - 0.3 * max(ln(vL.y, 1.2, 0.04), ln(wide, 1.8, 0.04))); // 붉은 화강석
        else if (p == 53) { a = vec3(0.13, 0.155, 0.145) * (0.85 + 0.3 * g.a); gloss = 0.15; } // 짙은 철골
        else if (p == 54) { a = vec3(0.60, 0.595, 0.56) * (0.80 + 0.32 * fract(vU.x * 0.0 + hash12(floor(vM.xy * 9.0) + 2.0))) * (0.95 + 0.08 * g.a); } // 각진 밝은 판
        else if (p == 56) { a = vec3(0.10, 0.085, 0.075) * (0.8 + 0.3 * g.a); extra = vec3(1.1, 0.72, 0.36) * uLamp * 0.10 * smoothstep(0.0, 6.0, vL.y); } // 그늘진 안쪽
        else if (p == 58) a = brick(u, vec2(0.6, 0.3), vec3(0.26, 0.25, 0.24), vec3(0.36, 0.345, 0.33), vec3(0.42, 0.40, 0.37)) * (0.88 + 0.24 * g.a); // 회색 벽돌
        else if (p == 59) { float q = fract(vL.y / 2.6); a = mix(vec3(0.60, 0.55, 0.47), vec3(0.47, 0.25, 0.21), step(0.72, q)) * (0.92 + 0.12 * g.a) * (1.0 - 0.25 * max(ln(vL.y, 0.65, 0.03), ln(wide, 0.65, 0.03))); float w = bw59(vL.y, 2.7, 4.3) * step(0.18, fract(wide / 3.7)) * step(abs(vM.y), 0.5); a = mix(a, vec3(0.05, 0.11, 0.11), w); gloss = w; extra = vec3(1.5, 1.2, 0.75) * w * uLamp * 0.4; } // 창 줄이 난 베이지와 분홍 줄 타일
        else if (p == 60) { a = vec3(0.045, 0.12, 0.27) * (0.9 + 0.2 * g.a) * (1.0 - 0.25 * ln(wide, 1.2, 0.04)); gloss = 0.2; } // 파란 금속판
        else if (p == 61) { // 고깃배 선체: 흰 몸에 뱃전을 따라 칠한 띠, 물에 잠기는 아래쪽, 흘러내린 녹
          float sheer = 1.10 + 0.036 * min(vL.z, 0.0) * min(vL.z, 0.0), e = sheer - vL.y, w = fwidth(vL.y) + 0.004;
          vec3 dye = vR < 0.45 ? vec3(0.030, 0.13, 0.36) : vR < 0.75 ? vec3(0.030, 0.26, 0.20) : vec3(0.42, 0.055, 0.035);
          a = vec3(0.70, 0.70, 0.67) * (0.88 + 0.16 * g.a);
          a = mix(a, dye, smoothstep(0.13 - w, 0.13 + w, e) * (1.0 - smoothstep(0.38 - w, 0.38 + w, e)));
          a = mix(a, vec3(0.30, 0.15, 0.07), smoothstep(0.62, 0.78, texture2D(uNoise, vec2(vL.z * 0.9, vL.y * 0.09) + vR).a) * smoothstep(0.2, 0.6, e) * 0.55);
          a = mix(a, vec3(0.24, 0.060, 0.042) * (0.7 + 0.6 * g.r), 1.0 - smoothstep(0.24 - w, 0.24 + w, vL.y));
          a *= mix(0.45, 1.0, smoothstep(0.02, 0.16, vL.y)); gloss = 0.22;
        } else if (p == 62) a = mix(vec3(0.16, 0.27, 0.24), vec3(0.30, 0.28, 0.24), k.r) * (0.75 + 0.45 * g.a) * (1.0 - 0.3 * ln(vL.x, 0.6, 0.02)); // 젖은 갑판
        else if (p == 63) { a = vec3(0.74, 0.20, 0.018) * (0.85 + 0.2 * g.a); a = mix(a, vec3(0.70), ln(vL.y - 0.05, 0.3, 0.02) * 0.5); }
        else if (p == 64) a = mix(vec3(0.46, 0.27, 0.17), vec3(0.05, 0.05, 0.06), step(0.35, N.y + N.z * 0.4)); // 얼굴과 모자
        else if (p == 65) { a = mix(vec3(0.030, 0.17, 0.12), vec3(0.09, 0.30, 0.22), texture2D(uNoise, vL.xz * 1.7 + vL.y * 2.0).a) * (0.55 + 0.9 * texture2D(uNoise, vL.zx * 0.9).r); } // 초록 그물
        else if (p == 38) { a = vec3(0.68, 0.69, 0.70); extra = vec3(0.55, 0.85, 1.35) * uLamp * 0.9; }
        else if (p == 39) { a = vec3(0.42, 0.42, 0.41) * (0.8 + 0.4 * k.a); extra = vec3(0.35, 0.50, 0.85) * uLamp * (0.25 + 0.75 * exp(-max(vL.y, 0.0) / 26.0)); }
        if (uKind == 10 && (p == 9 || p == 27)) { float t = length(vL.xy - vec2(0.0, 34.0)); a = vec3(0.66, 0.67, 0.69); extra = (0.5 + 0.5 * cos(6.2832 * (t / 30.0 - uTime * 0.12 + vec3(0.0, 0.33, 0.67)))) * uLamp * (p == 9 ? 2.2 : 0.5); }

        // 설산에서는 지붕과 턱마다 눈이 쌓인다
        a *= 1.0 - 0.18 * uWet;
        if ((uTheme == 3 || uWhite > 0.004) && p != 3 && p != 5 && p != 4 && uKind != 7) a = mix(a, vec3(0.82, 0.87, 0.95), (uTheme == 3 ? 1.0 : uWhite) * smoothstep(0.30, 0.55, N.y + (k.r - 0.5) * 0.25) * (p == 2 ? 0.96 : 0.8));

        float raw = dot(N, uLightDir);
        float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * (p == 5 ? 0.6 : 0.15), N);
        float ndl = max(raw, 0.0);
        vec3 light = uLightCol * ndl * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) + lampLight(vP, N) * 1.5;
        if (thin > 0.0) light += uLightCol * vec3(1.0, 0.9, 0.72) * 0.35 * sh * max(dot(-V, uLightDir) * 0.5 + 0.5, 0.0);
        vec3 c = a * light;
        if (gloss > 0.0) {
          vec3 R = reflect(-V, N);
          float fr = 0.05 + 0.75 * pow(1.0 - max(dot(N, V), 0.0), 3.0);
          c += glassView(R, vP, 1.0 - smoothstep(300.0, 700.0, length(cameraPosition - vP))) * nightFar(vP) * fr * gloss * 0.9;
        }
        c += extra;
        if (p == 3) c += vec3(2.4, 1.15, 0.33) * uLamp * lit;
        if (p == 4) c = mix(vec3(0.55, 0.52, 0.46) * light, vec3(5.5, 3.0, 1.05), uLamp);
        gl_FragColor = vec4(applyFog(c, vP), 1.0);
      }`}))}var xm=new J({transparent:!0,depthWrite:!1,blending:2,uniforms:{...Q,uPx:{value:800}},vertexShader:ud+`
    attribute float aI; uniform float uPx; varying float vI;
    void main() {
      vec4 mv = modelViewMatrix * vec4(position, 1.0);
      float d = -mv.z;
      gl_PointSize = clamp((6.0 + 9.0 * aI) * uPx / max(d, 1.0), 3.0, 110.0);
      float ph = position.x * 0.7 + position.z;
      vI = uLamp * (0.35 + 0.65 * aI) * (0.88 + 0.12 * sin(uTime * 1.3 + ph)) * mix(0.30, 1.0, smoothstep(60.0, 700.0, d)) * (1.0 - smoothstep(5000.0, 9000.0, d));
      if (uVeil > 0.01) vI *= 1.0 - uVeil * fogAmount((modelMatrix * vec4(position, 1.0)).xyz, cameraPosition); // 먼 불빛은 안개에 묻힌다
      gl_Position = projectionMatrix * mv;
    }`,fragmentShader:`
    varying float vI;
    void main() {
      float r = length(gl_PointCoord - 0.5) * 2.0;
      float a = exp(-r * r * 9.0) * 1.7 + exp(-r * r * 2.6) * 0.16;
      gl_FragColor = vec4(vec3(1.0, 0.55, 0.20) * a * vI * step(r, 1.0), 1.0);
    }`});function Sm(e,t){let n=e.length/4,r=new Float32Array(n*3),i=new Float32Array(n);for(let t=0;t<n;t++)r.set(e.subarray(t*4,t*4+3),t*3),i[t]=e[t*4+3];let a=new dr;a.setAttribute(`position`,new q(r,3)),a.setAttribute(`aI`,new q(i,1)),a.boundingSphere=t;let o=new mi(a,xm);return o.renderOrder=8,o}var Cm=class{jobs;radius;group=Tp(new un);version=0;kit={houses:[lm(),bm(0)],church:[um(),bm(1)],boats:[dm(),bm(2)],posts:[mm(),bm(3)],barns:[hm(),bm(4)],silos:[gm(),bm(5)],mills:[_m(),bm(6,.55,15)],turbines:[vm(),bm(7,.9,62)],bales:[ym(),bm(8)]};cells=new Map;born=null;constructor(e,t){this.jobs=e,this.radius=t}setPixelScale(e){xm.uniforms.uPx.value=e}lamps(e){for(let t of this.cells.values()){let n=t.data?.lamps;if(n)for(let r=0;r<n.length;r+=4)e.push(n[r]+t.x,n[r+1],n[r+2]+t.z,n[r+3])}}update(e){let t=Math.ceil(this.radius/xp),n=Math.floor(e.x/xp),r=Math.floor(e.z/xp);for(let e=-t;e<=t;e++)for(let i=-t;i<=t;i++){let t=n+i+`,`+(r+e);if(this.cells.has(t))continue;let a={x:(n+i)*xp,z:(r+e)*xp,near:[],tall:[],glow:null,data:null};this.cells.set(t,a),this.jobs.add({k:`village`,x:n+i,z:r+e},900+Math.hypot(i,e)*xp,e=>{e&&this.cells.get(t)===a&&this.fill(a,e)})}for(let[t,n]of this.cells){let r=Math.hypot(n.x+xp/2-e.x,n.z+xp/2-e.z);for(let e of n.near)e.visible=r<5530;n.glow&&(n.glow.visible=Q.uLamp.value>.01),r>this.radius*1.6&&this.drop(t,n)}}drop(e,t){for(let e of[...t.near,...t.tall,t.glow])e&&(this.group.remove(e),e.geometry.dispose());this.cells.delete(e),this.version++}clear(){for(let[e,t]of this.cells)this.drop(e,t)}fill(e,t){e.data=t,this.version++,this.born?.(e.x/xp,e.z/xp,t);let n=t=>{t.position.set(e.x,0,e.z),t.updateMatrixWorld(),this.group.add(t)};for(let r of Sp){if(!t[r].length)continue;let i=new zr(tm(this.kit[r][0],t[r],wm(t[r],6,r===`turbines`?100:32)),this.kit[r][1]);(r===`turbines`||r===`mills`?e.tall:e.near).push(i),n(i)}t.lamps.length&&(e.glow=Sm(t.lamps,wm(t.lamps,4,20)),n(e.glow))}};function wm(e,t,n){let r=[1/0,1/0,1/0],i=[-1/0,-1/0,-1/0];for(let n=0;n<e.length;n+=t)for(let t=0;t<3;t++)r[t]=Math.min(r[t],e[n+t]),i[t]=Math.max(i[t],e[n+t]);return new rr(new U((r[0]+i[0])/2,(r[1]+i[1])/2,(r[2]+i[2])/2),Math.hypot(i[0]-r[0],i[1]-r[1],i[2]-r[2])/2+n)}var Tm=class{pos=[];nor=[];tag=[];bend=[];index=[];put(e,t,n,r){let i=Math.hypot(...t)||1;return this.pos.push(...e),this.nor.push(t[0]/i,t[1]/i,t[2]/i),this.tag.push(n),this.bend.push(r),this.tag.length-1}sweep(e,t,n=8,r=0,i=0,a=0){let o=(t,o)=>{let s=e[Math.max(0,t-1)],c=e[Math.min(e.length-1,t+1)],[l,u,d,f,p=0]=e[t],m=Math.hypot(c[0]-s[0],c[1]-s[1])||1,h=(c[0]-s[0])/m,g=(c[1]-s[1])/m,_=(c[2]+c[3]-s[2]-s[3])/2/m;return Array.from({length:n},(e,s)=>{let c=s/n*Math.PI*2,m=Math.cos(c),v=Math.sin(c),y=1+a*Math.sin(c*5+t*2.3)*Math.cos(t*1.9+c*2);return this.put([r+i*t+m*d*y,l+g*v*f*y,u-h*v*f*y],[m*f,(g*v-_*h)*d,(-h*v-_*g)*d],o,p)})},s=[],c=-1;for(let r=0;r<e.length;r++){let e=typeof t==`number`?t:t(r);r&&e!==c&&(s=o(r-1,e));let i=o(r,e);if(r)for(let e=0;e<n;e++){let t=(e+1)%n;this.index.push(s[e],i[t],i[e],s[e],s[t],i[t])}s=i,c=e}return this}blob(e,t,n,r=7,i=0){let a=[];for(let o=0;o<=5;o++)a.push(Array.from({length:r},(a,s)=>{let c=s/r*Math.PI*2,l=(o/5-.5)*Math.PI,u=[Math.cos(c)*Math.cos(l),Math.sin(l),Math.sin(c)*Math.cos(l)];return this.put([e[0]+u[0]*t[0],e[1]+u[1]*t[1],e[2]+u[2]*t[2]],[u[0]/t[0],u[1]/t[1],u[2]/t[2]],n,i)}));for(let e=0;e<5;e++)for(let t=0;t<r;t++){let n=(t+1)%r;this.index.push(a[e][t],a[e+1][t],a[e+1][n],a[e][t],a[e+1][n],a[e][n])}return this}legs(e,t,n=6){for(let r of[-e,e])this.sweep(t,e=>e>=t.length-1?3:2,n,r,r*-.12/t.length);return this}pair(e,t,n,r,i,a=1,o=5){for(let s of[-1,1]){let c=[(t[0]-e[0])*s,t[1]-e[1],t[2]-e[2]],l=Math.hypot(...c),u=[0,c[2]/l,-c[1]/l],d=Math.hypot(...u)||1,f=[0,u[1]/d,u[2]/d],p=[(c[1]*f[2]-c[2]*f[1])/l,(c[2]*f[0]-c[0]*f[2])/l,(c[0]*f[1]-c[1]*f[0])/l],m=(e,t)=>Array.from({length:o},(n,r)=>{let c=r/o*Math.PI*2,l=Math.cos(c),u=Math.sin(c);return this.put([e[0]*s+f[0]*l*t[0]+p[0]*u*t[1],e[1]+f[1]*l*t[0]+p[1]*u*t[1],e[2]+f[2]*l*t[0]+p[2]*u*t[1]],[f[0]*l*t[1]+p[0]*u*t[0],f[1]*l*t[1]+p[1]*u*t[0],f[2]*l*t[1]+p[2]*u*t[0]],i,a)}),h=[e[0]*.45+t[0]*.55,e[1]*.45+t[1]*.55,e[2]*.45+t[2]*.55],g=i===1?[Math.max(n[0],r[0])*1.35,n[1]]:[(n[0]+r[0])/2,(n[1]+r[1])/2],_=[m(e,n),m(h,g),m(t,r)];for(let e=0;e<2;e++)for(let t=0;t<o;t++){let n=(t+1)%o;this.index.push(_[e][t],_[e+1][n],_[e+1][t],_[e][t],_[e][n],_[e+1][n])}}return this}done(){let e=new dr;return e.setAttribute(`position`,new q(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new q(new Float32Array(this.nor),3)),e.setAttribute(`aTone`,new q(new Float32Array(this.tag),1)),e.setAttribute(`aBend`,new q(new Float32Array(this.bend),1)),e.setIndex(this.index),e}},Em={sheep:[.76,.42,.95],cow:[1.16,.78,.98],horse:[1.22,.66,1.42],deer:[.93,.4,1.3],rabbit:[.2,.1,.35]},Dm={sheep:()=>new Tm().sweep([[.7,-.64,.05,.05],[.71,-.58,.21,.21],[.7,-.4,.31,.29],[.68,-.12,.35,.32],[.68,.18,.34,.32],[.72,.4,.27,.28],[.78,.54,.15,.18],[.8,.6,.04,.05]],0,12,0,0,.055).sweep([[.76,.38,.17,.2,0],[.86,.52,.15,.17,.5],[.97,.62,.135,.14,1],[1,.68,.07,.08,1]],0,8,0,0,.05).sweep([[1,.6,.07,.08,1],[.98,.68,.1,.11,1],[.91,.8,.075,.085,1],[.84,.9,.055,.058,1],[.82,.93,.015,.02,1]],1,7).pair([.08,1.01,.66],[.24,.97,.62],[.035,.018],[.012,.01],1).legs(.17,[[.56,.3,.09,.1],[.4,.31,.05,.055],[.24,.31,.036,.04],[.07,.31,.032,.036],[0,.33,.042,.05]]).legs(.17,[[.58,-.36,.11,.14],[.4,-.35,.06,.07],[.26,-.42,.036,.042],[.07,-.4,.032,.036],[0,-.38,.042,.05]]).done(),cow:()=>new Tm().sweep([[1.16,-1.13,.06,.08],[1.13,-1.06,.24,.26],[1.09,-.84,.34,.36],[1.03,-.44,.4,.42],[.99,0,.43,.45],[1.02,.4,.39,.43],[1.1,.7,.3,.38],[1.16,.92,.17,.26],[1.18,1,.05,.1]],0,12).sweep([[1.14,.62,.23,.34,0],[1.22,.92,.19,.29,.3],[1.34,1.16,.15,.21,.75],[1.42,1.32,.155,.18,1],[1.38,1.47,.15,.16,1],[1.27,1.66,.11,.125,1],[1.17,1.8,.115,.105,1],[1.12,1.87,.05,.05,1]],1,9).pair([.12,1.47,1.3],[.38,1.42,1.24],[.055,.025],[.02,.012],1).pair([.08,1.54,1.32],[.2,1.72,1.4],[.032,.032],[.008,.008],3).legs(.26,[[.98,.6,.15,.2],[.72,.63,.1,.12],[.5,.62,.068,.072],[.4,.62,.055,.058],[.12,.62,.05,.055],[.07,.63,.066,.075],[0,.65,.075,.09]]).legs(.26,[[1.02,-.8,.18,.27],[.76,-.76,.13,.17],[.58,-.88,.065,.085],[.44,-.88,.055,.062],[.12,-.82,.05,.055],[.07,-.81,.066,.075],[0,-.79,.075,.09]]).sweep([[1.34,-1.08,.03,.03],[1.1,-1.17,.022,.022],[.75,-1.17,.018,.018],[.66,-1.16,.05,.05],[.48,-1.15,.015,.015]],e=>e>2?3:2,5).blob([0,.62,-.52],[.14,.11,.18],1).done(),horse:()=>new Tm().sweep([[1.24,-.98,.06,.08],[1.24,-.9,.22,.24],[1.22,-.68,.3,.31],[1.16,-.28,.3,.31],[1.13,.1,.31,.34],[1.16,.42,.29,.35],[1.2,.68,.22,.29],[1.22,.84,.08,.14]],0,12).sweep([[1.2,.52,.19,.31,0],[1.42,.78,.145,.25,.35],[1.66,.95,.105,.18,.7],[1.86,1.06,.09,.135,.95],[1.93,1.17,.095,.125,1],[1.84,1.34,.085,.115,1],[1.7,1.5,.06,.075,1],[1.61,1.6,.062,.062,1],[1.58,1.64,.02,.02,1]],1,9).sweep([[1.5,.5,.02,.05,.05],[1.7,.68,.035,.09,.35],[1.9,.86,.035,.085,.7],[2.03,1.02,.03,.06,.95],[2.02,1.18,.02,.04,1]],3,5).pair([.05,2,1.07],[.07,2.17,1.1],[.03,.02],[.008,.008],1).legs(.17,[[1.06,.5,.11,.17],[.8,.53,.075,.095],[.58,.53,.052,.058],[.46,.53,.038,.042],[.14,.53,.035,.042],[.07,.55,.05,.06],[0,.58,.062,.078]]).legs(.17,[[1.12,-.7,.15,.25],[.84,-.66,.1,.14],[.64,-.8,.048,.068],[.48,-.8,.04,.048],[.14,-.73,.036,.043],[.07,-.71,.05,.06],[0,-.68,.062,.078]]).sweep([[1.42,-.92,.04,.04],[1.34,-1.06,.06,.06],[1,-1.14,.075,.08],[.62,-1.12,.05,.06],[.5,-1.1,.01,.01]],3,6).done(),deer:()=>new Tm().sweep([[.93,-.62,.04,.05],[.92,-.56,.14,.15],[.9,-.4,.185,.195],[.86,-.12,.185,.19],[.85,.14,.19,.21],[.88,.34,.165,.2],[.92,.48,.1,.14],[.94,.54,.03,.05]],0,11).sweep([[.9,.34,.11,.17,0],[1.05,.5,.085,.125,.35],[1.24,.62,.062,.088,.75],[1.38,.7,.066,.08,1],[1.38,.8,.07,.075,1],[1.3,.94,.045,.05,1],[1.25,1.02,.032,.032,1],[1.24,1.04,.01,.01,1]],1,8).pair([.05,1.42,.7],[.2,1.5,.66],[.038,.016],[.01,.008],1).pair([.04,1.44,.74],[.16,1.72,.6],[.016,.016],[.012,.012],3).pair([.16,1.72,.6],[.17,1.95,.7],[.012,.012],[.004,.004],3).pair([.07,1.52,.71],[.1,1.64,.86],[.011,.011],[.004,.004],3).pair([.14,1.67,.63],[.24,1.82,.52],[.01,.01],[.004,.004],3).legs(.105,[[.78,.3,.065,.1],[.6,.32,.042,.05],[.42,.32,.027,.03],[.32,.32,.022,.024],[.07,.32,.02,.022],[0,.34,.028,.036]]).legs(.105,[[.84,-.44,.09,.15],[.62,-.41,.056,.08],[.47,-.5,.026,.036],[.34,-.5,.022,.026],[.07,-.45,.02,.022],[0,-.43,.028,.036]]).blob([0,.95,-.64],[.04,.08,.035],1,5).done(),rabbit:()=>new Tm().sweep([[.12,-.22,.03,.03],[.14,-.19,.09,.09],[.165,-.1,.118,.135],[.16,.02,.105,.12],[.17,.11,.075,.09],[.2,.17,.045,.06],[.21,.2,.01,.01]],0,10).sweep([[.235,.09,.03,.03],[.25,.12,.062,.066],[.245,.18,.062,.064],[.22,.235,.04,.042],[.21,.262,.01,.012]],1,8).pair([.028,.3,.13],[.05,.46,.07],[.02,.01],[.008,.005],1,0).blob([0,.15,-.225],[.042,.042,.035],3,6).blob([.072,.11,-.09],[.052,.085,.1],0,9).blob([-.072,.11,-.09],[.052,.085,.1],0,9).blob([.075,.022,-.04],[.028,.022,.095],2,5).blob([-.075,.022,-.04],[.028,.022,.095],2,5).blob([.045,.05,.13],[.022,.055,.03],2,5).blob([-.045,.05,.13],[.022,.055,.03],2,5).done()},Om={sheep:[.095,1,.72,.018],cow:[.145,1.43,1.47,.028],horse:[.09,1.9,1.26,.026],deer:[.068,1.39,.84,.018],rabbit:[.056,.26,.195,.013]};function km(e,t){let n=wp.indexOf(e);return _d(new J({uniforms:{...Q,uGaze:{value:new At(...Om[e])}},vertexShader:`
      attribute vec4 iPos; attribute vec2 iVar; attribute float aTone, aBend;
      uniform float uTime; uniform vec3 uEye;
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec2 vK;
      void main() {
        vec3 p = position, n = normal;
        float seed = iVar.y;
        ${e===`cow`||e===`horse`||e===`deer`||e===`sheep`?`
        if (aBend > 0.0) {
          float q = sin(uTime * 0.22 + seed * 40.0);
          float a = (${Em[e][2].toFixed(2)} * smoothstep(-0.35, 0.25, q) + 0.05 * sin(uTime * 2.1 + seed * 9.0) * step(0.0, q)) * aBend; // 목을 따라 조금씩 휜다
          float c = cos(a), s = sin(a);
          vec2 d = p.yz - vec2(${Em[e][0].toFixed(2)}, ${Em[e][1].toFixed(2)});
          p.yz = vec2(${Em[e][0].toFixed(2)}, ${Em[e][1].toFixed(2)}) + vec2(c * d.x - s * d.y, s * d.x + c * d.y);
          n.yz = vec2(c * n.y - s * n.z, s * n.y + c * n.z);
        }`:`
        // 깡충깡충: 몇 번 뛰고 한참 쉰다
        float go = step(0.55, sin(uTime * 0.5 + seed * 40.0)), hop = abs(sin(uTime * 5.5 + seed * 7.0));
        p.y += hop * 0.22 * go; p.z += hop * 0.10 * go;`}
        float c = cos(iPos.w), s = sin(iPos.w);
        mat3 rot = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
        vL = position; vK = vec2(aTone, seed);
        vP = (modelMatrix * vec4(iPos.xyz + rot * p * iVar.x * ${e===`rabbit`?`2.1`:`1.3`} * (1.0 - smoothstep(${(t*.45).toFixed(1)}, ${t.toFixed(1)}, distance((modelMatrix * vec4(iPos.xyz, 1.0)).xyz, uEye))), 1.0)).xyz;
        vN = rot * n;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:ud+`
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec2 vK; uniform vec4 uGaze;
      void main() {
        const int K = ${n};
        vec3 N = normalize(vN);
        vec4 n = texture2D(uNoise, vL.zy / 2.6 + vL.x * 0.21 + vK.y * 7.0), f = texture2D(uNoise, vL.zy * 1.3 + vL.x);
        float s = vK.y, part = floor(vK.x + 0.5);
        vec3 a;
        // 털결: 몸을 따라 앞뒤로 누운 가는 결
        float hair = texture2D(uNoise, vec2(vL.z * 0.35 + vL.x * 0.2, vL.y * 2.6 + vL.x * 1.7)).a - 0.5, belly = smoothstep(0.1, -0.75, N.y);
        if (K == 0) { // 뭉친 양털
          vec4 w = texture2D(uNoise, vL.zy * 1.9 + vL.x * 1.3);
          float curl = f.a * 0.5 + w.a * 0.5;
          a = mix(vec3(0.42, 0.37, 0.29), vec3(0.76, 0.73, 0.65), smoothstep(0.25, 0.62, curl));
          if (part > 0.5) a = s < 0.6 ? vec3(0.045, 0.040, 0.038) : vec3(0.56, 0.50, 0.42);
          N = normalize(N + ((f.rgb - 0.5) * 1.3 + (w.rgb - 0.5) * 0.9) * step(part, 0.5));
        } else if (K == 1) {
          bool han = uTheme == 4 ? s < 0.8 : s < 0.3;
          if (han) a = mix(vec3(0.34, 0.150, 0.052), vec3(0.45, 0.225, 0.085), n.a) * (1.0 - 0.25 * smoothstep(0.55, 0.1, vL.y)); // 누런 한우
          else a = mix(vec3(0.72, 0.70, 0.66), vec3(0.030, 0.028, 0.028), smoothstep(0.50, 0.53, n.r + 0.05 * step(0.5, part) * step(part, 1.5))); // 얼룩소
          if (!han && part > 1.5 && vL.y < 0.55) a = vec3(0.70, 0.68, 0.64);
          a = mix(a, han ? vec3(0.50, 0.36, 0.27) : vec3(0.40, 0.27, 0.23), step(0.5, part) * step(part, 1.5) * smoothstep(1.70, 1.80, vL.z)); // 촉촉한 코
          if (vL.y < 0.75 && part == 1.0) a = vec3(0.52, 0.34, 0.28);
          if (part > 2.5) a = vL.y > 1.5 ? mix(vec3(0.42, 0.37, 0.29), vec3(0.08), smoothstep(1.62, 1.74, vL.y)) : han && vL.y > 0.3 ? vec3(0.16, 0.08, 0.04) : vec3(0.055, 0.048, 0.042);
        } else if (K == 2) {
          a = s < 0.45 ? vec3(0.25, 0.105, 0.045) : s < 0.75 ? vec3(0.10, 0.060, 0.038) : vec3(0.52, 0.48, 0.42);
          a *= 1.0 + 0.25 * (n.a - 0.5);
          if (part > 2.5) a *= vL.y < 0.2 ? 0.30 : 0.22 + 0.5 * f.a;
          if (part > 1.5 && part < 2.5) a *= mix(0.35, 1.0, smoothstep(0.25, 0.85, vL.y));
          if (part == 1.0) { a *= mix(1.0, 0.55, smoothstep(1.46, 1.60, vL.z)); if (fract(s * 7.0) < 0.5) a = mix(a, vec3(0.62, 0.58, 0.52), (1.0 - smoothstep(0.018, 0.034, abs(vL.x))) * smoothstep(1.18, 1.26, vL.z) * smoothstep(1.52, 1.40, vL.z)); } // 이마에서 코로 흰 줄
        } else if (K == 3) {
          a = mix(vec3(0.27, 0.140, 0.060), vec3(0.36, 0.205, 0.098), n.a);
          float spot = 1.0 - smoothstep(0.012, 0.026, length((fract(vec2(vL.z * 6.5 + floor(vL.y * 9.0) * 0.37, vL.y * 9.0)) - 0.5) / vec2(6.5, 9.0)));
          a = mix(a, vec3(0.66, 0.60, 0.50), max(spot * step(part, 0.5) * smoothstep(0.78, 0.86, vL.y) * 0.85, belly * step(part, 1.5) * 0.8)); // 등의 흰 점과 흰 배
          a = mix(a, vec3(0.70, 0.66, 0.60), step(part, 1.5) * smoothstep(-0.52, -0.58, vL.z)); // 흰 엉덩이
          a = mix(a, vec3(0.05), step(0.5, part) * step(part, 1.5) * smoothstep(0.99, 1.015, vL.z));
          if (part > 2.5) a = vL.y > 1.2 ? mix(vec3(0.17, 0.11, 0.07), vec3(0.46, 0.38, 0.28), smoothstep(1.6, 1.9, vL.y)) : vec3(0.05, 0.042, 0.036);
        } else {
          a = s < 0.4 ? vec3(0.27, 0.205, 0.140) : s < 0.7 ? vec3(0.70, 0.68, 0.64) : vec3(0.20, 0.17, 0.145);
          a *= 0.72 + 0.56 * f.a; a = mix(a, vec3(0.62, 0.57, 0.50), belly * 0.6);
          if (part == 1.0 && vL.y > 0.31) a = mix(a, vec3(0.50, 0.30, 0.26), smoothstep(0.2, 0.7, N.z) * 0.5); // 귀 안쪽
          if (part > 2.5) a = vec3(0.75);
        }
        if (K > 0) { a *= 1.0 + hair * (part < 1.5 ? 0.55 : 0.3); N = normalize(N + vec3(0.0, hair, hair * 0.4) * 0.35); }
        float eye = 1.0 - smoothstep(0.8, 1.0, length(vec3(abs(vL.x), vL.yz) - uGaze.xyz) / uGaze.w);
        a = mix(a, vec3(0.008), eye);
        a *= 0.72 + 0.40 * smoothstep(-0.9, 0.7, N.y);
        vec3 V = normalize(cameraPosition - vP);
        float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * 0.15, N);
        vec3 light = uLightCol * sh * (max(dot(N, uLightDir), 0.0) + 0.25 * pow(1.0 - max(dot(N, V), 0.0), 3.0)) + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) + lampLight(vP, N);
        vec3 c = a * light + uLightCol * sh * eye * pow(max(dot(reflect(-V, N), uLightDir), 0.0), 20.0); // 눈빛
        gl_FragColor = vec4(applyFog(c, vP), 1.0);
      }`}))}var Am=class{jobs;radius;group=Tp(new un);kit;cells=new Map;constructor(e,t){this.jobs=e,this.radius=t,this.kit=wp.map(e=>({h:e,geo:Dm[e](),mat:km(e,t-181.76)}))}update(e){let t=Math.ceil(this.radius/256),n=Math.floor(e.x/256),r=Math.floor(e.z/256);if(e.y<this.radius+250)for(let e=-t;e<=t;e++)for(let i=-t;i<=t;i++){let t=n+i+`,`+(r+e),a=Math.hypot(i,e)*256;if(a>this.radius||this.cells.has(t))continue;let o={x:(n+i)*256,z:(r+e)*256,m:[]};this.cells.set(t,o),this.jobs.add({k:`animals`,x:n+i,z:r+e},1200+a,e=>{if(this.cells.get(t)===o){for(let{h:t,geo:n,mat:r}of this.kit)if(e[t].length){let i=new zr(tm(n,e[t],wm(e[t],6,6)),r);i.position.set(o.x,0,o.z),i.updateMatrixWorld(),o.m.push(i),this.group.add(i)}}})}for(let[t,n]of this.cells){let r=Math.hypot(n.x+128-e.x,n.z+128-e.z);for(let t of n.m)t.visible=r<this.radius&&e.y<this.radius+250;r>this.radius*1.6&&this.drop(t,n.m)}}drop(e,t){for(let e of t)this.group.remove(e),e.geometry.dispose();this.cells.delete(e)}clear(){for(let[e,t]of this.cells)this.drop(e,t.m)}};function jm(e){let t=[],n=[],r=[],i=(e,i,a)=>{let o=e.length===4?[0,1,2,0,2,3]:[0,1,2];for(let s of o)t.push(e[s][0],e[s][1],e[s][2]),n.push(...i),r.push(a,e[s][3]??0)},a=-.5,o=.5;i([[a,0,o],[o,0,o],[o,1,o],[a,1,o]],[0,0,1],0),i([[o,0,a],[a,0,a],[a,1,a],[o,1,a]],[0,0,-1],0),i([[o,0,o],[o,0,a],[o,1,a],[o,1,o]],[1,0,0],0),i([[a,0,a],[a,0,o],[a,1,o],[a,1,a]],[-1,0,0],0),i([[o,1,o],[o,1,a],[o,1,0,1]],[1,0,0],0),i([[a,1,a],[a,1,o],[a,1,0,1]],[-1,0,0],0),i([[a,1,o],[o,1,o],[o,1,0,1],[a,1,0,1]],[0,1,1],1),i([[o,1,a],[a,1,a],[a,1,0,1],[o,1,0,1]],[0,1,-1],1);let s=.3;if(e)for(let[e,t]of[[-.34,-.08000000000000002],[.34-.26,.34]])i([[e,0,s],[t,0,s],[t,1,s],[e,1,s]],[0,0,1],2),i([[t,0,-.3],[e,0,-.3],[e,1,-.3],[t,1,-.3]],[0,0,-1],2),i([[t,0,s],[t,0,-.3],[t,1,-.3],[t,1,s]],[1,0,0],2),i([[e,0,-.3],[e,0,s],[e,1,s],[e,1,-.3]],[-1,0,0],2),i([[e,1,s],[t,1,s],[t,1,-.3],[e,1,-.3]],[0,1,0],2);let c=new dr;return c.setAttribute(`position`,new q(new Float32Array(t),3)),c.setAttribute(`normal`,new q(new Float32Array(n),3)),c.setAttribute(`aTag`,new q(new Float32Array(r),2)),c}var Mm=12,Nm=om(`digits`);function Pm(e,t){return _d(new J({side:2,uniforms:{...Q},vertexShader:`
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
        if (aTag.x == 0.0 && position.y < 0.01) p.y = -iC.y; // 비탈에서는 벽 아래를 축대로 잇는다
        if (st == 5.0 && aTag.x == 1.0) { p.xz *= 1.12; if (aTag.y < 0.5) p.y -= 0.25; }
        float c = cos(iA.w), s = sin(iA.w);
        mat3 rot = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
        vL = p; vM = aTag.x == 1.0 ? vec3(0.0, 1.0, 0.0) : normal; vS = vec3(w, h, d); vT = vec3(st, iC.x, aTag.x);
        // 없다가 나타나는 일이 없게 안개 속이나 한두 점 크기가 될 만큼 먼 곳에서만 사라진다
        float end = h > ${Mm.toFixed(1)} || w > 90.0 ? ${t.toFixed(1)} : ${e.toFixed(1)}, away = length(vec3((modelMatrix * vec4(iA.xyz, 1.0)).xz - uEye.xz, max(0.0, uEye.y - 200.0)));
        p *= 1.0 - smoothstep(end * 0.62, end, away);
        vP = (modelMatrix * vec4(iA.xyz + rot * p, 1.0)).xyz;
        vN = rot * n;
        gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      }`,fragmentShader:ud+`
      varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vM; varying vec3 vS; varying vec3 vT;
      float sq(float x, float a, float f) { return 1.0 - smoothstep(a, a + f, abs(x)); }
      uniform sampler2D uSigns;
      /** 아파트 옆벽의 동 번호: 간판 그림의 숫자 칸에서 읽는다. sx·sy = 숫자 한 칸을 1 로 본 화면 기울기 */
      float digit(vec2 p, int n, vec2 sx, vec2 sy) {
        if (p.y <= 0.0 || p.y >= 1.0) return 0.0;
        vec2 k = vec2(${((Nm[2]-Nm[0])/10).toFixed(6)}, ${(Nm[1]-Nm[3]).toFixed(6)});
        return textureGrad(uSigns, vec2(${Nm[0].toFixed(6)}, ${Nm[3].toFixed(6)}) + vec2(float(n) + clamp(p.x, 0.03, 0.97), p.y) * k, sx * k, sy * k).a;
      }
      /** 폭 w 의 줄이 이 점을 얼마나 덮나. 점보다 가는 줄은 덮은 만큼만 옅게 남아 반짝이지 않는다. d = 줄 가운데에서, p = 점 하나의 크기 */
      float bar(float d, float w, float p) { return clamp((w * 0.5 - abs(d)) / p + 0.5, 0.0, 1.0) * min(1.0, w * 1.3 / p); }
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
        vec3 along = cross(vec3(0.0, 1.0, 0.0), N) * (side ? -sign(vM.x) : sign(vM.z)), pane = vec3(0.0); // 벽을 따라 u 가 느는 쪽
        float dim = 1.0;
        bool roof = part == 1;
        float fh = st == 2 ? 2.4 : 2.9, bay = st == 2 ? 3.4 : st == 7 ? 3.0 : 2.6;
        // 창 칸. 멀어지면 평균 색으로 녹인다
        float fl = y / fh, bx = (u + len * 0.5) / max(len / max(floor(len / bay + 0.5), 1.0), 0.1);
        vec2 cell = vec2(floor(bx), floor(fl)), f = vec2(fract(bx), fract(fl)) - 0.5;
        float fx = fwidth(bx) + 0.01, fy = fwidth(fl) + 0.01;
        float seen = 1.0 - smoothstep(0.35, 0.9, max(fx, fy));
        float id = hash12(cell + floor(seed * 127.0 + 0.5) * 1.7 + (side ? 31.0 : 0.0) + (vM.z < 0.0 || vM.x < 0.0 ? 57.0 : 0.0));
        float win = 0.0;
        vec2 hs = vec2(0.0), hc = vec2(0.0); // 창의 반너비·반높이와 가운데(칸을 1 로 본 값). 0 이면 속까지 그리지 않는다
        if (roof) {
          a = st == 5 ? (r1 < 0.30 ? vec3(0.075, 0.20, 0.42) : r1 < 0.55 ? vec3(0.11, 0.115, 0.125) : r1 < 0.78 ? vec3(0.32, 0.105, 0.065) : vec3(0.10, 0.26, 0.19)) * (0.8 + 0.35 * (0.5 + 0.5 * cos(vL.x * 9.0)) * (1.0 - smoothstep(60.0, 200.0, dist)))
            : st == 4 ? (r1 < 0.36 ? vec3(0.07, 0.22, 0.46) : r1 < 0.78 ? vec3(0.46, 0.47, 0.47) : vec3(0.20, 0.32, 0.29)) * (0.86 + 0.14 * cos(vL.x * 2.2) * (1.0 - smoothstep(150.0, 500.0, dist)))
            : st == 6 ? vec3(0.62, 0.65, 0.65)
            : r2 < 0.42 ? vec3(0.085, 0.235, 0.115) : vec3(0.30, 0.295, 0.28); // 옥상 방수칠 초록
          a *= 0.82 + 0.36 * texture2D(uNoise, vL.xz / 23.0 + seed).a;
          if (st == 4 && H > 30.0) { // 큰 디스플레이 공장: 파란 지붕을 흰 테두리와 설비 통로가 나눈다
            float rim = min(vS.x * 0.5 - abs(vL.x), vS.z * 0.5 - abs(vL.z)), way = min(abs(vL.x), abs(vL.z - vS.z * 0.22));
            a = mix(vec3(0.045, 0.105, 0.40) * (0.85 + 0.25 * g.a) * (1.0 - 0.12 * step(0.9, fract(vL.x / 6.0))), vec3(0.62, 0.63, 0.63) * (0.8 + 0.3 * step(0.4, fract((vL.x + vL.z) / 7.0))), max(step(rim, 9.0), step(way, 5.0)));
          }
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
        } else if (part == 2) {
          // 승강기 탑: 아파트는 벽과 같은 칠, 이음매와 철문, 윗면은 시멘트
          a = st == 2 ? (r1 < 0.45 ? vec3(0.66, 0.63, 0.57) : r1 < 0.75 ? vec3(0.60, 0.59, 0.585) : vec3(0.69, 0.66, 0.62)) * 0.94 : vec3(0.50, 0.49, 0.46);
          float yy = vL.y - H, top = st == 2 ? 4.2 : 3.0, pu = fwidth(u) + 0.004, py = fwidth(yy) + 0.004, du = side ? 9.0 : abs(vL.x) - 0.21 * vS.x;
          if (vM.y > 0.5) a = vec3(0.40, 0.395, 0.375) * (0.8 + 0.4 * texture2D(uNoise, vL.xz / 9.0 + seed).a);
          else {
            a *= 1.0 - 0.30 * bar(yy - top * 0.52, 0.05, py);
            a = mix(a, a * 0.55, bar(yy - top + 0.16, 0.10, py)); // 난간 밑 그늘
            float door = sq(du, 0.5, pu) * step(yy, 2.05);
            a = mix(a, vec3(0.21, 0.225, 0.235) * (1.0 - 0.35 * step(0.5, fract(yy * 7.0)) * (1.0 - smoothstep(0.03, 0.09, py))), door);
            a *= mix(0.70, 1.0, smoothstep(0.0, 0.7, yy));
          }
        }
        else if (st == 2) {
          // 아파트: 층마다 이어진 발코니 창, 색 띠를 두른 옆벽
          vec3 base = r1 < 0.45 ? vec3(0.66, 0.63, 0.57) : r1 < 0.75 ? vec3(0.60, 0.59, 0.585) : vec3(0.69, 0.66, 0.62);
          vec3 band = r2 < 0.3 ? vec3(0.40, 0.22, 0.13) : r2 < 0.55 ? vec3(0.17, 0.25, 0.36) : r2 < 0.8 ? vec3(0.32, 0.30, 0.28) : vec3(0.20, 0.33, 0.25);
          a = mix(base, band, max(step(y, 7.2) * 0.75, step(H - 5.0, y) * 0.55));
          bool tra = distance(vP.xz, vec2(12.0, -5.0)) < 105.0; // 탕정 트라팰리스: 상아색 벽, 청록 유리 줄, 노란 칸, 갈색 돌 아랫단
          if (tra) {
            a = vec3(0.68, 0.64, 0.55);
            float col = floor(cell.x), h3 = hash12(vec2(col, seed * 31.0));
            a = mix(a, vec3(0.055, 0.17, 0.18), step(h3, 0.22) * 0.85);
            a = mix(a, vec3(0.62, 0.47, 0.17), step(0.80, h3) * step(hash12(vec2(col, floor(cell.y / 5.0)) + seed * 9.0), 0.5) * 0.7);
            a = mix(a, vec3(0.20, 0.125, 0.085), step(y, 11.0));
          }
          a *= 0.95 + 0.09 * g.a;
          if (side && vS.x > vS.z * 1.35) {
            a = mix(a, band, sq(u, len * 0.13, 0.1) * 0.85);
            a *= 1.0 - 0.16 * sq(f.y - 0.46, 0.02, fy) * seen; // 층 이음
            a *= 1.0 - 0.08 * smoothstep(0.5, 0.8, texture2D(uNoise, vec2(u / 4.0 + seed, y / 70.0)).r); // 빗물 자국
            win = 0.0;
            float s = min(len * 0.27, 4.0); vec2 q = vec2(u * (vM.x > 0.0 ? -1.0 : 1.0) + s * 1.5, y - (H - 5.2 - s * 1.45)) / vec2(s, s * 1.45), sx = dFdx(q), sy = dFdy(q);
            int no = 101 + int(seed * 126.0) % 24, k = int(floor(q.x));
            if (k >= 0 && k < 3 && dist < 1400.0) a = mix(a, vec3(0.90), digit(vec2(fract(q.x), q.y), k == 0 ? no / 100 : k == 1 ? (no / 10) % 10 : no % 10, sx, sy) * 0.94);
          } else {
            float stair = step(fract(cell.x / 4.0 + 0.1), 0.24);
            hs = stair > 0.5 ? vec2(0.16, 0.20) : vec2(0.44, 0.31); hc = vec2(0.0, stair > 0.5 ? 0.0 : -0.02);
            win = sq(f.x, hs.x, fx) * sq(f.y - hc.y, hs.y, fy);
            a = mix(a, a * 0.72, sq(f.y - 0.44, 0.03, fy) * seen);
          }
        } else if (st == 0 || st == 1) {
          vec3 frame = r1 < 0.4 ? vec3(0.50, 0.50, 0.49) : r1 < 0.7 ? vec3(0.20, 0.21, 0.23) : vec3(0.58, 0.52, 0.44);
          a = frame * (0.88 + 0.22 * g.a);
          hs = st == 0 ? vec2(0.455, 0.45) : r2 < 0.5 ? vec2(0.46, 0.27) : vec2(0.31, 0.36);
          win = sq(f.x, hs.x, fx) * sq(f.y, hs.y, fy);
        } else if (st == 3 || st == 7) {
          vec3 c = st == 7 ? (r1 < 0.5 ? vec3(0.62, 0.56, 0.47) : vec3(0.44, 0.215, 0.14)) : r1 < 0.25 ? vec3(0.42, 0.20, 0.13) : r1 < 0.5 ? vec3(0.60, 0.57, 0.52) : r1 < 0.75 ? vec3(0.44, 0.44, 0.45) : vec3(0.55, 0.47, 0.37);
          a = c * (0.85 + 0.28 * g.a);
          hs = vec2(0.34, 0.27);
          win = sq(f.x, hs.x, fx) * sq(f.y, hs.y, fy);
          if (st == 3 && y < 3.6 && !side) {
            // 1층 가게와 간판
            win = sq(f.x, 0.46, fx) * step(y, 2.5);
            hs = vec2(0.46, 0.431); hc = vec2(0.0, -0.069);
            if (y > 2.5) hs = vec2(0.0);
            float k = hash12(vec2(floor(bx * 0.5), seed * 91.0));
            vec3 sign = k < 0.25 ? vec3(0.62, 0.06, 0.05) : k < 0.45 ? vec3(0.04, 0.16, 0.50) : k < 0.6 ? vec3(0.62, 0.46, 0.05) : k < 0.8 ? vec3(0.05, 0.32, 0.16) : vec3(0.72);
            float on = step(2.6, y);
            a = mix(a, sign, on); glow += sign * on * uLamp * 2.4;
          }
        } else if (st == 4) {
          bool fab = H > 30.0;
          a = fab ? vec3(0.66, 0.68, 0.70) : r2 < 0.5 ? vec3(0.55, 0.56, 0.56) : r2 < 0.75 ? vec3(0.42, 0.50, 0.58) : vec3(0.58, 0.54, 0.46);
          a *= (0.88 + 0.2 * g.a) * (1.0 - 0.10 * (0.5 + 0.5 * cos(u * 5.0)) * (1.0 - smoothstep(80.0, 260.0, dist)));
          if (fab) { // 큰 디스플레이 공장: 흰 판을 두른 벽, 가운데와 모서리의 어두운 유리
            float px = fwidth(u) + 0.01, py = fwidth(y) + 0.01, soft = 1.0 - smoothstep(0.6, 2.0, max(px, py));
            a *= 1.0 - 0.22 * max(1.0 - smoothstep(0.10, 0.10 + px, abs(fract(u / 9.0) - 0.5) * 9.0), 1.0 - smoothstep(0.10, 0.10 + py, abs(fract(y / 6.4) - 0.5) * 6.4)) * soft;
            float pane = max(sq(u, len * 0.10, px) * step(6.0, y) * step(y, H * 0.82), sq(abs(u) - len * 0.42, 4.0, px) * step(y, H * 0.9) * step(4.0, y));
            float bar = max(1.0 - smoothstep(0.09, 0.09 + px, abs(fract(u / 3.0) - 0.5) * 3.0), 1.0 - smoothstep(0.09, 0.09 + py, abs(fract(y / 3.2) - 0.5) * 3.2)) * soft;
            a = mix(a, mix(vec3(0.030, 0.055, 0.070), vec3(0.30, 0.32, 0.34), bar * 0.7), pane);
            glow += vec3(1.0, 1.05, 1.0) * pane * (1.0 - bar) * uLamp * 0.28 * step(0.45, hash12(floor(vec2(u / 3.0, y / 3.2)) + seed * 40.0));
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
          hs = vec2(0.26, 0.19); hc = vec2(0.0, 0.0345);
          float px = fwidth(u) + 0.01, fine = 1.0 - smoothstep(0.05, 0.18, px);
          if (r2 >= 0.35 && r2 < 0.8) { float row = floor(y / 0.22); vec2 b = abs(fract(vec2(u / 0.55 + 0.5 * mod(row, 2.0), y / 0.22)) - 0.5); a *= 1.0 - 0.30 * max(smoothstep(0.42, 0.48, b.x), smoothstep(0.36, 0.46, b.y)) * fine; }
          a = mix(a, a * 0.62, 1.0 - smoothstep(0.35, 0.45, y)); // 밑단
          if (!side && vM.z > 0.0) { float d = sq(u - len * 0.18, 0.55, px); a = mix(a, vec3(0.22, 0.12, 0.07), d * step(y, 2.15)); win *= 1.0 - d; }
        }
        if (!roof && part == 0) {
          float w = mix(st == 4 || st == 5 ? win : 0.42 * step(0.001, win + (side && st == 2 ? 0.0 : 0.3)), win, seen);
          if (side && st == 2 && vS.x > vS.z * 1.35) w = 0.0;
          vec3 glass = st == 0 ? mix(vec3(0.03, 0.075, 0.105), vec3(0.05, 0.10, 0.12), r1) : mix(vec3(0.045, 0.06, 0.07), vec3(0.17, 0.18, 0.175), id * id);
          float pu = fwidth(u) + 0.004, py = fwidth(y) + 0.004;
          // 벽의 잔무늬와 빗물 자국(공장은 따로 그렸다)
          if (st != 4) {
            a *= 1.0 + (texture2D(uNoise, vec2(u, y) / 2.7 + seed * 3.0).a - 0.5) * 0.16;
            a *= 1.0 - 0.10 * smoothstep(0.50, 0.78, texture2D(uNoise, vec2(u / 3.1 + seed * 7.0, y / 46.0)).r) * smoothstep(0.0, H * 0.6, y);
            if (st != 5) { a = mix(a, a * 0.62, bar(y - H + 0.42, 0.10, py)); a = mix(a, a * 1.12, step(H - 0.36, y)); } // 난간 마감
          }
          gloss = w * (st == 0 ? 1.0 : 0.75);
          if (hs.x > 0.0 && w > 0.01) {
            // 창은 벽보다 들어가 있다. 보는 쪽으로 유리를 밀어 문설주가 드러나게 하고, 틀·커튼·그늘을 그린다
            float bw = len / max(floor(len / bay + 0.5), 1.0), deep = st == 0 ? 0.07 : 0.20, face = max(dot(N, V), 0.24);
            vec2 h = hs * vec2(bw, fh), q = (f - hc) * vec2(bw, fh), view = vec2(dot(V, along), V.y) / face, g2 = q - view * deep, e = h - abs(g2);
            float gl = mix(1.0, clamp(e.x / pu + 0.5, 0.0, 1.0) * clamp(e.y / py + 0.5, 0.0, 1.0), seen);
            float pid = hash12(cell * 1.31 + step(0.0, g2.x) * 17.0 + floor(seed * 91.0));
            // 틀: 둘레와 가운데 창살, 아파트 큰 창에는 아래 난간 살
            float fw = st == 0 ? 0.05 : 0.075, rim = max(bar(e.x - fw * 0.5, fw, pu), bar(e.y - fw * 0.5, fw, py));
            if (st != 0) rim = max(rim, bar(g2.x, fw * 0.9, pu));
            if (st == 2 && h.x > 0.9) rim = max(rim, bar(g2.y + h.y - 0.62, 0.05, py));
            rim *= seen;
            vec3 frame = st == 2 || st == 5 ? vec3(0.50, 0.51, 0.51) : r1 < 0.5 ? vec3(0.10, 0.105, 0.11) : vec3(0.36, 0.365, 0.37);
            // 커튼은 유리에서 한 뼘 더 안쪽
            float shut = st == 0 ? 0.0 : fract(id * 17.3), inx = q.x - view.x * (deep + 0.30);
            float cur = step(0.40, shut) * smoothstep(-0.03, 0.03 + pu, abs(inx) - h.x * (1.0 - fract(id * 41.7) * 0.95)) * seen;
            vec3 cloth = mix(vec3(0.36, 0.34, 0.30), vec3(0.24, 0.27, 0.29), step(0.5, fract(id * 7.9))) * (0.88 + 0.12 * cos(inx * 38.0) * (1.0 - smoothstep(0.02, 0.07, pu)));
            glass = mix(glass, cloth * 0.72, cur * 0.8);
            // 해가 만든 창턱 그늘
            float nl = dot(N, uLightDir);
            if (nl > 0.0) {
              vec2 s = vec2(dot(uLightDir, along), uLightDir.y) * deep / max(nl, 0.2), r = vec2(h.x - g2.x * sign(s.x), h.y - g2.y);
              dim = 1.0 - 0.75 * seen * w * max(1.0 - smoothstep(-py, py, r.y - s.y), 1.0 - smoothstep(-pu, pu, r.x - abs(s.x)));
            }
            vec3 jamb = a * (g2.y < -h.y ? 0.95 : g2.y > h.y ? 0.42 : 0.62);
            a = mix(a, a * 0.80, seen * bar(q.y + h.y + 0.05, 0.08, py)); // 창턱 밑
            glass = mix(jamb, mix(glass, frame, rim), gl);
            gloss *= gl * (1.0 - rim);
            // 유리마다 아주 조금씩 기울어 비친 모습이 어긋난다
            pane = (along * (pid - 0.5) * 0.05 + vec3(0.0, 1.0, 0.0) * (fract(pid * 57.0) - 0.5) * 0.045) * seen;
            a = mix(a, glass, w);
            w *= gl * (1.0 - 0.7 * rim) * (1.0 + 0.12 * cur); // 커튼 친 집은 불빛이 고르게 번진다
          } else a = mix(a, glass, w);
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
        if (part == 0 && y < 0.5) { // 축대: 쌓은 돌과 콘크리트
          float px = fwidth(u) + 0.01, py = fwidth(y) + 0.01, row = floor(y / 0.8), soft = 1.0 - smoothstep(0.3, 0.9, max(px, py));
          vec3 wall = vec3(0.40, 0.39, 0.365) * (0.70 + 0.5 * g.a) * (0.9 + 0.2 * hash12(vec2(floor(u / 1.4 + 0.5 * mod(row, 2.0)), row)) * soft);
          wall *= 1.0 - 0.35 * soft * max(1.0 - smoothstep(0.05, 0.05 + py, abs(fract(y / 0.8) - 0.5) * 0.8), 1.0 - smoothstep(0.05, 0.05 + px, abs(fract(u / 1.4 + 0.5 * mod(row, 2.0)) - 0.5) * 1.4));
          a = wall; glow = vec3(0.0); gloss = 0.0;
        }
        float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * 0.3, N);
        a = mix(a, vec3(0.80, 0.85, 0.93), uWhite * 0.93 * smoothstep(0.5, 0.8, N.y)) * (1.0 - 0.18 * uWet);
        vec3 light = uLightCol * max(dot(N, uLightDir), 0.0) * sh * dim + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) + lampLight(vP, N) * 1.4;
        vec3 c = a * light + glow;
        if (gloss > 0.0) {
          vec3 R = reflect(-V, normalize(N + pane));
          float fr = 0.10 + 0.75 * pow(1.0 - max(dot(N, V), 0.0), 3.0);
          c += glassView(R, vP, seen) * nightFar(vP) * fr * gloss + uLightCol * sh * gloss * 0.35 * pow(max(dot(R, uLightDir), 0.0), 60.0);
        }
        gl_FragColor = vec4(applyFog(c, vP), 1.0);
      }`}))}function Fm(e,t){let n=new va;for(let t of Object.keys(e.attributes))n.setAttribute(t,e.attributes[t]);let r=new Fa(t,10);n.setAttribute(`iA`,new hr(r,4,0)),n.setAttribute(`iB`,new hr(r,4,4)),n.setAttribute(`iC`,new hr(r,2,8)),n.instanceCount=t.length/10;let i=0;for(let e=0;e<t.length;e+=10)i=Math.max(i,t[e+5],t[e+4]);return n.boundingSphere=wm(t,10,i+30),n}var Im=class{jobs;far;near;group=Tp(new un);version=0;geo=[jm(!1),jm(!0)];mat;cells=new Map;active=!1;constructor(e,t,n){this.jobs=e,this.far=t,this.near=n,this.mat=Pm(n-Cp*.72,t-Cp*.72)}lamps(e){for(let t of this.cells.values())if(t.lamps)for(let n=0;n<t.lamps.length;n+=4)e.push(t.lamps[n]+t.x,t.lamps[n+1],t.lamps[n+2]+t.z,t.lamps[n+3])}update(e){if(!this.active)return;let t=Math.ceil(this.far/Cp),n=Math.floor(e.x/Cp),r=Math.floor(e.z/Cp);for(let e=-t;e<=t;e++)for(let i=-t;i<=t;i++){let t=n+i+`,`+(r+e),a=Math.hypot(i,e)*Cp;if(a>this.far||this.cells.has(t))continue;let o={x:(n+i)*Cp,z:(r+e)*Cp,tall:null,low:null,glow:null,lamps:null};this.cells.set(t,o),this.jobs.add({k:`city`,x:n+i,z:r+e},500+a,e=>{e&&this.cells.get(t)===o&&this.fill(o,e)})}for(let[t,n]of this.cells){let r=Math.hypot(n.x+Cp/2-e.x,n.z+Cp/2-e.z,Math.max(0,e.y-200));n.low&&(n.low.visible=r<this.near),n.glow&&(n.glow.visible=Q.uLamp.value>.01&&r<9737.28),r>this.far*1.35&&this.drop(t,n)}}drop(e,t){for(let e of[t.tall,t.low,t.glow])e&&(this.group.remove(e),e.geometry.dispose());this.cells.delete(e),this.version++}clear(){for(let[e,t]of this.cells)this.drop(e,t)}fill(e,t){let n=[],r=[];for(let e=0;e<t.boxes.length;e+=10)(t.boxes[e+5]>Mm||t.boxes[e+4]>90?n:r).push(...t.boxes.subarray(e,e+10));let i=t=>{t.position.set(e.x,0,e.z),t.updateMatrixWorld(),this.group.add(t)};n.length&&i(e.tall=new zr(Fm(this.geo[1],new Float32Array(n)),this.mat)),r.length&&i(e.low=new zr(Fm(this.geo[0],new Float32Array(r)),this.mat)),t.lamps.length&&(e.lamps=t.lamps,i(e.glow=Sm(t.lamps,wm(t.lamps,4,20)))),this.version++}},Lm=class{seed;workers=[];wait=new Map;queue=[];next=1;constructor(e,t){this.seed=e;let n=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||4)-2));for(let r=0;r<n;r++){let n=new Worker(new URL(new URL(`worker-Bo_v6vZ7.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),r={w:n,busy:0};n.postMessage({k:`seed`,seed:e,theme:t}),n.onmessage=e=>{r.busy--;let t=this.wait.get(e.data.id);this.wait.delete(e.data.id),t?.(e.data.d),this.pump()},this.workers.push(r)}}place(e){let t={...e,way:new Int32Array,sig:new Int16Array,roads:{seg:new Float32Array,dot:new Float32Array,zebra:new Float32Array}};for(let e of this.workers)e.w.postMessage({k:`place`,place:t})}reset(e){this.queue=[],this.wait.clear();for(let t of this.workers)t.w.postMessage({k:`seed`,seed:this.seed,theme:e})}get pending(){return this.wait.size}add(e,t,n){let r=this.next++;this.wait.set(r,n),this.queue.push({job:{...e,id:r},pri:t})}pump(){if(this.queue.length){this.queue.sort((e,t)=>e.pri-t.pri);for(let e of this.workers)for(;e.busy<2&&this.queue.length;)e.busy++,e.w.postMessage(this.queue.shift().job)}}},Rm=class{size;span;rt;scene=new vn;geo=new dr;mat;cx=NaN;cz=NaN;version=-1;constructor(e,t){this.size=e,this.span=t,this.rt=new Mt(e,e,{type:g,depthBuffer:!1,minFilter:o,magFilter:o}),Q.uLampTex.value=this.rt.texture,this.mat=new J({blending:2,premultipliedAlpha:!0,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uBox:Q.uLampBox,uPt:{value:76*e/t}},vertexShader:`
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
        }`});let n=new mi(this.geo,this.mat);n.frustumCulled=!1,this.scene.add(n)}update(e,t,n,r,i){if(Q.uLamp.value<.01)return;let a=Math.round(n.x/192)*192,o=Math.round(n.z/192)*192;if(a!==this.cx||o!==this.cz||r!==this.version){if(r!==this.version){let e=i();this.geo.setAttribute(`aLamp`,new q(e,4)),this.geo.setAttribute(`position`,new q(new Float32Array(e.length/4*3),3)),this.geo.setDrawRange(0,e.length/4)}this.cx=a,this.cz=o,this.version=r,Q.uLampBox.value.set(a,o,1/this.span),Q.uLampTex.value=null,e.setRenderTarget(this.rt),e.clear(),this.geo.drawRange.count>0&&e.render(this.scene,t),Q.uLampTex.value=this.rt.texture}}get resolution(){return this.size}},zm=-20480,Bm=-11072,Vm=1024,Hm=14;function Um(e){let[,t,n,r]=new Int32Array(e,0,4),i=new Int16Array(e,16,t),a=new Uint16Array(e,16+t*2,n*3+r*4),o=[];for(let e=0;e<t;){let t=i[e]/100,n=i[e+1],r=i[e+2],a=i[e+3]*16,s=i[e+4]*16,c=0;e+=5;for(let l=0;l<r;l++,e+=2){let r=a,u=s;if(a+=i[e],s+=i[e+1],!l)continue;let d=Math.hypot(a-r,s-u)/16;d<.01||(o.push(r/16,u/16,a/16,s/16,t,n,c),c+=d)}}let s=new Float32Array(n*3),c=new Float32Array(r*4);for(let e=0;e<n;e++)s.set([a[e*3]/1.5+zm,a[e*3+1]/1.5+Bm,a[e*3+2]/100],e*3);for(let e=0,t=n*3;e<r;e++,t+=4)c.set([a[t]/1.5+zm,a[t+1]/1.5+Bm,(a[t+2]<<16>>16)/1e3,a[t+3]/100],e*4);return{seg:new Float32Array(o),dot:s,zebra:c}}var Wm=class{scene=new vn;cam=new fa;cells=[];box={value:new U};levels;constructor(e,t){this.levels=[[1180,`uRoadA`,`uRoadABox`],[4900,`uRoadB`,`uRoadBBox`]].map(([n,r,i],a)=>({rt:new Mt(a?t:e,a?t:e,{type:g,depthBuffer:!1,minFilter:o,magFilter:o}),span:n,tex:r,box:i,x:NaN,z:NaN}))}get ready(){return this.cells.length>0}build(e){let t=new q(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0]),3),n=(e,t,n)=>new J({uniforms:{uBox:this.box},depthTest:!1,depthWrite:!1,transparent:!0,side:2,...e?{blending:5,blendEquation:e,blendSrc:201,blendDst:201}:{blending:0},vertexShader:`uniform vec3 uBox; varying vec2 vQ;
`+t,fragmentShader:`varying vec2 vQ;
`+n}),r=new zr(new dr().setAttribute(`position`,t),n(0,`void main() { gl_Position = vec4(position.x, position.y * 2.0 - 1.0, 0.0, 1.0); }`,`void main() { gl_FragColor = vec4(99.0); }`));r.frustumCulled=!1,this.scene.add(r);let i=n(103,`
      attribute vec4 iA; attribute vec3 iB; varying vec4 vS; varying vec3 vK;
      void main() {
        vec2 a = iA.xy - uBox.xy, b = iA.zw - uBox.xy, d = normalize(b - a), n = vec2(-d.y, d.x);
        float e = iB.x + ${Hm.toFixed(1)};
        vQ = mix(a - d * e, b + d * e, position.y) + n * position.x * e;
        vS = vec4(a, b); vK = iB;
        gl_Position = vec4(vQ * uBox.z * 2.0, 0.0, 1.0);
      }`,`
      varying vec4 vS; varying vec3 vK;
      void main() {
        vec2 p = vQ - vS.xy, d = vS.zw - vS.xy;
        float l = length(d), f = dot(p, d) / l, h = clamp(f / l, 0.0, 1.0), r = length(p - d * h);
        if (r > vK.x + ${Hm.toFixed(1)}) discard;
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
      void main() { vec2 q = abs(vQ) - vec2(1.5, vR - 0.4); gl_FragColor = vec4(99.0, 99.0, max(q.x, q.y), 99.0); }`),s=new Map,c=(e,t,n,r)=>{let i=Math.floor(e/Vm),a=Math.floor(t/Vm),o=i+`,`+a,c=s.get(o);c||s.set(o,c={x:(i+.5)*Vm,z:(a+.5)*Vm,l:[[],[],[]]});for(let e=0;e<r.length;e++)c.l[n].push(r[e])};for(let t=0;t<e.seg.length;t+=7)c((e.seg[t]+e.seg[t+2])/2,(e.seg[t+1]+e.seg[t+3])/2,0,e.seg.subarray(t,t+7));for(let t=0;t<e.dot.length;t+=3)c(e.dot[t],e.dot[t+1],1,e.dot.subarray(t,t+3));for(let t=0;t<e.zebra.length;t+=4)c(e.zebra[t],e.zebra[t+1],2,e.zebra.subarray(t,t+4));let l=(e,n,r,i)=>{let a=new va,o=n.reduce((e,t)=>e+t),s=e.length/o;a.setAttribute(`position`,t);let c=0;n.forEach((t,n)=>{let r=new Float32Array(s*t);for(let n=0;n<s;n++)for(let i=0;i<t;i++)r[n*t+i]=e[n*o+c+i];a.setAttribute(n?`iB`:`iA`,new Ur(r,t)),c+=t}),a.instanceCount=s;let l=new zr(a,r);return l.frustumCulled=!1,l.renderOrder=i,this.scene.add(l),l};for(let e of s.values()){let t=[];e.l[0].length&&t.push(l(e.l[0],[4,3],i,1)),e.l[1].length&&t.push(l(e.l[1],[3],a,2)),e.l[2].length&&t.push(l(e.l[2],[4],o,3)),this.cells.push({x:e.x,z:e.z,m:t})}}update(e,t){if(this.ready)for(let n of this.levels){let r=n.span/20,i=Math.round(t.x/r)*r,a=Math.round(t.z/r)*r;if(i===n.x&&a===n.z)continue;n.x=i,n.z=a,this.box.value.set(i,a,1/n.span);let o=n.span/2+Vm/2+80;for(let e of this.cells){let t=Math.abs(e.x-i)<o+400&&Math.abs(e.z-a)<o+400;for(let n of e.m)n.visible=t}e.setRenderTarget(n.rt),e.render(this.scene,this.cam),Q[n.tex].value=n.rt.texture,Q[n.box].value.set(i,a,1/n.span)}}},Gm={independence:[7269,915,150,36],tower:[7499,1037,14,44],hyeonchungsa:[-1235,-632,45,16],ktx:[1983,305,75,34],pentaport:[1823,11,48,176],greentower:[-3708,78,35,122],cheonanstn:[3860,-560,28,16],terminal:[4270,-1087,75,34],onyang:[-2527,1076,26,18],asanterm:[-1970,860,42,48],wheel:[-10603,-4999,55,68],gongseri:[-6525,-4599,40,42],oeam:[-1912,3856,110,8],gagwonsa:[6070,-1892,60,22],mediterranean:[45,166,50,13],yeonginsan:[-5290,-2252,20,34],museum:[-1155,-482,27,9]},Km=e=>[Gm[e][0],Gm[e][1]];async function qm(e){let t=await fetch(e);if(!t.ok)throw Error(e+` `+t.status);let n=await createImageBitmap(await t.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),r=document.createElement(`canvas`);r.width=n.width,r.height=n.height;let i=r.getContext(`2d`,{willReadFrequently:!0,colorSpace:`srgb`});return i.drawImage(n,0,0),{w:n.width,h:n.height,d:i.getImageData(0,0,n.width,n.height).data}}var Jm=async e=>{let t=await fetch(e);if(!t.ok)throw Error(e+` `+t.status);return t.arrayBuffer()},Ym=null;function Xm(e=8192){return Ym??=(async()=>{let t=`./places/asan-`,[r,i,a,s,l,u,d,f,p,m]=await Promise.all([qm(t+`h.png`),qm(t+`u.png`),qm(t+`l.png`),e<4736?null:qm(t+`s.png`),Jm(t+`b.bin`),Jm(t+`r.bin`),Jm(t+`w.bin`),Jm(t+`t.bin`),Jm(t+`g.bin`),fetch(t+`m.json`).then(e=>e.json())]),h=r.w*r.h,g=a.w*a.h,_={w:r.w,h:r.h,x0:-20480,z0:-11072,step:32,hgt:new Float32Array(h),wood:new Uint8Array(h),farm:new Uint8Array(h),city:new Uint8Array(h),wat:new Uint8Array(g),road:new Uint8Array(g),b:new Uint16Array(l),r:new Int16Array(u),way:new Int32Array(d),roads:Um(p),sig:new Int16Array(f),avenue:m.avenue,clear:Object.values(Gm)},v=e=>{let t=e%r.w*32-20480,n=Math.floor(e/r.w)*32-11072,i=1;for(let[e,r,a]of _.clear)i=Math.min(i,Math.max(0,(Math.hypot(t-e,n-r)-a-10)/40));return i},y=new Uint8Array(h*4);for(let e=0,t=0;e<h;e++,t+=4)_.hgt[e]=(r.d[t]*256+r.d[t+1])/64-20,y[t]=_.wood[e]=r.d[t+2]&&Math.round(r.d[t+2]*v(e)),y[t+1]=_.farm[e]=i.d[t],y[t+2]=_.city[e]=i.d[t+1],y[t+3]=i.d[t+2];for(let e=0,t=0;e<g;e++,t+=4)_.wat[e]=a.d[t],_.road[e]=a.d[t+1];let b=s?new Uint8Array(s.w*s.h):_.road.slice();if(s)for(let e=0;e<b.length;e++)b[e]=s.d[e*4];let x=(e,t,r,i=!1)=>{let a=new Hr(e,t,r,i?D:w);return a.magFilter=a.minFilter=o,a.wrapS=a.wrapT=n,a.needsUpdate=!0,a};if(!Q.uSigns.value){let e=await new ca().loadAsync(`./places/signs.png`);e.flipY=!1,e.colorSpace=``,e.premultiplyAlpha=!1,e.anisotropy=8,e.minFilter=c,Q.uSigns.value=e}Q.uPlaceTex.value=x(y,r.w,r.h),Q.uRoadTex.value=x(b,s?.w??a.w,s?.h??a.h,!0),Q.uPlaceBox.value.set(_.x0,_.z0,1/(_.w*_.step),1/(_.h*_.step)),Dl(_);let S=yl();return vl(`asan`),Vl(),vl(S),_})().catch(e=>{throw Ym=null,e})}function Zm(e,t){let{x:n=0,z:r=0,w:i,l:a,wall:o,roof:s,over:c=a*.18,base:l=.6,y:u=0,lift:d=s*.12,thatch:f=!1,palace:p=!1,tile:m=20,post:h=21,trim:g=22,inner:_=33,round:v=0}=t,y=(t,i,a,o,s,c,l)=>e.box(n+t,n+i,u+a,u+o,r+s,r+c,l);y(-i/2-c*.55,i/2+c*.55,-7,l,-a/2-c*.55,a/2+c*.55,23);let b=l+o;if(p?y(-i/2+a*.09,i/2-a*.09,l,b,-a/2+a*(v?.2:.09),a/2-a*(v?.2:.09),_):y(-i/2,i/2,l,b,-a/2,a/2,33),p){let t=v||Math.max(4,Math.round(i/(o*.62))),d=v?Math.round(v*a/i):Math.max(3,Math.round(a/(o*.62))),f=o*(v?.075:.045),p=(t,i)=>{if(!v)return y(t-f,t+f,l,b,i-f,i+f,h);e.column([[u+l,f*1.25],[u+l+o*.05,f],[u+b-o*.2,f*.9],[u+b-o*.12,f*1.9],[u+b,f*2.1]],12,h,n+t,r+i)};for(let e=0;e<=t;e++)for(let n of[-1,1])p(-i/2+i*e/t,n*a/2);for(let e=1;e<d;e++)for(let t of[-1,1])p(t*i/2,-a/2+a*e/d);y(-i/2-c*.25,i/2+c*.25,b-o*.14,b+s*.05,-a/2-c*.25,a/2+c*.25,g)}let x=i/2+c,S=a/2+c,C=f?i/2-a*.3:x-S*.62,w=f?25:m,T=(e,t)=>b+s*(f?1-(1-e)**2.1:e*(.52+.48*e))+d*Math.abs(t)**3*(1-e)**2,E=(e,t,i)=>[n+(x+(C-x)*t)*e,u+T(t,e),r+i*S*(1-t)],D=(e,t,i)=>[n+i*(x+(C-x)*t),u+T(t,e),r+e*S*(1-t)];for(let t of[E,D])for(let n of[-1,1])for(let r=0;r<8;r++){let i=-1+2*r/8,a=-1+2*(r+1)/8;for(let r=0;r<5;r++)e.quad(t(i,r/5,n),t(a,r/5,n),t(a,(r+1)/5,n),t(i,(r+1)/5,n),w);let o=s*(f?.14:.07),c=t(i,0,n),l=t(a,0,n),d=t(i,.42,n),m=t(a,.42,n);e.quad(c,l,[l[0],l[1]-o,l[2]],[c[0],c[1]-o,c[2]],f?25:p?g:21),e.quad([c[0],c[1]-o,c[2]],[l[0],l[1]-o,l[2]],[m[0],u+b-.05,m[2]],[d[0],u+b-.05,d[2]],p?g:21)}if(!f){let e=s*.05+.12;y(-C-.3,C+.3,b+s-e*.4,b+s+e*1.6,-e,e,23);for(let t of[-1,1])y(t*C-e*1.2,t*C+e*1.2,b+s,b+s+e*3.4,-e*1.1,e*1.1,m)}}function Qm(e,t,n,r,i,a,o,s,c=10){let l=(e,s)=>{let l=e/c*6.28318,u=s/(c/2)*3.14159-1.5708;return[t+Math.cos(l)*Math.cos(u)*i,n+Math.sin(u)*a,r+Math.sin(l)*Math.cos(u)*o]};for(let t=0;t<c;t++)for(let n=0;n<c/2;n++)e.quad(l(t,n),l(t+1,n),l(t+1,n+1),l(t,n+1),s)}function $m(e,t,n,r,i){e.quad([t[0],t[1]-r,t[2]],[n[0],n[1]-r,n[2]],[n[0],n[1]+r,n[2]],[t[0],t[1]+r,t[2]],i),e.quad([t[0],t[1],t[2]-r],[n[0],n[1],n[2]-r],[n[0],n[1],n[2]+r],[t[0],t[1],t[2]+r],i)}function eh(e,t,n,r,i=6){let a=e=>{let r=t[Math.max(0,e-1)],a=t[Math.min(t.length-1,e+1)],o=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],s=Math.hypot(o[0],o[1],o[2])||1,c=Math.abs(o[2]/s)>.9?[1,0,0]:[0,0,1],l=[o[1]*c[2]-o[2]*c[1],o[2]*c[0]-o[0]*c[2],o[0]*c[1]-o[1]*c[0]],u=Math.hypot(l[0],l[1],l[2])||1,d=l.map(e=>e/u),f=[(o[1]*d[2]-o[2]*d[1])/s,(o[2]*d[0]-o[0]*d[2])/s,(o[0]*d[1]-o[1]*d[0])/s];return Array.from({length:i},(r,a)=>{let o=Math.cos(a/i*6.28318)*n,s=Math.sin(a/i*6.28318)*n;return[0,1,2].map(n=>t[e][n]+d[n]*o+f[n]*s)})},o=t.map((e,t)=>a(t));for(let n=0;n<t.length-1;n++)for(let t=0;t<i;t++)e.quad(o[n][t],o[n][(t+1)%i],o[n+1][(t+1)%i],o[n+1][t],r)}function th(e,t,n){let{len:r,half:i,rise:a}=t,o=i*1.08,s=(e,n,i=0)=>{let s=-1+2*e/12;return[n*r,6.5+a*(1-s*s)+(t.truss?1.3:.5)*Math.cos(n*18)+i,s*o]};for(let n=0;n<10;n++)for(let r=0;r<12;r++){let i=-.5+n/10,a=-.5+(n+1)/10;e.quad(s(r,i),s(r,a),s(r+1,a),s(r+1,i),n%3==1&&r>3&&r<8?26:t.roof)}for(let s of[-1,1]){let c=s*i,l=-r/2,u=r/2;e.quad([l,-n,c],[u,-n,c],[u,.4,c],[l,.4,c],t.truss?31:t.skin),e.quad([l,.4,c],[u,.4,c],[u,6.3,c],[l,6.3,c],t.skin),e.box(l,u,.2,1.1,Math.min(s*5.6,c),Math.max(s*5.6,c),31),e.box(l,u,-.5,.5,c-.3,c+.3,t.post);for(let i=0;i<=10;i++){let a=(i/10-.5)*r;e.box(a-.35,a+.35,-n,7.4,c-.35,c+.35,t.post)}if(t.truss){let t=s*(o+.2);for(let n=0;n<20;n++){let i=l+n*r/10/2,a=i+r/10/2;$m(e,[i,5.2,t],[a,5.2,t],.22,53),$m(e,[i,8.2,t],[a,8.2,t],.22,53),$m(e,n%2?[i,8.2,t]:[i,5.2,t],n%2?[a,5.2,t]:[a,8.2,t],.16,53)}}if(t.sign){let n=t.wide??16,r=n*sm(t.sign),i=s>0?0:Math.PI;if(t.up){let o=7+a+r/2;if(s>0){e.box(-n*.56,n*.56,o-r*.58,o+r*.58,-.12,.12,47);for(let t of[-.4,.4])e.box(t*n-.2,t*n+.2,4,o+r*.58,-.4,.4,53)}e.sign(t.sign,[0,o,s*.46],n,i)}else{let a=Math.max(r/2+.7,3.5),l=s*(o+.75);(t.truss||t.panel)&&e.box(-n*.53,n*.53,t.panel?a-r*.62:-.4,a+r*(t.panel?.62:.56),Math.min(c,l-s*.3),Math.max(c,l-s*.3),t.panel??43),e.sign(t.sign,[0,a,l],n,i);for(let t of[-.5,.5])e.box(t*n-.12,t*n+.12,0,a+r/2,l-s*.5-.1,l-s*.5+.1,53)}}}for(let a of[-1,1])for(let o of[-1,1])e.quad([a*r/2,-n,o*6.5],[a*r/2,-n,o*i],[a*r/2,6.4,o*i],[a*r/2,6.4,o*6.5],t.skin===54?48:t.skin)}var nh=e=>Math.PI-e*Math.PI/180,rh=class{group=new un;version=0;lampList=[];solids=[];glow=null;mat=bm(9);mats={wheel:bm(10,.05,34),boat:bm(2)};lamps(e){if(this.group.visible)for(let t of this.lampList)e.push(t)}put(e,t,n=this.mat,r=180){let i=new cm;e(i),this.mesh(i.done(),t,n,r)}mesh(e,t,n=this.mat,r=180){let i=new Float32Array(t.flat()),a=new zr(tm(e,i,wm(i,6,r)),n);a.updateMatrixWorld(),this.group.add(a)}build(e){if(this.group.children.length||!Tl())return;let t=(e,t)=>Math.max(.6,iu(e,t)),n=(e,n,r)=>{let i=0,a=0;for(let o=0;o<6.2;o+=.785)i+=t(e+Math.cos(o)*r,n+Math.sin(o)*r),a++;return(i/a+t(e,n))/2},r=(e,n,r=5,i=1)=>this.lampList.push(e,t(e,n)+r,n,i),i=(e,t,n,i,a=1.2)=>{for(let o=0;o<i;o++)r(e+Math.cos(o/i*6.28)*n,t+Math.sin(o/i*6.28)*n,5,a)};{let[e,a]=Km(`independence`),o=[Math.sin(118*Math.PI/180),-Math.cos(118*Math.PI/180)],s=[-o[1],o[0]],c=n(e,a,34),l=(t,n)=>[e+o[0]*t+s[0]*n,a+o[1]*t+s[1]*n];this.put(e=>{Zm(e,{w:84,l:44,wall:14,roof:17,base:3.2,over:7,palace:!0,tile:44,post:43,trim:43,inner:56,round:8}),e.sign(`independence`,[0,15,24.2],13,0,40);for(let t=0;t<6;t++)e.box(-26,26,-4,3.2-t*.55,26+t*1.6,27.6+t*1.6,23)},[[e,c,a,nh(118),1,.5]]);let u=[[-62,-52],[-78,-18],[-78,20],[-62,54]].map(([e,t])=>{let[r,i]=l(e,t);return[r,n(r,i,14),i,nh(118),1,.4]});this.put(e=>Zm(e,{w:30,l:19,wall:6,roof:7,base:1.2,palace:!0,tile:44,post:43,trim:43}),u);let[d,f]=l(262,0);this.put(e=>{for(let t of[-1,1])for(let n=0;n<12;n++){let r=e=>({x:t*(1.1+7.5*(1-e)**2.2),y:-3+45*e,w:.9+2.6*(1-e),d:1+4.6*(1-e)**1.3}),i=r(n/12),a=r((n+1)/12),o=(e,t,n)=>[e.x+t*e.w,e.y,n*e.d];for(let[t,n,r,s]of[[-1,1,1,1],[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1]])e.quad(o(i,t,n),o(i,r,s),o(a,r,s),o(a,t,n),43)}e.box(-12,12,-5,.8,-9,9,23)},[[d,t(d,f),f,nh(118),1,.5]]);let p=[];for(let e=0;e<12;e++)for(let n=0;n<7;n++)for(let r of[-1,1]){let[i,a]=l(62+e*7,r*(26+n*5));p.push([i,t(i,a),a,nh(118)+.4,1,.5])}this.put(e=>{e.box(-.07,.07,0,8,-.07,.07,27),e.quad([.1,5.9,0],[3.1,5.8,.25],[3.1,7.8,.25],[.1,7.9,0],32)},p);for(let e=0;e<9;e++)for(let t of[-12,12]){let[n,i]=l(50+e*24,t);r(n,i)}for(let e of[-34,-12,12,34]){let[t,n]=l(36,e);r(t,n,6,2.4)}i(d,f,11,4,2.2)}{let[e,a]=Km(`hyeonchungsa`),o=[Math.sin(172*Math.PI/180),-Math.cos(172*Math.PI/180)],s=n(e,a,12);this.put(e=>{Zm(e,{w:19,l:11,wall:5,roof:5.6,base:2.4,over:2.6,palace:!0,tile:42}),e.sign(`hyeonchungsa`,[0,6.45,6.5],4.6,0,40);for(let t=0;t<5;t++)e.box(-5,5,-6,2.4-t*.5,7+t,8+t,23)},[[e,s,a,nh(172),1,.5]]);let c=[[62,12],[128,11]].map(([t,r])=>[e+o[0]*t,n(e+o[0]*t,a+o[1]*t,5),a+o[1]*t,nh(172),r/12,.5]);this.put(e=>{Zm(e,{w:12,l:5.5,wall:4,roof:3.4,palace:!0,tile:42});for(let t of[-1,1])e.box(t>0?6:-40,t>0?40:-6,-3,2.4,-.4,.4,33),e.box(t>0?6:-40,t>0?40:-6,2.4,2.9,-.8,.8,20)},c);let l=e+o[0]*178,u=a+o[1]*178;this.put(e=>{for(let t of[-1,1])e.column([[0,.34],[9,.28]],8,21,t*3);e.box(-4,4,7.2,7.5,-.15,.15,21),e.box(-4,4,8.3,8.6,-.15,.15,21);for(let t=-9;t<=9;t++)e.box(t*.4-.05,t*.4+.05,7.2,9.7,-.05,.05,21)},[[l,t(l,u),u,nh(172),1,.5]]),this.put(e=>Zm(e,{w:13,l:6,wall:2.8,roof:3}),[[-1158,n(-1158,-545,7),-545,nh(190),1,.3],[-1138,n(-1138,-532,7),-532,nh(280),.8,.6]]);let[d,f]=Km(`museum`),p=n(d,f,14);this.put(e=>{let t=e=>{let t=-1+2*e/14;return[t*23,5-5.5*t*t]};for(let n=0;n<14;n++){let[r,i]=t(n),[a,o]=t(n+1),s=6.2-2.2*Math.abs((n+.5)/14*2-1),c=n===10||n===11;e.quad([r,c?3.6:-4,i],[a,c?3.6:-4,o],[a,s,o],[r,s,i],23),c&&e.quad([r,-4,i-1.6],[a,-4,o-1.6],[a,3.6,o-1.6],[r,3.6,i-1.6],56),e.quad([r,s,i],[a,s,o],[a,s-.4,-13],[r,s-.4,-13],31)}e.box(-23,23,-4,3.6,-13.5,-13,23);for(let t of[-1,1])e.quad([t*23,-4,-.5],[t*23,-4,-13],[t*23,3.8,-13],[t*23,4,-.5],23);e.sign(`museum`,[-4.5,3.4,5.35],17,0,41),e.box(-22,22,-4,.15,5,14,23)},[[d,p,f,nh(200),1,.5]]),i(d,f,22,4,.45);for(let t=2;t<11;t++)for(let n of[-5,5])r(e+o[0]*t*18-o[1]*n,a+o[1]*t*18+o[0]*n,4,.9);i(e,a,21,4,.45)}let a=(n,i,a,o,s)=>{let c=e.near(n,i,a);if(!c||c.d>420)return;let l=Math.max(1.5,c.y-t(c.x,c.z)+2),{len:u,half:d}=o;this.put(e=>{th(e,o,l),s?.(e,l)},[[c.x,c.y,c.z,Math.atan2(-c.dz,c.dx),1,.5]]),this.solids.push([c.x,c.z,Math.atan2(c.dz,c.dx),u/2+1,d*1.1,c.y+8+o.rise+(o.up?7:s?4:0)]);for(let e=-2;e<=2;e++)for(let t of[-1,1])r(c.x+c.dx*e*u*.22-c.dz*t*(d+7),c.z+c.dz*e*u*.22+c.dx*t*(d+7),6,o.skin===57||o.skin===59?.6:1.6)},[o,s]=Km(`ktx`);a(0,o,s,{len:176,half:25,rise:10,roof:27,skin:26,post:53,truss:!0,sign:`ktx`,wide:40},(e,t)=>{for(let n of[-1,1])for(let r of[-1,1]){let i=r*27,a=n*33;e.column([[-t,3.2],[9.5,3.2]],14,48,i,a),e.column([[9.5,3.6],[10.1,3.6],[10.6,.1]],14,27,i,a),e.box(i-1.6,i+1.6,.2,.7,Math.min(n*27,a),Math.max(n*27,a),31);for(let a=0;a<9;a++){let o=i+r*(4+a*1.9),s=.4-(a+1)*(t-1)/9;e.box(Math.min(o,o+r*1.9),Math.max(o,o+r*1.9),s-.6,s,n*30-2.2,n*30+2.2,31)}}});{let[e,t]=Km(`cheonanstn`);a(1,e,t,{len:96,half:17,rise:3.5,roof:47,skin:26,post:27},(e,t)=>{let n=11*sm(`cheonan`);for(let r of[-1,1]){let i=r*17,a=r*26,o=Math.min(i,a),s=Math.max(i,a);e.box(-7.6,7.6,1.2,6.6,o,s,26),e.box(-9,9,6.6,7.6,Math.min(i,a+r*3),Math.max(i,a+r*3),47);for(let n of[-7.6,7.6])for(let o of[i+r*1.2,a])e.box(n-.9,n+.9,-t,14.6,o-.9,o+.9,60);e.box(-6.7,6.7,12.6,13.6,a-.4,a+.4,47),e.box(-5.94,5.94,11.2-n*.6,11.2+n*.6,a-.2,a+.7,60),e.sign(`cheonan`,[0,11.2,a+r*.95],11,r>0?0:Math.PI)}})}{let[e,t]=Km(`onyang`);a(1,e,t,{len:90,half:14,rise:5,roof:27,skin:48,post:27,sign:`onyang`,wide:21})}let c={len:74,half:11,rise:3,roof:27,skin:26,post:27};for(let[e,t,n]of[[36.8333,127.1489,{roof:51,skin:51,post:51,sign:`dujeong`,wide:17}],[36.8016,127.1357,{rise:1.5,sign:`bongmyeong`,wide:18}],[36.7938,127.1213,{skin:48,post:27,sign:`ssangyong`,wide:24,panel:47}],[36.792,127.1043,{skin:50,post:50,sign:`asanstn`,wide:13,up:!0}],[36.7883,127.0846,{rise:5.5,roof:54,skin:48,post:54,sign:`tangjeong`,wide:18}],[36.7775,127.0529,{rise:4.5,skin:57,sign:`baebang`,wide:14,panel:27}],[36.7698,126.9518,{rise:1.5,roof:60,skin:26,post:60,sign:`sinchang`,wide:25,panel:47}],[36.8707,127.1431,{rise:1.5,skin:59,post:59,sign:`jiksan`,wide:10,up:!0}],[36.9157,127.1268,{rise:6,skin:48,post:31,sign:`seonghwan`,wide:11}]])a(1,(t-127.06)*44569,-(e-36.8)*55480,{...c,...n});{let t=e.near(3,-265,551);if(t&&t.d<40){let e=(e,t)=>{let n=4*e*(1-e);return[(e-.5)*58,-5+30*n,t*(8-5.800000000000001*n)]};this.put(t=>{for(let n of[-1,1]){eh(t,Array.from({length:21},(t,r)=>e(r/20,n)),.75,49,8);for(let r=4;r<=16;r++)$m(t,e(r/20,n),[(r/20-.5)*50,.6,n*6.4],.06,49)}for(let n of[.32,.38,.44,.5,.56,.62,.68])$m(t,e(n,-1),e(n,1),.28,49);for(let n of[.32,.44,.56])$m(t,e(n,-1),e(n+.06,1),.16,49)},[[t.x,t.y,t.z,Math.atan2(-t.dz,t.dx),1,.5]]),this.solids.push([t.x,t.z,Math.atan2(t.dz,t.dx),30,9,t.y+25+2])}}{let e=(e,t,n)=>r=>{let i=(e,n)=>t*(.8+.2*Math.cos(e*1.2566+.3))*(1-.1*n);for(let t=0;t<8;t++)for(let a=0;a<10;a++){let o=(t,r)=>{let a=t/10*6.28318+n*r;return[Math.cos(a)*i(t,r),r*e-2+(r>.99?7*Math.cos(a):0),Math.sin(a)*i(t,r)*.78]};r.quad(o(a,t/8),o(a+1,t/8),o(a+1,(t+1)/8),o(a,(t+1)/8),a%5==0?27:26),t===7&&r.tri(o(a,1),o(a+1,1),[0,e-1,0],31)}r.box(-.25,.25,e,e+9,-.25,.25,34)};for(let[n,r,i,a,o]of[[1807,2,121,15,.12],[1840,3,112,15,-.1],[1824,40,170,17,.16]])this.put(e(i,a,o),[[n,t(n,r),r,.4+o*3,1,.5+o]]);i(1824,16,38,8,1.6)}{let[e,n]=Km(`greentower`);this.put(e=>{e.column([[-3,5.6],[8,5],[96,3.9]],16,e=>e%4==1?50:27),e.column([[88,4],[94,8.8],[95.5,9.8]],20,27),e.column([[95.5,9.8],[102,10.4]],20,50),e.column([[102,10.5],[103.5,10.1],[104,8.2]],20,27),e.column([[104,7.8],[108.5,8.1]],20,50),e.column([[108.5,8.4],[110,5],[112,3.2],[120,2.8]],20,27),e.box(-.15,.15,120,126,-.15,.15,34),e.box(8,31,-3,14,-12,11,50),e.box(-10,8,-3,12.5,8,12,46),e.sign(`insect`,[-1,8.6,12.4],11,0,41),e.box(-36,-10,-3,14.5,-9,10,57),e.box(-36.3,-9.7,14.5,15,-9.3,10.3,27);for(let t=0;t<3;t++)e.column([[2.6,3.4],[3.6,1.6],[6.2,.05]],4,55,-30+t*8,16,.785)},[[e,t(e,n),n,.5,1,.4]]),i(e,n,26,8,1.6),this.put(e=>{for(let t of[-1,1])e.box(-20.5,-.5,6.1,9.6,Math.min(t*11,t*11.5),Math.max(t*11,t*11.5),27),e.sign(`science`,[-10.5,7.85,t*11.8],18,t>0?0:Math.PI,41)},[[-3692,t(-3692,129),129,-116/180*Math.PI,1,.5]])}{let[e,n]=Km(`terminal`);this.put(e=>{e.box(-33,40,-3,27,-21,21,45),e.box(-33.4,40.4,-3,4.2,21,21.7,46),e.box(-26,34,27,31,-14,10,45),e.box(-20,22,31,33.5,-10,4,47),e.box(-58,-33,-3,23,-19,17,47),e.box(-37,-33,0,25,17,17.6,51),e.sign(`shinsegae`,[-14,18.6,21.6],8.4),e.box(-1,8,6,23,21.4,21.9,50),e.box(40,57,-3,17,-14,19,48),e.box(39.5,57.5,17,18,-14.5,21,46),e.sign(`arario`,[48.5,19.4,20.6],11);for(let t=0;t<26;t++)for(let n of[0,1])e.column([[t*.78,1.15],[t*.78+.6,1.15]],8,46,14+n*2.7+.12*Math.sin(t*2.1),31);e.box(-60,-28,-3,5,27,42,26),e.box(-60.4,-27.6,5,8.6,26.6,42.6,52),e.sign(`express`,[-44,6.8,42.95],15);for(let t=0;t<8;t++){let n=-60+t*4;e.quad([n,8.6,41.5],[n+2,8.6,42.6],[n+2,21,42.6],[n,20,41.5],48),e.quad([n+2,8.6,42.6],[n+4,8.6,41.5],[n+4,20,41.5],[n+2,21,42.6],48)}e.box(-60,-28,8.6,20,27,41.4,47)},[[e,t(e,n),n,nh(165),1,.45]]),i(e,n,62,14,1.8);let[r,a]=Km(`asanterm`);this.put(e=>{e.box(-28,20,5,44,-14,14,47),e.box(-28.3,20.3,-3,5,-14.3,14.3,48),e.box(-28.6,21,5,6.2,-14.6,14.6,52),e.column([[-3,8],[45,8]],20,50,20,6),e.column([[45,8.5],[46,8.5],[46.2,.1]],20,27,20,6),e.box(12,28,-3,44,-14,6,47);for(let t of[12,20,28])e.box(-28.35,12,t,t+2.6,14,14.35,50);e.box(-20,8,44,47.5,-9,6,31),e.sign(`lottemart`,[-17,40,14.5],11.5),e.sign(`cinema`,[.5,40,14.5],12),e.sign(`himart`,[-17.5,35.6,14.5],13),e.sign(`wedding`,[2,35.6,14.5],17),e.sign(`modern`,[-17,25.4,14.5],11),e.sign(`spao`,[1,25.4,14.5],7.5),e.sign(`ashley`,[-16,17.4,14.5],12),e.box(-27,8,7,10.4,14,14.5,46),e.sign(`asanterm`,[-9.5,8.7,14.8],28),e.box(-30,30,5.2,6,14,24,27)},[[r,t(r,a),a,nh(200),1,.7]]),i(r,a,36,8,1.6)}{let[e,n]=Km(`wheel`);this.put(e=>{let t=(e,t,n)=>[Math.cos(e/24*6.28318)*t,34+Math.sin(e/24*6.28318)*t,n];for(let n=0;n<24;n++)for(let r of[-1.7,1.7])if($m(e,t(n,29,r),t(n+1,29,r),.28,9),$m(e,t(n,25,r),t(n+1,25,r),.18,9),$m(e,t(n,0,r*.6),t(n,29,r),.14,9),r>0){let r=t(n+.5,30.6,0);Qm(e,r[0],r[1],0,1.35,1.5,1.35,30,6)}for(let t of[-4.5,4.5])for(let n of[-1,1])$m(e,[n*14,-2,t*1.4],[0,34,t*.7],.7,27);e.box(-15,15,-3,2.4,-7,7,31);for(let t=0;t<6;t++){let n=24+t*9;e.box(n,n+6.5,-2,4+t%3,-14+t%2*16,-7+t%2*16,t%2?29:36)}},[[e,t(e,n),n,1,1,.6]],this.mats.wheel),i(e,n,24,8,1.8);let r=[];for(let t=0;t<90&&r.length<26;t++){let i=e+60+uu(t,1,300)*3400,a=n-1500+uu(t,2,301)*3e3;iu(i,a)<-5&&r.push([i,0,a,uu(t,3,302)*6.28,1.1+.5*uu(t,4,303),uu(t,5,304)])}let a=r.filter((e,t)=>t%6==5),o=r.filter((e,t)=>t%6!=5);a.length&&this.mesh(dm(),a,this.mats.boat,40),o.length&&this.mesh(pm(),o,this.mats.boat,40)}{let[e,t]=Km(`gongseri`);this.put(e=>{e.box(-5.6,5.6,-4,9,-17,12,28);for(let t of[-1,1]){e.quad([t*6.2,8.6,12],[t*6.2,8.6,-17],[0,15.5,-17],[0,15.5,12],20),e.box(t>0?5.6:-9,t>0?9:-5.6,-4,5.4,-15,11,28),e.quad([t*9.4,5.2,11],[t*9.4,5.2,-15],[t*5.6,7.4,-15],[t*5.6,7.4,11],20);for(let n=0;n<6;n++){let r=-12+n*4.2;e.box(t>0?9:-9.7,t>0?9.7:-9,-3,4.6,r-.4,r+.4,23),e.quad([t*9.05,1.4,r+1.3],[t*9.05,1.4,r+2.7],[t*9.05,4.3,r+2.7],[t*9.05,4.3,r+1.3],3)}}e.tri([-5.6,9,12],[5.6,9,12],[0,15.3,12],28),e.tri([5.6,9,-17],[-5.6,9,-17],[0,15.3,-17],28),e.box(-3.2,3.2,-4,22,11,17.4,28);for(let t of[-1,1])for(let n of[10.9,16.9])e.box(t*3.25-.45,t*3.25+.45,-4,22,n,n+.75,58);for(let t of[-1,1])for(let n of[-17.1,11.4])e.box(t*5.5-.45,t*5.5+.45,-4,8.8,n,n+.7,58);for(let t of[8.2,14.6,21.4])e.box(-3.5,3.5,t,t+.6,10.7,17.7,23);for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])e.column([[22,.7],[24.4,.6],[28,.05]],6,20,t*2.8,14.2+n*2.8);e.column([[22,3.3],[38,.08]],8,20,0,14.2,.39),e.box(-.09,.09,37.6,41,14.1,14.3,27),e.box(-.9,.9,39.4,39.6,14.1,14.3,27),e.quad([-1.3,.2,17.5],[1.3,.2,17.5],[1.3,4.6,17.5],[-1.3,4.6,17.5],7),e.quad([-1.1,9.6,17.5],[1.1,9.6,17.5],[1.1,13.4,17.5],[-1.1,13.4,17.5],3),e.quad([-1,16,17.5],[1,16,17.5],[1,20,17.5],[-1,20,17.5],3)},[[e,n(e,t,10),t,nh(200),1,.4]]),i(e,t,20,7,1.6)}{let[e,i]=Km(`oeam`),a=[],o=[],s=[];for(let c=0;c<260&&a.length+o.length<52;c++){let l=uu(c,1,310)*6.283,u=108*Math.sqrt(uu(c,2,311)),d=e+Math.cos(l)*u,f=i+Math.sin(l)*u;if([...a,...o].some(e=>(e[0]-d)**2+(e[2]-f)**2<240)||iu(d,f)<2)continue;let p=[d,n(d,f,5),f,nh(180+(uu(c,3,312)-.5)*70),.85+.3*uu(c,4,313),uu(c,5,314)];(uu(c,6,315)<.66?a:o).push(p);for(let e of[0,1.57,3.14])uu(c,7+e,316)<.72&&s.push([d+Math.sin(p[3]+e)*-8,t(d,f),f+Math.cos(p[3]+e)*-8,p[3]+e,1,p[5]]);c%3==0&&r(d+6,f+6,2.6,.7)}this.put(e=>Zm(e,{w:9,l:4.6,wall:2.3,roof:2.4,over:1.1,base:.4,thatch:!0,lift:0}),a,this.mat,30),this.put(e=>{Zm(e,{w:11,l:5,wall:2.6,roof:2.7,over:1.2,base:.5}),Zm(e,{x:8,z:5,w:5,l:3.8,wall:2.2,roof:2,over:.9,base:.4})},o,this.mat,30),this.put(e=>e.box(-7,7,-2,1.4,-.4,.4,31),s,this.mat,30)}{let[e,t]=Km(`gagwonsa`),r=n(e,t,12);this.put(e=>{e.box(-13,13,-7,1.6,-11,11,23),e.column([[1.6,7.4],[2.6,8],[3.6,6.6]],16,24),Qm(e,0,5.4,1.2,7.6,2.4,5.4,24,14),Qm(e,0,9.6,-.6,4.5,6,3.4,24,14),Qm(e,0,12.6,-.6,5.1,2.4,3,24,12);for(let t of[-1,1])Qm(e,t*4.7,9.4,.8,1.5,3.9,1.7,24),Qm(e,t*2.4,6.9,4,2.7,1,1.3,24,8),Qm(e,t*2.25,17.3,-.3,.4,1.5,.6,24,6);e.column([[13.6,1.6],[15.4,1.5]],10,24,0,-.4),Qm(e,0,17.3,-.2,2.3,2.7,2.3,24,12),Qm(e,0,20,-.5,1.2,.9,1.2,24,8)},[[e,r,t,nh(235),1,.5]]);let a=[[-46,24],[-34,-30]].map(([r,i])=>[e+r,n(e+r,t+i,9),t+i,nh(200),1,.4]);this.put(e=>Zm(e,{w:25,l:13,wall:5.6,roof:6,base:1.6,palace:!0}),a),i(e,t,15,6,1.8),i(e-40,t,26,6,1)}{let[e,n]=Km(`mediterranean`),i=[];for(let r=-4;r<4;r++)for(let a=-3;a<4;a++){let o=e+r*13+6,s=n+a*14;iu(o,s)>1&&i.push([o,t(o,s),s,a%2?0:3.14159,.9+.2*uu(r,a,320),uu(r,a,321)])}this.put(e=>{e.box(-4.6,4.6,-2,7.4,-4,4,55),e.box(-4.8,0,7.4,10,-4.1,2,55);for(let t of[-1,1])e.quad([t*5,7.3,4.4],[t*5,7.3,-4.4],[0,9.1,-4.4],[0,9.1,4.4],29);e.column([[10,2.2],[11.2,1.9],[12.2,.9],[12.5,.05]],10,29,-2.4,-1),e.box(-4.7,4.7,2.7,3,4,5,29)},i,this.mat,30);for(let t=-2;t<=2;t++)for(let i of[-1.5,.5,2.5])r(e+t*26,n+i*14,4,.9)}{let[e,n]=Km(`yeonginsan`);this.put(e=>{for(let t of[-1,1])for(let n=0;n<10;n++){let r=e=>[t*(1.3+3.6*Math.sin(e*2.6)*(1-e*.4)),-3+e*33,1.5*(1-e)+.45],i=r(n/10),a=r((n+1)/10);e.box(Math.min(i[0],a[0])-.8,Math.max(i[0],a[0])+.8,i[1],a[1],-i[2],i[2],27)}e.column([[-3,7],[.8,6.4]],12,23)},[[e,t(e,n),n,.6,1,.5]]),i(e,n,9,4,1.6)}{let t=e.near(2,-10674,-7986);if(t&&t.d<700)for(let n of[-1,1]){let r=t.x+t.dx*118*n,i=t.z+t.dz*118*n,a=e.near(2,r,i),o=a.y;this.put(e=>{for(let t of[-1,1]){e.box(-2.4,2.4,-o-6,74,t*11-1.8,t*11+1.8,39);for(let n=1;n<=9;n++)for(let r of[-1,1])$m(e,[0,26+n*5,t*10.4],[r*(14+n*10.6),.6,t*9.6],.17,38)}for(let t of[-5,24,68])e.box(-2,2,t,t+4,-11,11,31);for(let t of[-1,1])e.box(-.4,.4,74,76,t*11-.4,t*11+.4,34)},[[a.x,o,a.z,Math.atan2(-t.dz,t.dx),1,.5]])}}this.put(e=>{e.box(-7.6,7.6,-3,7.2,-.9,.9,31);for(let t of[0,1])e.sign(`samsung`,[0,3.9,t?-1.15:1.15],14.6,t*Math.PI,40);e.box(-11,11,-3,.5,-3.5,3.5,23)},[[190,t(190,-690),-690,0,1,.5]]),this.put(e=>{for(let[t,n]of[[-1,-1],[1,-1],[-1,1],[1,1]])$m(e,[t*3,-3,n*3],[t*.3,40,n*.3],.22,27);for(let t=1;t<8;t++)e.box(-3+t*.36,3-t*.36,t*5,t*5+.3,-3+t*.36,3-t*.36,t%2?34:27);e.box(-.1,.1,40,50,-.1,.1,34)},[[6600,t(6600,230),230,0,1,.5],[6620,t(6620,120),120,.5,.8,.5]]);let l=new Float32Array(this.lampList);this.group.add(this.glow=Sm(l,wm(l,4,20))),this.version++}update(){this.glow&&(this.glow.visible=Q.uLamp.value>.01)}},ih=class{lite;pos=[];nor=[];tag=[];map=[];constructor(e=!1){this.lite=e}tri(e,t,n,r=[[0,0],[0,0],[0,0]]){for(let i=0;i<3;i++)this.pos.push(...e[i]),this.nor.push(...t[i]),this.map.push(...r[i]),this.tag.push(n)}quad(e,t,n,r,i,a){this.tri([e,t,n],[i,i,i],a),this.tri([e,n,r],[i,i,i],a)}box(e,t,n,r,i,a,o,s=o){this.quad([e,n,a],[t,n,a],[t,r,a],[e,r,a],[0,0,1],o),this.quad([t,n,i],[e,n,i],[e,r,i],[t,r,i],[0,0,-1],o),this.quad([t,n,a],[t,n,i],[t,r,i],[t,r,a],[1,0,0],o),this.quad([e,n,i],[e,n,a],[e,r,a],[e,r,i],[-1,0,0],o),this.quad([e,r,a],[t,r,a],[t,r,i],[e,r,i],[0,1,0],s)}loft(e,t,n=null,r=null){if(this.lite){let n=e.length,r=e[0].length,i=[...e.keys()],a=n>5?[0,1,n>>1,n-2,n-1]:i,o=r===12?[0,2,5,6,9,11]:r===6?[0,2,3,5]:[...e[0].keys()],s=t;e=a.map(t=>o.map(n=>e[t][n])),typeof s!=`number`&&(t=(e,t)=>s(a[e],o[t]===2&&r===6?2:t===o.length-2?r-2:o[t]))}let i=e.length-1,a=e[0].length-1,o=[];for(let t=0;t<i;t++){o.push([]);for(let n=0;n<a;n++){let r=e[t][n],i=e[t][n+1],a=e[t+1][n+1],s=e[t+1][n],c=[a[0]-r[0],a[1]-r[1],a[2]-r[2]],l=[s[0]-i[0],s[1]-i[1],s[2]-i[2]],u=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]],d=Math.hypot(u[0],u[1],u[2])||1,f=e[t].reduce((e,t)=>e+t[1],0)/e[t].length,p=u[0]*(r[0]+i[0])+u[1]*(r[1]+i[1]-f*2)<0?-1:1;o[t].push([u[0]/d*p,u[1]/d*p,u[2]/d*p])}}let s=(e,t,n,r)=>{let i=o[e][t],a=[0,0,0];for(let e of[n-1,n])for(let t of[r-1,r]){let n=o[e]?.[t];if(n&&n[0]*i[0]+n[1]*i[1]+n[2]*i[2]>.62)for(let e=0;e<3;e++)a[e]+=n[e]}let s=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/s,a[1]/s,a[2]/s]};for(let n=0;n<i;n++)for(let r=0;r<a;r++){let i=typeof t==`number`?t:t(n,r),a=[[n,r],[n,r+1],[n+1,r+1],[n+1,r]];for(let t of[[0,1,2],[0,2,3]])this.tri(t.map(t=>e[a[t][0]][a[t][1]]),t.map(e=>s(n,r,a[e][0],a[e][1])),i)}for(let[t,o,s]of[[e[i],n,1],[e[0],r,-1]])if(o!==null)for(let e=1;e<a;e++)this.tri([t[0],t[e],t[e+1]],[[0,0,s],[0,0,s],[0,0,s]],o)}wheel(e,t,n,r,i,a=.2,o=10){if(this.lite){let i=n*.86,a=[[-i,-i],[i,-i],[i,i],[-i,i]].map(([r,i])=>[e,n+i,t+r]);this.quad(a[0],a[1],a[2],a[3],[Math.sign(e),0,0],r);return}let s=Math.sign(e),c=(r,i,a)=>[e-s*a,n+Math.sin(r/o*6.2832)*i,t+Math.cos(r/o*6.2832)*i],l=[s,0,0];for(let u=0;u<o;u++){let d=(u+.5)/o*6.2832;this.quad(c(u,n,0),c(u+1,n,0),c(u+1,n,a),c(u,n,a),[0,Math.sin(d),Math.cos(d)],r),this.quad(c(u,n,0),c(u+1,n,0),c(u+1,n*.64,0),c(u,n*.64,0),l,r),this.tri([[e-s*.02,n,t],c(u,n*.64,0),c(u+1,n*.64,0)],[l,l,l],i)}}sign(e,t,n,r,i){if(this.lite)return;let[a,o,s,c]=om(e),l=r*sm(e)/2,u=t===`R`?[0,0,1]:t===`L`?[0,0,-1]:t===`F`?[-1,0,0]:[1,0,0],d=t===`R`?[1,0,0]:t===`L`?[-1,0,0]:t===`F`?[0,0,1]:[0,0,-1],f=(e,t)=>[n[0]+u[0]*e*r/2,n[1]+t*l,n[2]+u[2]*e*r/2];this.tri([f(-1,-1),f(1,-1),f(1,1)],[d,d,d],i,[[a,c],[s,c],[s,o]]),this.tri([f(-1,-1),f(1,1),f(-1,1)],[d,d,d],i,[[a,c],[s,o],[a,o]])}geometry(){let e=new dr;return e.setAttribute(`position`,new q(new Float32Array(this.pos),3)),e.setAttribute(`normal`,new q(new Float32Array(this.nor),3)),e.setAttribute(`aTone`,new q(new Float32Array(this.tag),1)),e.setAttribute(`aMap`,new q(new Float32Array(this.map),2)),e}};function ah(e,t,n,r,i=t,a=.2){let o=[[t*.94,n],[t,n+Math.min(.14,(r-n)*.3)],[t*.55+i*.45,n+(r-n)*.6],[i,r-a],[i-a*.3,r-a*.3],[i-a,r]];return[...o.map(([t,n])=>[-t,n,e]),...o.reverse().map(([t,n])=>[t,n,e])]}var oh=`
  uniform sampler2D uSigns;
  float ed(float a, float x) { float f = fwidth(x) * 0.75 + 1e-4; return smoothstep(a - f, a + f, x); }
  float bw(float a, float b, float x) { return ed(a, x) - ed(b, x); }
  float span(vec2 p, vec2 a, vec2 b) { vec2 d = b - a; return length(p - a - d * clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0)); }
  /** 가는 줄. 멀어서 한 점보다 가늘어지면 옅어진다 */
  float seam(float x, float w) { float f = fwidth(x) + 1e-4; return (1.0 - smoothstep(w, w + f, abs(x))) * min(1.0, w * 2.0 / f); }
  vec4 word(vec2 uv, vec2 sx, vec2 sy) {
    vec4 s = textureGrad(uSigns, uv, sx, sy);
    float far = length(sx * vec2(2048.0, 1024.0)) + length(sy * vec2(2048.0, 1024.0));
    if (s.a < mix(0.5, 0.22, smoothstep(1.0, 5.0, far))) discard;
    return s;
  }`;function sh(e,t,n){e.box(-n*.8,n*.8,.28,.62,-t*.94,t*.94,6);for(let r of[-t*.66,t*.66]){e.box(-n*.9,n*.9,.1,.5,r-1.15,r+1.15,6);for(let t of[-.7,.7])for(let i of[-1,1])e.wheel(i*n*.93,r+t,.36,6,6,.12,8)}}function ch(e,t,n,r){let i=(t,n,r,i)=>{for(let a of[-.45,.45])e.quad([a-.04,t,n],[a+.04,t,n],[a+.04,r,i],[a-.04,r,i],[0,.5,.86],8)};i(n,t-.5,(n+r)/2,t+.7),i((n+r)/2,t+.7,r,t-.3),e.box(-.85,.85,r,r+.07,t-.4,t-.2,8)}function lh(e){let t=new ih;if(e===`ktxHead`){t.loft([ah(-6.1,1.5,.45,3.55,1.34,.42),ah(1.5,1.5,.45,3.55,1.34,.42),ah(2.5,1.5,.45,3.44,1.27,.5),ah(3.3,1.47,.45,3.02,1.16,.5),ah(4.1,1.4,.45,2.44,1.04,.46),ah(4.9,1.24,.46,1.93,.9,.42),ah(5.5,1,.5,1.55,.7,.36),ah(5.95,.68,.58,1.25,.46,.26),ah(6.2,.34,.72,1.02,.24,.12)],0,0,0),sh(t,5,1.4),ch(t,-3.6,3.5,5.4);for(let[e,n]of[[`R`,1],[`L`,-1]])t.sign(`ktxside`,e,[n*1.525,1.62,e===`R`?1.35:2.35],1.5,40),t.sign(`sancheon`,e,[n*1.525,1.72,e===`R`?2.62:1.08],.86,40)}else if(e===`ktxCar`)t.loft([ah(-6.35,1.5,.45,3.5,1.34,.42),ah(6.35,1.5,.45,3.5,1.34,.42)],1,1,1),sh(t,5.6,1.4);else{let n=e===`metroHead`,r=[ah(-6.4,1.5,.5,3.42,1.44,.34),ah(n?5.95:6.4,1.5,.5,3.42,1.44,.34)];n&&r.push(ah(6.25,1.46,.5,3.4,1.4,.36),ah(6.45,1.38,.52,3.32,1.3,.36)),t.loft(r,2,n?3:2,2),sh(t,5.7,1.4);for(let e of[-3.2,3])t.box(-.95,.95,3.4,3.72,e-1.25,e+1.25,6);n?(t.sign(`korail`,`F`,[0,1.4,6.475],.78,40),t.sign(`dest`,`F`,[-.05,3.03,6.475],.72,41),t.box(-.3,.3,.42,.72,6.3,6.7,6)):ch(t,0,3.4,5.4);for(let[e,n]of[[`R`,1],[`L`,-1]])t.sign(`korailblue`,e,[n*1.525,1.12,-3.2],.66,40)}return t.geometry()}var uh=()=>_d(new J({side:2,uniforms:{...Q},vertexShader:`
    attribute vec4 iPos, iDir; attribute float aTone; attribute vec2 aMap;
    varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vM; varying vec2 vU; varying vec3 vK;
    void main() {
      vec3 f = normalize(iDir.xyz), r = normalize(cross(f, vec3(0.0, 1.0, 0.0))), u = cross(r, f);
      vP = iPos.xyz + r * position.x + u * position.y + f * position.z;
      vN = r * normal.x + u * normal.y + f * normal.z;
      vL = position; vM = normal; vU = aMap; vK = vec3(aTone, iPos.w, iDir.w);
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      bool hide = (aTone > 40.5 && abs(iDir.w - 1.0) > 0.5) || (aTone > 7.5 && aTone < 8.5 && (iDir.w < 0.5 || (iDir.w > 1.5 && iDir.w < 2.5)));
      if (hide) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    }`,fragmentShader:ud+oh+`
    varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vM; varying vec2 vU; varying vec3 vK;
    void main() {
      vec3 N = normalize(vN), V = normalize(cameraPosition - vP), glow = vec3(0.0), a = vec3(0.045);
      vec2 sx = dFdx(vU), sy = dFdy(vU);
      int part = int(vK.x + 0.5), role = int(vK.z + 0.5);
      float x = abs(vL.x), y = vL.y, z = vL.z, gloss = 0.35, win = 0.0, pane = 0.0;
      bool head = role == 1 || role == 4;
      if (part <= 1) { // KTX-산천: 따뜻한 흰 몸
        const vec3 IVORY = vec3(0.60, 0.575, 0.515), BLUE = vec3(0.040, 0.085, 0.36);
        a = IVORY;
        gloss = 0.55;
        float roof = ed(3.08, y);
        float rib = 0.72 + 0.28 * smoothstep(0.3, 0.5, abs(fract(z / 0.34) - 0.5)) * (1.0 - smoothstep(0.1, 0.4, fwidth(z / 0.34)));
        if (part == 0) {
          // 기관실 옆 바람 구멍
          a *= 1.0 - 0.30 * bw(-4.7, -0.1, z) * bw(1.35, 2.55, y) * rib * step(0.5, abs(vM.x));
          a = mix(a, vec3(0.055) * rib, roof * (1.0 - ed(1.05, z)));
          // 운전실 위를 덮고 코 쪽으로 가늘어지는 파란 면
          float blue = ed(2.52 - 0.21 * max(z - 0.8, 0.0) - 0.03 * z, y) * ed(1.9 - 0.42 * y, z - 0.55) * (1.0 - ed(4.95, z));
          blue *= 1.0 - ed(3.72, z) * (1.0 - ed(0.62, x));
          a = mix(a, BLUE, blue);
          a = mix(a, BLUE, (1.0 - ed(0.74, y)) * ed(3.2, z));
          float glass = bw(2.62, 3.72, z) * (1.0 - ed(1.10 - 0.10 * (z - 2.6), x)) * step(0.3, vM.y);
          glass = max(glass, bw(1.95, 3.0, z) * bw(2.36, 2.86 - 0.22 * (z - 1.95), y) * step(0.5, abs(vM.x)));
          a = mix(a, vec3(0.018, 0.022, 0.028), glass); gloss = mix(gloss, 1.0, glass);
          a *= 1.0 - 0.5 * max(seam(z - 0.35, 0.02), seam(z - 0.95, 0.02)) * bw(0.75, 2.75, y);
          a = mix(a, vec3(0.44, 0.45, 0.46), ed(5.35, z) * 0.8);
          // 옆으로 길게 찢어진 등. 검은 테 안에 밝은 알
          float around = step(0.2, vM.y), slant = z + (x - 0.7) * 0.55, rim = bw(4.42, 4.98, slant) * bw(0.46, 1.00, x) * around, eye = bw(4.52, 4.88, slant) * bw(0.54, 0.92, x) * around;
          a = mix(a, vec3(0.10, 0.11, 0.13), rim); a = mix(a, vec3(0.50, 0.54, 0.58), eye); gloss = mix(gloss, 1.0, rim);
          if (head) glow += vec3(6.5, 5.9, 4.4) * eye * uLamp;
          else if (role == 2) glow += vec3(4.0, 0.12, 0.05) * eye * bw(0.80, 0.98, x) * uLamp;
        } else {
          a = mix(a, vec3(0.055) * rib, roof);
          float band = bw(1.88, 2.72, y) * (1.0 - ed(5.0, abs(z))), q = abs(fract(z / 1.25) - 0.5) * 1.25;
          win = bw(1.95, 2.65, y) * (1.0 - ed(4.9, abs(z))) * (1.0 - ed(0.52, q));
          a = mix(a, vec3(0.05, 0.055, 0.065), band);
          a = mix(a, BLUE, bw(5.3, 5.9, abs(z)) * bw(0.75, 2.85, y)); // 타는 문
          a = mix(a, vec3(0.03), bw(5.45, 5.75, abs(z)) * bw(1.9, 2.6, y));
          a = mix(a, BLUE, bw(0.92, 1.04, y));
          pane = floor(z / 1.25);
        }
        a *= mix(0.62, 1.0, ed(0.72, y));
      } else if (part == 2) { // 전철: 스테인리스 몸에 문 네 쌍
        a = vec3(0.335, 0.335, 0.32); gloss = 0.8;
        float side = step(0.55, abs(vM.x)), d = abs(mod(z, 3.2) - 1.6), rib = abs(fract(y / 0.17) - 0.5);
        a *= 1.0 - 0.16 * smoothstep(0.32, 0.5, rib) * bw(0.6, 1.62, y) * (1.0 - smoothstep(0.15, 0.5, fwidth(y / 0.17)));
        float jamb = bw(0.50, 0.80, d) * side;
        a = mix(a, vec3(0.52, 0.055, 0.050), jamb * bw(1.95, 3.02, y));
        a = mix(a, vec3(0.035, 0.085, 0.36), jamb * bw(0.62, 1.95, y));
        a *= 1.0 - side * bw(0.62, 2.95, y) * (0.5 * seam(d, 0.02) + 0.45 * seam(d - 0.5, 0.02));
        win = side * bw(1.78, 2.62, y) * max(bw(0.08, 0.40, d), ed(0.98, d) * (1.0 - ed(6.0, abs(z))));
        a = mix(a, vec3(0.24, 0.245, 0.25), ed(3.18, y));
        a = mix(a, vec3(0.03, 0.038, 0.045), win);
        pane = floor(z / 1.6);
        if (vL.z > 6.0) { float f = bw(0.98, 1.70, y), b = bw(1.70, 1.92, y); a = mix(a, vec3(0.62, 0.045, 0.045), f); a = mix(a, vec3(0.035, 0.085, 0.36), b); }
      } else if (part == 3) { // 전철 얼굴
        a = vec3(0.34, 0.34, 0.33); gloss = 0.7;
        a = mix(a, vec3(0.62, 0.045, 0.045), bw(0.98, 1.70, y));
        a = mix(a, vec3(0.035, 0.085, 0.36), bw(1.70, 1.92, y));
        float glass = bw(1.92, 3.24, y) * (1.0 - ed(1.20, x));
        a = mix(a, vec3(0.014, 0.017, 0.020), glass); gloss = mix(gloss, 1.0, glass);
        a = mix(a, vec3(0.10), glass * (seam(y - 2.80, 0.03) + seam(vL.x - 0.42, 0.025) * step(y, 2.8)));
        glow += vec3(0.55, 0.52, 0.42) * glass * uLamp * step(y, 2.78) * (role == 2 ? 0.05 : 0.10); // 운전실
        float r = length(vec2(x - 0.98, y - 1.33));
        a = mix(a, vec3(0.10), 1.0 - ed(0.21, r));
        a = mix(a, vec3(0.78), 1.0 - ed(0.16, r));
        float lamp = 1.0 - ed(0.16, r);
        if (head) glow += vec3(7.0, 6.3, 4.8) * lamp * uLamp;
        float tail = 1.0 - ed(0.085, length(vec2(x - 0.70, y - 1.33)));
        a = mix(a, vec3(0.30, 0.015, 0.01), tail);
        if (role == 2) glow += vec3(5.0, 0.16, 0.06) * tail * uLamp;
      } else if (part >= 40) {
        a = word(vU, sx, sy).rgb; a *= a; gloss = 0.1;
        if (part == 41) glow += a * (0.8 + 2.2 * uLamp); // 행선지는 낮에도 켜져 있다
      } else gloss = 0.0;
      a = mix(a, vec3(0.86, 0.88, 0.92), uWhite * smoothstep(0.75, 0.95, N.y) * 0.7);
      float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * 0.12, N), nf = nightFar(vP);
      vec3 c = a * (uLightCol * max(dot(N, uLightDir), 0.0) * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nf + lampLight(vP, N));
      vec3 R = reflect(-V, N);
      float fr = pow(1.0 - max(dot(N, V), 0.0), 3.0);
      c += (skyBase(vec3(R.x, abs(R.y) + 0.02, R.z)) * (0.06 + 0.42 * fr) * nf + uLightCol * sh * 0.35 * pow(max(dot(R, uLightDir), 0.0), 36.0)) * mix(gloss, 1.0, win);
      // 객차 창: 환한 실내등이 창마다 조금씩 다르게
      c += (part == 1 ? vec3(2.7, 2.2, 1.35) : vec3(2.3, 2.45, 2.3)) * win * uLamp * (0.65 + 0.5 * hash12(vec2(pane, floor(vK.y * 3.0) + 2.0)));
      gl_FragColor = vec4(applyFog(c + glow, vP), 1.0);
    }`})),dh=1.15,fh=e=>e.toFixed(3),ph=(e,t,n,r)=>`bw(${fh(e)}, ${fh(t)}, x) * bw(${fh(n)}, ${fh(r)}, y)`,mh=(...e)=>e.reduce((e,t)=>`max(${e}, ${t})`),hh=`t < 0.36 ? vec3(0.56, 0.56, 0.545) : t < 0.54 ? vec3(0.030, 0.032, 0.037) : t < 0.74 ? vec3(0.19, 0.20, 0.215) : t < 0.84 ? vec3(0.42, 0.43, 0.44) : t < 0.92 ? vec3(0.040, 0.095, 0.24) : t < 0.96 ? vec3(0.33, 0.025, 0.022) : vec3(0.10, 0.15, 0.13)`;function gh(e,t,n,r,i,a=0){let o=([e,a])=>{let o=Math.min(1,Math.max(0,(a-r)/(i[1][1]-r))),s=t+(n-t)*o,c=.13;return[[-t,r-.03,e],[-s,a-.05*o,e],[-s+c,a,e],[s-c,a,e],[s,a-.05*o,e],[t,r-.03,e]]},s=i.length-2;e.loft(i.map(o),(e,t)=>t===0||t===4||e===0||e===s?1:a)}var _h=(e,t,n,r)=>{for(let i of n)for(let n of[-1,1])e.wheel(n*(t/2+.012),i,r,2,3,.2,14)},vh=(e,t,n,r)=>{if(!e.lite)for(let i of[-1,1])e.box(i>0?t/2-.02:-t/2-.17,i>0?t/2+.17:-t/2+.02,n,n+.13,r-.1,r+.06,0)},yh=(e,t,n=.14)=>e.loft(t.map(([e,t,r,i])=>ah(e,t,r,i,t*.93,n)),0,0,0),bh={top:[[-2.02,.99],[-.85,1.36],[-.2,1.42],[.3,1.39],[1.22,.9]],w:1.82,l:4.65,h:1.42,slow:1,axles:[-1.36,1.36],wheel:.33,face:{x:.7,y:.7},rear:{x:.62,y:.9},paint:hh,front:mh(`bw(0.46, 0.86, x) * bw(0.645 + (x - 0.46) * 0.12, 0.70 + (x - 0.46) * 0.17, y)`,ph(0,.46,.648,.662)),back:mh(ph(0,.84,.905,.945),`bw(0.55, 0.84, x) * bw(0.80 + (0.84 - x) * 0.3, 0.92, y)`),shape(e){yh(e,[[-2.32,.76,.36,.86],[-2.24,.86,.28,1],[-1.6,.91,.24,.99],[0,.91,.22,.94],[.95,.91,.22,.9],[1.75,.89,.24,.8],[2.15,.83,.26,.72],[2.3,.72,.3,.64]]),gh(e,.8,.58,.95,this.top),_h(e,1.82,this.axles,this.wheel),vh(e,1.82,.93,.72),e.sign(`hyundai`,`F`,[0,.685,2.33],.2,40),e.sign(`hyundai`,`B`,[0,.72,-2.335],.2,40)}},xh={top:[[-1.92,1.02],[-.98,1.41],[-.3,1.46],[.32,1.43],[1.3,.95]],w:1.88,l:5.04,h:1.46,slow:1,axles:[-1.46,1.44],wheel:.35,face:{x:.72,y:.68},rear:{x:.72,y:.8},paint:hh,front:mh(ph(0,.84,.695,.722),ph(.62,.78,.46,.6)),back:ph(0,.86,.785,.818),shape(e){yh(e,[[-2.52,.84,.34,.96],[-2.4,.91,.27,1.02],[-1.5,.94,.24,1.02],[0,.94,.22,.97],[1.05,.94,.22,.95],[1.95,.93,.24,.9],[2.38,.89,.26,.86],[2.5,.83,.3,.79]]),gh(e,.83,.6,.98,this.top),_h(e,1.88,this.axles,this.wheel),vh(e,1.88,.97,.78),e.sign(`hyundai`,`F`,[0,.765,2.525],.17,40),e.sign(`hyundai`,`B`,[0,.7,-2.53],.2,40)}},Sh={top:[[-2.33,1.12],[-2.16,1.71],[-.4,1.76],[.42,1.72],[1.12,1.1]],w:1.9,l:4.83,h:1.76,slow:.98,axles:[-1.42,1.4],wheel:.38,face:{x:.74,y:.98},rear:{x:.7,y:.66},paint:hh,front:mh(ph(.6,.68,.86,1.06),ph(.8,.88,.86,1.06),ph(0,.84,.945,.975)),back:mh(ph(.52,.6,.58,.76),ph(.78,.86,.58,.76),ph(0,.84,.655,.685)),shape(e){yh(e,[[-2.41,.9,.4,1.06],[-2.34,.95,.34,1.12],[0,.95,.3,1.1],[1.25,.95,.3,1.1],[2.1,.94,.32,1.09],[2.34,.91,.34,1.07],[2.41,.88,.38,1.02]],.1),gh(e,.88,.76,1.1,this.top);for(let t of[-1,1])e.box(t*.62-.03,t*.62+.03,1.72,1.8,-1.9,.2,4);for(let t of[-1,1])e.quad([t*.885,1.08,-2.28],[t*.885,1.08,-1.75],[t*.775,1.68,-1.85],[t*.775,1.68,-2.14],[t,.2,0],0);_h(e,1.9,this.axles,this.wheel),vh(e,1.9,1.12,.78),e.sign(`hyundai`,`F`,[0,1.02,2.425],.2,40),e.sign(`hyundai`,`B`,[0,.95,-2.42],.2,40)}},Ch={top:[[-2.2,1.08],[-1.62,1.57],[-.5,1.66],[.35,1.61],[1.28,1]],w:1.87,l:4.63,h:1.66,slow:1,axles:[-1.34,1.36],wheel:.36,face:{x:.66,y:.8},rear:{x:.72,y:.98},paint:hh,front:mh(`bw(0.42, 0.86, x) * bw(0.80 + (x - 0.42) * 0.16, 0.86 + (x - 0.42) * 0.2, y)`,`bw(0.40, 0.72, x) * bw(0.68 + (x - 0.4) * 0.16, 0.76 + (x - 0.4) * 0.1, y)`),back:mh(ph(0,.88,.99,1.02),ph(.6,.66,.8,1),ph(.78,.84,.8,1)),shape(e){yh(e,[[-2.31,.86,.4,1],[-2.2,.92,.33,1.08],[-1.2,.935,.3,1.07],[.4,.935,.28,1.03],[1.15,.93,.28,1],[1.9,.91,.3,.94],[2.2,.87,.32,.88],[2.31,.8,.36,.78]]),gh(e,.85,.66,1.05,this.top),_h(e,1.87,this.axles,this.wheel),vh(e,1.87,1.04,.76),e.sign(`hyundai`,`F`,[0,.8,2.325],.2,40),e.sign(`hyundai`,`B`,[0,.9,-2.325],.2,40)}},wh={top:[[.94,1.22],[1,1.92],[1.4,1.97],[1.78,1.92],[2.3,1.14]],w:1.74,l:5.1,h:1.97,slow:.9,axles:[-1.45,1.55],wheel:.32,face:{x:.64,y:.8},rear:{x:.68,y:.66},paint:`t < 0.62 ? vec3(0.035, 0.12, 0.38) : vec3(0.64, 0.64, 0.63)`,front:ph(.5,.78,.72,.88),back:ph(.56,.78,.58,.7),shape(e){e.loft([[.95,.85,.46,1.24],[2.05,.85,.42,1.2],[2.42,.82,.4,1.06],[2.55,.76,.42,.94]].map(([e,t,n,r])=>ah(e,t,n,r,t*.96,.1)),0,0,0),gh(e,.81,.7,1.2,this.top),e.box(-.8,.8,.46,.76,-2.5,.95,4),e.box(-.87,.87,.76,.82,-2.55,.86,5);for(let t of[-1,1])e.box(t>0?.82:-.87,t>0?.87:-.82,.8,1.16,-2.55,.86,0);e.box(-.87,.87,.8,1.16,-2.55,-2.5,0),e.box(-.82,.82,.8,1.9,.82,.88,4),_h(e,1.7,this.axles,this.wheel),vh(e,1.74,1.22,1.95),e.sign(`hyundai`,`F`,[0,.82,2.57],.22,40)}},Th={top:[[1.6,1.42],[1.66,2.22],[2.1,2.28],[2.5,2.22],[3.06,1.34]],w:2.14,l:6.75,h:2.95,slow:.84,axles:[-1.95,2.25],wheel:.42,face:{x:.8,y:.86},rear:{x:.86,y:.8},paint:`t < 0.80 ? vec3(0.66, 0.66, 0.65) : vec3(0.05, 0.13, 0.36)`,front:ph(.66,.96,.78,.95),back:ph(.74,.98,.72,.86),shape(e){e.loft([[1.62,1,.55,1.44],[2.7,1,.5,1.4],[3.18,.98,.48,1.26],[3.36,.92,.5,1.1]].map(([e,t,n,r])=>ah(e,t,n,r,t*.97,.12)),0,0,0),gh(e,.97,.86,1.4,this.top),e.loft([ah(1.62,.84,2.2,2.86,.74,.12),ah(2.35,.78,2.2,2.34,.7,.06)],0,0,0),e.box(-.95,.95,.55,.92,-3.3,1.6,4),e.box(-1.07,1.07,.92,2.95,-3.375,1.52,6),_h(e,2.06,this.axles,this.wheel),vh(e,2.14,1.46,2.75),e.sign(`hyundai`,`F`,[0,.94,3.385],.3,40)}},Eh=2.5,Dh={w:Eh,l:10.9,h:3.2,slow:.86,axles:[-2.75,2.75],wheel:.48,face:{x:.94,y:.82},rear:{x:1.06,y:1.1},paint:`vec3(0.6)`,front:`bw(0.74, 1.12, x) * bw(0.70 + (x - 0.74) * 0.35, 0.86 + (x - 0.74) * 0.5, y)`,back:ph(1,1.14,.82,1.42),shape(e){e.loft([ah(-5.45,1.18,.4,3,1.12,.2),ah(-5.36,1.25,.36,3.06,1.2,.2),ah(5.05,1.25,.36,3.06,1.2,.2),ah(5.36,1.21,.36,3.02,1.14,.22),ah(5.45,1.12,.4,2.92,1.05,.22)],7,7,7),e.box(-.85,.85,3.04,3.26,-2.2,.8,7),_h(e,Eh,this.axles,this.wheel);for(let t of[-1,1])e.box(t*1.42-.12,t*1.42+.12,1.9,2.45,5.42,5.55,4);e.sign(`onyangbus`,`F`,[0,1.13,5.47],.95,50),e.sign(`onyangbus`,`L`,[-1.262,.98,-3.95],1.1,50),e.sign(`onyangbus`,`R`,[1.262,.98,-3.95],1.1,50),e.sign(`asanled`,`F`,[0,2.72,5.475],.95,50),e.sign(`asanled`,`F`,[0,2.72,5.475],.95,51),e.sign(`onyangbus`,`F`,[0,.68,5.47],.62,51);for(let[t,n]of[[`R`,1],[`L`,-1]])e.sign(`eleccity`,t,[n*1.245,2.74,1.2],2.2,51),e.sign(`cheonanbus`,t,[n*1.245,2.74,1.2],3,53);e.sign(`hyundai`,`F`,[0,.92,5.475],.36,40)}},Oh={kr:{models:[bh,xh,Sh,Ch,wh,Th,Dh],share:[.23,.2,.17,.17,.11,.07,.05]}},kh={asan:[0,1],cheonan:[2,3]},Ah=e=>e<2150?`asan`:`cheonan`;function jh(e,t=!1){let n=new ih(t);return e.shape(n),n.geometry()}var Mh=e=>_d(new J({side:2,uniforms:{...Q},vertexShader:`
    attribute vec4 iPos, iDir; attribute float aTone; attribute vec2 aMap;
    varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vM; varying vec2 vU; varying vec3 vK;
    void main() {
      vec3 f = normalize(iDir.xyz), r = normalize(cross(f, vec3(0.0, 1.0, 0.0))), u = cross(r, f);
      vec3 p = position * ${dh} * length(iDir.xyz); // 길이 = 멀리서 서서히 자라나는 정도
      vP = iPos.xyz + r * p.x + u * p.y + f * p.z;
      vN = r * normal.x + u * normal.y + f * normal.z;
      vL = position; vM = normal; vU = aMap; vK = vec3(aTone, iPos.w, iDir.w);
      gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0);
      if (aTone > 49.5 && abs(aTone - 50.0 - floor(iPos.w)) > 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // 다른 버스의 글자
    }`,fragmentShader:ud+oh+`
    varying vec3 vP; varying vec3 vN; varying vec3 vL; varying vec3 vM; varying vec2 vU; varying vec3 vK;
    void main() {
      vec3 N = normalize(vN), V = normalize(cameraPosition - vP), glow = vec3(0.0);
      const float L = ${fh(e.l/2)}, W = ${fh(e.w/2)}, R0 = ${fh(e.wheel)};
      vec2 sx = dFdx(vU), sy = dFdy(vU);
      float t = vK.y, x = abs(vL.x), y = vL.y, z = vL.z; int part = int(vK.x + 0.5);
      bool nose = vM.z > 0.45 && z > L * 0.86, tail = vM.z < -0.45 && z < -L * 0.86;
      vec3 a = ${e===Dh?`vec3(0.6)`:e.paint}; float gloss = 0.6, body = 0.0;
      if (part == 0) body = 1.0;
      else if (part == 1) { a = vec3(0.020, 0.026, 0.032); gloss = 1.0;
        ${e.top?`// 옆 창: 지붕 선을 따라 도는 차체와 고무 테, 검은 가운데 기둥
        if (abs(vM.x) > 0.5) { float e = 9.0; ${e.top.slice(1).map((t,n)=>`e = min(e, span(vec2(z, y), vec2(${fh(e.top[n][0])}, ${fh(e.top[n][1])}), vec2(${fh(t[0])}, ${fh(t[1])})));`).join(` `)}
          float pil = max(seam(z - ${fh((e.top[0][0]+e.top[e.top.length-1][0])/2+.28)}, 0.045), ${e.l>5.05||e.top.length<5?`0.0`:`seam(z - ${fh(e.top[0][0]*.62)}, 0.035)`});
          a = mix(a, vec3(0.012), max(pil, 1.0 - ed(0.105, e))); gloss = mix(gloss, 0.35, pil); float rim = 1.0 - ed(0.078, e); a = mix(a, ${e.paint}, rim); gloss = mix(gloss, 0.6, rim); }`:``}
      }
      else if (part == 2) { a = vec3(0.020); gloss = 0.0; }
      else if (part == 3) { // 다섯 살 두 겹 휠, 테, 안쪽의 브레이크 원판
        vec2 q = vec2(y - R0, z - (z > 0.0 ? ${fh(Math.max(...e.axles))} : ${fh(Math.min(...e.axles))})); float r = length(q) / R0, s = abs(fract(atan(q.x, q.y) * 0.7958) - 0.5), w = fwidth(r) + 0.01, k = abs(s - 0.30 - 0.05 * r);
        a = mix(vec3(0.018), vec3(0.13, 0.13, 0.135), step(r, 0.42));
        a = mix(a, vec3(0.38, 0.39, 0.40), max(1.0 - smoothstep(0.055 / (0.35 + r), 0.055 / (0.35 + r) + 0.05, k), max(1.0 - smoothstep(0.13, 0.13 + w, r), smoothstep(0.555, 0.555 + w, r)))); gloss = 0.4; }
      else if (part == 4) { a = vec3(0.028); gloss = 0.15; }
      else if (part == 5) { a = vec3(0.17, 0.16, 0.15); gloss = 0.05; }
      else if (part == 6) { // 흰 짐 상자: 은색 테두리와 뒷문
        a = vec3(0.64, 0.64, 0.62); gloss = 0.2;
        float e = min(min(y - 0.92, 2.95 - y), min(z + 3.375, 1.52 - z)); if (abs(vM.z) > 0.5) e = min(min(y - 0.92, 2.95 - y), 1.07 - x);
        a = mix(a, vec3(0.33, 0.34, 0.35), 1.0 - ed(0.07, e)); if (vM.z < -0.5) { a *= 1.0 - 0.6 * seam(vL.x, 0.02); a = mix(a, vec3(0.40, 0.41, 0.42), max(seam(x - 0.28, 0.018), seam(x - 0.62, 0.018)) * bw(1.0, 2.85, y)); } // 뒷문 잠금대
        else if (abs(vM.x) > 0.5) a *= 1.0 - 0.16 * seam(mod(z + 0.93, 0.61) - 0.305, 0.012);
        float tape = bw(0.98, 1.05, y); a = mix(a, mix(vec3(0.72), vec3(0.62, 0.03, 0.02), step(0.5, fract((vM.z < -0.5 ? vL.x : z) * 2.2))), tape * step(abs(vM.y), 0.5) * 0.9); // 반사띠
        a *= 0.86 + 0.16 * texture2D(uNoise, vec2(z * 0.21 + vL.x * 0.2, y * 0.35) + t).a;
      }
      ${e===Dh?Nh:``}
      if (part >= 40) { a = word(vU, sx, sy).rgb; a *= a; gloss = 0.1; if (part >= 50) glow += a * uLamp * 0.25; }
      if (body > 0.5) {
        ${e===Dh?``:`
        float side = step(0.5, abs(vM.x));
        // 바퀴 집, 문틈, 아래 덧댐
        ${e.axles.map(e=>`a = mix(a, vec3(0.022), side * (1.0 - ed(R0 + 0.065, length(vec2(z - ${fh(e)}, y - R0)))));`).join(`
        `)}
        a = mix(a, vec3(0.030), 1.0 - ed(${e===Sh||e===Ch?`0.46`:`0.32`}, y));
        a *= 1.0 - side * 0.55 * ed(0.40, y) * ${e===wh||e===Th?`seam(z - ${fh(e.l*.2)}, 0.012)`:`max(seam(z - 0.86, 0.012), max(seam(z + 0.10, 0.012), seam(z + 1.02, 0.012)))`};
        ${e===wh||e===Th?``:`a = mix(a, vec3(0.45), side * 0.7 * bw(0.80, 0.83, y) * max(bw(0.02, 0.20, z), bw(-0.90, -0.72, z)));`}
        if (nose) a = mix(a, vec3(0.022), bw(${e===Sh?`0.40, 0.80`:e===xh?`0.36, 0.68`:e===wh||e===Th?`0.50, 0.66`:`0.38, 0.66`}, y) * (1.0 - ed(W * ${e===xh?`0.80`:`0.70`}, x)));`}
        ${e===Dh?``:`// 옆구리를 따라 접힌 선: 위는 빛을 받고 아래는 그늘진다
        float cr = y - ${fh(e===Sh?.86:e===wh||e===Th?1.02:e===Ch?.8:.72)} - z * 0.018; N = normalize(N + vec3(0.0, side * (0.30 * exp(-pow((cr - 0.035) / 0.035, 2.0)) - 0.34 * exp(-pow((cr + 0.045) / 0.045, 2.0))), 0.0));
        a *= 1.0 - 0.45 * (1.0 - side) * step(0.6, vM.y) * step(0.0, z) * seam(x - W * 0.80, 0.010); // 보닛 틈
        if (nose) a = mix(a, vec3(0.10), step(a.r + a.g + a.b, 0.07) * step(0.36, y) * max(seam(mod(y, 0.045) - 0.022, 0.006), seam(mod(vL.x, 0.09) - 0.045, 0.006)) * step(x, W * 0.62));`}
        if (nose || tail) { // 등과 번호판
          a = mix(a, ${e===Dh||e===Th||e===wh?`vec3(0.62, 0.44, 0.03)`:`vec3(0.60)`}, (1.0 - ed(0.26, x)) * bw(0.42, 0.54, y));
          if (nose) { float e = ${e.front}; a = mix(a, vec3(0.66, 0.69, 0.72), e); glow += vec3(7.0, 6.3, 4.8) * e * uLamp + vec3(0.35) * e * uLightCol.r * 0.5; }
          else { float e = ${e.back}; a = mix(a, vec3(0.30, 0.012, 0.010), e); glow += vec3(5.0, 0.16, 0.06) * e * (uLamp * 0.7 + vK.z * 0.9); }
        }
      }
      if (part < 40) a = mix(a, vec3(0.86, 0.88, 0.92), uWhite * smoothstep(0.75, 0.95, N.y) * 0.55 * step(0.5, gloss));
      float sh = cloudShadow(vP) * sunShadow(vP + uLightDir * 0.12, N), nf = nightFar(vP);
      vec3 c = a * (uLightCol * max(dot(N, uLightDir), 0.0) * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nf + lampLight(vP, N));
      vec3 R = reflect(-V, N);
      // 광택 도장: 위로는 하늘이, 아래로는 길바닥이 비쳐 옆면에 지평선이 생긴다
      vec3 env = mix((uAmbGnd + uLightCol * sh * 0.25) * 0.10, skyBase(vec3(R.x, abs(R.y) + 0.02, R.z)) * mix(0.55, 1.0, smoothstep(0.0, 0.35, R.y)), smoothstep(-0.04, 0.05, R.y));
      c += (env * (0.065 + 0.5 * pow(1.0 - max(dot(N, V), 0.0), 3.0)) * nf + uLightCol * sh * 0.5 * pow(max(dot(R, uLightDir), 0.0), 40.0)) * gloss;
      gl_FragColor = vec4(applyFog(c + glow, vP), 1.0);
    }`})),Nh=`
      if (part == 7) {
        body = 1.0; gloss = 0.45;
        int look = int(floor(t));
        float side = step(0.5, abs(vM.x)), up = step(0.6, vM.y), right = step(0.0, vL.x), face = 1.0 - side - up, win = 0.0, dark = 0.0;
        if (look == 0) { // 흰 지붕, 주황 몸, 뒤 아래로 남색
          a = vec3(0.66, 0.235, 0.022);
          float navy = 1.0 - ed(-1.6 - (y - 0.9) * 0.9, z);
          a = mix(a, vec3(0.025, 0.040, 0.15), navy * (1.0 - ed(2.62, y)));
          a = mix(a, vec3(0.66, 0.66, 0.64), max(ed(2.62, y), up));
          a = mix(a, vec3(0.68, 0.29, 0.03), side * bw(-1.9, -0.9, z - (y - 2.0) * 0.4) * ed(1.5, y) * (1.0 - up)); // 창을 가르는 노란 주황 띠
          if (nose) a = mix(a, vec3(0.030, 0.034, 0.045), 1.0 - ed(0.62, y));
        } else if (look == 1) { // 온통 파랑, 창 위 검은 띠와 초록 선
          a = vec3(0.026, 0.115, 0.38);
          a = mix(a, vec3(0.16, 0.44, 0.72), side * step(0.5, fract(floor(z * 1.6 + y * 1.1) * 0.37 + floor(y * 2.2 - z * 0.9) * 0.61)) * bw(3.3, 4.9, z) * (1.0 - ed(1.35, y)));
          dark = side * bw(2.58, 2.90, y);
          a = mix(a, vec3(0.10, 0.52, 0.08), side * seam(y - 2.955 + 0.0015 * (z - 1.0) * (z - 1.0), 0.028));
        } else if (look == 2) a = vec3(0.19, 0.42, 0.075); // 연두
        else { a = vec3(0.56, 0.075, 0.030); dark = side * bw(2.58, 2.92, y); } // 붉은 주황
        a = mix(a, vec3(0.022), dark);
        // 옆 창
        float q = abs(fract((z + 0.2) / 1.42) - 0.5) * 1.42;
        float glass = side * bw(1.50, 2.52, y) * bw(-4.85, 4.95, z);
        win = glass * (1.0 - ed(0.65, q));
        a = mix(a, vec3(0.020, 0.025, 0.030), glass);
        // 앞문과 가운데 문
        float d = min(abs(z - 4.35), abs(z + 0.05)), door = side * right * (1.0 - ed(0.62, d)) * bw(0.48, 2.52, y);
        a = mix(a, vec3(0.030, 0.034, 0.038), door);
        float leaf = door * bw(0.06, 0.54, d) * bw(0.68, 2.38, y);
        win = max(win * (1.0 - door), leaf);
        if (nose) { glass = bw(1.38, 2.94, y) * (1.0 - ed(1.10, x)); a = mix(a, vec3(0.016, 0.020, 0.024), glass); gloss = mix(gloss, 1.0, glass); glow += vec3(1.1, 1.0, 0.75) * glass * (1.0 - ed(2.45, y)) * uLamp * 0.10; }
        else if (tail) { glass = bw(1.85, 2.78, y) * (1.0 - ed(0.98, x)); a = mix(a, vec3(0.018, 0.022, 0.026), glass); gloss = mix(gloss, 1.0, glass); a *= 1.0 - 0.6 * bw(1.52, 1.72, y) * (1.0 - ed(0.8, x)) * step(0.5, fract(vL.x * 9.0)); }
        a = mix(a, vec3(0.022), side * (1.0 - ed(0.56, min(length(vec2(z - 2.75, y - 0.48)), length(vec2(z + 2.75, y - 0.48))))));
        a = mix(a, vec3(0.030), 1.0 - ed(0.42, y));
        glow += vec3(1.35, 1.25, 0.95) * win * uLamp * 0.75;
        gloss = mix(gloss, 1.0, win);
      }`;function Ph(e,t){let n=((e+t*26/2)%26+26)%26;return n<9.8?`green`:n<11.8?`yellow`:`red`}var Fh=240,Ih=4;function Lh(e){let t=[];for(let n=0;n<e.length;){let r=e[n]/100,i=e[n+1]===1,a=e[n+1]===2,o=e[n+2],s=e[n+3];n+=4;let c=[],l=[],u=[0];for(let t=0;t<o;t++,n+=2){let r=e[n]/16,i=(e[n+1]>>1)/16;c.push([r,iu(r,i),i]),l.push((e[n+1]&1)==1),t&&u.push(u[t-1]+Math.hypot(r-c[t-1][0],i-c[t-1][2]))}for(let e=0;e<o;e++){if(!l[e])continue;let t=e;for(;t+1<o&&l[t+1];)t++;let n=9;for(let r=Math.max(0,e-1);r<Math.min(o-1,t+1);r++)for(let e=0;e<1;e+=.25)n=Math.min(n,iu(c[r][0]+(c[r+1][0]-c[r][0])*e,c[r][2]+(c[r+1][2]-c[r][2])*e));if(n>1.2){l.fill(!1,e,t+1),e=t;continue}let r=Math.max(0,e-1),i=Math.min(o-1,t+1),a=Math.max(2.6,c[r][1]),s=Math.max(2.6,c[i][1]),d=u[i]-u[r]||1,f=Math.max(Math.min(3,d*.02),Math.min(8.4-(a+s)/2,d*.035));for(let n=e;n<=t;n++){let e=(u[n]-u[r])/d;c[n][1]=Math.max(2.8,a+(s-a)*e+Math.sin(e*Math.PI)*f)}e=t}let d=[];for(let t=0;t<s;t++,n+=2)d.push([e[n],e[n+1]&1,(e[n+1]>>1)/10]);t.push({way:{hw:r,pts:c,at:u,deck:l,stops:d.sort((e,t)=>e[0]-t[0])},one:i,quiet:a})}return t}var Rh=new J({transparent:!0,depthWrite:!1,blending:2,uniforms:{...Q,uPx:{value:900}},vertexShader:`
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
    }`,fragmentShader:ud+`
    varying vec3 vC; varying vec3 vP;
    void main() {
      float r = length(gl_PointCoord - 0.5) * 2.0;
      if (r > 1.0) discard;
      gl_FragColor = vec4(vC * (exp(-r * r * 9.0) * 1.4 + 0.18 * (1.0 - r) * (1.0 - r)) * (1.0 - fogAmount(vP, cameraPosition)), 1.0);
    }`}),zh=class{max;pos;dir;points;n=0;constructor(e){this.max=e;let t=new dr;t.setAttribute(`position`,this.pos=new q(new Float32Array(e*3),3).setUsage(Ue)),t.setAttribute(`aDir`,this.dir=new q(new Float32Array(e*4),4).setUsage(Ue)),this.points=new mi(t,Rh),this.points.frustumCulled=!1}static pixels(e){Rh.uniforms.uPx.value=e}begin(){this.n=0}add(e,t,n,r,i,a,o){this.n>=this.max||(this.pos.setXYZ(this.n,e,t,n),this.dir.setXYZW(this.n++,r,i,a,o))}end(){this.points.visible=this.n>0&&Q.uLamp.value>.01,this.points.geometry.setDrawRange(0,this.n),this.pos.clearUpdateRanges(),this.dir.clearUpdateRanges(),this.pos.addUpdateRange(0,this.n*3),this.dir.addUpdateRange(0,this.n*4),this.pos.needsUpdate=this.dir.needsUpdate=!0}};function Bh(){let e=[],t=[],n=[],r=(r,i,a,o,s,c,l)=>{let u=[[[[r,a,c],[i,a,c],[i,o,c],[r,o,c]],[0,0,1]],[[[i,a,s],[r,a,s],[r,o,s],[i,o,s]],[0,0,-1]],[[[i,a,c],[i,a,s],[i,o,s],[i,o,c]],[1,0,0]],[[[r,a,s],[r,a,c],[r,o,c],[r,o,s]],[-1,0,0]],[[[r,o,c],[i,o,c],[i,o,s],[r,o,s]],[0,1,0]]];for(let[r,i]of u)for(let a of[0,1,2,0,2,3])e.push(...r[a]),t.push(...i),n.push(l)};r(-.12,.12,0,6.3,-.12,.12,0),r(-4.6,0,5.9,6.08,-.08,.08,0),r(-4.9,-2.7,5.45,6.2,-.16,.16,1),r(-.32,.32,2.4,3.6,.1,.34,4);for(let e=0;e<3;e++)r(-4.8+e*.7,-4.2+e*.7,5.54,6.12,.16,.2,5+e);let i=new dr;return i.setAttribute(`position`,new q(new Float32Array(e),3)),i.setAttribute(`normal`,new q(new Float32Array(t),3)),i.setAttribute(`aTone`,new q(new Float32Array(n),1)),i}var Vh=`
  // 0 초록 1 노랑 2 빨강
  int state(float ph) { float k = mod(uSig + ph * ${13 .toFixed(1)}, ${26 .toFixed(1)}); return k < ${9.8.toFixed(1)} ? 0 : k < ${11.8.toFixed(1)} ? 1 : 2; }
  vec3 tone(int s) { return s == 0 ? vec3(0.05, 1.0, 0.42) : s == 1 ? vec3(1.0, 0.55, 0.03) : vec3(1.0, 0.05, 0.025); }`,Hh={value:0},Uh=_d(new J({uniforms:{...Q,uSig:Hh},vertexShader:`attribute vec4 iPos; attribute vec2 iVar; attribute float aTone; varying vec3 vP; varying vec3 vN; varying vec2 vK;
    void main() { float c = cos(iPos.w), s = sin(iPos.w); mat3 r = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); vP = iPos.xyz + r * position; vN = r * normal; vK = vec2(aTone, iVar.x); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:ud+`uniform float uSig;`+Vh+`
    varying vec3 vP; varying vec3 vN; varying vec2 vK;
    void main() {
      vec3 N = normalize(vN), a = vK.x < 0.5 ? vec3(0.42, 0.44, 0.45) : vec3(0.025, 0.03, 0.03), glow = vec3(0.0);
      int s = state(vK.y);
      if (vK.x > 4.5) { int k = int(vK.x + 0.5) - 5; bool on = k == 2 - s; a = vec3(0.03); if (on) glow = tone(s) * mix(1.5, 4.5, uLamp); } // 왼쪽부터 빨강·노랑·초록
      else if (vK.x > 3.5) glow = (s == 2 ? tone(0) : tone(2)) * mix(0.4, 1.5, uLamp) * step(0.5, N.z * N.z + N.x * N.x) * 0.5; // 보행 신호
      float sh = cloudShadow(vP) * sunShadow(vP, N);
      vec3 c = a * (uLightCol * max(dot(N, uLightDir), 0.0) * sh + mix(uAmbGnd, uAmbSky, N.y * 0.5 + 0.5) * nightFar(vP) + lampLight(vP, N)) + glow;
      gl_FragColor = vec4(applyFog(c, vP), 1.0);
    }`})),Wh=new J({transparent:!0,depthWrite:!1,blending:2,uniforms:{...Q,uSig:Hh,uPx:Rh.uniforms.uPx},vertexShader:`attribute vec4 aSig; uniform float uSig, uPx, uLamp; varying vec3 vC; varying vec3 vP;`+Vh+`
    void main() {
      vP = position; int s = state(aSig.w);
      vec3 to = cameraPosition - position; float d = length(to), f = smoothstep(-0.05, 0.4, dot(to / d, aSig.xyz));
      vec3 p = position + vec3(aSig.z, 0.0, -aSig.x) * (s == 0 ? 0.7 : s == 1 ? 0.0 : -0.7);
      vC = tone(s) * f * uLamp * 1.5;
      gl_Position = f * uLamp < 0.01 || d > 5200.0 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(p, 1.0);
      gl_PointSize = clamp(2.6 * uPx / d, 2.2, 70.0);
    }`,fragmentShader:ud+`varying vec3 vC; varying vec3 vP;
    void main() { float r = length(gl_PointCoord - 0.5) * 2.0; if (r > 1.0) discard; gl_FragColor = vec4(vC * (exp(-r * r * 8.0) + 0.15 * (1.0 - r)) * (1.0 - fogAmount(vP, cameraPosition)), 1.0); }`}),Gh=class{radius;fleet;group=new un;lanes=[];kit=[];beams;signs=[];movers=[];cars=[];scan=0;seed=1;per;count=0;constructor(e,t,n=Oh.kr){this.radius=e,this.fleet=n,this.per=t;let r=n.models.map(Mh);for(let e of[!1,!0])n.models.forEach((n,i)=>{let a=jh(n,e),o=new va;for(let e of Object.keys(a.attributes))o.setAttribute(e,a.attributes[e]);let s=new Ur(new Float32Array(t*4),4).setUsage(Ue),c=new Ur(new Float32Array(t*4),4).setUsage(Ue);o.setAttribute(`iPos`,s),o.setAttribute(`iDir`,c),o.instanceCount=0,o.boundingSphere=new rr(new U,1e6);let l=new zr(o,r[i]);l.frustumCulled=!1,this.kit.push({mesh:l,pos:s,dir:c,n:0}),this.cars.push(l),e||this.movers.push(l),this.group.add(l)});this.beams=new zh(t*8),this.group.add(this.beams.points)}build(e,t,n){if(this.lanes.length)return;let r=(e,t,n,r)=>this.lanes.push({way:e,dir:t,off:n,speed:r,cars:[],lo:0,hi:0,on:!1,road:e.deck.length>0,gy:null});for(let{way:e,one:t,quiet:i}of n){if(i)continue;let n=e.hw>6?16:e.hw>5?13:11;if(t)for(let t of e.hw>5?[-2,2]:[0])r(e,1,t,n);else for(let t of[1,-1])for(let i of e.hw>10?[1.8,5.1,8.5]:e.hw>6?[1.8,5.1]:[e.hw*.46])r(e,t,i,n)}for(let e of t)if(e.kind===2)for(let t of[-1.9,2])r({hw:4.6,pts:e.pts,at:e.at,deck:[],stops:[]},1,t,t<0?27:22);let i=e.sig.length/5,a=new Float32Array(i*6),o=new Float32Array(i*3),s=new Float32Array(i*4);for(let t=0;t<i;t++){let n=e.sig[t*5],r=e.sig[t*5+1],i=e.sig[t*5+2]/1e3,c=e.sig[t*5+3]/10+.9,l=e.sig[t*5+4],u=Math.sin(i),d=-Math.cos(i),f=-d,p=u,m=n+f*c,h=r+p*c,g=iu(m,h)-.2,_=Math.atan2(-u,-d);a.set([m,g,h,_,l,t],t*6);let v=Math.cos(_),y=-Math.sin(_);o.set([m-v*3.8,g+5.85,h-y*3.8],t*3),s.set([-u,0,-d,l],t*4)}let c=Bh(),l=new Map;for(let e=0;e<i;e++){let t=Math.floor(a[e*6]/1024)+`,`+Math.floor(a[e*6+2]/1024);(l.get(t)??l.set(t,[]).get(t)).push(e)}for(let e of l.values()){let t=new Float32Array(e.length*6),n=new U;e.forEach((e,r)=>{t.set(a.subarray(e*6,e*6+6),r*6),n.add(new U(a[e*6],a[e*6+1],a[e*6+2]))});let r=new va;for(let e of Object.keys(c.attributes))r.setAttribute(e,c.attributes[e]);let i=(n,r)=>{let i=new Float32Array(e.length*r);for(let a=0;a<e.length;a++)for(let e=0;e<r;e++)i[a*r+e]=t[a*6+n+e];return new Ur(i,r)};r.setAttribute(`iPos`,i(0,4)),r.setAttribute(`iVar`,i(4,2)),r.instanceCount=e.length,r.boundingSphere=new rr(n.divideScalar(e.length),800);let o=new zr(r,Uh);this.signs.push(o),this.group.add(o)}let u=new dr;u.setAttribute(`position`,new q(o,3)),u.setAttribute(`aSig`,new q(s,4));let d=new mi(u,Wh);d.frustumCulled=!1,this.group.add(d)}car(e,t){let{models:n,share:r}=this.fleet,i=n.length-1,a=uu(this.seed,9,402),o=uu(this.seed++,5,401),s=0,c=uu(this.seed,3,403);for(;s<i&&(o-=r[s])>=0;)s++;if(s===i&&!e.way.deck.length&&(s=i-1),s===i){let{pts:n,at:r}=e.way,i=e.dir>0?t:r[r.length-1]-t,a=0;for(;a<r.length-1&&r[a+1]<i;)a++;let o=kh[Ah(n[a][0])];c=o[Math.floor(c*o.length)]+.5}let l=e.speed*(.82+.32*a)*n[s].slow;return{s:t,v:l,want:l,kind:s,len:n[s].l*dh,tint:c,i:0}}level(e,t){let{pts:n,at:r,deck:i}=e.way;if(!e.road)return NaN;let a=e.gy??=new Float32Array(Math.ceil(r[r.length-1]/Ih)+2).fill(NaN),o=t=>{if(a[t]===a[t])return a[t];let o=Math.min(r[r.length-1],t*Ih),s=0,c=r.length-1;for(;c-s>1;){let e=s+c>>1;r[e]<=o?s=e:c=e}let l=n[s],u=n[c],d=r[c]-r[s]||1,f=(o-r[s])/d;if(i[s]||i[c])return a[t]=l[1]+(u[1]-l[1])*f;let p=(u[0]-l[0])/d*e.dir,m=(u[2]-l[2])/d*e.dir;return a[t]=iu(l[0]+(u[0]-l[0])*f-m*e.off,l[2]+(u[2]-l[2])*f+p*e.off)},s=Math.max(0,t)/Ih,c=Math.min(a.length-2,Math.floor(s));return o(c)+(o(c+1)-o(c))*Math.min(1,s-c)}window(e){let t=this.radius;for(let n of this.lanes){let{pts:r,at:i}=n.way,a=-1,o=-1;for(let n=0;n<r.length;n+=3)Math.abs(r[n][0]-e.x)<t&&Math.abs(r[n][2]-e.z)<t&&(a<0&&(a=n),o=n);if(a<0){n.on=!1,n.cars.length=0,n.gy=null;continue}let s=i[i.length-1],c=n.dir>0?i[a]:s-i[Math.min(i.length-1,o+2)],l=n.dir>0?i[Math.min(i.length-1,o+2)]:s-i[a],u=n.way.deck.length?n.way.hw>6?62:84:74,d=(e,t)=>{for(let r=e+u*uu(this.seed++,1,404);r<t;r+=u*(.45+1.1*uu(this.seed++,2,405)))n.cars.push(this.car(n,r))};n.on?(n.cars=n.cars.filter(e=>e.s>c-60&&e.s<l+60),c<n.lo-6&&d(c,n.lo-6),l>n.hi+6&&d(n.hi+6,l)):(n.cars.length=0,d(c,l),n.on=!0),n.lo=c,n.hi=l,n.cars.sort((e,t)=>t.s-e.s);let f=n.cars[n.cars.length-1];(!f||f.s>c+u*(.5+uu(this.seed++,4,406)))&&n.cars.push(this.car(n,c+.5))}}update(e,t,n){Hh.value=t;for(let e of this.signs)e.visible=e.geometry.boundingSphere.center.distanceTo(n)<4200;(this.scan-=e)<=0&&(this.scan=.5,this.window(n));for(let e of this.kit)e.n=0;this.beams.begin(),this.count=0;let r=Q.uLamp.value>.01,i=Math.min(e,.1),a=xd;if(n.y<1500)for(let e of this.lanes){if(!e.on)continue;let{pts:o,at:s,stops:c}=e.way,l=s[s.length-1],u=1/0,d=0,f=0;for(let p of e.cars){let m=u-f/2-p.len/2-p.s-2.2,h=p.want;m<26&&(h=Math.min(h,Math.max(0,m>0?d+(m-4)*.55:0)));for(let[n,r,i]of c)m=(e.dir>0?n:l-n)-i-5.4-p.len/2-p.s,m>-1.5&&m<34&&Ph(t,r)!==`green`&&!(Ph(t,r)===`yellow`&&m<9)&&(h=Math.min(h,m<.8?0:m*.62));let g=h<p.v-.4||p.v<.3;p.v+=Math.max(-9*i,Math.min(2.6*i,h-p.v)),p.v<0&&(p.v=0),p.s+=p.v*i,u=p.s,d=p.v,f=p.len;let _=e.dir>0?p.s:l-p.s;if(_<.5||_>l-.5)continue;let v=Math.min(o.length-2,p.i);for(;v>0&&s[v]>_;)v--;for(;v<o.length-2&&s[v+1]<_;)v++;p.i=v;let y=o[v],b=o[v+1],x=s[v+1]-s[v]||1,S=(_-s[v])/x,C=o[Math.min(o.length-1,v+2)],w=o[Math.max(0,v-1)],T=(b[0]-w[0])*(1-S)+(C[0]-y[0])*S,E=(b[2]-w[2])*(1-S)+(C[2]-y[2])*S,D=(Math.hypot(T,E)||1)*e.dir;T/=D,E/=D;let O=y[0]+(b[0]-y[0])*S-E*e.off,k=y[2]+(b[2]-y[2])*S+T*e.off,A=Math.hypot(O-n.x,k-n.z);if(A>this.radius||A>45&&!a.sees(O,y[1]+(b[1]-y[1])*S,k,16))continue;let ee=y[1]+(b[1]-y[1])*S+.1,j=(b[1]-y[1])/x*e.dir;if(e.road){let t=p.len*.3,n=this.level(e,_+t*e.dir),r=this.level(e,_-t*e.dir);ee=(n+r)/2+.06,j=(n-r)/(2*t)}let te=this.kit[p.kind+(A>Fh?this.fleet.models.length:0)],M=Math.min(1,Math.max(.01,(this.radius*.98-A)/(this.radius*.45)));if(te.n<this.per&&(te.pos.setXYZW(te.n,O,ee,k,p.tint),te.dir.setXYZW(te.n++,T*M,j*M,E*M,+!!g),this.count++),r){let e=p.len/2+.1,{face:t,rear:n}=this.fleet.models[p.kind];for(let r of A<420?[-1,1]:[0]){let i=r*t.x*dh,a=r*n.x*dh;this.beams.add(O+T*e-E*i,ee+t.y*dh+j*e,k+E*e+T*i,T,0,E,0),this.beams.add(O-T*e-E*a,ee+n.y*dh-j*e,k-E*e+T*a,-T,0,-E,g?2:1)}}}}for(let e of this.kit){e.mesh.geometry.instanceCount=e.n,e.mesh.visible=e.n>0;for(let t of[e.pos,e.dir])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*4),t.needsUpdate=!0}this.beams.end()}clear(){for(let e of this.lanes)e.on=!1,e.cars.length=0;this.scan=0}},Kh=[5.4,5,4.6];function qh(e,t){let n=new Map;for(let r of e){let e=r.w??Kh[r.kind],i=r.pts,a=e=>{let t=i[Math.max(0,e-1)],n=i[Math.min(i.length-1,e+1)],r=Math.hypot(n[0]-t[0],n[2]-t[2])||1;return[(n[0]-t[0])/r,(n[2]-t[2])/r]},o=0;for(let s=0;s<i.length-1;s++){let c=i[s],l=i[s+1];if(iu((c[0]+l[0])/2,(c[2]+l[2])/2)>(c[1]+l[1])/2+2.5)continue;let u=Math.floor(c[0]/1536)+`,`+Math.floor(c[2]/1536),d=n.get(u);d||n.set(u,d={pos:[],nor:[],tag:[]});let[f,p]=a(s),[m,h]=a(s+1),g=(e,t,n,r)=>[e[0]-t[1]*n,e[1]+r,e[2]+t[0]*n],_=(e,t,n,i)=>{for(let a of[0,1,2,0,2,3])d.pos.push(...e[a]),d.nor.push(...t),d.tag.push(r.kind*10+n,i[a][0],i[a][1])},v=[f,p],y=[m,h],b=r.at[s],x=r.at[s+1];_([g(c,v,-e,0),g(c,v,e,0),g(l,y,e,0),g(l,y,-e,0)],[0,1,0],0,[[-e,b],[e,b],[e,x],[-e,x]]);for(let t of[-1,1])_([g(c,v,t*e,.9),g(l,y,t*e,.9),g(l,y,t*e,-1.7),g(c,v,t*e,-1.7)],[-p*t,0,f*t],1,[[.9,b],[.9,x],[-1.7,x],[-1.7,b]]),_([g(c,v,t*e,-1.7),g(l,y,t*e,-1.7),g(l,y,0,-2.6),g(c,v,0,-2.6)],[0,-1,0],1,[[0,b],[0,x],[0,x],[0,b]]);o+=x-b;let S=(e,t,n,r,i,a,o)=>{let s=(n,r,i)=>[e+f*n-p*r,i,t+p*n+f*r];for(let e of[-1,1])_([s(-n,e*r,i),s(n,e*r,i),s(n,e*r,a),s(-n,e*r,a)],[-p*e,0,f*e],o,[[0,i],[1,i],[1,a],[0,a]]),_([s(e*n,-r,i),s(e*n,r,i),s(e*n,r,a),s(e*n,-r,a)],[f*e,0,p*e],o,[[0,i],[1,i],[1,a],[0,a]])};if(o>34){o=0;let n=iu(c[0],c[2]);if(c[1]-n>3.4&&(S(c[0],c[2],1.1,2.2,Math.max(n-1,-6),c[1]-1.8,1),t.push(c[0],c[2],c[1])),r.kind<2)for(let t of[-1,1])S(c[0]-p*e*.9*t,c[2]+f*e*.9*t,.11,.11,c[1],c[1]+6.4,2);else s%3==0&&S(c[0]-p*e*.98,c[2]+f*e*.98,.09,.09,c[1],c[1]+7,2)}if(r.kind<2)for(let t of[-.42,.42])_([g(c,v,e*t,5.7),g(l,y,e*t,5.7),g(l,y,e*t,5.78),g(c,v,e*t,5.78)],[0,0,1],2,[[0,0],[0,0],[0,0],[0,0]])}}let r=new Map;for(let[e,t]of n){let n=new dr;n.setAttribute(`position`,new q(new Float32Array(t.pos),3)),n.setAttribute(`normal`,new q(new Float32Array(t.nor),3)),n.setAttribute(`aTag`,new q(new Float32Array(t.tag),3)),n.computeBoundingSphere(),r.set(e,n)}return r}var Jh=()=>_d(new J({side:2,uniforms:{...Q},vertexShader:`attribute vec3 aTag; varying vec3 vP; varying vec3 vN; varying vec3 vT; void main() { vP = position; vN = normal; vT = aTag; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:ud+`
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
          float gone = smoothstep(uCarR * 0.6, uCarR, dist); // 가까이서는 입체 차가 달린다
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
    }`}));function Yh(e){let t=[];for(let n of e){if(n.kind<2)continue;let e=0;for(let r=0;r<n.pts.length-1;r++){let[i,a,o]=n.pts[r],[s,,c]=n.pts[r+1],l=Math.hypot(s-i,c-o)||1;if(e+=l,e<(n.kind===2?46:26)||iu(i,o)>a+2.5)continue;e=0;let u=(n.w??Kh[n.kind])*.98;t.push(i-(c-o)/l*u,a+6.6,o+(s-i)/l*u,.8)}}return t}var Xh=[`metroHead`,`metroCar`,`ktxHead`,`ktxCar`],Zh=[-4880,1692],Qh=class{group=new un;lines=[];trains=[];kits=[];beams=new zh(1200);glows=[];ribbons=[];lampList=[];movers=[];piers=[];lamps(e){if(this.group.visible)for(let t of this.lampList)e.push(t)}build(e,t){if(this.lines.length)return;for(let t=0;t<e.r.length;){let n=e.r[t+1],r=[],i=[0];for(let a=0;a<n;a++)r.push([e.r[t+2+a*3],e.r[t+4+a*3]/10,e.r[t+3+a*3]]),a&&i.push(i[a-1]+Math.hypot(r[a][0]-r[a-1][0],r[a][2]-r[a-1][2]));this.lines.push({kind:e.r[t],pts:r,at:i}),t+=2+n*3}for(let e of t)for(let t=0;t<e.pts.length;t++){if(!e.deck[t])continue;let n=t;for(;n+1<e.pts.length&&e.deck[n+1];)n++;let r=Math.max(0,t-1),i=Math.min(e.pts.length-1,n+1);this.lines.push({kind:3,w:e.hw,pts:e.pts.slice(r,i+1),at:e.at.slice(r,i+1).map(t=>t-e.at[r])}),t=n}this.lampList=Yh(this.lines);let n=new Map;for(let e=0;e<this.lampList.length;e+=4){let t=Math.floor(this.lampList[e]/2048)+`,`+Math.floor(this.lampList[e+2]/2048);(n.get(t)??n.set(t,[]).get(t)).push(...this.lampList.slice(e,e+4))}for(let e of n.values()){let t=new Float32Array(e),n=wm(t,4,20),r=Sm(t,n);this.glows.push({m:r,c:n.center}),this.group.add(r)}this.group.add(this.beams.points);let r=Jh();for(let e of qh(this.lines,this.piers).values()){let t=new zr(e,r);this.ribbons.push(t),this.group.add(t)}for(let e of this.lines){let t=e.at[e.at.length-1];if(e.kind>1||t<3e3)continue;let n=+(e.kind===0),r=n?7e3:4200,i=e=>Math.hypot(e[0]-Zh[0],e[2]-Zh[1]),a=i(e.pts[e.pts.length-1])<i(e.pts[0])?1:-1;for(let i=900,o=0;i<t;i+=r,o++)for(let o of[1,-1])this.trains.push({line:e,s:(i+(o<0?r/2:0))%t,v:o*(n?62:21),n:n?12:9,ktx:n,down:o===a})}let i=uh();Xh.forEach((e,t)=>{let n=this.trains.reduce((e,n)=>e+(n.ktx===t>>1?t%2?n.n-2:2:0),0),r=lh(e),a=new va;for(let e of Object.keys(r.attributes))a.setAttribute(e,r.attributes[e]);let o=new Ur(new Float32Array(n*4),4).setUsage(Ue),s=new Ur(new Float32Array(n*4),4).setUsage(Ue);a.setAttribute(`iPos`,o),a.setAttribute(`iDir`,s),a.instanceCount=0,a.boundingSphere=new rr(new U,1e6);let c=new zr(a,i);c.frustumCulled=!1,this.kits.push({mesh:c,pos:o,dir:s,n:0}),this.movers.push(c),this.group.add(c)}),Tp(this.group)}on(e,t,n){let r=e.at[e.at.length-1];if(t<0||t>=r)return!1;let i=0,a=e.at.length-1;for(;a-i>1;){let n=i+a>>1;e.at[n]<=t?i=n:a=n}let o=(t-e.at[i])/(e.at[a]-e.at[i]||1),s=e.pts[i],c=e.pts[a];for(let e=0;e<3;e++)n[e]=s[e]+(c[e]-s[e])*o,n[e+3]=c[e]-s[e];return!0}update(e,t){if(!this.kits.length)return;let n=Q.uLamp.value>.01;for(let e of this.glows)e.m.visible=n&&Math.hypot(e.c.x-t.x,e.c.z-t.z)<9e3+e.m.geometry.boundingSphere.radius;for(let e of this.ribbons){let n=e.geometry.boundingSphere;e.visible=Math.hypot(n.center.x-t.x,n.center.z-t.z)<ld*.97+n.radius}this.beams.begin();for(let e of this.kits)e.n=0;let r=[];for(let i of this.trains){let a=i.line.at[i.line.at.length-1],o=Math.sign(i.v);if(i.s+=i.v*e,i.s>a+200&&(i.s=-200),i.s<-200&&(i.s=a+200),!(!this.on(i.line,Math.min(a-1,Math.max(1,i.s)),r)||Math.hypot(r[0]-t.x,r[2]-t.z)>5200))for(let e=0;e<i.n;e++){if(!this.on(i.line,i.s-o*e*13.2,r)||Math.hypot(r[0]-t.x,r[2]-t.z)>60&&!xd.sees(r[0],r[1],r[2],22))continue;let a=Math.hypot(r[3],r[5])||1,s=r[3]/a*o,c=r[5]/a*o,l=r[4]/a*o,u=e===i.n-1,d=e===0||u,f=u?-1:1,p=this.kits[i.ktx*2+ +!d];if(p.pos.setXYZW(p.n,r[0]-c*2.3,r[1]+.25,r[2]+s*2.3,e),p.dir.setXYZW(p.n++,s*f,l*f,c*f,e===0?i.down?1:4:u?2:!i.ktx&&e%3==1?3:0),n&&d){let e=(i.ktx?5.1:6.6)*f,t=r[0]-c*2.3+s*e,n=r[2]+s*2.3+c*e,a=i.ktx?.76:u?.7:.98;for(let e of[-a,a])this.beams.add(t-c*e,r[1]+(i.ktx?2:1.58),n+s*e,s*f,0,c*f,u?4:3)}}}this.beams.end();for(let e of this.kits){e.mesh.geometry.instanceCount=e.n,e.mesh.visible=e.n>0;for(let t of[e.pos,e.dir])t.clearUpdateRanges(),t.addUpdateRange(0,e.n*4),t.needsUpdate=!0}}near(e,t,n){let r=null;for(let i of this.lines)i.kind===e&&i.pts.forEach((e,a)=>{let o=Math.hypot(e[0]-t,e[2]-n);if(r&&r.d<=o)return;let s=i.pts[Math.max(0,a-3)],c=i.pts[Math.min(i.pts.length-1,a+3)],l=Math.hypot(c[0]-s[0],c[2]-s[2])||1;r={x:e[0],y:e[1],z:e[2],dx:(c[0]-s[0])/l,dz:(c[2]-s[2])/l,d:o}});return r}};function $h(){let e=new J({uniforms:{...Q},transparent:!0,depthWrite:!0,blending:5,blendSrc:201,blendDst:205,vertexShader:`
      varying vec3 vP;
      void main() { vP = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.0); }`,fragmentShader:ud+`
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
        // 낮게 날 때 바로 앞 수면은 잔잔하게: 종이비행기가 또렷이 비친다
        float close = 1.0 - smoothstep(14.0, 70.0, dist);
        // 잔물결: 가까이서만. 멀어지면 천천히 지워 반짝이는 잡티가 되지 않게
        float ripple = 1.0 - smoothstep(70.0, 460.0, dist);
        vec4 r1 = texture2D(uNoise, vec2(vP.x * 0.86 + vP.z * 0.51, vP.z * 0.86 - vP.x * 0.51) / vec2(17.0, 12.0) - w * 0.040), r2 = texture2D(uNoise, vec2(vP.x * 0.62 - vP.z * 0.78, vP.z * 0.62 + vP.x * 0.78) / vec2(6.3, 5.1) + w.yx * 0.105);
        s += ((r1.rg - 0.5) * 0.060 + (r2.ba - 0.5) * 0.045) * ripple;
        float amp = mix(0.28, 1.35, gust) * 0.95 / (1.0 + dist * 0.0022) * (1.0 - 0.80 * close);
        vec3 N = normalize(vec3(-s.x * amp * 1.9, 1.0, -s.y * amp * 1.9));
        float ndv = max(dot(N, V), 0.0);
        float F = 0.05 + 0.95 * pow(1.0 - ndv, 3.7);
        F = mix(F, min(F, 0.72), smoothstep(300.0, 4000.0, dist) * 0.6);
        F += 0.30 * close * (1.0 - F) * uReflOn;
        vec3 R = reflect(-V, N);
        R.y = abs(R.y) + 0.004;
        R = normalize(R);
        vec3 refl = skyBase(R);
        if (uReflOn > 0.001) {
          vec4 pc = uReflMat * vec4(vP, 1.0);
          vec2 uv = pc.xy / pc.w;
          uv += vec2(N.x * 0.35, N.z * 0.55 + abs(N.x) * 0.25) * (0.35 + 30.0 / (30.0 + dist)) * (1.0 - 0.35 * close);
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
      }`}),t=new Ci(ld*2.2,ld*2.2,24,24);t.rotateX(-Math.PI/2);let n=new zr(t,e);return n.frustumCulled=!1,n.renderOrder=5,n}var eg=class{q=null;asked=!1;none=0;yes=!0;armed=!1;constructor(e,t){let n=t.getContext(),r=!1;e.onBeforeRender=()=>{if(this.armed&&(this.q??=n.createQuery(),this.q)){if(this.asked){if(!n.getQueryParameter(this.q,n.QUERY_RESULT_AVAILABLE))return;this.none=n.getQueryParameter(this.q,n.QUERY_RESULT)?0:this.none+1,this.yes=this.none<8}n.beginQuery(n.ANY_SAMPLES_PASSED_CONSERVATIVE,this.q),this.asked=r=!0}},e.onAfterRender=()=>{r&&=(n.endQuery(n.ANY_SAMPLES_PASSED_CONSERVATIVE),!1)}}},tg=class{wet=new Map;next=0;seen=!1;close=!1;level=0;clear(){this.wet.clear(),this.next=0}at(e,t){let n=e*100003+t,r=this.wet.get(n);if(r===void 0){r=!1;for(let n=0;n<4&&!r;n++)for(let i=0;i<4;i++)if(iu((e+(i+.5)/4)*128,(t+(n+.5)/4)*128)<.3){r=!0;break}this.wet.set(n,r)}return r}update(e,t,n,r,i,a,o=!0){if(i>this.next||i<this.next-1){this.next=i+.3;let a=Math.floor(e/128),o=Math.floor(t/128);this.seen=this.close=!1;for(let e=-22;e<=22&&!this.seen;e++)for(let t=-22;t<=22;t++){let i=Math.hypot(t,e);if(!(i>22||i>3&&t*n+e*r<i*.55)&&this.at(a+t,o+e)){this.seen=!0;break}}for(let e=-5;e<=5&&this.seen&&!this.close;e++)for(let t=-5;t<=5;t++){let i=Math.hypot(t,e);if(i<5.5&&(i<2||t*n+e*r>i*.5)&&this.at(a+t,o+e)){this.close=!0;break}}}return this.level+=Math.max(-a/2,Math.min(a/1.2,(this.close||this.seen&&o?1:0)-this.level)),this.level}},ng=class{target;cam=new ga;bias=new Ft().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);constructor(){this.target=new Mt(4,4,{type:g,samples:0}),Q.uReflTex.value=this.target.texture}age=0;stale=!0;skip(e){this.age++,e||(this.stale=!0)}setSize(e,t){this.stale=!0,this.target.setSize(Math.max(4,Math.round(e)),Math.max(4,Math.round(t)))}render(e,t,n,r){this.age=0,this.stale=!1;let i=new U().setFromMatrixPosition(n.matrixWorld),a=new U(0,0,-1).transformDirection(n.matrixWorld),o=new U(0,1,0).transformDirection(n.matrixWorld);i.y=-i.y,a.y=-a.y,o.y=-o.y;let s=this.cam;s.position.copy(i),s.up.copy(o),s.lookAt(i.clone().add(a)),s.near=n.near,s.far=n.far,s.projectionMatrix.copy(n.projectionMatrix),s.projectionMatrixInverse.copy(n.projectionMatrixInverse),s.updateMatrixWorld(),Q.uReflMat.value.copy(this.bias).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let c=r.map(e=>e.visible);r.forEach(e=>e.visible=!1),Q.uMirror.value=1,Q.uReflTex.value=null,e.setRenderTarget(this.target),e.clear(),e.render(t,s),Q.uReflTex.value=this.target.texture,Q.uMirror.value=0,r.forEach((e,t)=>e.visible=c[t])}},rg=new URLSearchParams(location.search),ig=(e,t)=>rg.has(e)?Number(rg.get(e)):t,ag=Af(),og=document.getElementById(`scene`);if(!document.createElement(`canvas`).getContext(`webgl2`))throw document.getElementById(`ui`).textContent=Df.nogl[ag],Error(`no webgl2`);var sg=matchMedia(`(pointer: coarse)`).matches,cg=e=>hl.includes(e),lg={get:e=>{try{return localStorage.getItem(e)}catch{return null}},set:(e,t)=>{try{localStorage.setItem(e,t)}catch{}}},ug=[rg.get(`theme`),lg.get(`windpath.theme`)].find(cg),dg=rg.has(`bench`)?`asan`:ug??`asan`,fg={asan:[-4260,-30,62,84],lake:[2270,4110,60,0],farm:[2270,4110,70,0],snow:[2270,4110,80,0]},pg=ig(`seed`,7);ml(pg);var mg=new Jc({canvas:og,antialias:!1,powerPreference:`high-performance`,stencil:!1});mg.autoClear=!1,mg.setClearColor(new K(0,0,0),1),mg.info.autoReset=!1,mg.debug.checkShaderErrors=!1;var hg=new vn,gg=new ga(55,1,1,16e3);Q.uNoise.value=sf();var _g=new hd({cloudSteps:rg.get(`cloud`)===`0`?sg?30:56:sg?44:64,cloudScale:.5,msaa:sg?2:4,cloud3d:cf(),stack:rg.get(`cloud`)!==`0`}),vg=new ng,yg=new Lm(pg,`lake`),bg=new Pp(yg),xg=new im(yg,sg?2200:3e3,sg?900:1200),Sg=new Cm(yg,7e3),Cg=new Im(yg,11300,sg?6200:8600),wg=new Am(yg,sg?1e3:1300),Tg=new Qh,Eg=new rh,Dg=new Gh(sg?1e3:1500,sg?900:1500);Q.uCarR.value=sg?1e3:1500;var Og=new yd(sg?1024:2048,sg?1024:2048,()=>[...Dg.movers,...Tg.movers],e=>xg.simple(e?`far`:`near`)),kg=new Rm(sg?1024:2048,sg?4096:6144),Ag=new Cf,jg=new Wm(sg?1024:1536,1536),Mg=$h(),Ng=new tg,Pg=new eg(Mg,mg),Fg=jd(),Ig=new rf,Lg=new up;hg.add(Lg.group,wf(),bg.group,xg.group,Sg.group,Cg.group,wg.group,Tg.group,Eg.group,Dg.group,Mg,Fg,Ig.mesh);var Rg=(e=!1)=>{let t=[...fg[dg]];if(e&&!rg.has(`x`)&&!rg.has(`z`)){let e=ed(Qu[dg]??$u(Yl()??[t[0]-18944,t[0]+18944,t[1]-13824,t[1]+13824]),t[2]);t.splice(0,4,e.x,e.z,e.y,e.head*180/Math.PI)}let n=ig(`alt`,t[2]),r=ig(`head`,t[3])*Math.PI/180;return{g:Tu(ig(`x`,t[0]),n,ig(`z`,t[1]),r),wind:{...hu(r,rg.has(`alt`)?n:8),nextAlt:50}}},{g:$,wind:zg}=Rg(),Bg=new Fu,Vg=new Zu(Bg),Hg=new ad(Bg),Ug=lg.get(`windpath.camera`)!==`0`;Hg.hold=rg.get(`shot`),xg.grown=(e,t,n)=>Bg.grow(e,t,n),xg.felled=(e,t)=>Bg.fell(e,t),Sg.born=(e,t,n)=>Bg.village(e,t,n);var Wg=rg.has(`bench`),Gg={mirror:!1,shade:!1,cloud:!1},Kg=rg.has(`freeze`)||Wg,qg=!1,Jg=new yf(ig(`time`,vf($.y)));gf(Jg.t,Q);var Yg=new dl,Xg=0,Zg=0,Qg=new Hf,$g=new al(e=>s_.playing(e)),e_=()=>{Yg.start(),$g.start(Yg.context)},t_={sky:!1,land:!0},n_=!1,r_=0,i_=Ud(rg.get(`weather`))??Ud(lg.get(`windpath.weather`)),a_=new Yd(i_??(Kg?`cloud`:[`clear`,`cloud`,`cloud`,`cloud`][Math.floor(Math.random()*4)]),!i_&&!Kg);Kg&&(a_.amount=ig(`cover`,.56),a_.jump());var o_=new Vd(sg?8e3:16e3,sg?11e3:22e3);hg.add(o_.group);var s_=new Vf(ag,dg,qg,i_,Ug,{start:e_,wind:e=>Yg.set(e),music:e=>$g.set(e),home:()=>{},place:e=>{dg=e,lg.set(`windpath.theme`,e),t_={sky:t_?.sky??!1,land:!0}},night:e=>{qg=e,t_={sky:!0,land:t_?.land??!1}},turn:()=>Jg.turn(),camera:e=>{Ug=e,lg.set(`windpath.camera`,e?`1`:`0`)},weather:e=>{lg.set(`windpath.weather`,e??``),a_.pick(e),s_.flying||a_.jump()}});async function c_(){let e=++r_;if(n_=!1,bg.clear(),xg.clear(),Sg.clear(),Cg.clear(),wg.clear(),dg===`asan`){s_.state(!0);try{let t=await Xm(mg.capabilities.maxTextureSize);if(e!==r_)return;yg.place(t)}catch{if(e!==r_)return;dg=`lake`,s_.at(dg),s_.state(!1,!0)}}if(Bg.clear(),Vg.reset(),Hg.reset(),vl(dg),Q.uTheme.value=gl[dg],yg.reset(dg),Cg.active=dg===`asan`,Tg.group.visible=Eg.group.visible=Dg.group.visible=dg===`asan`,dg===`asan`){let e=await Xm();if(!Tg.lines.length){let t=Lh(e.way);Tg.build(e,t.map(e=>e.way)),Dg.build(e,Tg.lines,t),Eg.build(Tg),jg.build(e.roads)}Dg.clear(),s_.state(!1),Bg.decks(Tg.lines,Tg.piers),Bg.landmarks();for(let e of Eg.solids)Bg.box(...e)}else s_.state(!1,dg===`lake`&&!!document.querySelector(`.bad`));Eg.version++;let t=Rg(!0);Object.assign($,t.g),Object.assign(P_,$),Object.assign(zg,t.wind),j_.head=$.heading,j_.pitch=j_.bank=0,Og.refresh(),nv=0,Ng.clear(),n_=!0}(rg.get(`ui`)===`0`||Wg)&&document.getElementById(`ui`).classList.add(`none`);var l_=0,u_=0,d_=new U,f_=()=>Math.max(-.45,Math.min(.6,(zg.alt-$.y)/260));function p_(e,t,n=26){d_.set(e/innerWidth*2-1,1-t/innerHeight*2,.5).unproject(gg).sub(gg.position).normalize();let r=d_.multiplyScalar(n+Math.random()*22).add(gg.position).sub(Fg.position);r.y=Math.max(r.y,-3),r.x-=Math.sin(zg.dirTo)*12,r.z+=Math.cos(zg.dirTo)*12,Yg.gust(.16),Ig.gust(U_,r,zg.dirTo,f_(),zg.power)}var m_=new Map,h_=()=>Math.cos(Hg.heading(j_.head)-$.heading)<0?-1:1;og.addEventListener(`pointerdown`,e=>{s_.hide(),m_.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp,moved:0,flip:h_()}),og.setPointerCapture(e.pointerId)}),og.addEventListener(`pointermove`,e=>{let t=m_.get(e.pointerId);if(!t)return;let n=Math.min(innerWidth,innerHeight);vu(zg,t.flip*(e.clientX-t.x)/n,(t.y-e.clientY)/n,(e.timeStamp-t.t)/1e3,$.heading,$.y);let r=Math.hypot(e.clientX-t.x,e.clientY-t.y)/n;m_.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp,moved:t.moved+r,flip:t.flip}),Qg.add(e.clientX,e.clientY,e.pointerId),l_+=r,l_>.1&&(l_=0,p_(e.clientX,e.clientY))});for(let e of[`pointerup`,`pointercancel`])og.addEventListener(e,t=>{let n=m_.get(t.pointerId);if(n){if(m_.delete(t.pointerId),e_(),e===`pointerup`&&n.moved<.03){yu(zg,n.flip*(t.clientX/innerWidth*2-1),1-t.clientY/innerHeight*2,$.heading,$.y);for(let[e,n]of[[0,0],[-.1,.06],[.09,-.05]])p_(t.clientX+e*innerWidth,t.clientY+n*innerHeight)}else if(zg.sinceTouch<.3)for(let[e,t]of[[.3,.42],[.52,.28],[.72,.5]])p_(innerWidth*e,innerHeight*t)}});var g_=new Set;addEventListener(`keydown`,e=>{e.code.startsWith(`Arrow`)&&(g_.add(e.code),s_.hide(),e.preventDefault())}),addEventListener(`keyup`,e=>g_.delete(e.code)),addEventListener(`blur`,()=>g_.clear()),document.addEventListener(`visibilitychange`,()=>{Yg.sleep(document.hidden),$g.sleep(document.hidden)});var __=devicePixelRatio||1,v_=Math.min(rg.has(`res`)?ig(`res`,1):sg?2:1.5,__),y_=new Bd(v_,Math.min(v_,sg?1.25:.85),Math.min(v_,1.5)),b_=rg.has(`res`)?v_:Math.min(__,sg?2.5:2),x_=0,S_=.001,C_=1,w_=1;function T_(e=y_.now.ratio){let t=mg.getSize(new H);(mg.getPixelRatio()!==b_||t.x!==innerWidth||t.y!==innerHeight)&&(mg.setPixelRatio(b_),mg.setSize(innerWidth,innerHeight,!1)),x_=e;let n=new H(Math.round(innerWidth*e),Math.round(innerHeight*e));_g.setSize(n.x,n.y),vg.setSize(n.x*.5,n.y*.5),gg.aspect=innerWidth/innerHeight;let r=2*Math.atan(Math.tan(82*Math.PI/180/2)/gg.aspect)*180/Math.PI;gg.fov=Math.min(64,Math.max(46,r)),gg.updateProjectionMatrix(),C_=1+.45*Math.min(1,Math.max(0,(1-gg.aspect)/.5)),w_=Math.tan(gg.fov*Math.PI/360)*gg.aspect;let i=n.y/(2*Math.tan(gg.fov*Math.PI/360));S_=1/i,Sg.setPixelScale(i),Lg.setPixelScale(i),zh.pixels(i),Qg.resize()}addEventListener(`resize`,()=>T_()),addEventListener(`orientationchange`,()=>{for(let e of[120,450])setTimeout(()=>T_(),e)}),T_();var E_=new U(0,1,0),D_=new U(1,0,0),O_=new U(0,0,1),k_=new pt,A_=new pt,j_={head:$.heading,pitch:0,bank:0},M_=1/120,N_=0,P_={...$},F_=Q.uEye.value,I_=new U,L_=Iu(),R_=new U,z_=()=>{let e=dg===`asan`?Tl():null;return!!e&&e.clear.some(e=>e[3]>15&&(e[0]-$.x)**2+(e[1]-$.z)**2<330**2)};function B_(e){let t=e>0?1-Math.exp(-e/.75):1;j_.head+=($.heading-j_.head)*t,j_.pitch+=($.pitch*.62-j_.pitch)*t,j_.bank+=($.bank*.34-j_.bank)*t;let n=N_/M_,r=(e,t)=>e+(t-e)*n;if(Fg.position.set(r(P_.x,$.x),r(P_.y,$.y),r(P_.z,$.z)),Fg.quaternion.setFromAxisAngle(E_,-r(P_.heading,$.heading)).multiply(k_.setFromAxisAngle(D_,r(P_.pitch,$.pitch))).multiply(A_.setFromAxisAngle(O_,-r(P_.bank,$.bank))),Hg.place(gg,Fg.position,{dt:e,head:j_.head,pitch:j_.pitch,bank:j_.bank,height:$.y-Math.max(0,iu($.x,$.z)),tight:Vg.low?Vg.squeeze:0,skim:Vg.skim,duck:Vg.duck,touch:zg.sinceTouch,landmark:z_(),back:C_,play:Ug&&s_.flying&&!Kg}),gg.position.y=Math.max(gg.position.y,1.2),Vg.duck>.01){let e=Bg.at(gg.position.x,gg.position.z,gg.position.y,.5,L_);gg.position.y>e.ceil-.8&&Fg.position.y<e.ceil&&(gg.position.y=e.ceil-.8)}gg.updateMatrixWorld(),F_.copy(gg.position).add(V_.off);let i=Hg.heading(j_.head);I_.set(Math.sin(i),0,-Math.cos(i))}var V_={still:!1,off:new U},H_=0,U_=100,W_=0,G_=Q.uCloudOff.value,K_=new H(Math.sin(zg.dir)*6,-Math.cos(zg.dir)*6),q_=Q.uWind.value;function J_(e){let t=+!!g_.has(`ArrowRight`)-!!g_.has(`ArrowLeft`),n=+!!g_.has(`ArrowUp`)-!!g_.has(`ArrowDown`);(t||n)&&(vu(zg,t*.75*e,n*.75*e,e,$.heading,$.y,.75),l_+=.75*e,l_>.075&&(l_=0,p_(innerWidth*(.25+.5*Math.random()),innerHeight*(.3+.35*Math.random())))),bu(zg,$.x,$.y,$.z,U_,e),Vg.step($,zg,U_,e),!rg.has(`time`)&&s_.flying&&(Jg.step($.y,e),qg!==Jg.dark&&s_.sky(qg=Jg.dark))}var Y_=null,X_=0;function Z_(e){requestAnimationFrame(Z_);let t=(e-H_)/1e3,n=performance.now(),r=V_.still?0:Math.min(.1,(e-H_)/1e3||0);if(H_=e,Kg)U_+=r;else for(N_+=r;N_>=M_;)Object.assign(P_,$),J_(M_),U_+=M_,N_-=M_;rv(r);let i=(performance.now()-n)/1e3;ev(r,i),Y_?.beat(t,i),X_=W_>.99?X_+r:0,X_<1.5&&y_.skip();let a=rg.has(`res`)||Wg&&Kg||X_<1.5?null:y_.update(r);a&&(Math.abs(a.ratio-x_)>.001&&T_(a.ratio),xg.fine=a.fine)}var Q_=rg.has(`fps`)?document.body.appendChild(document.createElement(`div`)):null;Q_&&(Q_.style.cssText=`position:fixed;left:calc(12px + env(safe-area-inset-left));top:calc(10px + env(safe-area-inset-top));font:600 15px/1.3 monospace;color:#fff;text-shadow:0 0 4px #000,0 0 2px #000;pointer-events:none`);var $_={n:0,t:0,worst:0,js:0};function ev(e,t){Q_&&($_.n++,$_.t+=e,$_.worst=Math.max($_.worst,e),$_.js+=t,$_.t<1||(Q_.textContent=`${($_.n/$_.t).toFixed(0)} fps · ${($_.worst*1e3).toFixed(0)} ms · js ${($_.js/$_.n*1e3).toFixed(1)} · x${x_.toFixed(2)} · ${y_.now.fine}`,$_.n=$_.t=$_.worst=$_.js=0))}var tv=new bd(mg,hg,_g.scene,()=>Og.rt),nv=0;function rv(e){B_(Kg?0:e),Q.uTime.value=U_+N_,Ag.update(e,j_.head,Q.uNight.value);let{expo:t}=gf(Jg.t,Q);Kg||a_.step(e,dg===`snow`),Zd(Q,a_.air,$.y),_g.expo=t,Q.uAurora.value=Math.min(1,Math.max(0,($.y-1080)/140))*.85;let n=Math.sin(zg.dir),r=-Math.cos(zg.dir);q_.x+=(n*(.45+1.5*zg.power)-q_.x)*Math.min(1,e*.6),q_.y+=(r*(.45+1.5*zg.power)-q_.y)*Math.min(1,e*.6),K_.x+=(n*6-K_.x)*Math.min(1,e/40),K_.y+=(r*6-K_.y)*Math.min(1,e/40),G_.x-=K_.x*e,G_.y-=K_.y*e,xd.set(gg),n_&&(bg.update(F_),xg.update(F_,iu(F_.x,F_.z),e),Sg.update(F_),Cg.update(F_),wg.update(F_),dg===`asan`&&(Tg.update(Kg?0:e,F_),Dg.update(Kg?0:e,U_,F_),Eg.update())),yg.pump(),$g.mood(dg,Jg.t>2.5,e),Mg.position.set(Math.round(F_.x/200)*200,0,Math.round(F_.z/200)*200),Mg.updateMatrixWorld(),o_.update(Kg?1/60:e,gg.position,a_.air.rain,a_.air.snow,S_),Lg.update(e,U_,$,w_,Jg.t),Ig.update(U_,Fg.position,R_.set(Math.sin($.heading),0,-Math.cos($.heading)),zg.dir,f_()*.6,zg.power),(U_>Zg||U_<Zg-1)&&(Zg=U_+.4,Xg=n_?lu($.x,$.y,$.z):0),Yg.update(zg.power,Xg,U_),Qg.draw(),zg.sinceTouch<5&&U_>u_&&(u_=U_+.7,zg.sinceTouch>.3&&p_(innerWidth*(.12+.76*Math.random()),innerHeight*(.12+.5*Math.random()),16)),mg.info.reset(),kg.update(mg,gg,F_,Sg.version+Cg.version+Eg.version,()=>{let e=[];return Sg.lamps(e),Cg.lamps(e),Eg.lamps(e),Tg.lamps(e),new Float32Array(e)}),n_&&dg===`asan`&&jg.update(mg,F_),n_&&!Gg.shade&&Og.update(mg,hg,F_,I_,Math.max(0,iu(F_.x,F_.z)));let i=n_&&!Gg.mirror?(1-Math.min(1,Math.max(0,(F_.y-420)/160)))*(Kg?(Ng.update(F_.x,F_.z,I_.x,I_.z,U_,9,Pg.yes),Ng.level):Ng.update(F_.x,F_.z,I_.x,I_.z,U_,e,Pg.yes)):0;Q.uReflOn.value=i;let a=$.y<60&&iu($.x,$.z)<.3;i>0&&(a||vg.stale||vg.age>=1&&!(Og.busy&&vg.age<2))?(xg.simple(`mirror`),bg.simple(!0),vg.render(mg,hg,gg,[Mg,Ig.mesh,o_.group,wg.group,...F_.y>60?Dg.cars:[]]),bg.simple(!1)):vg.skip(i>0),xg.simple(null),Pg.armed=!0;let o=tv.run(gg);if(nv=n_&&o&&yg.pending<6?nv+1:nv,t_){if(W_=Math.max(0,W_-e/.45),W_<=0){let e=t_;t_=null,(e.sky||e.land)&&(Jg=new yf(ig(`time`,qg?4:vf(fg[dg][2])),qg)),e.land?c_():nv=Math.min(nv,1)}}else nv>3&&(W_=Kg?1:Math.min(1,W_+e/1.8));_g.render(mg,hg,gg,W_*W_*(3-2*W_)),Pg.armed=!1}requestAnimationFrame(Z_),Wg&&(Y_=new vp(mg,{go:(e,t,n,r,i)=>{Object.assign($,{...Tu(e,n,t,r*Math.PI/180)}),Object.assign(P_,$),Object.assign(zg,hu($.heading,n)),j_.head=$.heading,Jg=new yf(i,i>3),Vg.reset(),Hg.reset(),Og.refresh(),Ng.clear(),nv=0},ready:()=>n_&&!t_&&yg.pending===0&&nv>10,draw:()=>{_g.bare=Gg.cloud,rv(1/60),_g.bare=!1},res:e=>T_(e),fly:e=>{if(Kg=!e,e){let e=y_.reset();T_(e.ratio),xg.fine=e.fine}},level:()=>`x${x_.toFixed(2)} f${y_.now.fine}`,cut:Gg,load:()=>[mg.info.programs?.length??0,mg.info.memory.geometries,mg.info.memory.textures]},ag,Math.min(v_,1.5))),Object.assign(window,{__wind:{probeLod:V_,go:(e,t,n,r)=>{Object.assign($,{x:e,y:t,z:n,heading:r*Math.PI/180}),Object.assign(P_,$)},g:$,wind:zg,flyers:Lg,meteors:Ag,sound:Yg,spread:()=>w_,renderer:mg,U:Q,jobs:yg,scene:hg,place:()=>dg,music:$g,traffic:Dg,sky:()=>Jg.t,ready:()=>yg.pending===0&&nv>10,ratio:()=>y_.now.ratio,pace:y_,forest:xg,weather:a_,pipe:_g}});