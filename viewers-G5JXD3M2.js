var vl=0,oa=1,Ml=2;var aa=1,wr=2,fn=3,tn=0,Se=1,Ye=2,Tn=0,$n=1,vs=2,la=3,ca=4,Sl=5,Fn=100,bl=101,Tl=102,wl=103,El=104,Al=200,Cl=201,Rl=202,Il=203,tr=204,er=205,Pl=206,Ll=207,Dl=208,Ul=209,Nl=210,Fl=211,Bl=212,Ol=213,zl=214,Er=0,Ar=1,Cr=2,Kn=3,Rr=4,Ir=5,Pr=6,Lr=7,ha=0,kl=1,Vl=2,wn=0,Gl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,Zl=7;var ua=300,ii=301,si=302,Dr=303,Ur=304,Ms=306,Bn=1e3,Nn=1001,nr=1002,Fe=1003,Jl=1004;var Ss=1005;var en=1006,Nr=1007;var Vn=1008;var on=1009,fa=1010,da=1011,Ui=1012,Fr=1013,Gn=1014,an=1015,Ni=1016,Br=1017,Or=1018,Fi=1020,pa=35902,ma=1021,ga=1022,Ze=1023,Ei=1026,Bi=1027,zr=1028,kr=1029,xa=1030,Vr=1031;var Gr=1033,bs=33776,Ts=33777,ws=33778,Es=33779,Hr=35840,Wr=35841,Xr=35842,qr=35843,Yr=36196,Zr=37492,Jr=37496,$r=37808,Kr=37809,jr=37810,Qr=37811,to=37812,eo=37813,no=37814,io=37815,so=37816,ro=37817,oo=37818,ao=37819,lo=37820,co=37821,As=36492,ho=36494,uo=36495,_a=36283,fo=36284,po=36285,mo=36286;var es=2300,ir=2301,Qs=2302,jo=2400,Qo=2401,ta=2402;var $l=3200,Kl=3201;var ya=0,jl=1,En="",ee="srgb",jn="srgb-linear",ns="linear",ie="srgb";var Jn=7680;var ea=519,Ql=512,tc=513,ec=514,va=515,nc=516,ic=517,sc=518,rc=519,na=35044;var Ma="300 es",Qe=2e3,is=2001;var Sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ka=1234567,Qi=Math.PI/180,Ai=180/Math.PI;function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function Sa(i,t){return(i%t+t)%t}function th(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function eh(i,t,e){return i!==t?(e-i)/(t-i):0}function ts(i,t,e){return(1-e)*i+e*t}function nh(i,t,e,n){return ts(i,t,1-Math.exp(-e*n))}function ih(i,t=1){return t-Math.abs(Sa(i,t*2)-t)}function sh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function rh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function oh(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ah(i,t){return i+Math.random()*(t-i)}function lh(i){return i*(.5-Math.random())}function ch(i){i!==void 0&&(Ka=i);let t=Ka+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hh(i){return i*Qi}function uh(i){return i*Ai}function fh(i){return(i&i-1)===0&&i!==0}function dh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ph(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function mh(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*f,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*_,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*_,a*l);break;case"ZYZ":i.set(c*_,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var An={DEG2RAD:Qi,RAD2DEG:Ai,generateUUID:Oi,clamp:Zt,euclideanModulo:Sa,mapLinear:th,inverseLerp:eh,lerp:ts,damp:nh,pingpong:ih,smoothstep:sh,smootherstep:rh,randInt:oh,randFloat:ah,randFloatSpread:lh,seededRandom:ch,degToRad:hh,radToDeg:uh,isPowerOfTwo:fh,ceilPowerOfTwo:dh,floorPowerOfTwo:ph,setQuaternionFromProperEuler:mh,normalize:Ue,denormalize:Ti},qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],_=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=x;return}if(f!==x||c!==d||l!==p||h!==_){let g=1-a,u=c*d+l*p+h*_+f*x,M=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let U=Math.sqrt(y),D=Math.atan2(U,u*M);g=Math.sin(g*D)/U,a=Math.sin(a*D)/U}let v=a*M;if(c=c*g+d*v,l=l*g+p*v,h=h*g+_*v,f=f*g+x*v,g===1-a){let U=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=U,l*=U,h*=U,f*=U}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+h*f+c*p-l*d,t[e+1]=c*_+h*d+l*f-a*p,t[e+2]=l*_+h*p+a*d-c*f,t[e+3]=h*_-a*f-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),d=c(n/2),p=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*p*_,this._y=l*p*f-d*h*_,this._z=l*h*_+d*p*f,this._w=l*h*f-d*p*_;break;case"YXZ":this._x=d*h*f+l*p*_,this._y=l*p*f-d*h*_,this._z=l*h*_-d*p*f,this._w=l*h*f+d*p*_;break;case"ZXY":this._x=d*h*f-l*p*_,this._y=l*p*f+d*h*_,this._z=l*h*_+d*p*f,this._w=l*h*f-d*p*_;break;case"ZYX":this._x=d*h*f-l*p*_,this._y=l*p*f+d*h*_,this._z=l*h*_-d*p*f,this._w=l*h*f+d*p*_;break;case"YZX":this._x=d*h*f+l*p*_,this._y=l*p*f+d*h*_,this._z=l*h*_-d*p*f,this._w=l*h*f-d*p*_;break;case"XZY":this._x=d*h*f-l*p*_,this._y=l*p*f-d*h*_,this._z=l*h*_+d*p*f,this._w=l*h*f+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ja.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ja.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ro.copy(this).projectOnVector(t),this.sub(Ro)}reflect(t){return this.sub(Ro.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ro=new K,ja=new nn,Vt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],p=n[5],_=n[8],x=s[0],g=s[3],u=s[6],M=s[1],y=s[4],v=s[7],U=s[2],D=s[5],P=s[8];return r[0]=o*x+a*M+c*U,r[3]=o*g+a*y+c*D,r[6]=o*u+a*v+c*P,r[1]=l*x+h*M+f*U,r[4]=l*g+h*y+f*D,r[7]=l*u+h*v+f*P,r[2]=d*x+p*M+_*U,r[5]=d*g+p*y+_*D,r[8]=d*u+p*v+_*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,p=l*r-o*c,_=e*f+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Io.makeScale(t,e)),this}rotate(t){return this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Io=new Vt;function ba(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function oc(){let i=ss("canvas");return i.style.display="block",i}var Qa={};function Qn(i){i in Qa||(Qa[i]=!0,console.warn(i))}function ac(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var tl=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gh(){let i={enabled:!0,workingColorSpace:jn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ie&&(s.r=Mn(s.r),s.g=Mn(s.g),s.b=Mn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ie&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===En?ns:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qn("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qn("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[jn]:{primaries:t,whitePoint:n,transfer:ns,toXYZ:tl,fromXYZ:el,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ee},outputColorSpaceConfig:{drawingBufferColorSpace:ee}},[ee]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:tl,fromXYZ:el,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ee}}}),i}var $t=gh();function Mn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ui,sr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ui===void 0&&(ui=ss("canvas")),ui.width=t.width,ui.height=t.height;let s=ui.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ui}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ss("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Mn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mn(e[n]/255)*255):e[n]=Mn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xh=0,Ci=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Po(s[o].image)):r.push(Po(s[o]))}else r=Po(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Po(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _h=0,Lo=new K,Ce=class i extends Sn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=en,o=Vn,a=Ze,c=on,l=i.DEFAULT_ANISOTROPY,h=En){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_h++}),this.uuid=Oi(),this.name="",this.source=new Ci(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ua)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Bn:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case nr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Bn:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case nr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=ua;Ce.DEFAULT_ANISOTROPY=1;var ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],_=c[9],x=c[2],g=c[6],u=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(_+g)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,v=(p+1)/2,U=(u+1)/2,D=(h+d)/4,P=(f+x)/4,B=(_+g)/4;return y>v&&y>U?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=D/n,r=P/n):v>U?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=D/s,r=B/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=P/r,s=B/r),this.set(n,s,r,e),this}let M=Math.sqrt((g-_)*(g-_)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-_)/M,this.y=(f-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends Sn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ne(0,0,t,e),this.scissorTest=!1,this.viewport=new ne(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ce(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ci(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends rr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},rs=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var or=class extends Ce{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$e):$e.fromBufferAttribute(r,o),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Us.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Us.copy(n.boundingBox)),Us.applyMatrix4(t.matrixWorld),this.union(Us)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qi),Ns.subVectors(this.max,qi),fi.subVectors(t.a,qi),di.subVectors(t.b,qi),pi.subVectors(t.c,qi),Cn.subVectors(di,fi),Rn.subVectors(pi,di),Xn.subVectors(fi,pi);let e=[0,-Cn.z,Cn.y,0,-Rn.z,Rn.y,0,-Xn.z,Xn.y,Cn.z,0,-Cn.x,Rn.z,0,-Rn.x,Xn.z,0,-Xn.x,-Cn.y,Cn.x,0,-Rn.y,Rn.x,0,-Xn.y,Xn.x,0];return!Do(e,fi,di,pi,Ns)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,fi,di,pi,Ns))?!1:(Fs.crossVectors(Cn,Rn),e=[Fs.x,Fs.y,Fs.z],Do(e,fi,di,pi,Ns))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gn=[new K,new K,new K,new K,new K,new K,new K,new K],$e=new K,Us=new un,fi=new K,di=new K,pi=new K,Cn=new K,Rn=new K,Xn=new K,qi=new K,Ns=new K,Fs=new K,qn=new K;function Do(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qn.fromArray(i,r);let a=s.x*Math.abs(qn.x)+s.y*Math.abs(qn.y)+s.z*Math.abs(qn.z),c=t.dot(qn),l=e.dot(qn),h=n.dot(qn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var yh=new un,Yi=new K,Uo=new K,On=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yi.subVectors(t,this.center);let e=Yi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yi.copy(t.center).add(Uo)),this.expandByPoint(Yi.copy(t.center).sub(Uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xn=new K,No=new K,Bs=new K,In=new K,Fo=new K,Os=new K,Bo=new K,ar=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){No.copy(t).add(e).multiplyScalar(.5),Bs.copy(e).sub(t).normalize(),In.copy(this.origin).sub(No);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bs),a=In.dot(this.direction),c=-In.dot(Bs),l=In.lengthSq(),h=Math.abs(1-o*o),f,d,p,_;if(h>0)if(f=o*c-a,d=o*a-c,_=r*h,f>=0)if(d>=-_)if(d<=_){let x=1/h;f*=x,d*=x,p=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d<=-_?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=_?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(No).addScaledVector(Bs,d),p}intersectSphere(t,e){xn.subVectors(t.center,this.origin);let n=xn.dot(this.direction),s=xn.dot(xn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,n,s,r){Fo.subVectors(e,t),Os.subVectors(n,t),Bo.crossVectors(Fo,Os);let o=this.direction.dot(Bo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;In.subVectors(this.origin,t);let c=a*this.direction.dot(Os.crossVectors(In,Os));if(c<0)return null;let l=a*this.direction.dot(Fo.cross(In));if(l<0||c+l>o)return null;let h=-a*In.dot(Bo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,d,p,_,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,d,p,_,x,g)}set(t,e,n,s,r,o,a,c,l,h,f,d,p,_,x,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=_,u[11]=x,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),o=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*f,_=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+_*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=_+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*f,_=l*h,x=l*f;e[0]=d+x*a,e[4]=_*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-_,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*f,_=l*h,x=l*f;e[0]=d-x*a,e[4]=-o*f,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*f,_=a*h,x=a*f;e[0]=c*h,e[4]=_*l-p,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=p*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,_=a*c,x=a*l;e[0]=c*h,e[4]=x-d*f,e[8]=_*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+_,e[10]=d-x*f}else if(t.order==="XZY"){let d=o*c,p=o*l,_=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=o*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=a*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vh,t,Mh)}lookAt(t,e,n){let s=this.elements;return ke.subVectors(t,e),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),Pn.crossVectors(n,ke),Pn.lengthSq()===0&&(Math.abs(n.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),Pn.crossVectors(n,ke)),Pn.normalize(),zs.crossVectors(ke,Pn),s[0]=Pn.x,s[4]=zs.x,s[8]=ke.x,s[1]=Pn.y,s[5]=zs.y,s[9]=ke.y,s[2]=Pn.z,s[6]=zs.z,s[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],p=n[13],_=n[2],x=n[6],g=n[10],u=n[14],M=n[3],y=n[7],v=n[11],U=n[15],D=s[0],P=s[4],B=s[8],m=s[12],b=s[1],C=s[5],E=s[9],G=s[13],Z=s[2],z=s[6],L=s[10],q=s[14],T=s[3],F=s[7],A=s[11],V=s[15];return r[0]=o*D+a*b+c*Z+l*T,r[4]=o*P+a*C+c*z+l*F,r[8]=o*B+a*E+c*L+l*A,r[12]=o*m+a*G+c*q+l*V,r[1]=h*D+f*b+d*Z+p*T,r[5]=h*P+f*C+d*z+p*F,r[9]=h*B+f*E+d*L+p*A,r[13]=h*m+f*G+d*q+p*V,r[2]=_*D+x*b+g*Z+u*T,r[6]=_*P+x*C+g*z+u*F,r[10]=_*B+x*E+g*L+u*A,r[14]=_*m+x*G+g*q+u*V,r[3]=M*D+y*b+v*Z+U*T,r[7]=M*P+y*C+v*z+U*F,r[11]=M*B+y*E+v*L+U*A,r[15]=M*m+y*G+v*q+U*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],p=t[14],_=t[3],x=t[7],g=t[11],u=t[15];return _*(+r*c*f-s*l*f-r*a*d+n*l*d+s*a*p-n*c*p)+x*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+g*(+e*l*f-e*a*p-r*o*f+n*o*p+r*a*h-n*l*h)+u*(-s*a*h-e*c*f+e*a*d+s*o*f-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],p=t[11],_=t[12],x=t[13],g=t[14],u=t[15],M=f*g*l-x*d*l+x*c*p-a*g*p-f*c*u+a*d*u,y=_*d*l-h*g*l-_*c*p+o*g*p+h*c*u-o*d*u,v=h*x*l-_*f*l+_*a*p-o*x*p-h*a*u+o*f*u,U=_*f*c-h*x*c-_*a*d+o*x*d+h*a*g-o*f*g,D=e*M+n*y+s*v+r*U;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/D;return t[0]=M*P,t[1]=(x*d*r-f*g*r-x*s*p+n*g*p+f*s*u-n*d*u)*P,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*u+n*c*u)*P,t[3]=(f*c*r-a*d*r-f*s*l+n*d*l+a*s*p-n*c*p)*P,t[4]=y*P,t[5]=(h*g*r-_*d*r+_*s*p-e*g*p-h*s*u+e*d*u)*P,t[6]=(_*c*r-o*g*r-_*s*l+e*g*l+o*s*u-e*c*u)*P,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*P,t[8]=v*P,t[9]=(_*f*r-h*x*r-_*n*p+e*x*p+h*n*u-e*f*u)*P,t[10]=(o*x*r-_*a*r+_*n*l-e*x*l-o*n*u+e*a*u)*P,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*p-e*a*p)*P,t[12]=U*P,t[13]=(h*x*s-_*f*s+_*n*d-e*x*d-h*n*g+e*f*g)*P,t[14]=(_*a*s-o*x*s-_*n*c+e*x*c+o*n*g-e*a*g)*P,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,p=r*h,_=r*f,x=o*h,g=o*f,u=a*f,M=c*l,y=c*h,v=c*f,U=n.x,D=n.y,P=n.z;return s[0]=(1-(x+u))*U,s[1]=(p+v)*U,s[2]=(_-y)*U,s[3]=0,s[4]=(p-v)*D,s[5]=(1-(d+u))*D,s[6]=(g+M)*D,s[7]=0,s[8]=(_+y)*P,s[9]=(g-M)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=mi.set(s[0],s[1],s[2]).length(),o=mi.set(s[4],s[5],s[6]).length(),a=mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ke.copy(this);let l=1/r,h=1/o,f=1/a;return Ke.elements[0]*=l,Ke.elements[1]*=l,Ke.elements[2]*=l,Ke.elements[4]*=h,Ke.elements[5]*=h,Ke.elements[6]*=h,Ke.elements[8]*=f,Ke.elements[9]*=f,Ke.elements[10]*=f,e.setFromRotationMatrix(Ke),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Qe,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),_,x;if(c)_=r/(o-r),x=o*r/(o-r);else if(a===Qe)_=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===is)_=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qe,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),_,x;if(c)_=1/(o-r),x=o/(o-r);else if(a===Qe)_=-2/(o-r),x=-(o+r)/(o-r);else if(a===is)_=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},mi=new K,Ke=new oe,vh=new K(0,0,0),Mh=new K(1,1,1),Pn=new K,zs=new K,ke=new K,nl=new oe,il=new nn,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return il.setFromEuler(this),this.setFromQuaternion(il,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sh=0,sl=new K,gi=new nn,_n=new oe,ks=new K,Zi=new K,bh=new K,Th=new nn,rl=new K(1,0,0),ol=new K(0,1,0),al=new K(0,0,1),ll={type:"added"},wh={type:"removed"},xi={type:"childadded",child:null},Oo={type:"childremoved",child:null},ve=class i extends Sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sh++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new sn,n=new nn,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Vt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(rl,t)}rotateY(t){return this.rotateOnAxis(ol,t)}rotateZ(t){return this.rotateOnAxis(al,t)}translateOnAxis(t,e){return sl.copy(t).applyQuaternion(this.quaternion),this.position.add(sl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rl,t)}translateY(t){return this.translateOnAxis(ol,t)}translateZ(t){return this.translateOnAxis(al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ks.copy(t):ks.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Zi,ks,this.up):_n.lookAt(ks,Zi,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(_n),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ll),xi.child=t,this.dispatchEvent(xi),xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wh),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ll),xi.child=t,this.dispatchEvent(xi),xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,t,bh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zi,Th,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ve.DEFAULT_UP=new K(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=new K,yn=new K,zo=new K,vn=new K,_i=new K,yi=new K,cl=new K,ko=new K,Vo=new K,Go=new K,Ho=new ne,Wo=new ne,Xo=new ne,Un=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),je.subVectors(t,e),s.cross(je);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){je.subVectors(s,e),yn.subVectors(n,e),zo.subVectors(t,e);let o=je.dot(je),a=je.dot(yn),c=je.dot(zo),l=yn.dot(yn),h=yn.dot(zo),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-a*h)*d,_=(o*h-a*c)*d;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,vn.x),c.addScaledVector(o,vn.y),c.addScaledVector(a,vn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ho.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Ho.fromBufferAttribute(t,e),Wo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ho,r.x),o.addScaledVector(Wo,r.y),o.addScaledVector(Xo,r.z),o}static isFrontFacing(t,e,n,s){return je.subVectors(n,e),yn.subVectors(t,e),je.cross(yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),je.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;_i.subVectors(s,n),yi.subVectors(r,n),ko.subVectors(t,n);let c=_i.dot(ko),l=yi.dot(ko);if(c<=0&&l<=0)return e.copy(n);Vo.subVectors(t,s);let h=_i.dot(Vo),f=yi.dot(Vo);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(_i,o);Go.subVectors(t,r);let p=_i.dot(Go),_=yi.dot(Go);if(_>=0&&p<=_)return e.copy(r);let x=p*l-c*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(yi,a);let g=h*_-p*f;if(g<=0&&f-h>=0&&p-_>=0)return cl.subVectors(r,s),a=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(cl,a);let u=1/(g+x+d);return o=x*u,a=d*u,e.copy(n).addScaledVector(_i,o).addScaledVector(yi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function qo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=Sa(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=qo(o,r,t+1/3),this.g=qo(o,r,t),this.b=qo(o,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=ee){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ee){let n=lc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ee){return $t.workingToColorSpace(Ie.copy(this),t),Math.round(Zt(Ie.r*255,0,255))*65536+Math.round(Zt(Ie.g*255,0,255))*256+Math.round(Zt(Ie.b*255,0,255))}getHexString(t=ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ie.copy(this),e);let n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=ee){$t.workingToColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,s=Ie.b;return t!==ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(Vs);let n=ts(Ln.h,Vs.h,e),s=ts(Ln.s,Vs.s,e),r=ts(Ln.l,Vs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new Xt;Xt.NAMES=lc;var Eh=0,bn=class extends Sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=$n,this.side=tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tr,this.blendDst=er,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Kn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ea,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jn,this.stencilZFail=Jn,this.stencilZPass=Jn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$n&&(n.blending=this.blending),this.side!==tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tr&&(n.blendSrc=this.blendSrc),this.blendDst!==er&&(n.blendDst=this.blendDst),this.blendEquation!==Fn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Kn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ea&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},me=class extends bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xe=new K,Gs=new qt,Ah=0,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ah++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=na,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gs.fromBufferAttribute(this,e),Gs.applyMatrix3(t),this.setXY(e,Gs.x,Gs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==na&&(t.usage=this.usage),t}};var as=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ls=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ch=0,qe=new oe,Yo=new ve,vi=new K,Ve=new un,Ji=new un,we=new K,Pe=class i extends Sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ba(t)?ls:as)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qe.makeRotationFromQuaternion(t),this.applyMatrix4(qe),this}rotateX(t){return qe.makeRotationX(t),this.applyMatrix4(qe),this}rotateY(t){return qe.makeRotationY(t),this.applyMatrix4(qe),this}rotateZ(t){return qe.makeRotationZ(t),this.applyMatrix4(qe),this}translate(t,e,n){return qe.makeTranslation(t,e,n),this.applyMatrix4(qe),this}scale(t,e,n){return qe.makeScale(t,e,n),this.applyMatrix4(qe),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ji.setFromBufferAttribute(a),this.morphTargetsRelative?(we.addVectors(Ve.min,Ji.min),Ve.expandByPoint(we),we.addVectors(Ve.max,Ji.max),Ve.expandByPoint(we)):(Ve.expandByPoint(Ji.min),Ve.expandByPoint(Ji.max))}Ve.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)we.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(we));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)we.fromBufferAttribute(a,l),c&&(vi.fromBufferAttribute(t,l),we.add(vi)),s=Math.max(s,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new K,c[B]=new K;let l=new K,h=new K,f=new K,d=new qt,p=new qt,_=new qt,x=new K,g=new K;function u(B,m,b){l.fromBufferAttribute(n,B),h.fromBufferAttribute(n,m),f.fromBufferAttribute(n,b),d.fromBufferAttribute(r,B),p.fromBufferAttribute(r,m),_.fromBufferAttribute(r,b),h.sub(l),f.sub(l),p.sub(d),_.sub(d);let C=1/(p.x*_.y-_.x*p.y);isFinite(C)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(C),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(C),a[B].add(x),a[m].add(x),a[b].add(x),c[B].add(g),c[m].add(g),c[b].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let B=0,m=M.length;B<m;++B){let b=M[B],C=b.start,E=b.count;for(let G=C,Z=C+E;G<Z;G+=3)u(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let y=new K,v=new K,U=new K,D=new K;function P(B){U.fromBufferAttribute(s,B),D.copy(U);let m=a[B];y.copy(m),y.sub(U.multiplyScalar(U.dot(m))).normalize(),v.crossVectors(D,m);let C=v.dot(c[B])<0?-1:1;o.setXYZW(B,y.x,y.y,y.z,C)}for(let B=0,m=M.length;B<m;++B){let b=M[B],C=b.start,E=b.count;for(let G=C,Z=C+E;G<Z;G+=3)P(t.getX(G+0)),P(t.getX(G+1)),P(t.getX(G+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new K,r=new K,o=new K,a=new K,c=new K,l=new K,h=new K,f=new K;if(t)for(let d=0,p=t.count;d<p;d+=3){let _=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),p=0,_=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?p=c[x]*a.data.stride+a.offset:p=c[x]*h;for(let u=0;u<h;u++)d[_++]=l[p++]}return new _e(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hl=new oe,Yn=new ar,Hs=new On,ul=new K,Ws=new K,Xs=new K,qs=new K,Zo=new K,Ys=new K,fl=new K,Zs=new K,Jt=class extends ve{constructor(t=new Pe,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ys.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Zo.fromBufferAttribute(f,t),o?Ys.addScaledVector(Zo,h):Ys.addScaledVector(Zo.sub(e),h))}e.add(Ys)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hs.copy(n.boundingSphere),Hs.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(Hs.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Hs,ul)===null||Yn.origin.distanceToSquared(ul)>(t.far-t.near)**2))&&(hl.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(hl),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){let g=d[_],u=o[g.materialIndex],M=Math.max(g.start,p.start),y=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=M,U=y;v<U;v+=3){let D=a.getX(v),P=a.getX(v+1),B=a.getX(v+2);s=Js(this,u,t,n,l,h,f,D,P,B),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=_,u=x;g<u;g+=3){let M=a.getX(g),y=a.getX(g+1),v=a.getX(g+2);s=Js(this,o,t,n,l,h,f,M,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){let g=d[_],u=o[g.materialIndex],M=Math.max(g.start,p.start),y=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=M,U=y;v<U;v+=3){let D=v,P=v+1,B=v+2;s=Js(this,u,t,n,l,h,f,D,P,B),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=_,u=x;g<u;g+=3){let M=g,y=g+1,v=g+2;s=Js(this,o,t,n,l,h,f,M,y,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Rh(i,t,e,n,s,r,o,a){let c;if(t.side===Se?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===tn,a),c===null)return null;Zs.copy(a),Zs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Zs);return l<e.near||l>e.far?null:{distance:l,point:Zs.clone(),object:i}}function Js(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Ws),i.getVertexPosition(c,Xs),i.getVertexPosition(l,qs);let h=Rh(i,t,e,n,Ws,Xs,qs,fl);if(h){let f=new K;Un.getBarycoord(fl,Ws,Xs,qs,f),s&&(h.uv=Un.getInterpolatedAttribute(s,a,c,l,f,new qt)),r&&(h.uv1=Un.getInterpolatedAttribute(r,a,c,l,f,new qt)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,c,l,f,new K),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new K,materialIndex:0};Un.getNormal(Ws,Xs,qs,d.normal),h.face=d,h.barycoord=f}return h}var se=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(f,2));function _(x,g,u,M,y,v,U,D,P,B,m){let b=v/P,C=U/B,E=v/2,G=U/2,Z=D/2,z=P+1,L=B+1,q=0,T=0,F=new K;for(let A=0;A<L;A++){let V=A*C-G;for(let Q=0;Q<z;Q++){let Y=Q*b-E;F[x]=Y*M,F[g]=V*y,F[u]=Z,l.push(F.x,F.y,F.z),F[x]=0,F[g]=0,F[u]=D>0?1:-1,h.push(F.x,F.y,F.z),f.push(Q/P),f.push(1-A/B),q+=1}}for(let A=0;A<B;A++)for(let V=0;V<P;V++){let Q=d+V+z*A,Y=d+V+z*(A+1),X=d+(V+1)+z*(A+1),N=d+(V+1)+z*A;c.push(Q,Y,N),c.push(Y,X,N),T+=6}a.addGroup(p,T,m),p+=T,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ri(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=ri(i[e]);for(let s in n)t[s]=n[s]}return t}function Ih(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ta(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var cc={clone:ri,merge:Le},Ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ph,this.fragmentShader=Lh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ri(t.uniforms),this.uniformsGroups=Ih(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},cs=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Qe,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Dn=new K,dl=new qt,pl=new qt,ye=class extends cs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ai*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qi*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ai*2*Math.atan(Math.tan(Qi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Dn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z),Dn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dn.x,Dn.y).multiplyScalar(-t/Dn.z)}getViewSize(t,e){return this.getViewBounds(t,dl,pl),e.subVectors(pl,dl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qi*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mi=-90,Si=1,lr=class extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ye(Mi,Si,t,e);s.layers=this.layers,this.add(s);let r=new ye(Mi,Si,t,e);r.layers=this.layers,this.add(r);let o=new ye(Mi,Si,t,e);o.layers=this.layers,this.add(o);let a=new ye(Mi,Si,t,e);a.layers=this.layers,this.add(a);let c=new ye(Mi,Si,t,e);c.layers=this.layers,this.add(c);let l=new ye(Mi,Si,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Qe)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},hs=class extends Ce{constructor(t=[],e=ii,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cr=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new hs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new se(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:ri(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Se,blending:Tn});r.uniforms.tEquirect.value=e;let o=new Jt(s,r),a=e.minFilter;return e.minFilter===Vn&&(e.minFilter=en),new lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Qt=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dh={type:"move"},Ri=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),u=this._getHandJoint(l,x);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,_=.005;l.inputState.pinching&&d>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dh)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var us=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ti=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hr=class extends Ce{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Fe,h=Fe,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ii=class extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},bi=new oe,ml=new oe,$s=[],gl=new un,Uh=new oe,$i=new Jt,Ki=new On,fs=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Uh)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new un),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bi),gl.copy(t.boundingBox).applyMatrix4(bi),this.boundingBox.union(gl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,bi),Ki.copy(t.boundingSphere).applyMatrix4(bi),this.boundingSphere.union(Ki)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($i.geometry=this.geometry,$i.material=this.material,$i.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ki.copy(this.boundingSphere),Ki.applyMatrix4(n),t.ray.intersectsSphere(Ki)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,bi),ml.multiplyMatrices(n,bi),$i.matrixWorld=ml,$i.raycast(t,$s);for(let o=0,a=$s.length;o<a;o++){let c=$s[o];c.instanceId=r,c.object=this,e.push(c)}$s.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hr(new Float32Array(s*this.count),s,this.count,zr,an));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jo=new K,Nh=new K,Fh=new Vt,cn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jo.subVectors(n,e).cross(Nh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Jo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fh.getNormalMatrix(t),s=this.coplanarPoint(Jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zn=new On,Bh=new qt(.5,.5),Ks=new K,Pi=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qe,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],p=r[7],_=r[8],x=r[9],g=r[10],u=r[11],M=r[12],y=r[13],v=r[14],U=r[15];if(s[0].setComponents(l-o,p-h,u-_,U-M).normalize(),s[1].setComponents(l+o,p+h,u+_,U+M).normalize(),s[2].setComponents(l+a,p+f,u+x,U+y).normalize(),s[3].setComponents(l-a,p-f,u-x,U-y).normalize(),n)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,p-d,u-g,U-v).normalize();else if(s[4].setComponents(l-c,p-d,u-g,U-v).normalize(),e===Qe)s[5].setComponents(l+c,p+d,u+g,U+v).normalize();else if(e===is)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);let e=Bh.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ks.x=s.normal.x>0?t.max.x:t.min.x,Ks.y=s.normal.y>0?t.max.y:t.min.y,Ks.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ks)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ee=class extends Ce{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ds=class extends Ce{constructor(t,e,n=Gn,s,r,o,a=Fe,c=Fe,l,h=Ei,f=1){if(h!==Ei&&h!==Bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ci(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}};var Me=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],_=0,x=[],g=n/2,u=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(p,2));function M(){let v=new K,U=new K,D=0,P=(e-t)/n;for(let B=0;B<=r;B++){let m=[],b=B/r,C=b*(e-t)+t;for(let E=0;E<=s;E++){let G=E/s,Z=G*c+a,z=Math.sin(Z),L=Math.cos(Z);U.x=C*z,U.y=-b*n+g,U.z=C*L,f.push(U.x,U.y,U.z),v.set(z,P,L).normalize(),d.push(v.x,v.y,v.z),p.push(G,1-b),m.push(_++)}x.push(m)}for(let B=0;B<s;B++)for(let m=0;m<r;m++){let b=x[m][B],C=x[m+1][B],E=x[m+1][B+1],G=x[m][B+1];(t>0||m!==0)&&(h.push(b,C,G),D+=3),(e>0||m!==r-1)&&(h.push(C,E,G),D+=3)}l.addGroup(u,D,0),u+=D}function y(v){let U=_,D=new qt,P=new K,B=0,m=v===!0?t:e,b=v===!0?1:-1;for(let E=1;E<=s;E++)f.push(0,g*b,0),d.push(0,b,0),p.push(.5,.5),_++;let C=_;for(let E=0;E<=s;E++){let Z=E/s*c+a,z=Math.cos(Z),L=Math.sin(Z);P.x=m*L,P.y=g*b,P.z=m*z,f.push(P.x,P.y,P.z),d.push(0,b,0),D.x=z*.5+.5,D.y=L*.5*b+.5,p.push(D.x,D.y),_++}for(let E=0;E<s;E++){let G=U+E,Z=C+E;v===!0?h.push(Z,Z+1,G):h.push(Z+1,Z,G),B+=3}l.addGroup(u,B,v===!0?1:2),u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ur=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new K,v=new K,U=new K;for(let D=0;D<e.length;D+=3)p(e[D+0],y),p(e[D+1],v),p(e[D+2],U),c(y,v,U,M)}function c(M,y,v,U){let D=U+1,P=[];for(let B=0;B<=D;B++){P[B]=[];let m=M.clone().lerp(v,B/D),b=y.clone().lerp(v,B/D),C=D-B;for(let E=0;E<=C;E++)E===0&&B===D?P[B][E]=m:P[B][E]=m.clone().lerp(b,E/C)}for(let B=0;B<D;B++)for(let m=0;m<2*(D-B)-1;m++){let b=Math.floor(m/2);m%2===0?(d(P[B][b+1]),d(P[B+1][b]),d(P[B][b])):(d(P[B][b+1]),d(P[B+1][b+1]),d(P[B+1][b]))}}function l(M){let y=new K;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let M=new K;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let v=g(M)/2/Math.PI+.5,U=u(M)/Math.PI+.5;o.push(v,1-U)}_(),f()}function f(){for(let M=0;M<o.length;M+=6){let y=o[M+0],v=o[M+2],U=o[M+4],D=Math.max(y,v,U),P=Math.min(y,v,U);D>.9&&P<.1&&(y<.2&&(o[M+0]+=1),v<.2&&(o[M+2]+=1),U<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function p(M,y){let v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function _(){let M=new K,y=new K,v=new K,U=new K,D=new qt,P=new qt,B=new qt;for(let m=0,b=0;m<r.length;m+=9,b+=6){M.set(r[m+0],r[m+1],r[m+2]),y.set(r[m+3],r[m+4],r[m+5]),v.set(r[m+6],r[m+7],r[m+8]),D.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),B.set(o[b+4],o[b+5]),U.copy(M).add(y).add(v).divideScalar(3);let C=g(U);x(D,b+0,M,C),x(P,b+2,y,C),x(B,b+4,v,C)}}function x(M,y,v,U){U<0&&M.x===1&&(o[y]=M.x-1),v.x===0&&v.z===0&&(o[y]=U/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function u(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},ei=class i extends ur{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ae=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,p=[],_=[],x=[],g=[];for(let u=0;u<h;u++){let M=u*d-o;for(let y=0;y<l;y++){let v=y*f-r;_.push(v,-M,0),x.push(0,0,1),g.push(y/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let M=0;M<a;M++){let y=M+l*u,v=M+l*(u+1),U=M+1+l*(u+1),D=M+1+l*u;p.push(y,v,D),p.push(v,U,D)}this.setIndex(p),this.setAttribute("position",new ce(_,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var rn=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new K,d=new K,p=[],_=[],x=[],g=[];for(let u=0;u<=n;u++){let M=[],y=u/n,v=0;u===0&&o===0?v=.5/e:u===n&&c===Math.PI&&(v=-.5/e);for(let U=0;U<=e;U++){let D=U/e;f.x=-t*Math.cos(s+D*r)*Math.sin(o+y*a),f.y=t*Math.cos(o+y*a),f.z=t*Math.sin(s+D*r)*Math.sin(o+y*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(D+v,1-y),M.push(l++)}h.push(M)}for(let u=0;u<n;u++)for(let M=0;M<e;M++){let y=h[u][M+1],v=h[u][M],U=h[u+1][M],D=h[u+1][M+1];(u!==0||o>0)&&p.push(y,v,D),(u!==n-1||c<Math.PI)&&p.push(v,U,D)}this.setIndex(p),this.setAttribute("position",new ce(_,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ps=class i extends Pe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new K,f=new K,d=new K;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){let x=_/s*r,g=p/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(_/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){let x=(s+1)*p+_-1,g=(s+1)*(p-1)+_-1,u=(s+1)*(p-1)+_,M=(s+1)*p+_;o.push(x,g,M),o.push(g,u,M)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ms=class extends bn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Xt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ge=class extends bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fr=class extends bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$l,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dr=class extends bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Oh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ni=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pr=class extends ni{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jo,endingEnd:jo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qo:r=t,a=2*e-n;break;case ta:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qo:o=t,c=2*n-e;break;case ta:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),x=_*_,g=x*_,u=-d*g+2*d*x-d*_,M=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*_+1,y=(-1-p)*g+(1.5+p)*x+.5*_,v=p*g-p*x;for(let U=0;U!==a;++U)r[U]=u*o[h+U]+M*o[l+U]+y*o[c+U]+v*o[f+U];return r}},mr=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},gr=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},He=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case es:e=this.InterpolantFactoryMethodDiscrete;break;case ir:e=this.InterpolantFactoryMethodLinear;break;case Qs:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return es;case this.InterpolantFactoryMethodLinear:return ir;case this.InterpolantFactoryMethodSmooth:return Qs}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Oh(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qs,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,d=f-n,p=f+n;for(let _=0;_!==n;++_){let x=e[f+_];if(x!==e[d+_]||x!==e[p+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};He.prototype.ValueTypeName="";He.prototype.TimeBufferType=Float32Array;He.prototype.ValueBufferType=Float32Array;He.prototype.DefaultInterpolation=ir;var zn=class extends He{constructor(t,e,n){super(t,e,n)}};zn.prototype.ValueTypeName="bool";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=es;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends He{constructor(t,e,n,s){super(t,e,n,s)}};xr.prototype.ValueTypeName="color";var _r=class extends He{constructor(t,e,n,s){super(t,e,n,s)}};_r.prototype.ValueTypeName="number";var yr=class extends ni{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},gs=class extends He{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yr(this.times,this.values,this.getValueSize(),t)}};gs.prototype.ValueTypeName="quaternion";gs.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends He{constructor(t,e,n){super(t,e,n)}};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=es;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var vr=class extends He{constructor(t,e,n,s){super(t,e,n,s)}};vr.prototype.ValueTypeName="vector";var Mr=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],_=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hc=new Mr,Sr=class{constructor(t){this.manager=t!==void 0?t:hc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Li=class extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},xs=class extends Li{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$o=new oe,xl=new K,_l=new K,br=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xl.setFromMatrixPosition(t.matrixWorld),e.position.copy(xl),_l.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_l),e.updateMatrixWorld(),$o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($o,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yl=new oe,ji=new K,Ko=new K,ia=class extends br{constructor(){super(new ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new ne(2,1,1,1),new ne(0,1,1,1),new ne(3,1,1,1),new ne(1,1,1,1),new ne(3,0,1,1),new ne(1,0,1,1)],this._cubeDirections=[new K(1,0,0),new K(-1,0,0),new K(0,0,1),new K(0,0,-1),new K(0,1,0),new K(0,-1,0)],this._cubeUps=[new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,1,0),new K(0,0,1),new K(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ji.setFromMatrixPosition(t.matrixWorld),n.position.copy(ji),Ko.copy(n.position),Ko.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ko),n.updateMatrixWorld(),s.makeTranslation(-ji.x,-ji.y,-ji.z),yl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl,n.coordinateSystem,n.reversedDepth)}},_s=class extends Li{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ia}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ys=class extends cs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},sa=class extends br{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Di=class extends Li{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new sa}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Tr=class extends ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var wa="\\[\\]\\.:\\/",zh=new RegExp("["+wa+"]","g"),Ea="[^"+wa+"]",kh="[^"+wa.replace("\\.","")+"]",Vh=/((?:WC+[\/:])*)/.source.replace("WC",Ea),Gh=/(WCOD+)?/.source.replace("WCOD",kh),Hh=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ea),Wh=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ea),Xh=new RegExp("^"+Vh+Gh+Hh+Wh+"$"),qh=["material","materials","bones","map"],ra=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zh,"")}static parseTrackName(t){let e=Xh.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qh.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=ra;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bm=new Float32Array(1);function Aa(i,t,e,n){let s=Yh(n);switch(e){case ma:return i*t;case zr:return i*t/s.components*s.byteLength;case kr:return i*t/s.components*s.byteLength;case xa:return i*t*2/s.components*s.byteLength;case Vr:return i*t*2/s.components*s.byteLength;case ga:return i*t*3/s.components*s.byteLength;case Ze:return i*t*4/s.components*s.byteLength;case Gr:return i*t*4/s.components*s.byteLength;case bs:case Ts:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ws:case Es:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wr:case qr:return Math.max(i,16)*Math.max(t,8)/4;case Hr:case Xr:return Math.max(i,8)*Math.max(t,8)/2;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jr:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Qr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case eo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case co:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case As:case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _a:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case po:case mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yh(i){switch(i){case on:case fa:return{byteLength:1,components:1};case Ui:case da:case Ni:return{byteLength:2,components:1};case Br:case Or:return{byteLength:2,components:4};case Gn:case Fr:case an:return{byteLength:4,components:1};case pa:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");function Uc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function tu(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<f.length;p++){let _=f[d],x=f[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,_=f.length;p<_;p++){let x=f[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nu=`#ifdef USE_ALPHAHASH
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
#endif`,iu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,su=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ou=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,au=`#ifdef USE_AOMAP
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
#endif`,lu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cu=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,hu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,du=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pu=`#ifdef USE_IRIDESCENCE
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
#endif`,mu=`#ifdef USE_BUMPMAP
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
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Su=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tu=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,wu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Eu=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Au=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ru=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Du=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Uu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nu=`#ifdef USE_ENVMAP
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
#endif`,Fu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ou=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ku=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gu=`#ifdef USE_GRADIENTMAP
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
}`,Hu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qu=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Yu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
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
#endif`,Zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ju=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$u=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ju=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Qu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ef=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,af=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uf=`#if defined( USE_POINTS_UV )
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
#endif`,ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,df=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`#ifdef USE_MORPHTARGETS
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
#endif`,_f=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,vf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ef=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,If=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Df=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ff=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,kf=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gf=`#ifdef USE_SKINNING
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
#endif`,Hf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wf=`#ifdef USE_SKINNING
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
#endif`,Xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jf=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$f=`#ifdef USE_TRANSMISSION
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,td=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ed=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nd=`uniform sampler2D t2D;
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
}`,id=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sd=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,od=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ad=`#include <common>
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
}`,ld=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSEDEPTHBUF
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
}`,cd=`#define DISTANCE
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
}`,hd=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ud=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dd=`uniform float scale;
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
}`,pd=`uniform vec3 diffuse;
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
}`,md=`#include <common>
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
}`,gd=`uniform vec3 diffuse;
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
}`,xd=`#define LAMBERT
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
}`,_d=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,yd=`#define MATCAP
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
}`,vd=`#define MATCAP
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
}`,Md=`#define NORMAL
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
}`,Sd=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bd=`#define PHONG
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
}`,Td=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wd=`#define STANDARD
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
}`,Ed=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Ad=`#define TOON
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
}`,Cd=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Rd=`uniform float size;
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
}`,Id=`uniform vec3 diffuse;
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
}`,Pd=`#include <common>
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
}`,Ld=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dd=`uniform float rotation;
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
}`,Ud=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:eu,alphahash_pars_fragment:nu,alphamap_fragment:iu,alphamap_pars_fragment:su,alphatest_fragment:ru,alphatest_pars_fragment:ou,aomap_fragment:au,aomap_pars_fragment:lu,batching_pars_vertex:cu,batching_vertex:hu,begin_vertex:uu,beginnormal_vertex:fu,bsdfs:du,iridescence_fragment:pu,bumpmap_pars_fragment:mu,clipping_planes_fragment:gu,clipping_planes_pars_fragment:xu,clipping_planes_pars_vertex:_u,clipping_planes_vertex:yu,color_fragment:vu,color_pars_fragment:Mu,color_pars_vertex:Su,color_vertex:bu,common:Tu,cube_uv_reflection_fragment:wu,defaultnormal_vertex:Eu,displacementmap_pars_vertex:Au,displacementmap_vertex:Cu,emissivemap_fragment:Ru,emissivemap_pars_fragment:Iu,colorspace_fragment:Pu,colorspace_pars_fragment:Lu,envmap_fragment:Du,envmap_common_pars_fragment:Uu,envmap_pars_fragment:Nu,envmap_pars_vertex:Fu,envmap_physical_pars_fragment:Yu,envmap_vertex:Bu,fog_vertex:Ou,fog_pars_vertex:zu,fog_fragment:ku,fog_pars_fragment:Vu,gradientmap_pars_fragment:Gu,lightmap_pars_fragment:Hu,lights_lambert_fragment:Wu,lights_lambert_pars_fragment:Xu,lights_pars_begin:qu,lights_toon_fragment:Zu,lights_toon_pars_fragment:Ju,lights_phong_fragment:$u,lights_phong_pars_fragment:Ku,lights_physical_fragment:ju,lights_physical_pars_fragment:Qu,lights_fragment_begin:tf,lights_fragment_maps:ef,lights_fragment_end:nf,logdepthbuf_fragment:sf,logdepthbuf_pars_fragment:rf,logdepthbuf_pars_vertex:of,logdepthbuf_vertex:af,map_fragment:lf,map_pars_fragment:cf,map_particle_fragment:hf,map_particle_pars_fragment:uf,metalnessmap_fragment:ff,metalnessmap_pars_fragment:df,morphinstance_vertex:pf,morphcolor_vertex:mf,morphnormal_vertex:gf,morphtarget_pars_vertex:xf,morphtarget_vertex:_f,normal_fragment_begin:yf,normal_fragment_maps:vf,normal_pars_fragment:Mf,normal_pars_vertex:Sf,normal_vertex:bf,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:wf,clearcoat_normal_fragment_maps:Ef,clearcoat_pars_fragment:Af,iridescence_pars_fragment:Cf,opaque_fragment:Rf,packing:If,premultiplied_alpha_fragment:Pf,project_vertex:Lf,dithering_fragment:Df,dithering_pars_fragment:Uf,roughnessmap_fragment:Nf,roughnessmap_pars_fragment:Ff,shadowmap_pars_fragment:Bf,shadowmap_pars_vertex:Of,shadowmap_vertex:zf,shadowmask_pars_fragment:kf,skinbase_vertex:Vf,skinning_pars_vertex:Gf,skinning_vertex:Hf,skinnormal_vertex:Wf,specularmap_fragment:Xf,specularmap_pars_fragment:qf,tonemapping_fragment:Yf,tonemapping_pars_fragment:Zf,transmission_fragment:Jf,transmission_pars_fragment:$f,uv_pars_fragment:Kf,uv_pars_vertex:jf,uv_vertex:Qf,worldpos_vertex:td,background_vert:ed,background_frag:nd,backgroundCube_vert:id,backgroundCube_frag:sd,cube_vert:rd,cube_frag:od,depth_vert:ad,depth_frag:ld,distanceRGBA_vert:cd,distanceRGBA_frag:hd,equirect_vert:ud,equirect_frag:fd,linedashed_vert:dd,linedashed_frag:pd,meshbasic_vert:md,meshbasic_frag:gd,meshlambert_vert:xd,meshlambert_frag:_d,meshmatcap_vert:yd,meshmatcap_frag:vd,meshnormal_vert:Md,meshnormal_frag:Sd,meshphong_vert:bd,meshphong_frag:Td,meshphysical_vert:wd,meshphysical_frag:Ed,meshtoon_vert:Ad,meshtoon_frag:Cd,points_vert:Rd,points_frag:Id,shadow_vert:Pd,shadow_frag:Ld,sprite_vert:Dd,sprite_frag:Ud},wt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},dn={basic:{uniforms:Le([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:Le([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:Le([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:Le([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:Le([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:Le([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:Le([wt.points,wt.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:Le([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:Le([wt.common,wt.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:Le([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:Le([wt.sprite,wt.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:Le([wt.common,wt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:Le([wt.lights,wt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};dn.physical={uniforms:Le([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};var go={r:0,b:0,g:0},oi=new sn,Nd=new oe;function Fd(i,t,e,n,s,r,o){let a=new Xt(0),c=r===!0?0:1,l,h,f=null,d=0,p=null;function _(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,U=_(y);U===null?u(a,c):U&&U.isColor&&(u(U,1),v=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){let U=_(v);U&&(U.isCubeTexture||U.mapping===Ms)?(h===void 0&&(h=new Jt(new se(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:ri(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Se,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oi.copy(v.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),h.material.uniforms.envMap.value=U,h.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Nd.makeRotationFromEuler(oi)),h.material.toneMapped=$t.getTransfer(U.colorSpace)!==ie,(f!==U||d!==U.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=U,d=U.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):U&&U.isTexture&&(l===void 0&&(l=new Jt(new Ae(2,2),new Ge({name:"BackgroundMaterial",uniforms:ri(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=U,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=$t.getTransfer(U.colorSpace)!==ie,U.matrixAutoUpdate===!0&&U.updateMatrix(),l.material.uniforms.uvTransform.value.copy(U.matrix),(f!==U||d!==U.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=U,d=U.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function u(y,v){y.getRGB(go,Ta(i)),n.buffers.color.setClear(go.r,go.g,go.b,v,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,u(a,c)},render:x,addToRenderList:g,dispose:M}}function Bd(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(b,C,E,G,Z){let z=!1,L=f(G,E,C);r!==L&&(r=L,l(r.object)),z=p(b,G,E,Z),z&&_(b,G,E,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,v(b,C,E,G),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function f(b,C,E){let G=E.wireframe===!0,Z=n[b.id];Z===void 0&&(Z={},n[b.id]=Z);let z=Z[C.id];z===void 0&&(z={},Z[C.id]=z);let L=z[G];return L===void 0&&(L=d(c()),z[G]=L),L}function d(b){let C=[],E=[],G=[];for(let Z=0;Z<e;Z++)C[Z]=0,E[Z]=0,G[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:E,attributeDivisors:G,object:b,attributes:{},index:null}}function p(b,C,E,G){let Z=r.attributes,z=C.attributes,L=0,q=E.getAttributes();for(let T in q)if(q[T].location>=0){let A=Z[T],V=z[T];if(V===void 0&&(T==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),T==="instanceColor"&&b.instanceColor&&(V=b.instanceColor)),A===void 0||A.attribute!==V||V&&A.data!==V.data)return!0;L++}return r.attributesNum!==L||r.index!==G}function _(b,C,E,G){let Z={},z=C.attributes,L=0,q=E.getAttributes();for(let T in q)if(q[T].location>=0){let A=z[T];A===void 0&&(T==="instanceMatrix"&&b.instanceMatrix&&(A=b.instanceMatrix),T==="instanceColor"&&b.instanceColor&&(A=b.instanceColor));let V={};V.attribute=A,A&&A.data&&(V.data=A.data),Z[T]=V,L++}r.attributes=Z,r.attributesNum=L,r.index=G}function x(){let b=r.newAttributes;for(let C=0,E=b.length;C<E;C++)b[C]=0}function g(b){u(b,0)}function u(b,C){let E=r.newAttributes,G=r.enabledAttributes,Z=r.attributeDivisors;E[b]=1,G[b]===0&&(i.enableVertexAttribArray(b),G[b]=1),Z[b]!==C&&(i.vertexAttribDivisor(b,C),Z[b]=C)}function M(){let b=r.newAttributes,C=r.enabledAttributes;for(let E=0,G=C.length;E<G;E++)C[E]!==b[E]&&(i.disableVertexAttribArray(E),C[E]=0)}function y(b,C,E,G,Z,z,L){L===!0?i.vertexAttribIPointer(b,C,E,Z,z):i.vertexAttribPointer(b,C,E,G,Z,z)}function v(b,C,E,G){x();let Z=G.attributes,z=E.getAttributes(),L=C.defaultAttributeValues;for(let q in z){let T=z[q];if(T.location>=0){let F=Z[q];if(F===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(F=b.instanceColor)),F!==void 0){let A=F.normalized,V=F.itemSize,Q=t.get(F);if(Q===void 0)continue;let Y=Q.buffer,X=Q.type,N=Q.bytesPerElement,st=X===i.INT||X===i.UNSIGNED_INT||F.gpuType===Fr;if(F.isInterleavedBufferAttribute){let J=F.data,rt=J.stride,ut=F.offset;if(J.isInstancedInterleavedBuffer){for(let at=0;at<T.locationSize;at++)u(T.location+at,J.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let at=0;at<T.locationSize;at++)g(T.location+at);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let at=0;at<T.locationSize;at++)y(T.location+at,V/T.locationSize,X,A,rt*N,(ut+V/T.locationSize*at)*N,st)}else{if(F.isInstancedBufferAttribute){for(let J=0;J<T.locationSize;J++)u(T.location+J,F.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let J=0;J<T.locationSize;J++)g(T.location+J);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let J=0;J<T.locationSize;J++)y(T.location+J,V/T.locationSize,X,A,V*N,V/T.locationSize*J*N,st)}}else if(L!==void 0){let A=L[q];if(A!==void 0)switch(A.length){case 2:i.vertexAttrib2fv(T.location,A);break;case 3:i.vertexAttrib3fv(T.location,A);break;case 4:i.vertexAttrib4fv(T.location,A);break;default:i.vertexAttrib1fv(T.location,A)}}}}M()}function U(){B();for(let b in n){let C=n[b];for(let E in C){let G=C[E];for(let Z in G)h(G[Z].object),delete G[Z];delete C[E]}delete n[b]}}function D(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let E in C){let G=C[E];for(let Z in G)h(G[Z].object),delete G[Z];delete C[E]}delete n[b.id]}function P(b){for(let C in n){let E=n[C];if(E[b.id]===void 0)continue;let G=E[b.id];for(let Z in G)h(G[Z].object),delete G[Z];delete E[b.id]}}function B(){m(),o=!0,r!==s&&(r=s,l(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:m,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function Od(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let _=0;_<f;_++)p+=h[_];e.update(p,n,1)}function c(l,h,f,d){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)o(l[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let _=0;for(let x=0;x<f;x++)_+=h[x]*d[x];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zd(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Ze&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let B=P===Ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==on&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==an&&!B)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:U,maxSamples:D}}function kd(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cn,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let _=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,u=i.get(f);if(!s||_===null||_.length===0||r&&!g)r?h(null):l();else{let M=r?0:n,y=M*4,v=u.clippingState||null;c.value=v,v=h(_,d,y,p);for(let U=0;U!==y;++U)v[U]=e[U];u.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,_){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,_!==!0||g===null){let u=p+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<u)&&(g=new Float32Array(u));for(let y=0,v=p;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(M,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Vd(i){let t=new WeakMap;function e(o,a){return a===Dr?o.mapping=ii:a===Ur&&(o.mapping=si),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Dr||a===Ur)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new cr(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ki=4,uc=[.125,.215,.35,.446,.526,.582],ci=20,Ca=new ys,fc=new Xt,Ra=null,Ia=0,Pa=0,La=!1,li=(1+Math.sqrt(5))/2,zi=1/li,dc=[new K(-li,zi,0),new K(li,zi,0),new K(-zi,0,li),new K(zi,0,li),new K(0,li,-zi),new K(0,li,zi),new K(-1,1,-1),new K(1,1,-1),new K(-1,1,1),new K(1,1,1)],Gd=new K,yo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Gd}=r;Ra=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ra,Ia,Pa),this._renderer.xr.enabled=La,t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ii||t.mapping===si?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ra=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),La=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Ni,format:Ze,colorSpace:jn,depthBuffer:!1},s=pc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hd(r)),this._blurMaterial=Wd(r,t,e)}return s}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Ca)}_sceneToCubeUV(t,e,n,s,r){let c=new ye(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(fc),f.toneMapping=wn,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new me({name:"PMREM.Background",side:Se,depthWrite:!1,depthTest:!1}),g=new Jt(new se,x),u=!1,M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,u=!0):(x.color.copy(fc),u=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let U=this._cubeSize;xo(s,v*U,y>2?U:0,U,U),f.setRenderTarget(s),u&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=d,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ii||t.mapping===si;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Jt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;xo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ca)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dc[(s-r-1)%dc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Jt(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ci-1),x=r/_,g=isFinite(r)?1+Math.floor(h*x):ci;g>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ci}`);let u=[],M=0;for(let P=0;P<ci;++P){let B=P/x,m=Math.exp(-B*B/2);u.push(m),P===0?M+=m:P<g&&(M+=2*m)}for(let P=0;P<u.length;P++)u[P]=u[P]/M;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=_,d.mipInt.value=y-n;let v=this._sizeLods[s],U=3*v*(s>y-ki?s-y+ki:0),D=4*(this._cubeSize-v);xo(e,U,D,3*v,2*v),c.setRenderTarget(e),c.render(f,Ca)}};function Hd(i){let t=[],e=[],n=[],s=i,r=i-ki+1+uc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ki?c=uc[o-i+ki-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,_=6,x=3,g=2,u=1,M=new Float32Array(x*_*p),y=new Float32Array(g*_*p),v=new Float32Array(u*_*p);for(let D=0;D<p;D++){let P=D%3*2/3-1,B=D>2?0:-1,m=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];M.set(m,x*_*D),y.set(d,g*_*D);let b=[D,D,D,D,D,D];v.set(b,u*_*D)}let U=new Pe;U.setAttribute("position",new _e(M,x)),U.setAttribute("uv",new _e(y,g)),U.setAttribute("faceIndex",new _e(v,u)),t.push(U),s>ki&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pc(i,t,e){let n=new hn(i,t,e);return n.texture.mapping=Ms,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wd(i,t,e){let n=new Float32Array(ci),s=new K(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function mc(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function gc(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Ga(){return`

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
	`}function Xd(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Dr||c===Ur,h=c===ii||c===si;if(l||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new yo(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new yo(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function qd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yd(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function l(f){let d=[],p=f.index,_=f.attributes.position,x=0;if(p!==null){let M=p.array;x=p.version;for(let y=0,v=M.length;y<v;y+=3){let U=M[y+0],D=M[y+1],P=M[y+2];d.push(U,D,D,P,P,U)}}else if(_!==void 0){let M=_.array;x=_.version;for(let y=0,v=M.length/3-1;y<v;y+=3){let U=y+0,D=y+1,P=y+2;d.push(U,D,D,P,P,U)}}else return;let g=new(ba(d)?ls:as)(d,1);g.version=x;let u=r.get(f);u&&t.remove(u),r.set(f,g)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Zd(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function l(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,d*o,_),e.update(p,n,_))}function h(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,_);let g=0;for(let u=0;u<_;u++)g+=p[u];e.update(g,n,1)}function f(d,p,_,x){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<d.length;u++)l(d[u]/o,p[u],x[u]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,_);let u=0;for(let M=0;M<_;M++)u+=p[M]*x[M];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Jd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $d(i,t,e){let n=new WeakMap,s=new ne;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let m=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",m)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;p===!0&&(y=1),_===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,U=1;v>t.maxTextureSize&&(U=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let D=new Float32Array(v*U*4*f),P=new rs(D,v,U,f);P.type=an,P.needsUpdate=!0;let B=y*4;for(let b=0;b<f;b++){let C=g[b],E=u[b],G=M[b],Z=v*U*4*b;for(let z=0;z<C.count;z++){let L=z*B;p===!0&&(s.fromBufferAttribute(C,z),D[Z+L+0]=s.x,D[Z+L+1]=s.y,D[Z+L+2]=s.z,D[Z+L+3]=0),_===!0&&(s.fromBufferAttribute(E,z),D[Z+L+4]=s.x,D[Z+L+5]=s.y,D[Z+L+6]=s.z,D[Z+L+7]=0),x===!0&&(s.fromBufferAttribute(G,z),D[Z+L+8]=s.x,D[Z+L+9]=s.y,D[Z+L+10]=s.z,D[Z+L+11]=G.itemSize===4?s.w:1)}}d={count:f,texture:P,size:new qt(v,U)},n.set(a,d),a.addEventListener("dispose",m)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let _=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Kd(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Nc=new Ce,xc=new ds(1,1),Fc=new rs,Bc=new or,Oc=new hs,_c=[],yc=[],vc=new Float32Array(16),Mc=new Float32Array(9),Sc=new Float32Array(4);function Hi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_c[s];if(r===void 0&&(r=new Float32Array(s),_c[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Mo(i,t){let e=yc[t];e===void 0&&(e=new Int32Array(t),yc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function tp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function ep(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function np(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;Sc.set(n),i.uniformMatrix2fv(this.addr,!1,Sc),Te(e,n)}}function ip(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;Mc.set(n),i.uniformMatrix3fv(this.addr,!1,Mc),Te(e,n)}}function sp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;vc.set(n),i.uniformMatrix4fv(this.addr,!1,vc),Te(e,n)}}function rp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function op(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function ap(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function lp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function cp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function up(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function fp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function dp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xc.compareFunction=va,r=xc):r=Nc,e.setTexture2D(t||r,s)}function pp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bc,s)}function mp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Oc,s)}function gp(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fc,s)}function xp(i){switch(i){case 5126:return jd;case 35664:return Qd;case 35665:return tp;case 35666:return ep;case 35674:return np;case 35675:return ip;case 35676:return sp;case 5124:case 35670:return rp;case 35667:case 35671:return op;case 35668:case 35672:return ap;case 35669:case 35673:return lp;case 5125:return cp;case 36294:return hp;case 36295:return up;case 36296:return fp;case 35678:case 36198:case 36298:case 36306:case 35682:return dp;case 35679:case 36299:case 36307:return pp;case 35680:case 36300:case 36308:case 36293:return mp;case 36289:case 36303:case 36311:case 36292:return gp}}function _p(i,t){i.uniform1fv(this.addr,t)}function yp(i,t){let e=Hi(t,this.size,2);i.uniform2fv(this.addr,e)}function vp(i,t){let e=Hi(t,this.size,3);i.uniform3fv(this.addr,e)}function Mp(i,t){let e=Hi(t,this.size,4);i.uniform4fv(this.addr,e)}function Sp(i,t){let e=Hi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bp(i,t){let e=Hi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tp(i,t){let e=Hi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function wp(i,t){i.uniform1iv(this.addr,t)}function Ep(i,t){i.uniform2iv(this.addr,t)}function Ap(i,t){i.uniform3iv(this.addr,t)}function Cp(i,t){i.uniform4iv(this.addr,t)}function Rp(i,t){i.uniform1uiv(this.addr,t)}function Ip(i,t){i.uniform2uiv(this.addr,t)}function Pp(i,t){i.uniform3uiv(this.addr,t)}function Lp(i,t){i.uniform4uiv(this.addr,t)}function Dp(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Nc,r[o])}function Up(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bc,r[o])}function Np(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Oc,r[o])}function Fp(i,t,e){let n=this.cache,s=t.length,r=Mo(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Fc,r[o])}function Bp(i){switch(i){case 5126:return _p;case 35664:return yp;case 35665:return vp;case 35666:return Mp;case 35674:return Sp;case 35675:return bp;case 35676:return Tp;case 5124:case 35670:return wp;case 35667:case 35671:return Ep;case 35668:case 35672:return Ap;case 35669:case 35673:return Cp;case 5125:return Rp;case 36294:return Ip;case 36295:return Pp;case 36296:return Lp;case 35678:case 36198:case 36298:case 36306:case 35682:return Dp;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return Fp}}var Ua=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xp(e.type)}},Na=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bp(e.type)}},Fa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Da=/(\w+)(\])?(\[|\.)?/g;function bc(i,t){i.seq.push(t),i.map[t.id]=t}function Op(i,t,e){let n=i.name,s=n.length;for(Da.lastIndex=0;;){let r=Da.exec(n),o=Da.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){bc(e,l===void 0?new Ua(a,i,t):new Na(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Fa(a),bc(e,f)),e=f}}}var Vi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Op(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Tc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zp=37297,kp=0;function Vp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var wc=new Vt;function Gp(i){$t._getMatrix(wc,$t.workingColorSpace,i);let t=`mat3( ${wc.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case ns:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ec(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Vp(i.getShaderSource(t),a)}else return r}function Hp(i,t){let e=Gp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wp(i,t){let e;switch(t){case Gl:e="Linear";break;case Hl:e="Reinhard";break;case Wl:e="Cineon";break;case Xl:e="ACESFilmic";break;case Yl:e="AgX";break;case Zl:e="Neutral";break;case ql:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _o=new K;function Xp(){$t.getLuminanceCoefficients(_o);let i=_o.x.toFixed(4),t=_o.y.toFixed(4),e=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Yp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Zp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Cs(i){return i!==""}function Ac(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ba(i){return i.replace(Jp,Kp)}var $p=new Map;function Kp(i,t){let e=Wt[t];if(e===void 0){let n=$p.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ba(e)}var jp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rc(i){return i.replace(jp,Qp)}function Qp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ic(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function tm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===aa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wr?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fn&&(t="SHADOWMAP_TYPE_VSM"),t}function em(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ii:case si:t="ENVMAP_TYPE_CUBE";break;case Ms:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case si:t="ENVMAP_MODE_REFRACTION";break}return t}function im(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ha:t="ENVMAP_BLENDING_MULTIPLY";break;case kl:t="ENVMAP_BLENDING_MIX";break;case Vl:t="ENVMAP_BLENDING_ADD";break}return t}function sm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function rm(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=tm(e),l=em(e),h=nm(e),f=im(e),d=sm(e),p=qp(e),_=Yp(r),x=s.createProgram(),g,u,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Cs).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Cs).join(`
`),u.length>0&&(u+=`
`)):(g=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),u=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?Wt.tonemapping_pars_fragment:"",e.toneMapping!==wn?Wp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Hp("linearToOutputTexel",e.outputColorSpace),Xp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cs).join(`
`)),o=Ba(o),o=Ac(o,e),o=Cc(o,e),a=Ba(a),a=Ac(a,e),a=Cc(a,e),o=Rc(o),a=Rc(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===Ma?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ma?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=M+g+o,v=M+u+a,U=Tc(s,s.VERTEX_SHADER,y),D=Tc(s,s.FRAGMENT_SHADER,v);s.attachShader(x,U),s.attachShader(x,D),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(C){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(x)||"",G=s.getShaderInfoLog(U)||"",Z=s.getShaderInfoLog(D)||"",z=E.trim(),L=G.trim(),q=Z.trim(),T=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(T=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,D);else{let A=Ec(s,U,"vertex"),V=Ec(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+A+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(L===""||q==="")&&(F=!1);F&&(C.diagnostics={runnable:T,programLog:z,vertexShader:{log:L,prefix:g},fragmentShader:{log:q,prefix:u}})}s.deleteShader(U),s.deleteShader(D),B=new Vi(s,x),m=Zp(s,x)}let B;this.getUniforms=function(){return B===void 0&&P(this),B};let m;this.getAttributes=function(){return m===void 0&&P(this),m};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,zp)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=kp++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=D,this}var om=0,Oa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new za(t),e.set(t,n)),n}},za=class{constructor(t){this.id=om++,this.code=t,this.usedTimes=0}};function am(i,t,e,n,s,r,o){let a=new os,c=new Oa,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,b,C,E,G){let Z=E.fog,z=G.geometry,L=m.isMeshStandardMaterial?E.environment:null,q=(m.isMeshStandardMaterial?e:t).get(m.envMap||L),T=q&&q.mapping===Ms?q.image.height:null,F=_[m.type];m.precision!==null&&(p=s.getMaxPrecision(m.precision),p!==m.precision&&console.warn("THREE.WebGLProgram.getParameters:",m.precision,"not supported, using",p,"instead."));let A=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,V=A!==void 0?A.length:0,Q=0;z.morphAttributes.position!==void 0&&(Q=1),z.morphAttributes.normal!==void 0&&(Q=2),z.morphAttributes.color!==void 0&&(Q=3);let Y,X,N,st;if(F){let te=dn[F];Y=te.vertexShader,X=te.fragmentShader}else Y=m.vertexShader,X=m.fragmentShader,c.update(m),N=c.getVertexShaderID(m),st=c.getFragmentShaderID(m);let J=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),ut=G.isInstancedMesh===!0,at=G.isBatchedMesh===!0,W=!!m.map,I=!!m.matcap,S=!!q,H=!!m.aoMap,k=!!m.lightMap,j=!!m.bumpMap,it=!!m.normalMap,_t=!!m.displacementMap,ct=!!m.emissiveMap,pt=!!m.metalnessMap,Ht=!!m.roughnessMap,Kt=m.anisotropy>0,O=m.clearcoat>0,w=m.dispersion>0,nt=m.iridescence>0,ht=m.sheen>0,mt=m.transmission>0,ft=Kt&&!!m.anisotropyMap,It=O&&!!m.clearcoatMap,vt=O&&!!m.clearcoatNormalMap,Ct=O&&!!m.clearcoatRoughnessMap,Pt=nt&&!!m.iridescenceMap,gt=nt&&!!m.iridescenceThicknessMap,St=ht&&!!m.sheenColorMap,Dt=ht&&!!m.sheenRoughnessMap,Rt=!!m.specularMap,bt=!!m.specularColorMap,kt=!!m.specularIntensityMap,$=mt&&!!m.transmissionMap,Mt=mt&&!!m.thicknessMap,Tt=!!m.gradientMap,Lt=!!m.alphaMap,xt=m.alphaTest>0,dt=!!m.alphaHash,Nt=!!m.extensions,Gt=wn;m.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let le={shaderID:F,shaderType:m.type,shaderName:m.name,vertexShader:Y,fragmentShader:X,defines:m.defines,customVertexShaderID:N,customFragmentShaderID:st,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:p,batching:at,batchingColor:at&&G._colorsTexture!==null,instancing:ut,instancingColor:ut&&G.instanceColor!==null,instancingMorph:ut&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:jn,alphaToCoverage:!!m.alphaToCoverage,map:W,matcap:I,envMap:S,envMapMode:S&&q.mapping,envMapCubeUVHeight:T,aoMap:H,lightMap:k,bumpMap:j,normalMap:it,displacementMap:d&&_t,emissiveMap:ct,normalMapObjectSpace:it&&m.normalMapType===jl,normalMapTangentSpace:it&&m.normalMapType===ya,metalnessMap:pt,roughnessMap:Ht,anisotropy:Kt,anisotropyMap:ft,clearcoat:O,clearcoatMap:It,clearcoatNormalMap:vt,clearcoatRoughnessMap:Ct,dispersion:w,iridescence:nt,iridescenceMap:Pt,iridescenceThicknessMap:gt,sheen:ht,sheenColorMap:St,sheenRoughnessMap:Dt,specularMap:Rt,specularColorMap:bt,specularIntensityMap:kt,transmission:mt,transmissionMap:$,thicknessMap:Mt,gradientMap:Tt,opaque:m.transparent===!1&&m.blending===$n&&m.alphaToCoverage===!1,alphaMap:Lt,alphaTest:xt,alphaHash:dt,combine:m.combine,mapUv:W&&x(m.map.channel),aoMapUv:H&&x(m.aoMap.channel),lightMapUv:k&&x(m.lightMap.channel),bumpMapUv:j&&x(m.bumpMap.channel),normalMapUv:it&&x(m.normalMap.channel),displacementMapUv:_t&&x(m.displacementMap.channel),emissiveMapUv:ct&&x(m.emissiveMap.channel),metalnessMapUv:pt&&x(m.metalnessMap.channel),roughnessMapUv:Ht&&x(m.roughnessMap.channel),anisotropyMapUv:ft&&x(m.anisotropyMap.channel),clearcoatMapUv:It&&x(m.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&x(m.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(m.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&x(m.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(m.sheenColorMap.channel),sheenRoughnessMapUv:Dt&&x(m.sheenRoughnessMap.channel),specularMapUv:Rt&&x(m.specularMap.channel),specularColorMapUv:bt&&x(m.specularColorMap.channel),specularIntensityMapUv:kt&&x(m.specularIntensityMap.channel),transmissionMapUv:$&&x(m.transmissionMap.channel),thicknessMapUv:Mt&&x(m.thicknessMap.channel),alphaMapUv:Lt&&x(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(it||Kt),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!z.attributes.uv&&(W||Lt),fog:!!Z,useFog:m.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:m.flatShading===!0&&m.wireframe===!1,sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:G.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:Q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:W&&m.map.isVideoTexture===!0&&$t.getTransfer(m.map.colorSpace)===ie,decodeVideoTextureEmissive:ct&&m.emissiveMap.isVideoTexture===!0&&$t.getTransfer(m.emissiveMap.colorSpace)===ie,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ye,flipSided:m.side===Se,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Nt&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&m.extensions.multiDraw===!0||at)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function u(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)b.push(C),b.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(M(b,m),y(b,m),b.push(i.outputColorSpace)),b.push(m.customProgramCacheKey),b.join()}function M(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapCubeUVHeight),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.morphAttributeCount),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbes),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function y(m,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),m.push(a.mask)}function v(m){let b=_[m.type],C;if(b){let E=dn[b];C=cc.clone(E.uniforms)}else C=m.uniforms;return C}function U(m,b){let C;for(let E=0,G=h.length;E<G;E++){let Z=h[E];if(Z.cacheKey===b){C=Z,++C.usedTimes;break}}return C===void 0&&(C=new rm(i,b,m,r),h.push(C)),C}function D(m){if(--m.usedTimes===0){let b=h.indexOf(m);h[b]=h[h.length-1],h.pop(),m.destroy()}}function P(m){c.remove(m)}function B(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:v,acquireProgram:U,releaseProgram:D,releaseShaderCache:P,programs:h,dispose:B}}function lm(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,p,_,x,g){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:_,renderOrder:f.renderOrder,z:x,group:g},i[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=x,u.group=g),t++,u}function a(f,d,p,_,x,g){let u=o(f,d,p,_,x,g);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function c(f,d,p,_,x,g){let u=o(f,d,p,_,x,g);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,d){e.length>1&&e.sort(f||cm),n.length>1&&n.sort(d||Pc),s.length>1&&s.sort(d||Pc)}function h(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function hm(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Lc,i.set(n,[o])):s>=r.length?(o=new Lc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function um(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new Xt};break;case"SpotLight":e={position:new K,direction:new K,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function fm(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dm=0;function pm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mm(i){let t=new um,e=fm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new K);let s=new K,r=new oe,o=new oe;function a(l){let h=0,f=0,d=0;for(let m=0;m<9;m++)n.probe[m].set(0,0,0);let p=0,_=0,x=0,g=0,u=0,M=0,y=0,v=0,U=0,D=0,P=0;l.sort(pm);for(let m=0,b=l.length;m<b;m++){let C=l[m],E=C.color,G=C.intensity,Z=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=E.r*G,f+=E.g*G,d+=E.b*G;else if(C.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(C.sh.coefficients[L],G);P++}else if(C.isDirectionalLight){let L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,T=e.get(C);T.shadowIntensity=q.intensity,T.shadowBias=q.bias,T.shadowNormalBias=q.normalBias,T.shadowRadius=q.radius,T.shadowMapSize=q.mapSize,n.directionalShadow[p]=T,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=C.shadow.matrix,M++}n.directional[p]=L,p++}else if(C.isSpotLight){let L=t.get(C);L.position.setFromMatrixPosition(C.matrixWorld),L.color.copy(E).multiplyScalar(G),L.distance=Z,L.coneCos=Math.cos(C.angle),L.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),L.decay=C.decay,n.spot[x]=L;let q=C.shadow;if(C.map&&(n.spotLightMap[U]=C.map,U++,q.updateMatrices(C),C.castShadow&&D++),n.spotLightMatrix[x]=q.matrix,C.castShadow){let T=e.get(C);T.shadowIntensity=q.intensity,T.shadowBias=q.bias,T.shadowNormalBias=q.normalBias,T.shadowRadius=q.radius,T.shadowMapSize=q.mapSize,n.spotShadow[x]=T,n.spotShadowMap[x]=z,v++}x++}else if(C.isRectAreaLight){let L=t.get(C);L.color.copy(E).multiplyScalar(G),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=L,g++}else if(C.isPointLight){let L=t.get(C);if(L.color.copy(C.color).multiplyScalar(C.intensity),L.distance=C.distance,L.decay=C.decay,C.castShadow){let q=C.shadow,T=e.get(C);T.shadowIntensity=q.intensity,T.shadowBias=q.bias,T.shadowNormalBias=q.normalBias,T.shadowRadius=q.radius,T.shadowMapSize=q.mapSize,T.shadowCameraNear=q.camera.near,T.shadowCameraFar=q.camera.far,n.pointShadow[_]=T,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=C.shadow.matrix,y++}n.point[_]=L,_++}else if(C.isHemisphereLight){let L=t.get(C);L.skyColor.copy(C.color).multiplyScalar(G),L.groundColor.copy(C.groundColor).multiplyScalar(G),n.hemi[u]=L,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let B=n.hash;(B.directionalLength!==p||B.pointLength!==_||B.spotLength!==x||B.rectAreaLength!==g||B.hemiLength!==u||B.numDirectionalShadows!==M||B.numPointShadows!==y||B.numSpotShadows!==v||B.numSpotMaps!==U||B.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+U-D,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,B.directionalLength=p,B.pointLength=_,B.spotLength=x,B.rectAreaLength=g,B.hemiLength=u,B.numDirectionalShadows=M,B.numPointShadows=y,B.numSpotShadows=v,B.numSpotMaps=U,B.numLightProbes=P,n.version=dm++)}function c(l,h){let f=0,d=0,p=0,_=0,x=0,g=h.matrixWorldInverse;for(let u=0,M=l.length;u<M;u++){let y=l[u];if(y.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let v=n.rectArea[_];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Dc(i){let t=new mm(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gm(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dc(i),t.set(s,[a])):r>=o.length?(a=new Dc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var xm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_m=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ym(i,t,e){let n=new Pi,s=new qt,r=new qt,o=new ne,a=new fr({depthPacking:Kl}),c=new dr,l={},h=e.maxTextureSize,f={[tn]:Se,[Se]:tn,[Ye]:Ye},d=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:xm,fragmentShader:_m}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new Pe;_.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Jt(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let u=this.type;this.render=function(D,P,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let m=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),E=i.state;E.setBlending(Tn),E.buffers.depth.getReversed()?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let G=u!==fn&&this.type===fn,Z=u===fn&&this.type!==fn;for(let z=0,L=D.length;z<L;z++){let q=D[z],T=q.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let F=T.getFrameExtents();if(s.multiply(F),r.copy(T.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/F.x),s.x=r.x*F.x,T.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/F.y),s.y=r.y*F.y,T.mapSize.y=r.y)),T.map===null||G===!0||Z===!0){let V=this.type!==fn?{minFilter:Fe,magFilter:Fe}:{};T.map!==null&&T.map.dispose(),T.map=new hn(s.x,s.y,V),T.map.texture.name=q.name+".shadowMap",T.camera.updateProjectionMatrix()}i.setRenderTarget(T.map),i.clear();let A=T.getViewportCount();for(let V=0;V<A;V++){let Q=T.getViewport(V);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),E.viewport(o),T.updateMatrices(q,V),n=T.getFrustum(),v(P,B,T.camera,q,this.type)}T.isPointLightShadow!==!0&&this.type===fn&&M(T,B),T.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(m,b,C)};function M(D,P){let B=t.update(x);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new hn(s.x,s.y)),d.uniforms.shadow_pass.value=D.map.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(P,null,B,d,x,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(P,null,B,p,x,null)}function y(D,P,B,m){let b=null,C=B.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(C!==void 0)b=C;else if(b=B.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let E=b.uuid,G=P.uuid,Z=l[E];Z===void 0&&(Z={},l[E]=Z);let z=Z[G];z===void 0&&(z=b.clone(),Z[G]=z,P.addEventListener("dispose",U)),b=z}if(b.visible=P.visible,b.wireframe=P.wireframe,m===fn?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:f[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,B.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let E=i.properties.get(b);E.light=B}return b}function v(D,P,B,m,b){if(D.visible===!1)return;if(D.layers.test(P.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&b===fn)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,D.matrixWorld);let G=t.update(D),Z=D.material;if(Array.isArray(Z)){let z=G.groups;for(let L=0,q=z.length;L<q;L++){let T=z[L],F=Z[T.materialIndex];if(F&&F.visible){let A=y(D,F,m,b);D.onBeforeShadow(i,D,P,B,G,A,T),i.renderBufferDirect(B,null,G,A,D,T),D.onAfterShadow(i,D,P,B,G,A,T)}}}else if(Z.visible){let z=y(D,Z,m,b);D.onBeforeShadow(i,D,P,B,G,z,null),i.renderBufferDirect(B,null,G,z,D,null),D.onAfterShadow(i,D,P,B,G,z,null)}}let E=D.children;for(let G=0,Z=E.length;G<Z;G++)v(E[G],P,B,m,b)}function U(D){D.target.removeEventListener("dispose",U);for(let B in l){let m=l[B],b=D.target.uuid;b in m&&(m[b].dispose(),delete m[b])}}}var vm={[Er]:Ar,[Cr]:Pr,[Rr]:Lr,[Kn]:Ir,[Ar]:Er,[Pr]:Cr,[Lr]:Rr,[Ir]:Kn};function Mm(i,t){function e(){let $=!1,Mt=new ne,Tt=null,Lt=new ne(0,0,0,0);return{setMask:function(xt){Tt!==xt&&!$&&(i.colorMask(xt,xt,xt,xt),Tt=xt)},setLocked:function(xt){$=xt},setClear:function(xt,dt,Nt,Gt,le){le===!0&&(xt*=Gt,dt*=Gt,Nt*=Gt),Mt.set(xt,dt,Nt,Gt),Lt.equals(Mt)===!1&&(i.clearColor(xt,dt,Nt,Gt),Lt.copy(Mt))},reset:function(){$=!1,Tt=null,Lt.set(-1,0,0,0)}}}function n(){let $=!1,Mt=!1,Tt=null,Lt=null,xt=null;return{setReversed:function(dt){if(Mt!==dt){let Nt=t.get("EXT_clip_control");dt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),Mt=dt;let Gt=xt;xt=null,this.setClear(Gt)}},getReversed:function(){return Mt},setTest:function(dt){dt?J(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(dt){Tt!==dt&&!$&&(i.depthMask(dt),Tt=dt)},setFunc:function(dt){if(Mt&&(dt=vm[dt]),Lt!==dt){switch(dt){case Er:i.depthFunc(i.NEVER);break;case Ar:i.depthFunc(i.ALWAYS);break;case Cr:i.depthFunc(i.LESS);break;case Kn:i.depthFunc(i.LEQUAL);break;case Rr:i.depthFunc(i.EQUAL);break;case Ir:i.depthFunc(i.GEQUAL);break;case Pr:i.depthFunc(i.GREATER);break;case Lr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=dt}},setLocked:function(dt){$=dt},setClear:function(dt){xt!==dt&&(Mt&&(dt=1-dt),i.clearDepth(dt),xt=dt)},reset:function(){$=!1,Tt=null,Lt=null,xt=null,Mt=!1}}}function s(){let $=!1,Mt=null,Tt=null,Lt=null,xt=null,dt=null,Nt=null,Gt=null,le=null;return{setTest:function(te){$||(te?J(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(te){Mt!==te&&!$&&(i.stencilMask(te),Mt=te)},setFunc:function(te,mn,ln){(Tt!==te||Lt!==mn||xt!==ln)&&(i.stencilFunc(te,mn,ln),Tt=te,Lt=mn,xt=ln)},setOp:function(te,mn,ln){(dt!==te||Nt!==mn||Gt!==ln)&&(i.stencilOp(te,mn,ln),dt=te,Nt=mn,Gt=ln)},setLocked:function(te){$=te},setClear:function(te){le!==te&&(i.clearStencil(te),le=te)},reset:function(){$=!1,Mt=null,Tt=null,Lt=null,xt=null,dt=null,Nt=null,Gt=null,le=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,p=[],_=null,x=!1,g=null,u=null,M=null,y=null,v=null,U=null,D=null,P=new Xt(0,0,0),B=0,m=!1,b=null,C=null,E=null,G=null,Z=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,q=0,T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(T)[1]),L=q>=1):T.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),L=q>=2);let F=null,A={},V=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),Y=new ne().fromArray(V),X=new ne().fromArray(Q);function N($,Mt,Tt,Lt){let xt=new Uint8Array(4),dt=i.createTexture();i.bindTexture($,dt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<Tt;Nt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(Mt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return dt}let st={};st[i.TEXTURE_2D]=N(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=N(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=N(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=N(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Kn),j(!1),it(oa),J(i.CULL_FACE),H(Tn);function J($){h[$]!==!0&&(i.enable($),h[$]=!0)}function rt($){h[$]!==!1&&(i.disable($),h[$]=!1)}function ut($,Mt){return f[$]!==Mt?(i.bindFramebuffer($,Mt),f[$]=Mt,$===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Mt),$===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function at($,Mt){let Tt=p,Lt=!1;if($){Tt=d.get(Mt),Tt===void 0&&(Tt=[],d.set(Mt,Tt));let xt=$.textures;if(Tt.length!==xt.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Nt=xt.length;dt<Nt;dt++)Tt[dt]=i.COLOR_ATTACHMENT0+dt;Tt.length=xt.length,Lt=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(Tt)}function W($){return _!==$?(i.useProgram($),_=$,!0):!1}let I={[Fn]:i.FUNC_ADD,[bl]:i.FUNC_SUBTRACT,[Tl]:i.FUNC_REVERSE_SUBTRACT};I[wl]=i.MIN,I[El]=i.MAX;let S={[Al]:i.ZERO,[Cl]:i.ONE,[Rl]:i.SRC_COLOR,[tr]:i.SRC_ALPHA,[Nl]:i.SRC_ALPHA_SATURATE,[Dl]:i.DST_COLOR,[Pl]:i.DST_ALPHA,[Il]:i.ONE_MINUS_SRC_COLOR,[er]:i.ONE_MINUS_SRC_ALPHA,[Ul]:i.ONE_MINUS_DST_COLOR,[Ll]:i.ONE_MINUS_DST_ALPHA,[Fl]:i.CONSTANT_COLOR,[Bl]:i.ONE_MINUS_CONSTANT_COLOR,[Ol]:i.CONSTANT_ALPHA,[zl]:i.ONE_MINUS_CONSTANT_ALPHA};function H($,Mt,Tt,Lt,xt,dt,Nt,Gt,le,te){if($===Tn){x===!0&&(rt(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),$!==Sl){if($!==g||te!==m){if((u!==Fn||v!==Fn)&&(i.blendEquation(i.FUNC_ADD),u=Fn,v=Fn),te)switch($){case $n:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vs:i.blendFunc(i.ONE,i.ONE);break;case la:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ca:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case $n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case la:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ca:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}M=null,y=null,U=null,D=null,P.set(0,0,0),B=0,g=$,m=te}return}xt=xt||Mt,dt=dt||Tt,Nt=Nt||Lt,(Mt!==u||xt!==v)&&(i.blendEquationSeparate(I[Mt],I[xt]),u=Mt,v=xt),(Tt!==M||Lt!==y||dt!==U||Nt!==D)&&(i.blendFuncSeparate(S[Tt],S[Lt],S[dt],S[Nt]),M=Tt,y=Lt,U=dt,D=Nt),(Gt.equals(P)===!1||le!==B)&&(i.blendColor(Gt.r,Gt.g,Gt.b,le),P.copy(Gt),B=le),g=$,m=!1}function k($,Mt){$.side===Ye?rt(i.CULL_FACE):J(i.CULL_FACE);let Tt=$.side===Se;Mt&&(Tt=!Tt),j(Tt),$.blending===$n&&$.transparent===!1?H(Tn):H($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let Lt=$.stencilWrite;a.setTest(Lt),Lt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ct($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function j($){b!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),b=$)}function it($){$!==vl?(J(i.CULL_FACE),$!==C&&($===oa?i.cullFace(i.BACK):$===Ml?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),C=$}function _t($){$!==E&&(L&&i.lineWidth($),E=$)}function ct($,Mt,Tt){$?(J(i.POLYGON_OFFSET_FILL),(G!==Mt||Z!==Tt)&&(i.polygonOffset(Mt,Tt),G=Mt,Z=Tt)):rt(i.POLYGON_OFFSET_FILL)}function pt($){$?J(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function Ht($){$===void 0&&($=i.TEXTURE0+z-1),F!==$&&(i.activeTexture($),F=$)}function Kt($,Mt,Tt){Tt===void 0&&(F===null?Tt=i.TEXTURE0+z-1:Tt=F);let Lt=A[Tt];Lt===void 0&&(Lt={type:void 0,texture:void 0},A[Tt]=Lt),(Lt.type!==$||Lt.texture!==Mt)&&(F!==Tt&&(i.activeTexture(Tt),F=Tt),i.bindTexture($,Mt||st[$]),Lt.type=$,Lt.texture=Mt)}function O(){let $=A[F];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ht(){try{i.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function mt(){try{i.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{i.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function vt(){try{i.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ct(){try{i.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pt(){try{i.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function gt(){try{i.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function St($){Y.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),Y.copy($))}function Dt($){X.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),X.copy($))}function Rt($,Mt){let Tt=l.get(Mt);Tt===void 0&&(Tt=new WeakMap,l.set(Mt,Tt));let Lt=Tt.get($);Lt===void 0&&(Lt=i.getUniformBlockIndex(Mt,$.name),Tt.set($,Lt))}function bt($,Mt){let Lt=l.get(Mt).get($);c.get(Mt)!==Lt&&(i.uniformBlockBinding(Mt,Lt,$.__bindingPointIndex),c.set(Mt,Lt))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},F=null,A={},f={},d=new WeakMap,p=[],_=null,x=!1,g=null,u=null,M=null,y=null,v=null,U=null,D=null,P=new Xt(0,0,0),B=0,m=!1,b=null,C=null,E=null,G=null,Z=null,Y.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:rt,bindFramebuffer:ut,drawBuffers:at,useProgram:W,setBlending:H,setMaterial:k,setFlipSided:j,setCullFace:it,setLineWidth:_t,setPolygonOffset:ct,setScissorTest:pt,activeTexture:Ht,bindTexture:Kt,unbindTexture:O,compressedTexImage2D:w,compressedTexImage3D:nt,texImage2D:Pt,texImage3D:gt,updateUBOMapping:Rt,uniformBlockBinding:bt,texStorage2D:vt,texStorage3D:Ct,texSubImage2D:ht,texSubImage3D:mt,compressedTexSubImage2D:ft,compressedTexSubImage3D:It,scissor:St,viewport:Dt,reset:kt}}function Sm(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(O,w){return p?new OffscreenCanvas(O,w):ss("canvas")}function x(O,w,nt){let ht=1,mt=Kt(O);if((mt.width>nt||mt.height>nt)&&(ht=nt/Math.max(mt.width,mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ft=Math.floor(ht*mt.width),It=Math.floor(ht*mt.height);f===void 0&&(f=_(ft,It));let vt=w?_(ft,It):f;return vt.width=ft,vt.height=It,vt.getContext("2d").drawImage(O,0,0,ft,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ft+"x"+It+")."),vt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),O;return O}function g(O){return O.generateMipmaps}function u(O){i.generateMipmap(O)}function M(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(O,w,nt,ht,mt=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ft=w;if(w===i.RED&&(nt===i.FLOAT&&(ft=i.R32F),nt===i.HALF_FLOAT&&(ft=i.R16F),nt===i.UNSIGNED_BYTE&&(ft=i.R8)),w===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.R8UI),nt===i.UNSIGNED_SHORT&&(ft=i.R16UI),nt===i.UNSIGNED_INT&&(ft=i.R32UI),nt===i.BYTE&&(ft=i.R8I),nt===i.SHORT&&(ft=i.R16I),nt===i.INT&&(ft=i.R32I)),w===i.RG&&(nt===i.FLOAT&&(ft=i.RG32F),nt===i.HALF_FLOAT&&(ft=i.RG16F),nt===i.UNSIGNED_BYTE&&(ft=i.RG8)),w===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.RG8UI),nt===i.UNSIGNED_SHORT&&(ft=i.RG16UI),nt===i.UNSIGNED_INT&&(ft=i.RG32UI),nt===i.BYTE&&(ft=i.RG8I),nt===i.SHORT&&(ft=i.RG16I),nt===i.INT&&(ft=i.RG32I)),w===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),nt===i.UNSIGNED_INT&&(ft=i.RGB32UI),nt===i.BYTE&&(ft=i.RGB8I),nt===i.SHORT&&(ft=i.RGB16I),nt===i.INT&&(ft=i.RGB32I)),w===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),nt===i.UNSIGNED_INT&&(ft=i.RGBA32UI),nt===i.BYTE&&(ft=i.RGBA8I),nt===i.SHORT&&(ft=i.RGBA16I),nt===i.INT&&(ft=i.RGBA32I)),w===i.RGB&&nt===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),w===i.RGBA){let It=mt?ns:$t.getTransfer(ht);nt===i.FLOAT&&(ft=i.RGBA32F),nt===i.HALF_FLOAT&&(ft=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(ft=It===ie?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function v(O,w){let nt;return O?w===null||w===Gn||w===Fi?nt=i.DEPTH24_STENCIL8:w===an?nt=i.DEPTH32F_STENCIL8:w===Ui&&(nt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gn||w===Fi?nt=i.DEPTH_COMPONENT24:w===an?nt=i.DEPTH_COMPONENT32F:w===Ui&&(nt=i.DEPTH_COMPONENT16),nt}function U(O,w){return g(O)===!0||O.isFramebufferTexture&&O.minFilter!==Fe&&O.minFilter!==en?Math.log2(Math.max(w.width,w.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?w.mipmaps.length:1}function D(O){let w=O.target;w.removeEventListener("dispose",D),B(w),w.isVideoTexture&&h.delete(w)}function P(O){let w=O.target;w.removeEventListener("dispose",P),b(w)}function B(O){let w=n.get(O);if(w.__webglInit===void 0)return;let nt=O.source,ht=d.get(nt);if(ht){let mt=ht[w.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&m(O),Object.keys(ht).length===0&&d.delete(nt)}n.remove(O)}function m(O){let w=n.get(O);i.deleteTexture(w.__webglTexture);let nt=O.source,ht=d.get(nt);delete ht[w.__cacheKey],o.memory.textures--}function b(O){let w=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(w.__webglFramebuffer[ht]))for(let mt=0;mt<w.__webglFramebuffer[ht].length;mt++)i.deleteFramebuffer(w.__webglFramebuffer[ht][mt]);else i.deleteFramebuffer(w.__webglFramebuffer[ht]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ht])}else{if(Array.isArray(w.__webglFramebuffer))for(let ht=0;ht<w.__webglFramebuffer.length;ht++)i.deleteFramebuffer(w.__webglFramebuffer[ht]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ht=0;ht<w.__webglColorRenderbuffer.length;ht++)w.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ht]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let nt=O.textures;for(let ht=0,mt=nt.length;ht<mt;ht++){let ft=n.get(nt[ht]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(nt[ht])}n.remove(O)}let C=0;function E(){C=0}function G(){let O=C;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),C+=1,O}function Z(O){let w=[];return w.push(O.wrapS),w.push(O.wrapT),w.push(O.wrapR||0),w.push(O.magFilter),w.push(O.minFilter),w.push(O.anisotropy),w.push(O.internalFormat),w.push(O.format),w.push(O.type),w.push(O.generateMipmaps),w.push(O.premultiplyAlpha),w.push(O.flipY),w.push(O.unpackAlignment),w.push(O.colorSpace),w.join()}function z(O,w){let nt=n.get(O);if(O.isVideoTexture&&pt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&nt.__version!==O.version){let ht=O.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{st(nt,O,w);return}}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+w)}function L(O,w){let nt=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){st(nt,O,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+w)}function q(O,w){let nt=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){st(nt,O,w);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+w)}function T(O,w){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){J(nt,O,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+w)}let F={[Bn]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[nr]:i.MIRRORED_REPEAT},A={[Fe]:i.NEAREST,[Jl]:i.NEAREST_MIPMAP_NEAREST,[Ss]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Nr]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},V={[Ql]:i.NEVER,[rc]:i.ALWAYS,[tc]:i.LESS,[va]:i.LEQUAL,[ec]:i.EQUAL,[sc]:i.GEQUAL,[nc]:i.GREATER,[ic]:i.NOTEQUAL};function Q(O,w){if(w.type===an&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===en||w.magFilter===Nr||w.magFilter===Ss||w.magFilter===Vn||w.minFilter===en||w.minFilter===Nr||w.minFilter===Ss||w.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,F[w.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,F[w.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,F[w.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,A[w.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,A[w.minFilter]),w.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,V[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fe||w.minFilter!==Ss&&w.minFilter!==Vn||w.type===an&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Y(O,w){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,w.addEventListener("dispose",D));let ht=w.source,mt=d.get(ht);mt===void 0&&(mt={},d.set(ht,mt));let ft=Z(w);if(ft!==O.__cacheKey){mt[ft]===void 0&&(mt[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),mt[ft].usedTimes++;let It=mt[O.__cacheKey];It!==void 0&&(mt[O.__cacheKey].usedTimes--,It.usedTimes===0&&m(w)),O.__cacheKey=ft,O.__webglTexture=mt[ft].texture}return nt}function X(O,w,nt){return Math.floor(Math.floor(O/nt)/w)}function N(O,w,nt,ht){let ft=O.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,nt,ht,w.data);else{ft.sort((gt,St)=>gt.start-St.start);let It=0;for(let gt=1;gt<ft.length;gt++){let St=ft[It],Dt=ft[gt],Rt=St.start+St.count,bt=X(Dt.start,w.width,4),kt=X(St.start,w.width,4);Dt.start<=Rt+1&&bt===kt&&X(Dt.start+Dt.count-1,w.width,4)===bt?St.count=Math.max(St.count,Dt.start+Dt.count-St.start):(++It,ft[It]=Dt)}ft.length=It+1;let vt=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let gt=0,St=ft.length;gt<St;gt++){let Dt=ft[gt],Rt=Math.floor(Dt.start/4),bt=Math.ceil(Dt.count/4),kt=Rt%w.width,$=Math.floor(Rt/w.width),Mt=bt,Tt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,$),e.texSubImage2D(i.TEXTURE_2D,0,kt,$,Mt,Tt,nt,ht,w.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function st(O,w,nt){let ht=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ht=i.TEXTURE_3D);let mt=Y(O,w),ft=w.source;e.bindTexture(ht,O.__webglTexture,i.TEXTURE0+nt);let It=n.get(ft);if(ft.version!==It.__version||mt===!0){e.activeTexture(i.TEXTURE0+nt);let vt=$t.getPrimaries($t.workingColorSpace),Ct=w.colorSpace===En?null:$t.getPrimaries(w.colorSpace),Pt=w.colorSpace===En||vt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let gt=x(w.image,!1,s.maxTextureSize);gt=Ht(w,gt);let St=r.convert(w.format,w.colorSpace),Dt=r.convert(w.type),Rt=y(w.internalFormat,St,Dt,w.colorSpace,w.isVideoTexture);Q(ht,w);let bt,kt=w.mipmaps,$=w.isVideoTexture!==!0,Mt=It.__version===void 0||mt===!0,Tt=ft.dataReady,Lt=U(w,gt);if(w.isDepthTexture)Rt=v(w.format===Bi,w.type),Mt&&($?e.texStorage2D(i.TEXTURE_2D,1,Rt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,Rt,gt.width,gt.height,0,St,Dt,null));else if(w.isDataTexture)if(kt.length>0){$&&Mt&&e.texStorage2D(i.TEXTURE_2D,Lt,Rt,kt[0].width,kt[0].height);for(let xt=0,dt=kt.length;xt<dt;xt++)bt=kt[xt],$?Tt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,bt.width,bt.height,St,Dt,bt.data):e.texImage2D(i.TEXTURE_2D,xt,Rt,bt.width,bt.height,0,St,Dt,bt.data);w.generateMipmaps=!1}else $?(Mt&&e.texStorage2D(i.TEXTURE_2D,Lt,Rt,gt.width,gt.height),Tt&&N(w,gt,St,Dt)):e.texImage2D(i.TEXTURE_2D,0,Rt,gt.width,gt.height,0,St,Dt,gt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){$&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Rt,kt[0].width,kt[0].height,gt.depth);for(let xt=0,dt=kt.length;xt<dt;xt++)if(bt=kt[xt],w.format!==Ze)if(St!==null)if($){if(Tt)if(w.layerUpdates.size>0){let Nt=Aa(bt.width,bt.height,w.format,w.type);for(let Gt of w.layerUpdates){let le=bt.data.subarray(Gt*Nt/bt.data.BYTES_PER_ELEMENT,(Gt+1)*Nt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Gt,bt.width,bt.height,1,St,le)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,bt.width,bt.height,gt.depth,St,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Rt,bt.width,bt.height,gt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,bt.width,bt.height,gt.depth,St,Dt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Rt,bt.width,bt.height,gt.depth,0,St,Dt,bt.data)}else{$&&Mt&&e.texStorage2D(i.TEXTURE_2D,Lt,Rt,kt[0].width,kt[0].height);for(let xt=0,dt=kt.length;xt<dt;xt++)bt=kt[xt],w.format!==Ze?St!==null?$?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,bt.width,bt.height,St,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Rt,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Tt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,bt.width,bt.height,St,Dt,bt.data):e.texImage2D(i.TEXTURE_2D,xt,Rt,bt.width,bt.height,0,St,Dt,bt.data)}else if(w.isDataArrayTexture)if($){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Rt,gt.width,gt.height,gt.depth),Tt)if(w.layerUpdates.size>0){let xt=Aa(gt.width,gt.height,w.format,w.type);for(let dt of w.layerUpdates){let Nt=gt.data.subarray(dt*xt/gt.data.BYTES_PER_ELEMENT,(dt+1)*xt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,gt.width,gt.height,1,St,Dt,Nt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,St,Dt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,gt.width,gt.height,gt.depth,0,St,Dt,gt.data);else if(w.isData3DTexture)$?(Mt&&e.texStorage3D(i.TEXTURE_3D,Lt,Rt,gt.width,gt.height,gt.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,St,Dt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,gt.width,gt.height,gt.depth,0,St,Dt,gt.data);else if(w.isFramebufferTexture){if(Mt)if($)e.texStorage2D(i.TEXTURE_2D,Lt,Rt,gt.width,gt.height);else{let xt=gt.width,dt=gt.height;for(let Nt=0;Nt<Lt;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,Rt,xt,dt,0,St,Dt,null),xt>>=1,dt>>=1}}else if(kt.length>0){if($&&Mt){let xt=Kt(kt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Rt,xt.width,xt.height)}for(let xt=0,dt=kt.length;xt<dt;xt++)bt=kt[xt],$?Tt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,St,Dt,bt):e.texImage2D(i.TEXTURE_2D,xt,Rt,St,Dt,bt);w.generateMipmaps=!1}else if($){if(Mt){let xt=Kt(gt);e.texStorage2D(i.TEXTURE_2D,Lt,Rt,xt.width,xt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Dt,gt)}else e.texImage2D(i.TEXTURE_2D,0,Rt,St,Dt,gt);g(w)&&u(ht),It.__version=ft.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function J(O,w,nt){if(w.image.length!==6)return;let ht=Y(O,w),mt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+nt);let ft=n.get(mt);if(mt.version!==ft.__version||ht===!0){e.activeTexture(i.TEXTURE0+nt);let It=$t.getPrimaries($t.workingColorSpace),vt=w.colorSpace===En?null:$t.getPrimaries(w.colorSpace),Ct=w.colorSpace===En||It===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Pt=w.isCompressedTexture||w.image[0].isCompressedTexture,gt=w.image[0]&&w.image[0].isDataTexture,St=[];for(let dt=0;dt<6;dt++)!Pt&&!gt?St[dt]=x(w.image[dt],!0,s.maxCubemapSize):St[dt]=gt?w.image[dt].image:w.image[dt],St[dt]=Ht(w,St[dt]);let Dt=St[0],Rt=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),kt=y(w.internalFormat,Rt,bt,w.colorSpace),$=w.isVideoTexture!==!0,Mt=ft.__version===void 0||ht===!0,Tt=mt.dataReady,Lt=U(w,Dt);Q(i.TEXTURE_CUBE_MAP,w);let xt;if(Pt){$&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,kt,Dt.width,Dt.height);for(let dt=0;dt<6;dt++){xt=St[dt].mipmaps;for(let Nt=0;Nt<xt.length;Nt++){let Gt=xt[Nt];w.format!==Ze?Rt!==null?$?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,0,0,Gt.width,Gt.height,Rt,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,kt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,0,0,Gt.width,Gt.height,Rt,bt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt,kt,Gt.width,Gt.height,0,Rt,bt,Gt.data)}}}else{if(xt=w.mipmaps,$&&Mt){xt.length>0&&Lt++;let dt=Kt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,kt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(gt){$?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,St[dt].width,St[dt].height,Rt,bt,St[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,kt,St[dt].width,St[dt].height,0,Rt,bt,St[dt].data);for(let Nt=0;Nt<xt.length;Nt++){let le=xt[Nt].image[dt].image;$?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,0,0,le.width,le.height,Rt,bt,le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,kt,le.width,le.height,0,Rt,bt,le.data)}}else{$?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Rt,bt,St[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,kt,Rt,bt,St[dt]);for(let Nt=0;Nt<xt.length;Nt++){let Gt=xt[Nt];$?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,0,0,Rt,bt,Gt.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Nt+1,kt,Rt,bt,Gt.image[dt])}}}g(w)&&u(i.TEXTURE_CUBE_MAP),ft.__version=mt.version,w.onUpdate&&w.onUpdate(w)}O.__version=w.version}function rt(O,w,nt,ht,mt,ft){let It=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),Ct=y(nt.internalFormat,It,vt,nt.colorSpace),Pt=n.get(w),gt=n.get(nt);if(gt.__renderTarget=w,!Pt.__hasExternalTextures){let St=Math.max(1,w.width>>ft),Dt=Math.max(1,w.height>>ft);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,ft,Ct,St,Dt,w.depth,0,It,vt,null):e.texImage2D(mt,ft,Ct,St,Dt,0,It,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,mt,gt.__webglTexture,0,_t(w)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,mt,gt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(O,w,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,O),w.depthBuffer){let ht=w.depthTexture,mt=ht&&ht.isDepthTexture?ht.type:null,ft=v(w.stencilBuffer,mt),It=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=_t(w);ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,ft,w.width,w.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,ft,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ft,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,O)}else{let ht=w.textures;for(let mt=0;mt<ht.length;mt++){let ft=ht[mt],It=r.convert(ft.format,ft.colorSpace),vt=r.convert(ft.type),Ct=y(ft.internalFormat,It,vt,ft.colorSpace),Pt=_t(w);nt&&ct(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Ct,w.width,w.height):ct(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function at(O,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(w.depthTexture);ht.__renderTarget=w,(!ht.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);let mt=ht.__webglTexture,ft=_t(w);if(w.depthTexture.format===Ei)ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(w.depthTexture.format===Bi)ct(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function W(O){let w=n.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==O.depthTexture){let ht=O.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ht){let mt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ht.removeEventListener("dispose",mt)};ht.addEventListener("dispose",mt),w.__depthDisposeCallback=mt}w.__boundDepthTexture=ht}if(O.depthTexture&&!w.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");let ht=O.texture.mipmaps;ht&&ht.length>0?at(w.__webglFramebuffer[0],O):at(w.__webglFramebuffer,O)}else if(nt){w.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ht]),w.__webglDepthbuffer[ht]===void 0)w.__webglDepthbuffer[ht]=i.createRenderbuffer(),ut(w.__webglDepthbuffer[ht],O,!1);else{let mt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,ft)}}else{let ht=O.texture.mipmaps;if(ht&&ht.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ut(w.__webglDepthbuffer,O,!1);else{let mt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,ft)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function I(O,w,nt){let ht=n.get(O);w!==void 0&&rt(ht.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&W(O)}function S(O){let w=O.texture,nt=n.get(O),ht=n.get(w);O.addEventListener("dispose",P);let mt=O.textures,ft=O.isWebGLCubeRenderTarget===!0,It=mt.length>1;if(It||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=w.version,o.memory.textures++),ft){nt.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(w.mipmaps&&w.mipmaps.length>0){nt.__webglFramebuffer[vt]=[];for(let Ct=0;Ct<w.mipmaps.length;Ct++)nt.__webglFramebuffer[vt][Ct]=i.createFramebuffer()}else nt.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){nt.__webglFramebuffer=[];for(let vt=0;vt<w.mipmaps.length;vt++)nt.__webglFramebuffer[vt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(It)for(let vt=0,Ct=mt.length;vt<Ct;vt++){let Pt=n.get(mt[vt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&ct(O)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let vt=0;vt<mt.length;vt++){let Ct=mt[vt];nt.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[vt]);let Pt=r.convert(Ct.format,Ct.colorSpace),gt=r.convert(Ct.type),St=y(Ct.internalFormat,Pt,gt,Ct.colorSpace,O.isXRRenderTarget===!0),Dt=_t(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,St,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(nt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),Q(i.TEXTURE_CUBE_MAP,w);for(let vt=0;vt<6;vt++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)rt(nt.__webglFramebuffer[vt][Ct],O,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Ct);else rt(nt.__webglFramebuffer[vt],O,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(w)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let vt=0,Ct=mt.length;vt<Ct;vt++){let Pt=mt[vt],gt=n.get(Pt),St=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(St=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,gt.__webglTexture),Q(St,Pt),rt(nt.__webglFramebuffer,O,Pt,i.COLOR_ATTACHMENT0+vt,St,0),g(Pt)&&u(St)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(vt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,ht.__webglTexture),Q(vt,w),w.mipmaps&&w.mipmaps.length>0)for(let Ct=0;Ct<w.mipmaps.length;Ct++)rt(nt.__webglFramebuffer[Ct],O,w,i.COLOR_ATTACHMENT0,vt,Ct);else rt(nt.__webglFramebuffer,O,w,i.COLOR_ATTACHMENT0,vt,0);g(w)&&u(vt),e.unbindTexture()}O.depthBuffer&&W(O)}function H(O){let w=O.textures;for(let nt=0,ht=w.length;nt<ht;nt++){let mt=w[nt];if(g(mt)){let ft=M(O),It=n.get(mt).__webglTexture;e.bindTexture(ft,It),u(ft),e.unbindTexture()}}}let k=[],j=[];function it(O){if(O.samples>0){if(ct(O)===!1){let w=O.textures,nt=O.width,ht=O.height,mt=i.COLOR_BUFFER_BIT,ft=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(O),vt=w.length>1;if(vt)for(let Pt=0;Pt<w.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let Ct=O.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Pt=0;Pt<w.length;Pt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);let gt=n.get(w[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,nt,ht,0,0,nt,ht,mt,i.NEAREST),c===!0&&(k.length=0,j.length=0,k.push(i.COLOR_ATTACHMENT0+Pt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(k.push(ft),j.push(ft),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,k))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Pt=0;Pt<w.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);let gt=n.get(w[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&c){let w=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function _t(O){return Math.min(s.maxSamples,O.samples)}function ct(O){let w=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pt(O){let w=o.render.frame;h.get(O)!==w&&(h.set(O,w),O.update())}function Ht(O,w){let nt=O.colorSpace,ht=O.format,mt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==jn&&nt!==En&&($t.getTransfer(nt)===ie?(ht!==Ze||mt!==on)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),w}function Kt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=E,this.setTexture2D=z,this.setTexture2DArray=L,this.setTexture3D=q,this.setTextureCube=T,this.rebindTextures=I,this.setupRenderTarget=S,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=ct}function bm(i,t){function e(n,s=En){let r,o=$t.getTransfer(s);if(n===on)return i.UNSIGNED_BYTE;if(n===Br)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Or)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pa)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fa)return i.BYTE;if(n===da)return i.SHORT;if(n===Ui)return i.UNSIGNED_SHORT;if(n===Fr)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===Ni)return i.HALF_FLOAT;if(n===ma)return i.ALPHA;if(n===ga)return i.RGB;if(n===Ze)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===zr)return i.RED;if(n===kr)return i.RED_INTEGER;if(n===xa)return i.RG;if(n===Vr)return i.RG_INTEGER;if(n===Gr)return i.RGBA_INTEGER;if(n===bs||n===Ts||n===ws||n===Es)if(o===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ts)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ws)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Es)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hr||n===Wr||n===Xr||n===qr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yr||n===Zr||n===Jr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yr||n===Zr)return o===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Jr)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$r||n===Kr||n===jr||n===Qr||n===to||n===eo||n===no||n===io||n===so||n===ro||n===oo||n===ao||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$r)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kr)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jr)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qr)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===to)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===so)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ro)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lo)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===co)return o===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===As||n===ho||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===As)return o===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_a||n===fo||n===po||n===mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===As)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var vo=class extends Ce{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}},Tm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wm=`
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

}`,ka=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ge({vertexShader:Tm,fragmentShader:wm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Va=class extends Sn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,_=null,x=new ka,g={},u=e.getContextAttributes(),M=null,y=null,v=[],U=[],D=new qt,P=null,B=new ye;B.viewport=new ne;let m=new ye;m.viewport=new ne;let b=[B,m],C=new Tr,E=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let st=v[N];return st===void 0&&(st=new Ri,v[N]=st),st.getTargetRaySpace()},this.getControllerGrip=function(N){let st=v[N];return st===void 0&&(st=new Ri,v[N]=st),st.getGripSpace()},this.getHand=function(N){let st=v[N];return st===void 0&&(st=new Ri,v[N]=st),st.getHandSpace()};function Z(N){let st=U.indexOf(N.inputSource);if(st===-1)return;let J=v[st];J!==void 0&&(J.update(N.inputSource,N.frame,l||o),J.dispatchEvent({type:N.type,data:N.inputSource}))}function z(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",L);for(let N=0;N<v.length;N++){let st=U[N];st!==null&&(U[N]=null,v[N].disconnect(st))}E=null,G=null,x.reset();for(let N in g)delete g[N];t.setRenderTarget(M),p=null,d=null,f=null,s=null,y=null,X.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",z),s.addEventListener("inputsourceschange",L),u.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(D),typeof XRWebGLBinding<"u"&&(f=new XRWebGLBinding(s,e)),f!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,rt=null,ut=null;u.depth&&(ut=u.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=u.stencil?Bi:Ei,rt=u.stencil?Fi:Gn);let at={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=f.createProjectionLayer(at),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new hn(d.textureWidth,d.textureHeight,{format:Ze,type:on,depthTexture:new ds(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:u.stencil,colorSpace:t.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let J={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new hn(p.framebufferWidth,p.framebufferHeight,{format:Ze,type:on,colorSpace:t.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),X.setContext(s),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function L(N){for(let st=0;st<N.removed.length;st++){let J=N.removed[st],rt=U.indexOf(J);rt>=0&&(U[rt]=null,v[rt].disconnect(J))}for(let st=0;st<N.added.length;st++){let J=N.added[st],rt=U.indexOf(J);if(rt===-1){for(let at=0;at<v.length;at++)if(at>=U.length){U.push(J),rt=at;break}else if(U[at]===null){U[at]=J,rt=at;break}if(rt===-1)break}let ut=v[rt];ut&&ut.connect(J)}}let q=new K,T=new K;function F(N,st,J){q.setFromMatrixPosition(st.matrixWorld),T.setFromMatrixPosition(J.matrixWorld);let rt=q.distanceTo(T),ut=st.projectionMatrix.elements,at=J.projectionMatrix.elements,W=ut[14]/(ut[10]-1),I=ut[14]/(ut[10]+1),S=(ut[9]+1)/ut[5],H=(ut[9]-1)/ut[5],k=(ut[8]-1)/ut[0],j=(at[8]+1)/at[0],it=W*k,_t=W*j,ct=rt/(-k+j),pt=ct*-k;if(st.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(pt),N.translateZ(ct),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),ut[10]===-1)N.projectionMatrix.copy(st.projectionMatrix),N.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Ht=W+ct,Kt=I+ct,O=it-pt,w=_t+(rt-pt),nt=S*I/Kt*Ht,ht=H*I/Kt*Ht;N.projectionMatrix.makePerspective(O,w,nt,ht,Ht,Kt),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function A(N,st){st===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(st.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let st=N.near,J=N.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(J=x.depthFar)),C.near=m.near=B.near=st,C.far=m.far=B.far=J,(E!==C.near||G!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),E=C.near,G=C.far),C.layers.mask=N.layers.mask|6,B.layers.mask=C.layers.mask&3,m.layers.mask=C.layers.mask&5;let rt=N.parent,ut=C.cameras;A(C,rt);for(let at=0;at<ut.length;at++)A(ut[at],rt);ut.length===2?F(C,B,m):C.projectionMatrix.copy(B.projectionMatrix),V(N,C,rt)};function V(N,st,J){J===null?N.matrix.copy(st.matrixWorld):(N.matrix.copy(J.matrixWorld),N.matrix.invert(),N.matrix.multiply(st.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(st.projectionMatrix),N.projectionMatrixInverse.copy(st.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ai*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(N){c=N,d!==null&&(d.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(N){return g[N]};let Q=null;function Y(N,st){if(h=st.getViewerPose(l||o),_=st,h!==null){let J=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let rt=!1;J.length!==C.cameras.length&&(C.cameras.length=0,rt=!0);for(let I=0;I<J.length;I++){let S=J[I],H=null;if(p!==null)H=p.getViewport(S);else{let j=f.getViewSubImage(d,S);H=j.viewport,I===0&&(t.setRenderTargetTextures(y,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(y))}let k=b[I];k===void 0&&(k=new ye,k.layers.enable(I),k.viewport=new ne,b[I]=k),k.matrix.fromArray(S.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(S.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(H.x,H.y,H.width,H.height),I===0&&(C.matrix.copy(k.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),rt===!0&&C.cameras.push(k)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&f){let I=f.getDepthInformation(J[0]);I&&I.isValid&&I.texture&&x.init(I,s.renderState)}if(ut&&ut.includes("camera-access")&&(t.state.unbindTexture(),f))for(let I=0;I<J.length;I++){let S=J[I].camera;if(S){let H=g[S];H||(H=new vo,g[S]=H);let k=f.getCameraImage(S);H.sourceTexture=k}}}for(let J=0;J<v.length;J++){let rt=U[J],ut=v[J];rt!==null&&ut!==void 0&&ut.update(rt,st,l||o)}Q&&Q(N,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),_=null}let X=new Uc;X.setAnimationLoop(Y),this.setAnimationLoop=function(N){Q=N},this.dispose=function(){}}},ai=new sn,Em=new oe;function Am(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Ta(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,M,y,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),f(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),d(g,u),u.isMeshPhysicalMaterial&&p(g,u,v)):u.isMeshMatcapMaterial?(r(g,u),_(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),x(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,M,y):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Se&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Se&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let M=t.get(u),y=M.envMap,v=M.envMapRotation;y&&(g.envMap.value=y,ai.copy(v),ai.x*=-1,ai.y*=-1,ai.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),g.envMapRotation.value.setFromMatrix4(Em.makeRotationFromEuler(ai)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,M,y){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*M,g.scale.value=y*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function p(g,u,M){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Se&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,u){u.matcap&&(g.matcap.value=u.matcap)}function x(g,u){let M=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cm(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,y){let v=y.program;n.uniformBlockBinding(M,v)}function l(M,y){let v=s[M.id];v===void 0&&(_(M),v=h(M),s[M.id]=v,M.addEventListener("dispose",g));let U=y.program;n.updateUBOMapping(M,U);let D=t.render.frame;r[M.id]!==D&&(d(M),r[M.id]=D)}function h(M){let y=f();M.__bindingPointIndex=y;let v=i.createBuffer(),U=M.__size,D=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,U,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let y=s[M.id],v=M.uniforms,U=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let D=0,P=v.length;D<P;D++){let B=Array.isArray(v[D])?v[D]:[v[D]];for(let m=0,b=B.length;m<b;m++){let C=B[m];if(p(C,D,m,U)===!0){let E=C.__offset,G=Array.isArray(C.value)?C.value:[C.value],Z=0;for(let z=0;z<G.length;z++){let L=G[z],q=x(L);typeof L=="number"||typeof L=="boolean"?(C.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,E+Z,C.__data)):L.isMatrix3?(C.__data[0]=L.elements[0],C.__data[1]=L.elements[1],C.__data[2]=L.elements[2],C.__data[3]=0,C.__data[4]=L.elements[3],C.__data[5]=L.elements[4],C.__data[6]=L.elements[5],C.__data[7]=0,C.__data[8]=L.elements[6],C.__data[9]=L.elements[7],C.__data[10]=L.elements[8],C.__data[11]=0):(L.toArray(C.__data,Z),Z+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,E,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,y,v,U){let D=M.value,P=y+"_"+v;if(U[P]===void 0)return typeof D=="number"||typeof D=="boolean"?U[P]=D:U[P]=D.clone(),!0;{let B=U[P];if(typeof D=="number"||typeof D=="boolean"){if(B!==D)return U[P]=D,!0}else if(B.equals(D)===!1)return B.copy(D),!0}return!1}function _(M){let y=M.uniforms,v=0,U=16;for(let P=0,B=y.length;P<B;P++){let m=Array.isArray(y[P])?y[P]:[y[P]];for(let b=0,C=m.length;b<C;b++){let E=m[b],G=Array.isArray(E.value)?E.value:[E.value];for(let Z=0,z=G.length;Z<z;Z++){let L=G[Z],q=x(L),T=v%U,F=T%q.boundary,A=T+F;v+=F,A!==0&&U-A<q.storage&&(v+=U-A),E.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=v,v+=q.storage}}}let D=v%U;return D>0&&(v+=U-D),M.__size=v,M.__cache={},this}function x(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function g(M){let y=M.target;y.removeEventListener("dispose",g);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Gi=class{constructor(t={}){let{canvas:e=oc(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),x=new Int32Array(4),g=null,u=null,M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,U=!1;this._outputColorSpace=ee;let D=0,P=0,B=null,m=-1,b=null,C=new ne,E=new ne,G=null,Z=new Xt(0),z=0,L=e.width,q=e.height,T=1,F=null,A=null,V=new ne(0,0,L,q),Q=new ne(0,0,L,q),Y=!1,X=new Pi,N=!1,st=!1,J=new oe,rt=new K,ut=new ne,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},W=!1;function I(){return B===null?T:1}let S=n;function H(R,tt){return e.getContext(R,tt)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"179"}`),e.addEventListener("webglcontextlost",Tt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),S===null){let tt="webgl2";if(S=H(tt,R),S===null)throw H(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let k,j,it,_t,ct,pt,Ht,Kt,O,w,nt,ht,mt,ft,It,vt,Ct,Pt,gt,St,Dt,Rt,bt,kt;function $(){k=new qd(S),k.init(),Rt=new bm(S,k),j=new zd(S,k,t,Rt),it=new Mm(S,k),j.reversedDepthBuffer&&d&&it.buffers.depth.setReversed(!0),_t=new Jd(S),ct=new lm,pt=new Sm(S,k,it,ct,j,Rt,_t),Ht=new Vd(v),Kt=new Xd(v),O=new tu(S),bt=new Bd(S,O),w=new Yd(S,O,_t,bt),nt=new Kd(S,w,O,_t),gt=new $d(S,j,pt),vt=new kd(ct),ht=new am(v,Ht,Kt,k,j,bt,vt),mt=new Am(v,ct),ft=new hm,It=new gm(k),Pt=new Fd(v,Ht,Kt,it,nt,p,c),Ct=new ym(v,nt,j),kt=new Cm(S,_t,j,it),St=new Od(S,k,_t),Dt=new Zd(S,k,_t),_t.programs=ht.programs,v.capabilities=j,v.extensions=k,v.properties=ct,v.renderLists=ft,v.shadowMap=Ct,v.state=it,v.info=_t}$();let Mt=new Va(v,S);this.xr=Mt,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let R=k.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=k.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(R){R!==void 0&&(T=R,this.setSize(L,q,!1))},this.getSize=function(R){return R.set(L,q)},this.setSize=function(R,tt,ot=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=R,q=tt,e.width=Math.floor(R*T),e.height=Math.floor(tt*T),ot===!0&&(e.style.width=R+"px",e.style.height=tt+"px"),this.setViewport(0,0,R,tt)},this.getDrawingBufferSize=function(R){return R.set(L*T,q*T).floor()},this.setDrawingBufferSize=function(R,tt,ot){L=R,q=tt,T=ot,e.width=Math.floor(R*ot),e.height=Math.floor(tt*ot),this.setViewport(0,0,R,tt)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(V)},this.setViewport=function(R,tt,ot,lt){R.isVector4?V.set(R.x,R.y,R.z,R.w):V.set(R,tt,ot,lt),it.viewport(C.copy(V).multiplyScalar(T).round())},this.getScissor=function(R){return R.copy(Q)},this.setScissor=function(R,tt,ot,lt){R.isVector4?Q.set(R.x,R.y,R.z,R.w):Q.set(R,tt,ot,lt),it.scissor(E.copy(Q).multiplyScalar(T).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(R){it.setScissorTest(Y=R)},this.setOpaqueSort=function(R){F=R},this.setTransparentSort=function(R){A=R},this.getClearColor=function(R){return R.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(R=!0,tt=!0,ot=!0){let lt=0;if(R){let et=!1;if(B!==null){let yt=B.texture.format;et=yt===Gr||yt===Vr||yt===kr}if(et){let yt=B.texture.type,Et=yt===on||yt===Gn||yt===Ui||yt===Fi||yt===Br||yt===Or,Ut=Pt.getClearColor(),At=Pt.getClearAlpha(),Ot=Ut.r,zt=Ut.g,Ft=Ut.b;Et?(_[0]=Ot,_[1]=zt,_[2]=Ft,_[3]=At,S.clearBufferuiv(S.COLOR,0,_)):(x[0]=Ot,x[1]=zt,x[2]=Ft,x[3]=At,S.clearBufferiv(S.COLOR,0,x))}else lt|=S.COLOR_BUFFER_BIT}tt&&(lt|=S.DEPTH_BUFFER_BIT),ot&&(lt|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Tt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Pt.dispose(),ft.dispose(),It.dispose(),ct.dispose(),Ht.dispose(),Kt.dispose(),nt.dispose(),bt.dispose(),kt.dispose(),ht.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",ln),Mt.removeEventListener("sessionend",Xa),Hn.stop()};function Tt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let R=_t.autoReset,tt=Ct.enabled,ot=Ct.autoUpdate,lt=Ct.needsUpdate,et=Ct.type;$(),_t.autoReset=R,Ct.enabled=tt,Ct.autoUpdate=ot,Ct.needsUpdate=lt,Ct.type=et}function xt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function dt(R){let tt=R.target;tt.removeEventListener("dispose",dt),Nt(tt)}function Nt(R){Gt(R),ct.remove(R)}function Gt(R){let tt=ct.get(R).programs;tt!==void 0&&(tt.forEach(function(ot){ht.releaseProgram(ot)}),R.isShaderMaterial&&ht.releaseShaderCache(R))}this.renderBufferDirect=function(R,tt,ot,lt,et,yt){tt===null&&(tt=at);let Et=et.isMesh&&et.matrixWorld.determinant()<0,Ut=Zc(R,tt,ot,lt,et);it.setMaterial(lt,Et);let At=ot.index,Ot=1;if(lt.wireframe===!0){if(At=w.getWireframeAttribute(ot),At===void 0)return;Ot=2}let zt=ot.drawRange,Ft=ot.attributes.position,Yt=zt.start*Ot,re=(zt.start+zt.count)*Ot;yt!==null&&(Yt=Math.max(Yt,yt.start*Ot),re=Math.min(re,(yt.start+yt.count)*Ot)),At!==null?(Yt=Math.max(Yt,0),re=Math.min(re,At.count)):Ft!=null&&(Yt=Math.max(Yt,0),re=Math.min(re,Ft.count));let pe=re-Yt;if(pe<0||pe===1/0)return;bt.setup(et,lt,Ut,ot,At);let he,ae=St;if(At!==null&&(he=O.get(At),ae=Dt,ae.setIndex(he)),et.isMesh)lt.wireframe===!0?(it.setLineWidth(lt.wireframeLinewidth*I()),ae.setMode(S.LINES)):ae.setMode(S.TRIANGLES);else if(et.isLine){let Bt=lt.linewidth;Bt===void 0&&(Bt=1),it.setLineWidth(Bt*I()),et.isLineSegments?ae.setMode(S.LINES):et.isLineLoop?ae.setMode(S.LINE_LOOP):ae.setMode(S.LINE_STRIP)}else et.isPoints?ae.setMode(S.POINTS):et.isSprite&&ae.setMode(S.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Qn("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(k.get("WEBGL_multi_draw"))ae.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Bt=et._multiDrawStarts,fe=et._multiDrawCounts,jt=et._multiDrawCount,Oe=At?O.get(At).bytesPerElement:1,hi=ct.get(lt).currentProgram.getUniforms();for(let ze=0;ze<jt;ze++)hi.setValue(S,"_gl_DrawID",ze),ae.render(Bt[ze]/Oe,fe[ze])}else if(et.isInstancedMesh)ae.renderInstances(Yt,pe,et.count);else if(ot.isInstancedBufferGeometry){let Bt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,fe=Math.min(ot.instanceCount,Bt);ae.renderInstances(Yt,pe,fe)}else ae.render(Yt,pe)};function le(R,tt,ot){R.transparent===!0&&R.side===Ye&&R.forceSinglePass===!1?(R.side=Se,R.needsUpdate=!0,Ds(R,tt,ot),R.side=tn,R.needsUpdate=!0,Ds(R,tt,ot),R.side=Ye):Ds(R,tt,ot)}this.compile=function(R,tt,ot=null){ot===null&&(ot=R),u=It.get(ot),u.init(tt),y.push(u),ot.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),R!==ot&&R.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),u.setupLights();let lt=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let yt=et.material;if(yt)if(Array.isArray(yt))for(let Et=0;Et<yt.length;Et++){let Ut=yt[Et];le(Ut,ot,et),lt.add(Ut)}else le(yt,ot,et),lt.add(yt)}),u=y.pop(),lt},this.compileAsync=function(R,tt,ot=null){let lt=this.compile(R,tt,ot);return new Promise(et=>{function yt(){if(lt.forEach(function(Et){ct.get(Et).currentProgram.isReady()&&lt.delete(Et)}),lt.size===0){et(R);return}setTimeout(yt,10)}k.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let te=null;function mn(R){te&&te(R)}function ln(){Hn.stop()}function Xa(){Hn.start()}let Hn=new Uc;Hn.setAnimationLoop(mn),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(R){te=R,Mt.setAnimationLoop(R),R===null?Hn.stop():Hn.start()},Mt.addEventListener("sessionstart",ln),Mt.addEventListener("sessionend",Xa),this.render=function(R,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(tt),tt=Mt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,tt,B),u=It.get(R,y.length),u.init(tt),y.push(u),J.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),X.setFromProjectionMatrix(J,Qe,tt.reversedDepth),st=this.localClippingEnabled,N=vt.init(this.clippingPlanes,st),g=ft.get(R,M.length),g.init(),M.push(g),Mt.enabled===!0&&Mt.isPresenting===!0){let yt=v.xr.getDepthSensingMesh();yt!==null&&Ao(yt,tt,-1/0,v.sortObjects)}Ao(R,tt,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(F,A),W=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,W&&Pt.addToRenderList(g,R),this.info.render.frame++,N===!0&&vt.beginShadows();let ot=u.state.shadowsArray;Ct.render(ot,R,tt),N===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let lt=g.opaque,et=g.transmissive;if(u.setupLights(),tt.isArrayCamera){let yt=tt.cameras;if(et.length>0)for(let Et=0,Ut=yt.length;Et<Ut;Et++){let At=yt[Et];Ya(lt,et,R,At)}W&&Pt.render(R);for(let Et=0,Ut=yt.length;Et<Ut;Et++){let At=yt[Et];qa(g,R,At,At.viewport)}}else et.length>0&&Ya(lt,et,R,tt),W&&Pt.render(R),qa(g,R,tt);B!==null&&P===0&&(pt.updateMultisampleRenderTarget(B),pt.updateRenderTargetMipmap(B)),R.isScene===!0&&R.onAfterRender(v,R,tt),bt.resetDefaultState(),m=-1,b=null,y.pop(),y.length>0?(u=y[y.length-1],N===!0&&vt.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Ao(R,tt,ot,lt){if(R.visible===!1)return;if(R.layers.test(tt.layers)){if(R.isGroup)ot=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(tt);else if(R.isLight)u.pushLight(R),R.castShadow&&u.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||X.intersectsSprite(R)){lt&&ut.setFromMatrixPosition(R.matrixWorld).applyMatrix4(J);let Et=nt.update(R),Ut=R.material;Ut.visible&&g.push(R,Et,Ut,ot,ut.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||X.intersectsObject(R))){let Et=nt.update(R),Ut=R.material;if(lt&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ut.copy(R.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ut.copy(Et.boundingSphere.center)),ut.applyMatrix4(R.matrixWorld).applyMatrix4(J)),Array.isArray(Ut)){let At=Et.groups;for(let Ot=0,zt=At.length;Ot<zt;Ot++){let Ft=At[Ot],Yt=Ut[Ft.materialIndex];Yt&&Yt.visible&&g.push(R,Et,Yt,ot,ut.z,Ft)}}else Ut.visible&&g.push(R,Et,Ut,ot,ut.z,null)}}let yt=R.children;for(let Et=0,Ut=yt.length;Et<Ut;Et++)Ao(yt[Et],tt,ot,lt)}function qa(R,tt,ot,lt){let et=R.opaque,yt=R.transmissive,Et=R.transparent;u.setupLightsView(ot),N===!0&&vt.setGlobalState(v.clippingPlanes,ot),lt&&it.viewport(C.copy(lt)),et.length>0&&Ls(et,tt,ot),yt.length>0&&Ls(yt,tt,ot),Et.length>0&&Ls(Et,tt,ot),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Ya(R,tt,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[lt.id]===void 0&&(u.state.transmissionRenderTarget[lt.id]=new hn(1,1,{generateMipmaps:!0,type:k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float")?Ni:on,minFilter:Vn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$t.workingColorSpace}));let yt=u.state.transmissionRenderTarget[lt.id],Et=lt.viewport||C;yt.setSize(Et.z*v.transmissionResolutionScale,Et.w*v.transmissionResolutionScale);let Ut=v.getRenderTarget(),At=v.getActiveCubeFace(),Ot=v.getActiveMipmapLevel();v.setRenderTarget(yt),v.getClearColor(Z),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),W&&Pt.render(ot);let zt=v.toneMapping;v.toneMapping=wn;let Ft=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),u.setupLightsView(lt),N===!0&&vt.setGlobalState(v.clippingPlanes,lt),Ls(R,ot,lt),pt.updateMultisampleRenderTarget(yt),pt.updateRenderTargetMipmap(yt),k.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let re=0,pe=tt.length;re<pe;re++){let he=tt[re],ae=he.object,Bt=he.geometry,fe=he.material,jt=he.group;if(fe.side===Ye&&ae.layers.test(lt.layers)){let Oe=fe.side;fe.side=Se,fe.needsUpdate=!0,Za(ae,ot,lt,Bt,fe,jt),fe.side=Oe,fe.needsUpdate=!0,Yt=!0}}Yt===!0&&(pt.updateMultisampleRenderTarget(yt),pt.updateRenderTargetMipmap(yt))}v.setRenderTarget(Ut,At,Ot),v.setClearColor(Z,z),Ft!==void 0&&(lt.viewport=Ft),v.toneMapping=zt}function Ls(R,tt,ot){let lt=tt.isScene===!0?tt.overrideMaterial:null;for(let et=0,yt=R.length;et<yt;et++){let Et=R[et],Ut=Et.object,At=Et.geometry,Ot=Et.group,zt=Et.material;zt.allowOverride===!0&&lt!==null&&(zt=lt),Ut.layers.test(ot.layers)&&Za(Ut,tt,ot,At,zt,Ot)}}function Za(R,tt,ot,lt,et,yt){R.onBeforeRender(v,tt,ot,lt,et,yt),R.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(v,tt,ot,lt,R,yt),et.transparent===!0&&et.side===Ye&&et.forceSinglePass===!1?(et.side=Se,et.needsUpdate=!0,v.renderBufferDirect(ot,tt,lt,et,R,yt),et.side=tn,et.needsUpdate=!0,v.renderBufferDirect(ot,tt,lt,et,R,yt),et.side=Ye):v.renderBufferDirect(ot,tt,lt,et,R,yt),R.onAfterRender(v,tt,ot,lt,et,yt)}function Ds(R,tt,ot){tt.isScene!==!0&&(tt=at);let lt=ct.get(R),et=u.state.lights,yt=u.state.shadowsArray,Et=et.state.version,Ut=ht.getParameters(R,et.state,yt,tt,ot),At=ht.getProgramCacheKey(Ut),Ot=lt.programs;lt.environment=R.isMeshStandardMaterial?tt.environment:null,lt.fog=tt.fog,lt.envMap=(R.isMeshStandardMaterial?Kt:Ht).get(R.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&R.envMap===null?tt.environmentRotation:R.envMapRotation,Ot===void 0&&(R.addEventListener("dispose",dt),Ot=new Map,lt.programs=Ot);let zt=Ot.get(At);if(zt!==void 0){if(lt.currentProgram===zt&&lt.lightsStateVersion===Et)return $a(R,Ut),zt}else Ut.uniforms=ht.getUniforms(R),R.onBeforeCompile(Ut,v),zt=ht.acquireProgram(Ut,At),Ot.set(At,zt),lt.uniforms=Ut.uniforms;let Ft=lt.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=vt.uniform),$a(R,Ut),lt.needsLights=$c(R),lt.lightsStateVersion=Et,lt.needsLights&&(Ft.ambientLightColor.value=et.state.ambient,Ft.lightProbe.value=et.state.probe,Ft.directionalLights.value=et.state.directional,Ft.directionalLightShadows.value=et.state.directionalShadow,Ft.spotLights.value=et.state.spot,Ft.spotLightShadows.value=et.state.spotShadow,Ft.rectAreaLights.value=et.state.rectArea,Ft.ltc_1.value=et.state.rectAreaLTC1,Ft.ltc_2.value=et.state.rectAreaLTC2,Ft.pointLights.value=et.state.point,Ft.pointLightShadows.value=et.state.pointShadow,Ft.hemisphereLights.value=et.state.hemi,Ft.directionalShadowMap.value=et.state.directionalShadowMap,Ft.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Ft.spotShadowMap.value=et.state.spotShadowMap,Ft.spotLightMatrix.value=et.state.spotLightMatrix,Ft.spotLightMap.value=et.state.spotLightMap,Ft.pointShadowMap.value=et.state.pointShadowMap,Ft.pointShadowMatrix.value=et.state.pointShadowMatrix),lt.currentProgram=zt,lt.uniformsList=null,zt}function Ja(R){if(R.uniformsList===null){let tt=R.currentProgram.getUniforms();R.uniformsList=Vi.seqWithValue(tt.seq,R.uniforms)}return R.uniformsList}function $a(R,tt){let ot=ct.get(R);ot.outputColorSpace=tt.outputColorSpace,ot.batching=tt.batching,ot.batchingColor=tt.batchingColor,ot.instancing=tt.instancing,ot.instancingColor=tt.instancingColor,ot.instancingMorph=tt.instancingMorph,ot.skinning=tt.skinning,ot.morphTargets=tt.morphTargets,ot.morphNormals=tt.morphNormals,ot.morphColors=tt.morphColors,ot.morphTargetsCount=tt.morphTargetsCount,ot.numClippingPlanes=tt.numClippingPlanes,ot.numIntersection=tt.numClipIntersection,ot.vertexAlphas=tt.vertexAlphas,ot.vertexTangents=tt.vertexTangents,ot.toneMapping=tt.toneMapping}function Zc(R,tt,ot,lt,et){tt.isScene!==!0&&(tt=at),pt.resetTextureUnits();let yt=tt.fog,Et=lt.isMeshStandardMaterial?tt.environment:null,Ut=B===null?v.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:jn,At=(lt.isMeshStandardMaterial?Kt:Ht).get(lt.envMap||Et),Ot=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,zt=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Ft=!!ot.morphAttributes.position,Yt=!!ot.morphAttributes.normal,re=!!ot.morphAttributes.color,pe=wn;lt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(pe=v.toneMapping);let he=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ae=he!==void 0?he.length:0,Bt=ct.get(lt),fe=u.state.lights;if(N===!0&&(st===!0||R!==b)){let De=R===b&&lt.id===m;vt.setState(lt,R,De)}let jt=!1;lt.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==fe.state.version||Bt.outputColorSpace!==Ut||et.isBatchedMesh&&Bt.batching===!1||!et.isBatchedMesh&&Bt.batching===!0||et.isBatchedMesh&&Bt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Bt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Bt.instancing===!1||!et.isInstancedMesh&&Bt.instancing===!0||et.isSkinnedMesh&&Bt.skinning===!1||!et.isSkinnedMesh&&Bt.skinning===!0||et.isInstancedMesh&&Bt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Bt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Bt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Bt.instancingMorph===!1&&et.morphTexture!==null||Bt.envMap!==At||lt.fog===!0&&Bt.fog!==yt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==vt.numPlanes||Bt.numIntersection!==vt.numIntersection)||Bt.vertexAlphas!==Ot||Bt.vertexTangents!==zt||Bt.morphTargets!==Ft||Bt.morphNormals!==Yt||Bt.morphColors!==re||Bt.toneMapping!==pe||Bt.morphTargetsCount!==ae)&&(jt=!0):(jt=!0,Bt.__version=lt.version);let Oe=Bt.currentProgram;jt===!0&&(Oe=Ds(lt,tt,et));let hi=!1,ze=!1,Xi=!1,de=Oe.getUniforms(),We=Bt.uniforms;if(it.useProgram(Oe.program)&&(hi=!0,ze=!0,Xi=!0),lt.id!==m&&(m=lt.id,ze=!0),hi||b!==R){it.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),de.setValue(S,"projectionMatrix",R.projectionMatrix),de.setValue(S,"viewMatrix",R.matrixWorldInverse);let Ne=de.map.cameraPosition;Ne!==void 0&&Ne.setValue(S,rt.setFromMatrixPosition(R.matrixWorld)),j.logarithmicDepthBuffer&&de.setValue(S,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&de.setValue(S,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,ze=!0,Xi=!0)}if(et.isSkinnedMesh){de.setOptional(S,et,"bindMatrix"),de.setOptional(S,et,"bindMatrixInverse");let De=et.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),de.setValue(S,"boneTexture",De.boneTexture,pt))}et.isBatchedMesh&&(de.setOptional(S,et,"batchingTexture"),de.setValue(S,"batchingTexture",et._matricesTexture,pt),de.setOptional(S,et,"batchingIdTexture"),de.setValue(S,"batchingIdTexture",et._indirectTexture,pt),de.setOptional(S,et,"batchingColorTexture"),et._colorsTexture!==null&&de.setValue(S,"batchingColorTexture",et._colorsTexture,pt));let Xe=ot.morphAttributes;if((Xe.position!==void 0||Xe.normal!==void 0||Xe.color!==void 0)&&gt.update(et,ot,Oe),(ze||Bt.receiveShadow!==et.receiveShadow)&&(Bt.receiveShadow=et.receiveShadow,de.setValue(S,"receiveShadow",et.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(We.envMap.value=At,We.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&tt.environment!==null&&(We.envMapIntensity.value=tt.environmentIntensity),ze&&(de.setValue(S,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&Jc(We,Xi),yt&&lt.fog===!0&&mt.refreshFogUniforms(We,yt),mt.refreshMaterialUniforms(We,lt,T,q,u.state.transmissionRenderTarget[R.id]),Vi.upload(S,Ja(Bt),We,pt)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Vi.upload(S,Ja(Bt),We,pt),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&de.setValue(S,"center",et.center),de.setValue(S,"modelViewMatrix",et.modelViewMatrix),de.setValue(S,"normalMatrix",et.normalMatrix),de.setValue(S,"modelMatrix",et.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){let De=lt.uniformsGroups;for(let Ne=0,Co=De.length;Ne<Co;Ne++){let Wn=De[Ne];kt.update(Wn,Oe),kt.bind(Wn,Oe)}}return Oe}function Jc(R,tt){R.ambientLightColor.needsUpdate=tt,R.lightProbe.needsUpdate=tt,R.directionalLights.needsUpdate=tt,R.directionalLightShadows.needsUpdate=tt,R.pointLights.needsUpdate=tt,R.pointLightShadows.needsUpdate=tt,R.spotLights.needsUpdate=tt,R.spotLightShadows.needsUpdate=tt,R.rectAreaLights.needsUpdate=tt,R.hemisphereLights.needsUpdate=tt}function $c(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,tt,ot){let lt=ct.get(R);lt.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,lt.__autoAllocateDepthBuffer===!1&&(lt.__useRenderToTexture=!1),ct.get(R.texture).__webglTexture=tt,ct.get(R.depthTexture).__webglTexture=lt.__autoAllocateDepthBuffer?void 0:ot,lt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,tt){let ot=ct.get(R);ot.__webglFramebuffer=tt,ot.__useDefaultFramebuffer=tt===void 0};let Kc=S.createFramebuffer();this.setRenderTarget=function(R,tt=0,ot=0){B=R,D=tt,P=ot;let lt=!0,et=null,yt=!1,Et=!1;if(R){let At=ct.get(R);if(At.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(S.FRAMEBUFFER,null),lt=!1;else if(At.__webglFramebuffer===void 0)pt.setupRenderTarget(R);else if(At.__hasExternalTextures)pt.rebindTextures(R,ct.get(R.texture).__webglTexture,ct.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ft=R.depthTexture;if(At.__boundDepthTexture!==Ft){if(Ft!==null&&ct.has(Ft)&&(R.width!==Ft.image.width||R.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(R)}}let Ot=R.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Et=!0);let zt=ct.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(zt[tt])?et=zt[tt][ot]:et=zt[tt],yt=!0):R.samples>0&&pt.useMultisampledRTT(R)===!1?et=ct.get(R).__webglMultisampledFramebuffer:Array.isArray(zt)?et=zt[ot]:et=zt,C.copy(R.viewport),E.copy(R.scissor),G=R.scissorTest}else C.copy(V).multiplyScalar(T).floor(),E.copy(Q).multiplyScalar(T).floor(),G=Y;if(ot!==0&&(et=Kc),it.bindFramebuffer(S.FRAMEBUFFER,et)&&lt&&it.drawBuffers(R,et),it.viewport(C),it.scissor(E),it.setScissorTest(G),yt){let At=ct.get(R.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+tt,At.__webglTexture,ot)}else if(Et){let At=tt;for(let Ot=0;Ot<R.textures.length;Ot++){let zt=ct.get(R.textures[Ot]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Ot,zt.__webglTexture,ot,At)}}else if(R!==null&&ot!==0){let At=ct.get(R.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,At.__webglTexture,ot)}m=-1},this.readRenderTargetPixels=function(R,tt,ot,lt,et,yt,Et,Ut=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At){it.bindFramebuffer(S.FRAMEBUFFER,At);try{let Ot=R.textures[Ut],zt=Ot.format,Ft=Ot.type;if(!j.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=R.width-lt&&ot>=0&&ot<=R.height-et&&(R.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Ut),S.readPixels(tt,ot,lt,et,Rt.convert(zt),Rt.convert(Ft),yt))}finally{let Ot=B!==null?ct.get(B).__webglFramebuffer:null;it.bindFramebuffer(S.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(R,tt,ot,lt,et,yt,Et,Ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(At=At[Et]),At)if(tt>=0&&tt<=R.width-lt&&ot>=0&&ot<=R.height-et){it.bindFramebuffer(S.FRAMEBUFFER,At);let Ot=R.textures[Ut],zt=Ot.format,Ft=Ot.type;if(!j.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Yt),S.bufferData(S.PIXEL_PACK_BUFFER,yt.byteLength,S.STREAM_READ),R.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Ut),S.readPixels(tt,ot,lt,et,Rt.convert(zt),Rt.convert(Ft),0);let re=B!==null?ct.get(B).__webglFramebuffer:null;it.bindFramebuffer(S.FRAMEBUFFER,re);let pe=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await ac(S,pe,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Yt),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,yt),S.deleteBuffer(Yt),S.deleteSync(pe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,tt=null,ot=0){let lt=Math.pow(2,-ot),et=Math.floor(R.image.width*lt),yt=Math.floor(R.image.height*lt),Et=tt!==null?tt.x:0,Ut=tt!==null?tt.y:0;pt.setTexture2D(R,0),S.copyTexSubImage2D(S.TEXTURE_2D,ot,0,0,Et,Ut,et,yt),it.unbindTexture()};let jc=S.createFramebuffer(),Qc=S.createFramebuffer();this.copyTextureToTexture=function(R,tt,ot=null,lt=null,et=0,yt=null){yt===null&&(et!==0?(Qn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=et,et=0):yt=0);let Et,Ut,At,Ot,zt,Ft,Yt,re,pe,he=R.isCompressedTexture?R.mipmaps[yt]:R.image;if(ot!==null)Et=ot.max.x-ot.min.x,Ut=ot.max.y-ot.min.y,At=ot.isBox3?ot.max.z-ot.min.z:1,Ot=ot.min.x,zt=ot.min.y,Ft=ot.isBox3?ot.min.z:0;else{let Xe=Math.pow(2,-et);Et=Math.floor(he.width*Xe),Ut=Math.floor(he.height*Xe),R.isDataArrayTexture?At=he.depth:R.isData3DTexture?At=Math.floor(he.depth*Xe):At=1,Ot=0,zt=0,Ft=0}lt!==null?(Yt=lt.x,re=lt.y,pe=lt.z):(Yt=0,re=0,pe=0);let ae=Rt.convert(tt.format),Bt=Rt.convert(tt.type),fe;tt.isData3DTexture?(pt.setTexture3D(tt,0),fe=S.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(pt.setTexture2DArray(tt,0),fe=S.TEXTURE_2D_ARRAY):(pt.setTexture2D(tt,0),fe=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,tt.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,tt.unpackAlignment);let jt=S.getParameter(S.UNPACK_ROW_LENGTH),Oe=S.getParameter(S.UNPACK_IMAGE_HEIGHT),hi=S.getParameter(S.UNPACK_SKIP_PIXELS),ze=S.getParameter(S.UNPACK_SKIP_ROWS),Xi=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,he.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,he.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Ot),S.pixelStorei(S.UNPACK_SKIP_ROWS,zt),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Ft);let de=R.isDataArrayTexture||R.isData3DTexture,We=tt.isDataArrayTexture||tt.isData3DTexture;if(R.isDepthTexture){let Xe=ct.get(R),De=ct.get(tt),Ne=ct.get(Xe.__renderTarget),Co=ct.get(De.__renderTarget);it.bindFramebuffer(S.READ_FRAMEBUFFER,Ne.__webglFramebuffer),it.bindFramebuffer(S.DRAW_FRAMEBUFFER,Co.__webglFramebuffer);for(let Wn=0;Wn<At;Wn++)de&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ct.get(R).__webglTexture,et,Ft+Wn),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ct.get(tt).__webglTexture,yt,pe+Wn)),S.blitFramebuffer(Ot,zt,Et,Ut,Yt,re,Et,Ut,S.DEPTH_BUFFER_BIT,S.NEAREST);it.bindFramebuffer(S.READ_FRAMEBUFFER,null),it.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||ct.has(R)){let Xe=ct.get(R),De=ct.get(tt);it.bindFramebuffer(S.READ_FRAMEBUFFER,jc),it.bindFramebuffer(S.DRAW_FRAMEBUFFER,Qc);for(let Ne=0;Ne<At;Ne++)de?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Xe.__webglTexture,et,Ft+Ne):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Xe.__webglTexture,et),We?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,De.__webglTexture,yt,pe+Ne):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,De.__webglTexture,yt),et!==0?S.blitFramebuffer(Ot,zt,Et,Ut,Yt,re,Et,Ut,S.COLOR_BUFFER_BIT,S.NEAREST):We?S.copyTexSubImage3D(fe,yt,Yt,re,pe+Ne,Ot,zt,Et,Ut):S.copyTexSubImage2D(fe,yt,Yt,re,Ot,zt,Et,Ut);it.bindFramebuffer(S.READ_FRAMEBUFFER,null),it.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else We?R.isDataTexture||R.isData3DTexture?S.texSubImage3D(fe,yt,Yt,re,pe,Et,Ut,At,ae,Bt,he.data):tt.isCompressedArrayTexture?S.compressedTexSubImage3D(fe,yt,Yt,re,pe,Et,Ut,At,ae,he.data):S.texSubImage3D(fe,yt,Yt,re,pe,Et,Ut,At,ae,Bt,he):R.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,yt,Yt,re,Et,Ut,ae,Bt,he.data):R.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,yt,Yt,re,he.width,he.height,ae,he.data):S.texSubImage2D(S.TEXTURE_2D,yt,Yt,re,Et,Ut,ae,Bt,he);S.pixelStorei(S.UNPACK_ROW_LENGTH,jt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Oe),S.pixelStorei(S.UNPACK_SKIP_PIXELS,hi),S.pixelStorei(S.UNPACK_SKIP_ROWS,ze),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Xi),yt===0&&tt.generateMipmaps&&S.generateMipmap(fe),it.unbindTexture()},this.copyTextureToTexture3D=function(R,tt,ot=null,lt=null,et=0){return Qn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,tt,ot,lt,et)},this.initRenderTarget=function(R){ct.get(R).__webglFramebuffer===void 0&&pt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?pt.setTextureCube(R,0):R.isData3DTexture?pt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?pt.setTexture2DArray(R,0):pt.setTexture2D(R,0),it.unbindTexture()},this.resetState=function(){D=0,P=0,B=null,it.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};function zc(i){let t=i.getContext("2d"),e=new WeakMap,n=new oe,s=new oe,r=new Vt,o,a,c,l,h,f=new Float32Array(0);function d(u,M,y=!0){let v=Math.min(2,1100/u,830/M),U=Math.max(1,Math.round(u*v)),D=Math.max(1,Math.round(M*v));y&&(i.style.width=u+"px",i.style.height=M+"px"),!(o===U&&a===D)&&(i.width=o=U,i.height=a=D,c=t.createImageData(o,a),l=c.data,h=new Float32Array(o*a))}function p(u){if(!u?.image?.getContext)return null;let M=u.image;return e.has(M)||e.set(M,M.getContext("2d").getImageData(0,0,M.width,M.height)),e.get(M)}function _(u){let M=u.geometry,y=u.material;if(!y?.color||!y.visible||y.isShadowMaterial||u.isInstancedMesh)return;let v=M.attributes.position,U=M.attributes.uv,D=M.attributes.normal;if(!v||!D)return;let P=U&&p(y.map),B=P?.data,m=P?.width,b=P?.height,C=y.color.clone().convertLinearToSRGB(),E=y.opacity,G=s.multiplyMatrices(n,u.matrixWorld).elements,Z=r.getNormalMatrix(u.matrixWorld).elements;f.length<v.count*6&&(f=new Float32Array(v.count*6));let z=f;for(let T=0,F=0;T<v.count;T++,F+=6){let A=v.getX(T),V=v.getY(T),Q=v.getZ(T),Y=1/(G[3]*A+G[7]*V+G[11]*Q+G[15]);z[F]=o*.5*(1+(G[0]*A+G[4]*V+G[8]*Q+G[12])*Y),z[F+1]=a*.5*(1-(G[1]*A+G[5]*V+G[9]*Q+G[13])*Y),z[F+2]=Y,P&&(z[F+3]=U.getX(T)*(m-1)*Y,z[F+4]=(1-U.getY(T))*(b-1)*Y);let X=D.getX(T),N=D.getY(T),st=D.getZ(T),J=Z[0]*X+Z[3]*N+Z[6]*st,rt=Z[1]*X+Z[4]*N+Z[7]*st,ut=Z[2]*X+Z[5]*N+Z[8]*st,at=Math.sqrt(J*J+rt*rt+ut*ut)||1,W=Math.max(0,-.33*J+.81*rt+.48*ut);z[F+5]=y.isMeshBasicMaterial?1:.756+(.082*rt+.306*W-.076*J+.038*ut)/at}let L=M.index?.array,q=L?L.length:v.count;for(let T=0;T<q;T+=3){let F=6*(L?L[T]:T),A=6*(L?L[T+1]:T+1),V=6*(L?L[T+2]:T+2),Q=z[F+2],Y=z[A+2],X=z[V+2];if(Q<=0||Y<=0||X<=0)continue;let N=z[F],st=z[A],J=z[V],rt=z[F+1],ut=z[A+1],at=z[V+1],W=(st-N)*(at-rt)-(ut-rt)*(J-N);if(Math.abs(W)<.01||W>0&&y.side===tn||W<0&&y.side===Se)continue;let I=Math.max(0,Math.ceil(Math.min(N,st,J))),S=Math.min(o-1,Math.floor(Math.max(N,st,J))),H=Math.max(0,Math.ceil(Math.min(rt,ut,at))),k=Math.min(a-1,Math.floor(Math.max(rt,ut,at)));if(S<I||k<H)continue;let j=(at-rt)/W,it=(N-J)/W,_t=(rt-ut)/W,ct=(st-N)/W,pt=(z[F+5]+z[A+5]+z[V+5])/3,Ht=C.r*pt,Kt=C.g*pt,O=C.b*pt;for(let w=H;w<=k;w++){let nt=j*(I-N)+it*(w-rt),ht=_t*(I-N)+ct*(w-rt),mt=w*o+I;for(let ft=I;ft<=S;ft++,mt++,nt+=j,ht+=_t){let It=1-nt-ht;if(It<-1e-6||nt<-1e-6||ht<-1e-6)continue;let vt=It*Q+nt*Y+ht*X;if(vt<=h[mt])continue;let Ct=255,Pt=255,gt=255,St=E;if(P){let Rt=Math.round((z[F+3]*It+z[A+3]*nt+z[V+3]*ht)/vt),kt=4*(Math.round((z[F+4]*It+z[A+4]*nt+z[V+4]*ht)/vt)*m+Rt);if(Ct=B[kt],Pt=B[kt+1],gt=B[kt+2],St*=B[kt+3]/255,St<.01)continue}let Dt=mt*4;if(y.depthWrite&&(h[mt]=vt),St===1)l[Dt]=Ht*Ct,l[Dt+1]=Kt*Pt,l[Dt+2]=O*gt,l[Dt+3]=255;else{let Rt=(1-St)*l[Dt+3]/255,bt=St+Rt;l[Dt]=(Ct*Ht*St+l[Dt]*Rt)/bt,l[Dt+1]=(Pt*Kt*St+l[Dt+1]*Rt)/bt,l[Dt+2]=(gt*O*St+l[Dt+2]*Rt)/bt,l[Dt+3]=bt*255}}}}}function x(){let u=[1,-1,o,-o,3*o+3,-3*o+3,3*o-3,-3*o-3,7,-7,7*o,-7*o];for(let M=7*o;M<h.length-7*o;M++){let y=h[M];if(!y)continue;let v=0;for(let U=0;U<u.length;U++){let D=h[M+u[U]]-y;D>y*(U<4?.003:U<8?.008:.014)&&D<y*.14&&(v+=U<4?.046:U<8?.038:.028)}v&&(l[4*M]*=1-v,l[4*M+1]*=1-v,l[4*M+2]*=1-v)}}function g(u,M){if(!c)return;M.updateMatrixWorld(),u.updateMatrixWorld(),n.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),h.fill(0),l.fill(0);let y=[];u.traverseVisible(v=>{v.isMesh&&(v.material.transparent?y.push(v):_(v))});for(let v of y)_(v);x(),t.putImageData(c,0,0)}return{domElement:i,shadowMap:{},setPixelRatio(){},setSize:d,render:g}}function Be(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Pe,l=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let _=0;_<p.count;++_)f.push(p.getX(_)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=kc(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let _=kc(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function kc(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new _e(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,p=h.count;d<p;d++)for(let _=0;_<e;_++){let x=h.getComponent(d,_);a.setComponent(d+f,_,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Rs=new K;function Je(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Rs.copy(t),Rs[n]=0,Rs.normalize();let l=.5*o/(o+a),h=1-Rs.angleTo(i)/c;return Math.sign(Rs[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Wi=class i extends se{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new K,l=new K,h=new K(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,_=f.length/6,x=new K,g=.5/o;for(let u=0,M=0;u<f.length;u+=3,M+=2)switch(c.fromArray(f,u),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),f[u+0]=h.x*Math.sign(c.x)+l.x*r,f[u+1]=h.y*Math.sign(c.y)+l.y*r,f[u+2]=h.z*Math.sign(c.z)+l.z*r,d[u+0]=l.x,d[u+1]=l.y,d[u+2]=l.z,Math.floor(u/_)){case 0:x.set(1,0,0),p[M+0]=Je(x,l,"z","y",r,n),p[M+1]=1-Je(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),p[M+0]=1-Je(x,l,"z","y",r,n),p[M+1]=1-Je(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),p[M+0]=1-Je(x,l,"x","z",r,t),p[M+1]=Je(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),p[M+0]=1-Je(x,l,"x","z",r,t),p[M+1]=1-Je(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),p[M+0]=1-Je(x,l,"x","y",r,t),p[M+1]=1-Je(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),p[M+0]=Je(x,l,"x","y",r,t),p[M+1]=1-Je(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Vc(){let i=new Qt,t=new Qt;t.name="\u9996\u5C42\u4E0A\u90E8",t.visible=!1,i.add(t),i.name="\u9996\u5C42 \xB7 \u53CC\u94FA\u4E0E\u63A5\u5F85\u533A";let e=118,n=()=>(e=e*16807%2147483647)/2147483647,s=new Map;function r(W,I){return W.isMaterial?W:I?new ge({color:W,...I}):(s.has(W)||s.set(W,new ge({color:W,roughness:.82})),s.get(W))}function o(W,I,S){if(typeof document>"u")return null;let H=document.createElement("canvas");H.width=W,H.height=I,S(H.getContext("2d"),W,I);let k=new Ee(H);return k.colorSpace=ee,k.anisotropy=4,k}let a=o(512,512,(W,I,S)=>{W.fillStyle="#ffffff",W.fillRect(0,0,I,S);for(let H=0;H<920;H++){let k=n()*I;W.strokeStyle="rgba(98,59,33,"+n()*.18+")",W.lineWidth=n()*2+.3,W.beginPath(),W.moveTo(k,0),W.bezierCurveTo(k+n()*8,220,k-4,410,k+n()*5,S),W.stroke()}}),c=r(14065516,{map:a,roughness:.72}),l=r(15976854,{map:a}),h=r(10775625,{map:a}),f=4929579,d=r(1157e4,{metalness:.36,roughness:.45}),p=16117727,_=13813943,x=16315367,g=7758674,u=r(16772556,{emissive:16763270,emissiveIntensity:.35}),M=new me({color:16767648}),y=r(13164760,{transparent:!0,opacity:.21,depthWrite:!1,roughness:.07,side:Ye}),v=new se,U=new rn(1,12,8),D=new Me(1,1,1,24),P=new Ae;function B(W,I,S,H,k,j=1,it=1,_t=1){let ct=new Jt(W,r(I));return ct.position.set(S,H,k),ct.scale.set(j,it,_t),i.add(ct),ct.castShadow=!ct.material.transparent,ct.receiveShadow=!0,ct}let m=(W,I,S,H,k,j,it)=>B(v,it,W,I,S,H,k,j),b=(W,I,S,H,k,j,it,_t=.05)=>B(new Wi(H,k,j,2,_t),it,W,I,S),C=(W,I,S,H,k,j,it)=>B(U,it,W,I,S,H,k,j),E=(W,I,S,H,k,j)=>B(D,j,W,I,S,H,k,H);function G(W,I,S,H){let k=new K(...I).sub(new K(...W)),j=E((W[0]+I[0])/2,(W[1]+I[1])/2,(W[2]+I[2])/2,S,k.length(),H);return j.quaternion.setFromUnitVectors(new K(0,1,0),k.normalize()),j}let Z=new me({transparent:!0,depthWrite:!1,map:o(128,128,W=>{let I=W.createRadialGradient(64,64,1,64,64,64);I.addColorStop(0,"rgba(52,31,17,.34)"),I.addColorStop(.65,"rgba(52,31,17,.17)"),I.addColorStop(1,"rgba(52,31,17,0)"),W.fillStyle=I,W.fillRect(0,0,128,128)})}),z=(W,I,S,H,k=.012)=>B(P,Z,W,k,I,S,H).rotation.x=-Math.PI/2;function L(W,I,S,H){E(W,I+.2*H,S,.19*H,.39*H,13944237),E(W,I+.396*H,S,.176*H,.009,4799792),z(W,S,.85*H,.85*H,I+.006);for(let k=0;k<7;k++){let j=k*2.4,it=Math.cos(j),_t=Math.sin(j),ct=H*(.48+n()*.48),pt=W+.23*it*H,Ht=I+.36*H+ct,Kt=S+.23*_t*H;G([W,I+.37*H,S],[pt,Ht,Kt],.008*H,612e4);for(let O=0;O<3;O++){let w=C(pt+it*O*.064*H,Ht-O*.096*H,Kt+_t*O*.064*H,.074*H,.165*H,.022*H,[5993285,7967325,3954232][O]);w.rotation.order="YXZ",w.rotation.y=Math.PI/2-j+O*.46,w.rotation.x=.63+O*.45}}}function q(W,I,S,H,k=1){let j=I+H*k;t.add(E(W,(j+2.87)/2,S,.009,2.87-j,f)),C(W,I,S,H,H*k,H,u);for(let it=-4;it<=4;it++)E(W,I+it*H*.18*k,S,H*Math.sqrt(1-(it*.18)**2)+.003,.005,14202247);for(let it of[-1,1])E(W,I+it*H*.975*k,S,H*.34,.026,h)}function T(W,I,S=!1){return r(16777215,{map:o(W,I,(H,k,j)=>{if(S){H.clearRect(0,0,k,j),H.fillStyle="#583719",H.textAlign="center",H.font="bold 160px Songti SC, STSong, serif",H.fillText("\u6C40",119,195),H.fillText("\u6816",119,384),H.fillStyle="#a6442c",H.fillRect(207,325,30,50),H.strokeStyle="#ebd0b3",H.strokeRect(211,329,22,42);return}H.fillStyle="#ede2ca",H.fillRect(0,0,k,j),H.fillStyle="#c68450",H.beginPath(),H.arc(k*.73,j*.31,j*.113,0,7),H.fill(),["#d9ceb9","#bac0ac","#839687","#526c63"].forEach((it,_t)=>{H.beginPath(),H.moveTo(0,j),H.fillStyle=it;for(let ct=0;ct<=k;ct+=2){let pt=ct/k,Ht=Math.sin(pt*6+_t*2)*.091+Math.sin(pt*13+_t*4)*.036+Math.cos(pt*34)*.013+n()*.023;H.lineTo(ct,j*(.45+_t*.115+Ht))}H.lineTo(k,j),H.fill()});for(let it=0;it<27e3;it++)H.fillStyle="rgba(98,64,32,.06)",H.fillRect(n()*k,n()*j,n()*2,n()*2)}),transparent:S,depthWrite:!S})}let F=o(1536,1280,(W,I,S)=>{W.fillStyle="#aea498",W.fillRect(0,0,I,S);let H=18,k=I/H;for(let j=0;j<H;j++)for(let it=0;it<15;it++){let _t=Math.round(n()*11);W.fillStyle="rgb("+(204+_t)+","+(192+_t)+","+(175+_t)+")",W.fillRect(k*j+.4,k*it+.4,k-.8,k-.8)}for(let j=0;j<57e3;j++)W.fillStyle=n()>.5?"#8e7b6a21":"#fffcec50",W.fillRect(n()*I,n()*S,n()*2,n()*1.1);for(let j of[-2.7,2.7,-6.3,6.3]){let it=(j/12.6+.5)*I,_t=W.createLinearGradient(it-50,0,it+50,0);_t.addColorStop(0,"#59341d00"),_t.addColorStop(.5,"#59341d53"),_t.addColorStop(1,"#59341d00"),W.fillStyle=_t,W.fillRect(it-50,0,100,S)}}),A=r(16777215,{map:F,roughness:.66});m(0,-.187,0,12.63,.121,10.53,8541495),m(0,-.091,0,12.6,.089,10.5,15064785),m(0,-.026,0,12.6,.05,10.5,_),B(P,A,0,0,0,12.6,10.5).rotation.x=-Math.PI/2;function V(W,I,S,H,k=1.94,j=p){m(W,k/2,I,S,k,H,j),m(W,.059,I,S+.014,.118,H+.014,g),k<2.9&&t.add(m(W,(2.9+k)/2,I,S,2.9-k,H,j))}for(let W of[-1,1]){V(W*6.23,0,.14,10.5,.84),V(W*2.7,1.83,.15,6.84),V(W*4.47,-1.59,3.52,.15,1.63),V(W*2.63,5.175,.19,.15,2.3,h);for(let I of[.83,2.46])m(I*W,1.12,5.182,.05,2.24,.07,h);m(W*1.65,1.125,5.18,1.6,2.24,.023,y),m(W*1.65,.063,5.18,1.6,.126,.075,h)}t.add(m(0,2.573,5.16,5.23,.654,.16,c));let Q=r(16777215,{transparent:!0,depthWrite:!1,map:o(768,192,W=>{W.font="bold 112px Songti SC, STSong, serif",W.fillStyle="#fff2c9",W.textAlign="center",W.fillText("\u6C40   \u6816",384,117),W.font="23px serif",W.fillText("T I N G     Q I",384,161)})});t.add(B(P,Q,0,2.558,5.247,2.34,.586));for(let W of[-1,1]){E(1.014*W,1.005,5.24,.022,.676,d);for(let I of[.703,1.317])m(1.014*W,I,5.21,.03,.031,.072,d)}t.add(m(2.695,2.94,0,7.21,.08,10.5,p)),t.add(m(-4.45,2.94,0,3.7,.08,10.5,p)),t.add(m(-1.755,2.94,-3.51,1.69,.08,3.48,p)),t.add(m(-1.755,2.94,3.975,1.69,.08,2.55,p)),t.add(m(-1.755,5.76,-.125,1.79,.08,5.85,p)),t.add(m(-.352,5.76,-2.378,1.05,.08,1.347,p)),t.add(m(-.352,4.35,-1.742,1.05,2.9,.081,p)),t.add(m(.19,4.35,-2.378,.08,2.9,1.347,p)),t.add(m(-1.755,4.35,2.72,1.75,2.9,.08,p)),t.add(m(-1.223,4.35,-3.011,2.89,2.9,.08,p)),t.add(m(-2.63,4.35,-2.37,.08,2.9,1.32,p));for(let W of[-2.63,-.88])t.add(m(W,4.35,.46,.08,2.9,4.5,p));t.add(m(-1.755,4.392,-2.94,1.235,.845,.049,h)),t.add(B(P,T(512,344),-1.755,4.392,-2.912,1.164,.782)),t.add(m(-1.755,5.666,-2.717,1.53,.046,.062,M));for(let W of[-4,-1.8,.2,2.4,4.6])t.add(E(.02,2.885,W,.075,.025,g),E(.02,2.87,W,.057,.01,u));t.add(m(2.5,2.87,1.79,.09,.03,6.56,M)),m(0,.011,4.79,1.57,.021,.78,9799282);for(let W=-5;W<=5;W++)m(W*.138,.024,4.79,.011,.005,.76,10983816);let Y=-1.755;for(let W=0;W<2;W++){let I=W?.52:3.7,S=W*1.49,H=k=>{W&&t.add(k)};for(let k=0;k<9;k++){let j=S+(k+1)*1.49/9,it=I-(k+.5)*.25;m(Y,(j-.038)/2,it,1.69,j-.038,.25,_),m(Y,j-.019,it,1.69,.038,.273,l),H(m(Y,j+.001,it+.097,1.656,.002,.013,h)),H(m(Y,j-.05,it+.127,1.58,.012,.008,M)),k%3===1&&(H(m(-2.594,j+.292,it,.055,.129,.125,h)),H(m(-2.56,j+.292,it,.018,.078,.089,M)))}for(let k of[-2.512,-1.036]){H(G([k,S+1.024,I],[k,S+2.514,I-2.25],.036,h));for(let j of[0,.75,1.5,2.25]){let it=S+1.024+j*1.49/2.25;H(G([k,it-.021,I-j],[k+(k<-2?-.115:.115),it-.108,I-j],.015,d))}W||t.add(G([k,2.514,1.45],[k,2.514,.52],.036,h))}}m(Y,.721,.985,1.69,1.442,.93,_),m(Y,1.466,.985,1.69,.048,.93,l),t.add(m(-2.587,3.264,.965,.046,1.246,.677,h));let X=B(P,Is("2F","\u2191   \u5BA2 \u623F"),-2.558,3.264,.965,.617,1.183);X.rotation.y=Math.PI/2,t.add(X);for(let W=0;W<36;W++){let I=3.68-.15*W;m(-.94,1.015,I,.09,2.03,.041,W%4?c:l),t.add(m(-.94,2.465,I,.09,.87,.041,W%4?c:l))}m(-.94,.062,1.055,.118,.124,5.36,h),t.add(m(-.94,2.876,1.055,.118,.048,5.36,l)),m(-2.39,.403,4.36,.42,.096,1.1,h);for(let W of[3.97,4.76])m(-2.39,.199,W,.36,.4,.075,c);z(-2.39,4.36,.69,1.38),m(-2.37,.47,4.32,.18,.038,.28,p),E(-2.38,.539,4.69,.063,.103,9675661);function N(W,I,S,H){b(W,.496,I,S,.88,H,c,.046),b(W,.962,I,S+.07,.064,H+.07,15062973,.026),m(W,.035,I,S-.07,.07,H-.07,M),z(W,I,S*1.48,H*1.31)}N(1.267,1.79,.679,2.96),N(2.104,2.941,.997,.658);for(let W=0;W<50;W++)m(.929,.509,.359+W*.058,.015,.829,.012,11828561);for(let W=0;W<28;W++)m(.995+W*.058,.509,3.268,.012,.829,.015,11828561);m(1.3,1.01,1.25,.225,.032,.38,f),m(1.3,1.112,1.25,.049,.205,.076,f),m(1.3,1.239,1.25,.046,.287,.426,2762018).rotation.z=.19;for(let W=0;W<3;W++)m(1.21,1.018+W*.048,2.45,.239,.046,.29,[f,p,l][W]).rotation.y=.16*W;function st(W,I,S,H){C(W,I+.21*H,S,.154*H,.219*H,.154*H,10786684),E(W,I+.396*H,S,.074*H,.096*H,10786684);for(let k=0;k<4;k++){let j=[W+H*(n()-.71),I+H*(.68+n()*.46),S+H*(n()-.5)];G([W,I+.418*H,S],j,.009*H,7360572);for(let it=0;it<6;it++)C(j[0]+(n()-.5)*.18*H,j[1]-.046*it*H,j[2]+(n()-.5)*.163*H,.085*H,.031*H,.037*H,6717519).rotation.z=it%2?.55:-.55}}st(1.35,.998,3.01,.89);let J=B(P,T(256,512,!0),2.618,1.52,1.94,.52,1.03);J.rotation.y=-Math.PI/2,q(1.22,1.96,1,.168,1.06),q(1.22,2.11,2.39,.259,.57),t.add(...Ha(1,m,{wood:c,walnut:h,brass:d,led:M,dark:f},T(512,344))),t.add(m(1.2,2.667,-1.799,1.7,.465,1.798,h)),z(1.197,-.775,2.74,.63);for(let W=0;W<5;W++)m(2.18+W*.096,1.08,-.98,.046,2.16,.12,c);t.add(m(1.25,2.873,-.528,1.83,.035,.065,M)),L(2.344,0,-.541,.814),V(0,-5.18,12.57,.14,2.03);let rt=r(16775397,{emissive:16772285,emissiveIntensity:.5});m(-1.61,1.208,-5.064,1.899,1.68,.08,h),m(-1.61,1.213,-5.014,1.745,1.519,.009,rt);for(let W of[-2.1,-1.62,-1.14])m(W,1.21,-4.99,.031,1.52,.044,h);m(-1.61,.418,-4.969,1.93,.05,.28,c),m(-.057,1.32,-5.055,.708,1.15,.064,f),B(P,T(315,515),-.057,1.32,-5.016,.651,1.093),L(-2.244,0,-4.605,1.02);let ut=-1.009,at=-3.56;E(ut,.005,at,1.32,.01,13152652),E(ut,.012,at,1.266,.007,14865077),z(ut,at,2.01,1.85,.021),E(ut,.372,at,.197,.712,h),E(ut,.051,at,.344,.051,h),E(ut,.753,at,.679,.064,c);for(let W=0;W<4;W++){let I=Math.PI*.25+W*Math.PI/2,S=Math.sin(I),H=Math.cos(I),k=ut+S*.909,j=at+H*.909;z(k,j,.813,.82,.024),b(k,.389,j,.457,.065,.42,c,.033).rotation.y=I,C(k,.437,j,.211,.044,.207,14797207);for(let it of[-1,1])for(let _t of[-1,1]){let ct=_t>0?.721:.399;E(k+H*it*.182+S*_t*.157,ct/2,j-S*it*.182+H*_t*.157,.021,ct,h)}b(k+S*.167,.729,j+H*.167,.483,.11,.047,h,.023).rotation.y=I,E(ut+S*.418,.836,at+H*.418,.047,.088,x),E(ut+S*.418,.882,at+H*.418,.038,.004,9790526)}st(ut-.21,.788,at-.174,.59),C(ut+.117,.86,at+.006,.118,.079,.122,6832943),E(ut+.117,.944,at+.006,.051,.013,h),q(ut,1.921,at,.287,.76);for(let W of[-1,1]){V(2.7*W,-2.058,.15,.93,1.63),V(2.7*W,-4.32,.15,1.739,1.63);for(let I of[-2.55,-3.44])m(2.7*W,1.02,I,.16,2.04,.061,c);m(2.7*W,2.03,-2.993,.168,.07,.957,c),t.add(m(2.7*W,2.482,-2.993,.159,.835,.943,p)),m(2.7*W,.99,-2.993,.066,1.98,.838,l),m(2.657*W,1.389,-2.993,.024,.987,.666,13092784),m(2.625*W,.933,-2.68,.078,.046,.178,d)}for(let W of[-1,1]){let I=4.45*W;for(let S of[.133,.867])m(I,S,-4.619,2.986,.067,.788,h);for(let S of[-1.45,-.48,.48,1.45])m(I+S,.791,-4.617,.055,1.516,.768,c);for(let S of[.173,.91])for(let H=-2;H<=2;H++){let k=I+H*.56;if(W<0){let j=S+.53;b(k,S+.264,-4.586,.431,.526,.312,[10846818,7305074,9004876][(H+2)%3],.034),m(k,j+.016,-4.586,.135,.042,.054,f);for(let it of[-1,1])m(k+.125*it,S+.26,-4.424,.029,.474,.018,6179904)}else for(let j=0;j<4;j++)b(k,S+.059+j*.115,-4.599,.439,.11,.53,j%2?16249319:14736078,.024)}m(5.788*W,.375,-2.826,.704,.75,1.711,l),m(5.788*W,.773,-2.826,.762,.057,1.737,p)}for(let W of[i,t]){let I=new Map;for(let S of W.children){if(!S.isMesh||S.material.transparent)continue;let H=I.get(S.material)||[];I.set(S.material,H),H.push(S)}for(let[S,H]of I){if(H.length<2)continue;let k=H.map(it=>(it.updateMatrix(),(it.geometry.index?it.geometry.toNonIndexed():it.geometry.clone()).applyMatrix4(it.matrix))),j=new Jt(Be(k),S);j.castShadow=j.receiveShadow=!0,W.remove(...H),W.add(j)}}for(let W of t.children)W.castShadow=!1;return{group:i,upper:t,pins:{entrance:[0,.85,5.14],lobby:[-.03,1.22,1.2],desk:[1.39,1.45,2.62],tea:[-1.02,1.25,-3.56],stairs:[-1.78,1.36,2.13],lift:[1.2,1.68,-.79]},views:{entrance:{eye:[.15,1.53,8.45],target:[.05,1.56,1.18]},stairs:{eye:[-1.638,1.515,4.773],target:[-1.78,1.865,.756]},lift:{eye:[.39,1.458,1.234],target:[1.195,1.202,-1.292]},lobby:{eye:[.11,1.47,4.69],target:[.18,1.25,-.739]},desk:{eye:[-.59,1.454,3.559],target:[1.466,1.275,1.861]},tea:{eye:[-.59,1.423,-1.107],target:[-1.1,1.04,-3.901]}}}}function Is(i,t,e=!1){if(typeof document>"u")return new me({color:4600875});let n=document.createElement("canvas");n.width=512,n.height=e?165:960;let s=n.getContext("2d");s.fillStyle=e?"#221d18":"#f8eddb",s.fillRect(0,0,n.width,n.height),s.fillStyle=e?"#ffd490":"#684128",s.textAlign="center",s.font=e?"600 124px sans-serif":"240px Georgia,serif",s.fillText(i,256,e?126:447),t&&(s.fillRect(186,521,140,4),s.font='58px "PingFang SC",sans-serif',s.fillText(t,256,662));let r=new Ee(n);return r.colorSpace=ee,r.anisotropy=4,new me({map:r})}function Ha(i,t,{wood:e,walnut:n,brass:s,led:r,dark:o},a){t(1.2,1.219,-2.673,1.7,2.438,.092,n),t(1.2,1.17,-2.617,1.512,2.32,.034,e),t(1.2,1.459,-2.577,1.16,.806,.066,n),t(1.2,1.459,-2.538,1.105,.743,.018,a),t(1.2,.861,-2.497,1.335,.046,.046,s),t(1.2,.024,-1.768,1.667,.048,1.793,o),t(1.2,.048,-1.788,1.444,.006,1.478,e);for(let l of[-1,1]){let h=1.2+l*.795;t(h,1.171,-1.795,.11,2.342,1.7,n),t(h-l*.064,1.197,-1.792,.029,2.19,1.54,e),t(h-l*.131,.861,-1.793,.046,.046,1.434,s),t(1.2+l*.516,.86,-2.546,.03,.038,.104,s);for(let f of[-2.361,-1.242])t(h-l*.107,.861,f,.09,.038,.029,s);t(1.2+l*.677,1.118,-.951,.346,2.236,.171,n);for(let f=0;f<5;f++)t(1.2+l*(.599+f*.054),1.1,-.851,.025,2.2,.046,e);t(1.2+l*.513,1.076,-.918,.106,2.152,.235,s),t(1.2+l*.472,1.043,-1.046,.118,2.086,.026,o),t(1.2+l*.487,1.028,-1.063,.069,2.056,.023,s),t(1.2+l*.589,1.095,-.822,.014,2.19,.019,r)}t(1.2,2.3,-.942,1.7,.293,.204,n),t(1.2,2.131,-.931,1.124,.078,.256,s),t(1.2,2.291,-.828,.401,.132,.03,s),t(1.2,2.291,-.806,.381,.117,.02,Is("\u25B2  "+i,"",!0)),t(1.2,.027,-.91,.973,.052,.244,s);for(let l of[-.962,-.878])t(1.2,.055,l,.935,.005,.012,o);t(1.924,1.138,-.809,.146,.406,.053,s),t(1.924,1.138,-.775,.122,.379,.02,o);for(let l of[-1,1]){let h=1.14+l*.086;t(1.924,h,-.753,.079,.079,.018,s);for(let f of[-1,1])t(1.924+f*.012,h,-.74,.041,.009,.006,r).rotation.z=-f*l*.81}return[t(1.2,2.394,-1.813,1.7,.095,1.72,n),t(1.2,2.332,-1.807,1.26,.035,1.281,r)]}function Gc(){let i=new Qt,t=new Qt;i.name="\u4E34\u8857\u53CC\u94FA",i.add(t);let e=new Qt;e.name="\u624B\u4FE1\u94FA\u7070\u74E6\u6A90",t.add(e);let n=4666407,s=10249019,r=13933153,o=16774104,a=12138018,c=new ge({color:12567226,metalness:.26,roughness:.39}),l=new me({color:16771245}),h=new ge({color:9157547,transparent:!0,depthWrite:!1,opacity:.19}),f=new Map,d=new Map([[i,new Map],[t,new Map],[e,new Map]]);function p(P,B,m,b,C,E=!1,G=0){let Z=d.get(E===e?e:E?t:i);Z.has(C)||Z.set(C,[]),Z.get(C).push(P.rotateY(G).translate(B,m,b).toNonIndexed())}function _(P,B,m,b,C,E,G,Z){p(new se(b,C,E),P,B,m,G,Z)}function x(P,B,m,b,C,E,G=b,Z=!1){p(new Me(G,b,C,20),P,B,m,E,Z)}function g(P,B,m,b,C,E,G=0){if(typeof document>"u")return;let Z=document.createElement("canvas"),z=1024*C/b,L=Math.min(1,1024/z);Z.width=Math.round(1024*L),Z.height=Math.round(z*L);let q=Z.getContext("2d");q.scale(L,L),q.textAlign="center",q.textBaseline="middle";function T(A,V,Q,Y,X){q.font="bold "+Y+'px "STKaiti","KaiTi","Songti SC",serif',q.fillStyle=X,q.fillText(A,V,Q)}E(q,z,T);let F=new Ee(Z);F.colorSpace=ee,F.anisotropy=4,p(new Ae(b,C),P,B,m,new me({map:F}),!0,G)}let u=13287602,M=11313297,y=5261633,v=new me({color:16760673});p(new se(3.53,.095,.62).rotateX(.273),4.5,2.755,5.464,n,e);for(let P=0;P<22;P++){let B=2.82+P*.16;p(new Me(.082,.075,.65,10).rotateX(1.844),B,2.803,5.492,y,e),p(new Me(.061,.061,.03,10).rotateX(1.844),B,2.709,5.812,M,e)}_(4.5,2.635,5.677,3.48,.026,.032,l,e);function U(P,B,m,b){let C=[a,o,7373168,r][b%4];if(b%3===0)x(P,B+.099,m,.079,.198,C),x(P,B+.207,m,.082,.023,r);else{let E=b%2?.236:.152;_(P,B+E/2,m,.19,E,.133,C),_(P,B+E/2,m,.028,E+.003,.136,r),_(P,B+E/2,m,.195,.016,.136,o)}}function D(P){_(P-.462,.417,5.057,2.165,.834,.414,u),_(P-.462,.075,5.084,2.179,.145,.422,M),_(P-.462,.879,5.058,2.218,.109,.514,o),_(P-.462,.817,5.276,2.132,.026,.017,v);for(let m=0;m<8;m++)U(P-1.375+m*.26,.934,5.07,1+m);for(let m of[P-1.36,P+.446]){for(let b=-2;b<=2;b++)_(m+b*.066,1.587,5.046,.031,1.31,.045,n);for(let b of[1.251,1.876])_(m,b,5.052,.31,.036,.058,n)}for(let m of[P-1.516,P+.602])_(m,1.57,5.05,.057,1.274,.059,s);function B(m,b,C){function E(G,Z,z,L,q,T,F,A){C?_(m-C*z,Z,b+G,T,q,L,F,A):_(m+G,Z,b+z,L,q,T,F,A)}E(0,1.227,-.171,2.965,2.43,.059,n,!0),E(0,.271,0,2.97,.542,.417,s);for(let G=0;G<5;G++)E((G-2)*.728,1.505,0,.046,1.94,.4,s);for(let G=0;G<5;G++){let Z=.563+.472*G;if(E(0,Z,0,2.973,.051,.423,s,G===4),E(0,Z-.035,.132,2.892,.021,.024,v,G===4),G===4)break;for(let z=0;z<4;z++)for(let L of[-.122,.122]){let q=(z-1.5)*.728+L;U(m+(C?0:q),Z+.026,b+(C?q:0),z+2*G+(L>0?1:0))}}}B(P,-1.281,0);for(let m of[-1,1])B(P+m*1.448,1.006,m);_(P-.373,.361,2.066,.843,.72,1.793,n),_(P-.373,.781,2.066,.89,.122,1.875,r);for(let m=0;m<6;m++)for(let b=0;b<3;b++)U(P-.653+b*.279,.843,1.31+m*.297,m+2*b);_(P-.373,1.262,2.066,.629,.38,.055,s),_(P-.373,.961,2.066,.046,.24,.037,n),g(P-.373,1.262,2.097,.609,.357,(m,b,C)=>{m.fillStyle="#63351e",m.fillRect(0,0,1024,b),C("\u6C40 \u5DDE \u597D \u793C",512,b/2,169,"#ffdfa6")});for(let m of[.95,2.162,3.411])x(P-.373,2.631,m,.013,.53,n,.013,!0),x(P-.373,2.28,m,.178,.202,r,.112,!0),x(P-.373,2.173,m,.168,.016,l,.168,!0)}for(let P of[-1,1]){let B=P<0,m=4.47*P;for(let z of[-1,1]){let L=m+1.67*z;_(L,1.089,5.18,.247,2.178,.266,M);for(let q=0;q<8;q++)_(L,.136+.272*q,5.208,.256,.263,.277,q%2?u:14077118);for(let q=0;q<3;q++)_(L,2.002+q*.064,5.2,.259+q*.026,.057,.286+q*.026,u,!0)}let b=B?2.516:2.4,C=B?.723:.536;if(_(m,b,5.186,3.567,C,.308,B?M:n,!0),g(m,b,5.347,3.522,C-.026,(z,L,q)=>{let T=z.createLinearGradient(0,0,0,L);T.addColorStop(0,B?"#ebd1a4":"#553624"),T.addColorStop(.5,B?"#907b66":"#32211a"),T.addColorStop(1,B?"#b39d84":"#40251a"),z.fillStyle=T,z.fillRect(0,0,1024,L),B&&(z.shadowBlur=28,z.shadowColor="#ffbe55",z.strokeStyle="#fff0ac",z.lineWidth=9,z.strokeRect(8,8,1008,L-16)),z.shadowColor="#321809",z.shadowOffsetY=6,z.shadowBlur=7;let F=B?147:131;for(let[A,V]of Array.from(B?"\u5BA2\u5BB6\u5C0F\u5403":"\u5BA2\u5BB6\u624B\u4FE1").entries())q(V,512+(A-1.5)*(F+17),L/2+3,F,"#ffca61"),z.shadowColor="#ffae38",z.shadowOffsetY=0,z.shadowBlur=15,q(V,512+(A-1.5)*(F+17),L/2-1,F,"#fff5bd"),z.shadowColor="#321809",z.shadowOffsetY=6,z.shadowBlur=7}),_(m,2.136,5.206,3.068,.023,.048,l,!0),!B){D(m);continue}let E=10044460,G=["\u62CC\u9762","\u6241\u98DF","\u7C38\u7B95\u7C84","\u828B\u5B50\u997A"];_(m+.569,.398,5.065,1.943,.796,.342,o),_(m+.569,.804,5.102,2.017,.066,.437,u),_(m+.569,1.427,5.202,1.938,1.147,.014,h);for(let z of[-.4,.58,1.525])_(m+z,1.48,5.204,.047,1.3,.062,s);for(let z=0;z<2;z++){let L=.839+z*.477;_(m+.57,L,5.094,1.935,.041,.292,o),_(m+.57,L+.412,5.117,1.911,.024,.054,l);for(let q=0;q<4;q++){let T=m-.146+.469*q;x(T,L+.102,5.094,.139,.148,r),x(T,L+.182,5.094,.145,.021,s),x(T,L+.201,5.094,.035,.028,r)}}_(m+.569,1.943,5.114,1.933,.32,.24,s,!0),g(m+.569,1.943,5.243,1.915,.303,(z,L,q)=>{z.fillStyle="#773418",z.fillRect(0,0,1024,L),q("\u62CC\u9762  \xB7  \u6241\u98DF  \xB7  \u7C38\u7B95\u7C84",512,L/2,79,"#ffe19f")});for(let z of[-1,1]){_(m+z*1.668,.489,1.78,.025,.976,6.53,E),_(m+z*1.656,.983,1.78,.04,.054,6.53,s);for(let L=0;L<29;L++)_(m+z*1.65,.478,-1.37+.225*L,.012,.95,.012,n)}_(m,.424,-1.161,3.24,.835,.608,c),_(m,.857,-1.16,3.26,.048,.634,o),_(m,1.171,-1.466,3.259,.651,.069,c);for(let z=0;z<3;z++){let L=m-.96+.96*z;x(L,1.038,-1.16,.234,.307,c),x(L,1.199,-1.16,.25,.029,n),x(L,1.239,-1.16,.052,.06,n)}_(m,1.668,-1.244,3.21,.297,.508,c,!0),_(m,1.519,-1.066,2.984,.013,.05,l,!0),_(m,2.202,-1.315,3.21,.795,.25,n,!0),g(m,2.202,-1.185,3.127,.719,(z,L,q)=>{z.fillStyle="#883524",z.fillRect(0,0,1024,L),z.strokeStyle="#efcc87",z.lineWidth=3,z.strokeRect(10,10,1004,L-20),q("\u5BA2\u5BB6\u5C0F\u5403",512,65,64,"#ffe0a8");for(let T=0;T<4;T++)q(G[T],139+249*T,164,50,"#fff6d9")});let Z=m-P*.468;_(Z,.462,.285,2.26,.912,.601,s);for(let z=0;z<25;z++)_(Z-1.068+.089*z,.459,.606,.062,.872,.044,r);_(Z,.935,.285,2.357,.072,.735,o),_(Z-.69,.986,.417,.272,.028,.177,n),_(Z-.69,1.062,.417,.065,.148,.063,c),_(Z-.69,1.199,.417,.354,.21,.049,n),_(Z-.69,1.199,.446,.322,.177,.011,E);for(let z of[Z+.33,Z+.785]){for(let L=0;L<4;L++){let q=1.023+L*.088;x(z,q,.3,.16,.098,r),x(z,q+.038,.3,.164,.017,s)}x(z,1.361,.3,.055,.057,s)}_(m+P*1.397,.213,2.382,.452,.401,3.139,s),_(m+P*1.397,.442,2.382,.487,.067,3.189,r),_(m+P*1.577,.655,2.382,.077,.498,3.181,r);for(let z of[1.62,3.233]){let L=m+P*.87;x(L,.037,z,.223,.055,n),x(L,.376,z,.063,.639,n),x(L,.733,z,.426,.067,r),x(m+P*.22,.218,z,.168,.43,s,.119),x(m+P*.22,.448,z,.207,.054,E);for(let q of[-1,1]){let T=L+q*.172,F=z-.055;x(T,.818,F,.052,.106,o,.122),x(T,.87,F,.108,.008,q===1?12413241:15117914);for(let A=0;A<5;A++)x(T+.056*Math.cos(A),.88,F+.039*Math.sin(A),.011,.012,5862966);for(let A of[0,.024])_(T+.039+A,.883,F,.011,.01,.289,n)}x(L-.09,.813,z+.252,.05,.092,a),x(L-.09,.871,z+.252,.053,.024,n),x(L+.066,.854,z+.252,.054,.176,o);for(let q=0;q<5;q++)x(L+.034+q*.014,1.005,z+.253,.006,.153,s);x(L,2.58,z,.01,.627,n,.01,!0),x(L,2.175,z,.236,.212,E,.066,!0),x(L,2.063,z,.207,.018,l,.207,!0),x(L,2.029,z,.081,.068,l,.091,!0)}_(m-P*1.64,1.707,2.63,.046,.923,2.951,n,!0),g(m-P*1.611,1.707,2.63,2.87,.853,(z,L,q)=>{z.fillStyle="#f5e7c9",z.fillRect(0,0,1024,L);for(let T=0;T<3;T++){let F=174+T*337;z.fillStyle="#b74024",z.beginPath(),z.arc(F,125,86,0,Math.PI),z.fill(),z.fillRect(F-31,200,62,14),z.strokeStyle="#ab703c",z.lineWidth=6;for(let A=-1;A<=1;A++){let V=F+35*A;z.beginPath(),z.moveTo(V,103),z.bezierCurveTo(V+30,76,V-31,68,V,33),z.stroke()}q(G[T],F,257,47,"#743524")}},P*Math.PI/2)}for(let[P,B]of d)for(let[m,b]of B){!m.isMaterial&&!f.has(m)&&f.set(m,new ge({color:m,roughness:.73}));let C=new Jt(Be(b),f.get(m)||m);C.castShadow=P===i&&m!==h,C.receiveShadow=m!==h,P.add(C)}return{group:i,upper:t,eaves:e,views:{leftShop:{eye:[-4.85,1.51,4.624],target:[-4.46,1.18,.87]},rightShop:{eye:[5.021,1.463,4.313],target:[4.31,1.171,1.351]}},pins:{leftShop:[-5.44,1.13,5.136],rightShop:[5.58,1.13,5.136]}}}function Hc(){let i=new Qt;i.name="\u73AF\u897F\u8DEF \xB7 \u8857\u533A\u793A\u610F";let t=615,e=()=>(t=t*16807%2147483647)/2147483647,n=T=>T[Math.floor(e()*T.length)],s=Math.PI,r=new se,o=new Me(.5,.5,1,12),a=new se(1,1,1,28,1,5),c=new se(1,1,1,2,1,12),l=new ei(.5),h=new ps(.414,.086,6,20),f=new ve,d=new ve,p=new Map,_=!1,x=new ge({roughness:.87});function g(T,F,A,V=1,Q=1){if(typeof document>"u")return x.clone();let Y=document.createElement("canvas");Y.width=T,Y.height=F,A(Y.getContext("2d"),T,F);let X=new Ee(Y);return X.wrapS=X.wrapT=Bn,X.repeat.set(V,Q),X.anisotropy=4,X.colorSpace=ee,new ge({map:X,roughness:.88})}function u(T=0,F=0,A=0){f.position.set(T,0,F),f.rotation.y=A,f.updateMatrix()}function M(T,F,A,V,Q,Y,X,N,st=0,J=0,rt=0,ut=x){d.position.set(F,A,V),d.scale.set(Q,Y,X),d.rotation.set(st,J,rt,"YXZ"),d.updateMatrix();let at=T.uuid+ut.uuid+(_?N:"");p.has(at)||p.set(at,{geo:T,mat:ut,foreground:_,parts:[]}),p.get(at).parts.push([d.matrix.clone().premultiply(f.matrix),new Xt(N)])}let y=(...T)=>M(r,...T),v=(T,F,A,V,Q,Y,X=0,N=0)=>M(o,T,F,A,V,Q,V,Y,X,0,N);function U(T,F,A,V,Q=-.001){y(T,Q,F,A,.003,V,16777215,0,0,0,D)}let D=g(128,128,T=>{let F=T.createRadialGradient(64,64,0,64,64,64);F.addColorStop(0,"rgba(49,37,26,.62)"),F.addColorStop(.58,"rgba(53,45,28,.24)"),F.addColorStop(1,"rgba(58,47,34,0)"),T.fillStyle=F,T.fillRect(0,0,128,128)});D.transparent=!0,D.depthWrite=!1;let P=g(512,256,T=>{T.fillStyle="#afa89d",T.fillRect(0,0,512,256);for(let F=0;F<8;F++)for(let A=-1;A<8;A++)T.fillStyle=n(["#d2cabf","#d8d3c9","#d6cec4","#d1ccc5"]),T.fillRect(64*A+F%2*32,32*F,63,31)},12,1),B=g(640,384,T=>{T.fillStyle="#797674",T.fillRect(0,0,640,384);for(let F=0;F<4e4;F++)T.fillStyle=n(["#26252c22","#fff9ef21"]),T.fillRect(e()*640,e()*384,1+e()*2,2);for(let F=0;F<4;F++){let A=50+F*94,V=T.createLinearGradient(0,A-40,0,A+40);V.addColorStop(0,"#39353900"),V.addColorStop(.5,"#39353916"),V.addColorStop(1,"#39353900"),T.fillStyle=V,T.fillRect(0,A-40,640,80)}},10,2);_=!0,M(new se(1,1,1,22,1,26),0,-.34,9,216,.22,178,9670273),M(new se(1,1,1,16,1,7),0,-.144,6.79,13.88,.25,3.13,12959410),M(a,0,-.14,8.39,13.88,.25,.164,11050896),M(a,0,-.232,9.21,13.88,.086,1.5,7960180);for(let T of[-1,1]){let F=T*(T>0?53.03:46.94);M(a,F,-.129,6.79,80,.25,3.13,16777215,0,0,0,P),y(F,-.126,8.39,80,.25,.164,11050896),y(F,-.218,9.21,80,.086,1.5,7960180),M(a,F,-.13,-4.8,80,.25,20.05,12498598)}y(9.985,-.171,9.214,6.09,.014,1.5,7960180),y(9.985,-.152,8.166,6.09,.13,.652,11183773,.264),M(a,0,-.218,17.98,174,.086,16.04,16777215,0,0,0,B);for(let[T,F]of[[-86,-.5],[16.5,86]]){let A=(T+F)/2;M(a,A,-.127,25.96,F-T,.25,.18,10920087),M(a,A,-.129,28.45,F-T,.25,4.9,16777215,0,0,0,P),M(a,A,-.13,60.88,F-T,.25,60,8819299),y(T<0?F-.1:T+.1,-.106,57.95,.2,.208,63.8,12432552);for(let V=T+1;V<F-1;V+=1.18)M(l,V,.215,31.36,1.98,.72,1.55,n([5464900,6586440,7770190]),0,e())}M(c,8,-.218,58.4,17,.086,64.8,16777215,0,0,0,B);for(let T of[.05,7.91,8.09,15.95])M(c,T,-.17,58.4,.085,.008,64.8,T>7&&T<9?14199639:15262678);for(let T of[9.18,25.12,16.39,17.99])y(0,-.17,T,171,.008,.1,T>16&&T<18?14199639:15262678);for(let T=-78;T<82;T+=6)for(let F of[12.79,21.6])(T<10||T>17)&&y(T,-.169,F,2.8,.008,.14,15526109);for(let T=9.8;T<25;T+=.87)y(15,-.165,T,3.6,.009,.43,15263454);for(let T of[11,19])y(T,-.165,T<15?12.79:21.6,.3,.009,7.06,15131866);for(let[T,F]of[[-80,12],[18,80]]){_=!0;let A=(T+F)/2;y(A,-.06,17.2,F-T,.23,1.15,11840669),y(A,.06,17.2,F-T-.16,.02,.96,5848884),y(A,.152,17.2,F-T-.22,.19,.91,7422002);for(let V=T+.42;V<F-.38;V+=.31){_=Math.abs(V)<23;let Q=.33+e()*.13;M(l,V,Q/2+.07,17.2,.74,Q,1.14,n([9908016,8662572,9126965,7354158,9124916]),e()*.3,e()*.2,e()*.32)}}_=!1;let m=g(256,256,T=>{T.fillStyle="#dfd7d1",T.fillRect(0,0,256,256);for(let F=0;F<256;F+=8)for(let A=0;A<256;A+=16)T.fillStyle=n(["#fcfbf6","#fafaf8","#ffffff"]),T.fillRect(A,F,15,7)},4,7),b=g(256,256,T=>{T.fillStyle="#c5c3bb",T.fillRect(0,0,256,256),T.fillStyle="#fffefa";for(let F=0;F<256;F+=16)for(let A=0;A<256;A+=16)T.fillRect(A,F,15,15)},5,7),C=g(256,256,T=>{let F=T.createLinearGradient(0,0,120,256);F.addColorStop(0,"#39515d"),F.addColorStop(.5,"#6a8082"),F.addColorStop(1,"#334141"),T.fillStyle=F,T.fillRect(0,0,256,256),T.fillStyle="#b7c2be",T.fillRect(124,0,8,256),T.fillRect(0,48,256,7),T.fillStyle="#d4cdbd77",T.fillRect(0,54,41,210);for(let A=8;A<256;A+=16)T.fillStyle="#233035",T.fillRect(A+2,0,2,256),T.fillStyle="#d1d2c6",T.fillRect(A,0,2,256);for(let A=3;A<256;A+=56)T.fillStyle="#c9c8bd",T.fillRect(0,A,256,3)}),E=["\u8857\u574A\u5C0F\u5403","\u4FBF\u5229\u5546\u5E97","\u5BA2\u5BB6\u9762\u9986","\u6C40\u5DDE\u8336\u574A","\u9C9C\u679C\u94FA","\u4F20\u7EDF\u7C73\u7C89"].map((T,F)=>g(512,96,A=>{A.fillStyle=["#ebe5d3","#996044","#715247","#3c5547","#798451","#9a4438"][F],A.fillRect(0,0,512,96),A.font="bold 58px STKaiti,KaiTi,serif",A.textAlign="center",A.fillStyle=F?"#f4e8c6":"#ab4039",A.fillText(T,256,69)}));function G(T,F,A,V,Q,Y=0){u(T,F);let X=Y===2?4:3,N=3.55+X*V,st=Math.max(2,Math.round(A/3.5)),J=A/st,rt=15526106;y(0,N/2,-5.4,A,N,10.8,Q,0,0,0,Y===2?b:m),(Y===2||Y===3)&&y((Y===2?-1:1)*A*.5,N/2,-5.4,.024,N,10.8,Y===2?11183773:14011836),y(0,1.29,.036,A-.12,2.58,.1,4540485);for(let ut=0;ut<2;ut++){let at=(ut-.5)*A/2;Y?Y!==1&&y(at,3.01,.12,A*.5-.14,.9,.28,rt):y(at,3.01,.12,A*.5-.14,.9,.28,16777215,0,0,0,n(E)),y(at,2.46,.44,A*.5-.09,.11,.98,ut===0?7821129:8615016,.13),y(at,1.17,.1,A*.5-.3,2.34,.05,3489856);for(let W=-1;W<=1;W++)y(at+W*(A*.5-.32)/3,1.18,.15,.043,2.36,.05,10066830);if(Y===1||e()<.52){y(at,1.14,.17,A*.5-.35,2.3,.05,11249559);for(let W=1;W<=19;W++)y(at,W*.115,.2,A*.5-.35,.012,.014,8748916)}}for(let ut of[0,A/2-.08,-A/2+.08])y(ut,1.76,.14,.16,3.52,.32,rt);Y===1&&y(0,3.01,.24,A-.06,.87,.212,7350056);for(let ut=0;ut<V;ut++){let at=ut*X+3.55;y(0,at,.004,A+.13,.14,.23,rt),Y===1&&(y(0,at+.24,.01,A+.05,.06,.12,rt),y(0,at+1.33,.212,.925,.61,.432,14735815),v(.107,at+1.33,.44,.465,.029,7829355,s/2));for(let W=0;W<st;W++){let I=J*(W-(st-1)/2),S=J*.59;y(I,at+1.54,.036,S+.14,1.78,.1,rt),y(I,at+1.54,.095,S,1.63,.025,n([15262687,11911869,16185855]),0,0,0,C),y(I,at+.66,.116,S+.23,.09,.36,11184285),y(I,at+2.48,.113,S+.21,.09,.31,rt),Y!==1&&e()<.24&&(y(I+.18,at+.34,.22,.79,.45,.43,13946555),v(I+.32,at+.34,.44,.33,.03,7829355,s/2))}if(Y===1||Y===2){let W=Y===1?1:-1;for(let I=0;I<3;I++)y(W*(A*.5+.012),at+1.56,-1.7-I*3.2,1.38,1.62,.035,15594481,0,s/2,0,C);Y===1&&y(W*A/2,at,-5.4,.13,.14,10.8,rt)}}if(y(0,N,-5.34,A+.42,.18,11.34,rt),Y===1){for(let ut=-2;ut<=2;ut++)v(ut*A*.23,N+.82,-.3,.082,1.68,5525061);y(0,N+1.76,-5.4,A+.8,.14,12,5787467,-.045),y(0,N+1.52,.53,A+.81,.15,.16,3618617),y(A/2-.28,N/2,.12,.14,N,.13,rt)}else y(0,N+.34,-5.34,A,.65,10.65,Q),y(0,N+.68,-5.34,A+.32,Y===2?.23:.11,11,Y===2?10765108:8614756)}_=!0,G(-10.25,4.77,6.8,5,10043190,1),G(-20.45,4.19,9.6,5,12083787,3),G(18.46,3.36,10.86,3,16447988,2);function Z(){u(9.72,-12.35);let T=8930103,F=15854039,A=11120300;M(c,0,-.086,10.11,6.62,.165,20.22,12367789),y(-3.368,-.033,8.8,.117,.085,17.6,11183773),y(0,-.086,-7.99,19.62,.165,15.98,12367789);for(let Y=1;Y<=8;Y++)y(0,.001,Y*2.342,6.58,.004,.015,10065808);let V=15250743;for(let Y of[-1,1]){y(0,.006,18.08+Y*1.78,5.28,.011,.11,V),y(Y*2.59,.006,18.08,.103,.011,3.56,V);for(let X=-4;X<=4;X++){let N=Math.max(-2.59,X-1.78),st=Math.min(2.59,X+1.78);y((N+st)/2,.005,18.08+Y*((N+st)/2-X),(st-N)*Math.SQRT2,.009,.074,V,0,-Y*s/4)}for(let X of[5,12]){y(Y*1.46,.007,X,.19,.011,1.75,F);for(let N of[-1,1])y(Y*1.46+N*.205,.007,X-Y*.634,.164,.011,.755,F,0,Y*N*.594)}}for(let Y of[-1,1]){let X=2.964*Y;y(X,2.53,0,.692,5.06,.855,T),y(X,.259,0,.76,.518,.933,6635576),y(X,4.98,0,.796,.163,.973,F),y(X,5.104,0,.87,.113,1.048,T);for(let N=1;N<=12;N++)y(X,.53+N*.271,.43,.68,.013,.016,7551539)}y(0,4.375,0,5.3,1.116,.681,F),y(0,4.947,0,5.37,.093,.757,T);let Q=g(1024,208,Y=>{Y.fillStyle="#eee7d9",Y.fillRect(0,0,1024,208),Y.fillStyle="#d4ccba";for(let X=0;X<1024;X+=64)Y.fillRect(X,0,1,208);for(let X=0;X<208;X+=34)Y.fillRect(0,X,1024,1);Y.textAlign="center",Y.font='bold 162px STKaiti,KaiTi,"Songti SC",serif',Y.fillStyle="#d69c27",Y.shadowColor="#6f3a0e",Y.shadowOffsetY=5,Y.shadowBlur=3;for(let[X,N]of Array.from("\u9F99\u5C71\u4E2D\u5B66").entries())Y.fillText(N,173+X*226,161)});y(0,4.375,.349,5.198,1.056,.024,16777215,0,0,0,Q),y(0,3.604,.079,4.46,.407,.419,3417121),y(0,3.604,.297,4.289,.264,.023,11873827),y(1.245,.649,.017,.334,1.284,.443,6055011),y(1.245,.843,.25,.262,.367,.032,2368806);for(let Y=0;Y<7;Y++){let X=1.45+.175*Y;y(X,.637,0,.05,1.086,.325,A);for(let N of[-1,1])y(X,.675,.175,.032,.916,.034,A,0,0,N*.223);v(X,.089,.101,.15,.113,3486772,s/2)}y(3.664,.625,2.528,.263,1.25,4.663,T),y(3.664,1.278,2.528,.313,.088,4.663,F),y(8.019,.625,0,9.468,1.25,.27,T),y(8.019,1.278,0,9.468,.088,.305,F);for(let Y=0;Y<4;Y++)y(3.664,.779,.225+Y*1.51,.35,1.559,.35,T);y(2,6.823,-16.48,23.4,13.646,7.12,14994064);for(let Y=0;Y<4;Y++){let X=3.4*Y;y(2,X+3.34,-10.86,23.66,.218,3.68,F);for(let N=0;N<9;N++){let st=2+(N-4)*2.572;y(st,X+1.864,-12.872,2.001,1.749,.13,F),y(st,X+1.864,-12.796,1.859,1.58,.047,5138542),y(st,X+1.864,-12.764,.053,1.58,.052,F)}y(2,X+.484,-9.21,23.374,.943,.164,16245938)}for(let Y=0;Y<10;Y++)y(2+(Y-4.5)*2.572,6.823,-9.21,.213,13.646,.24,F)}Z(),_=!1,G(-1.1,-10.75,12.64,4,13087645),G(-16,-13.5,18,5,12894383);for(let T of[-1,1]){let F=T<0?25.85:24.5;for(;F<59;){let A=10+e()*5;G(T*(F+A*.5),3+e()*2,A,2+Math.floor(e()*4),n([13482151,13946554,12685175,14538185,11184545])),F+=A+.38+e()}}function z(T,F,A){u(T,F,A===1?0:s);let V=11251629;v(0,3.5,0,.128,7,V),v(0,.62,0,.185,1.24,2187937),v(0,.12,0,.31,.24,3233673),v(0,1.16,0,.19,.093,15263714);let Q=6.16,Y=0;for(let X=1;X<=9;X++){let N=X/9,st=6.16+1.05*(2*N-N*N),J=1.77*N;v(0,(Q+st)/2,(Y+J)/2,.09,Math.hypot(st-Q,J-Y)+.015,V,Math.atan2(J-Y,st-Q)),Q=st,Y=J}M(l,0,Q,Y,.46,.2,.99,11844278),M(l,0,Q-.08,Y+.06,.38,.1,.8,16775124),U(0,0,.92,.92)}for(let T=-3;T<=3;T++)_=T===0,z(-6.15+T*24,7.91,1),_=Math.abs(T)<2,z(-2+T*24,26.54,-1);function L(T,F,A){u(T,F),U(.1,-.15,4.8,3.1),y(0,.003,0,1.22,.01,1.16,7431506),v(0,A*.29,0,.23,A*.58,6640196),v(0,.49,0,.235,.98,13946048);for(let V=0;V<7;V++){let Q=V*2.4,Y=Math.sin(Q),X=Math.cos(Q);M(o,Y*.39,A*.54,X*.39,.104,A*.38,.104,6903621,.56,Q);let N=A*(.68+e()*.2);for(let st=0;st<(F>25?4:10);st++){let J=.42+e()*.83,rt=(e()-.46)*1.8;M(l,Y*1.06+e()*1.34-.67,N+rt,X*1.03+e()*1.34-.67,J*1.6,J,J*1.5,rt>.2?n([8230729,7573572,9019728]):n([4482113,5665601,4811580]),e(),e(),e())}}}for(let T of[-54,-42,-31,-21,-12,15.2,24,37,48])_=Math.abs(T)<16,L(T,7.56,5+e()*2);_=!0,L(15.68,-9.96,6.1),L(19.48,-10.33,6.95),L(13.42,-15.47,6.45);for(let T of[-50,-35,-23,-12,-5,20,27,39,50])L(T,27.56,5.5+e()*2);for(let T of[36,47,59,73])for(let F of[-4,20])L(F,T,6+e()*2);_=!1;function q(T,F,A,V){u(T,F,A),U(0,0,2.3,.83);for(let Q of[-.57,.57])M(h,Q,.234,0,.46,.46,.55,2961455),v(Q,.234,0,.28,.13,9672076,s/2),v(Q,.234,0,.126,.15,4408644,s/2);y(-.06,.276,0,.97,.11,.39,3158322),M(l,-.362,.51,0,.9,.48,.53,V),M(l,-.36,.726,0,.83,.165,.53,3157288),M(l,.422,.583,0,.25,.72,.48,V,0,0,.23),v(.47,.594,0,.05,.8,8684668,0,.26),v(.35,.996,0,.052,.66,2499882,s/2),M(l,.41,.985,0,.29,.2,.38,V),v(.55,1,0,.141,.046,16772305,0,s/2),y(-.795,.55,0,.05,.094,.208,11746350);for(let Q of[-1,1])v(.346,1.1,.26*Q,.014,.23,3487029,.32*Q),M(l,.346,1.22,.3*Q,.085,.104,.164,3487544)}q(-7.4,6.49,-.56,4612958),q(13.93,5.83,2.5,8862259),q(14.33,4.73,2.5,3685695),q(-8.7,29.73,.78,6519441),q(18.43,29.81,1.23,13747118),u(),_=!0;for(let T=0;T<46;T++){let F=T*2*s/46;M(l,Math.sin(F)*93,-6,14+Math.cos(F)*93,41,30+e()*29,38,n([7836551,7968397,7966339]),0,F)}for(let{geo:T,mat:F,parts:A,foreground:V}of p.values()){let Q;if(V){let Y=F.clone();Y.color.copy(A[0][1]),Q=new Jt(Be(A.map(([X])=>T.clone().applyMatrix4(X))),Y)}else Q=new fs(T,F,A.length),A.forEach(([Y,X],N)=>{Q.setMatrixAt(N,Y),Q.setColorAt(N,X)});Q.receiveShadow=F!==D,Q.castShadow=F===x,i.add(Q)}return i}function Wc(){let i=new Qt;i.name="\u4E8C\u81F3\u4E94\u5C42 \xB7 \u6CBF\u8857\u7ACB\u9762";let t=new Map,e=new Map,n=217,s=()=>(n=n*16807%2147483647)/2147483647,r=(L,q={})=>new ge({color:L,roughness:.76,...q});function o(L,q,T){if(typeof document>"u")return null;let F=document.createElement("canvas");F.width=L,F.height=q,T(F.getContext("2d"),L,q);let A=new Ee(F);return A.colorSpace=ee,A.anisotropy=8,A}let a=(L,q,T)=>{let F=Math.max(3,Math.round(q/.48)),A=Math.max(4,Math.round(T/.185)),V=L+" "+F+" "+A;if(!e.has(V)){let Q=o(F*44,A*18,(Y,X,N)=>{Y.fillStyle="#cfcac1",Y.fillRect(0,0,X,N);for(let st=0;st<X;st+=44)for(let J=0;J<N;J+=18){let rt=248+Math.floor(s()*8);Y.fillStyle="rgb("+rt+","+rt+","+(rt-1)+")",Y.fillRect(st+.47,J+.5,43.06,17.02)}});e.set(V,r(L,{map:Q}))}return e.get(V)},c=0,l=new se().toNonIndexed(),h=(L,q,T,F,A,V,Q,Y=0,X=l)=>{let N=X.clone().scale(F,A,V);Y&&N.rotateX(Y),N.translate(L,q,T),c&&N.rotateY(c),t.has(Q)||t.set(Q,[]),t.get(Q).push(N)},f=16184555,d=16111506,p=r(f),_=r(15789281,{metalness:.18}),x=r(9127735),g=r(12213827),u=r(11095863),M=r(15458767),y=r(14605006),v=r(5067085,{metalness:.28}),U=r(7634043,{metalness:.26}),D=r(10586729,{metalness:.25}),P=r(13742194),B=r(15123592),m=r(3619899),b=r(5653304),C=[["#618897","#365258","#283d41"],["#77919b","#4a6975","#2b4449"],["#567485","#34545f","#233433"]].map((L,q)=>{let T=o(256,320,(F,A,V)=>{let Q=F.createLinearGradient(0,0,A*.32,V);L.forEach((Y,X)=>Q.addColorStop(X/2,Y)),F.fillStyle=Q,F.fillRect(0,0,A,V),F.fillStyle="#ebf1ec20",F.beginPath(),F.moveTo(0,V*.63),F.lineTo(A,V*.14),F.lineTo(A,V*.36),F.lineTo(0,V*.79),F.fill(),F.fillStyle="#1c39332e",F.beginPath(),F.moveTo(0,V);for(let Y=0;Y<=A;Y+=2)F.lineTo(Y,V*(.78+Math.sin(Y/18+q)*.054+s()*.04));if(F.lineTo(A,V),F.fill(),q===1)for(let Y=0;Y<14;Y++)F.fillStyle="rgba(238,219,189,"+(.14+.17*Math.sin(Y*2))+")",F.fillRect(Y*3,0,3,V)});return r(T?16777215:4285815,{map:T,metalness:.09,roughness:.23,emissive:1122601,emissiveIntensity:.27})});function E(L,q,T,F,A,V=!1,Q=!1){h(L,q,T+.009,F+.076,A+.076,.032,m),h(L,q,T+.031,F-.06,A-.06,.021,C[Math.floor(s()*3)]);for(let Y of[-1,1])h(L+Y*(F-.046)/2,q,T+.046,.049,A,.057,_),h(L,q+Y*(A-.043)/2,T+.046,F,.044,.058,_);if(h(L,q,T+.048,.041,A-.042,.053,_),h(L,q-A/2-.031,T+.065,F+.145,.063,.157,y),Q&&h(L,q+A*.236,T+.047,F-.019,.039,.05,_),V){let Y=Math.round(F/.129);for(let X=1;X<Y;X++)h(L-.5*F+F*X/Y,q,T+.096,.014,A,.024,D);for(let X of[-1,0,1])h(L,q+X*A*.428,T+.097,F,.019,.023,D)}}let G=(L,q,T,F,A,V,Q)=>h(L,q,T-V/2,F,A,V,a(Q,F,A)),Z=l.clone();for(let[L,q]of Object.entries(l.attributes)){let T=q.itemSize,F=new Float32Array((q.count-6)*T);F.set(q.array.slice(0,18*T)),F.set(q.array.slice(24*T),18*T),Z.setAttribute(L,new _e(F,T))}h(0,7.245,-.339,12.56,8.53,9.78,M,0,Z),G(-5.455,5.835,5.25,1.69,5.71,.727,f),G(5.105,5.835,5.25,2.39,5.71,.727,f),G(-.35,5.835,4.849,8.52,5.71,.322,d),G(0,10.1,5.25,12.6,2.82,.731,f),h(-.35,4.3,4.87,8.5,2.63,.08,a(16311999,8.5,2.63)),h(-.35,2.974,5.048,8.6,.118,.477,p),h(-.35,8.681,5.042,8.52,.055,.462,y),E(-2.37,4.32,4.91,2.18,1.42,!1,!0),E(1.24,4.32,4.91,2.18,1.42,!1,!0);for(let L of[4.36,7.28])E(-5.415,L,5.25,.986,1.466,L<5,!0),E(5.015,L,5.25,1.32,1.506,L<5,!0);E(-3.72,7.41,4.85,1.11,1.09,!0),E(-1.09,7.25,4.85,1.238,1.443),E(2.054,7.25,4.85,1.302,1.443),E(3.115,7.622,4.85,.493,.738,!0);for(let[L,q,T]of[[-5.39,.95,1.274],[-3.03,.88,1.022],[-1.034,1.31,1.361],[2.015,1.31,1.361],[5.011,1.36,1.361]])E(L,10.215,5.25,q,T,!1,L<-2);h(0,11.554,0,12.778,.094,10.655,y),h(0,11.648,0,12.923,.121,10.745,p);for(let L of[-1,1]){c=L*Math.PI/2,G(.34,7.24,6.3,9.78,8.52,.06,15722971);for(let q of[4.355,7.243,10.164])E(-L*1.329,q,6.3,1.213,1.362,!1,!0),E(L*3.042,q,6.3,1.269,1.331,!1,!0);h(4.654,7.222,6.35,.104,8.5,.09,y);for(let q=0;q<8;q++)h(4.654,3.482+q*1.021,6.379,.145,.039,.09,v)}c=Math.PI,G(0,7.245,5.246,12.6,8.53,.084,15722971);for(let L of[4.349,7.247,10.161])for(let q of[-4.388,.169,4.371])E(q,L,5.246,1.653,1.425,!1,!0);c=0,h(0,13.004,-.372,11.868,2.706,9.422,M),G(0,13.004,4.39,11.86,2.688,.103,16775144);for(let[L,q,T]of[[-4.528,1.176,!0],[-1.021,1.012,!1],[1.878,1.123,!1],[4.75,1.233,!0]])E(L,12.879,4.39,q,1.265,T);for(let L of[-1,1]){c=L*Math.PI/2;for(let q of[-1.796,1.912])E(q,12.896,5.944,1.237,1.209,!1,!0)}c=Math.PI;for(let L of[-3.987,-.137,3.839])E(L,12.894,5.086,1.29,1.291);c=0,h(0,11.831,4.97,12.85,.095,1.263,x,.319),h(0,11.613,5.571,12.91,.117,.104,b);let z=new Me(.5,.5,1,8).rotateX(Math.PI/2).toNonIndexed();for(let L=-50;L<=50;L++)h(L*.127,11.909,4.973,.087,.088,1.3,L%4?g:u,.319,z);for(let L of[4.512,4.92,5.331])h(0,11.896-(L-4.973)*.334,L,12.806,.054,.03,u);h(0,14.394,-.358,12.197,.119,9.713,p),h(0,15.135,-.934,11.741,1.38,7.69,P),h(-2.783,15.135,3.372,6.175,1.38,.922,P),h(4.763,15.135,3.372,2.214,1.38,.922,P),h(1.98,15.142,2.937,3.363,1.36,.059,m),h(1.98,14.754,3.747,3.363,.604,.15,P),h(1.98,15.035,3.775,3.363,.075,.069,v);for(let L of[.31,1.976,3.652])h(L,15.504,3.725,.084,1.04,.083,v);h(0,15.904,-.483,11.22,.194,8.14,v);for(let L of[0,Math.PI/2,Math.PI,-Math.PI/2]){c=L;let q=L===0||L===Math.PI,T=q?11.716:8.574,F=q?4.316-.473*Math.cos(L):5.882,A=q?0:.473*Math.sin(L);for(let V=-Math.floor(T/.302);V<=Math.floor(T/.302);V++){let Q=A+V*.151;L===0&&Q>.31&&Q<3.65?h(Q,14.75,F,.034,.59,.033,B):h(Q,15.134,F,.034,1.343,.033,B)}for(let V of[14.507,15.733])h(A,V,F+.022,T,.067,.06,D)}c=0,h(0,16.102,-.184,13.114,.168,10.968,v),h(0,16.198,-.184,13.169,.06,11,U);for(let L=-40;L<=40;L++)h(L*.161,16.243,-.184,.039,.04,11.01,U);for(let L=-6;L<=6;L++)h(L*1.006,15.966,4.385,.08,.123,1.757,v);for(let[L,q]of t){let T=new Jt(Be(q,!1),L);T.castShadow=T.receiveShadow=!0,i.add(T)}return i}function Xc(){let i=new Qt,t=new Map;i.name="\u4E8C\u81F3\u4E94\u5C42 \xB7 \u7070\u74E6\u6696\u6A90";let e=314,n=()=>(e=e*16807%2147483647)/2147483647;function s(A,V,Q=512,Y=512){let X=null;if(V&&typeof document<"u"){let N=document.createElement("canvas");N.width=Q,N.height=Y,V(N.getContext("2d"),Q,Y),X=new Ee(N),X.colorSpace=ee,X.anisotropy=8}return new ge({map:X,color:X?16777215:A,roughness:.79})}let r=s(14798772),o=s(11640197),a=s(3154717),c=s(6831141),l=s(5122842),h=s(8868404),f=s(7496536),d=s(3618872),p=s(5328976),_=s(6907233),x=new me({color:16772534}),g=new me({color:15311437});function u(A,V){return s(15325632,(Q,Y,X)=>{let N=Q.createLinearGradient(0,0,0,X);N.addColorStop(0,"#8c7155"),N.addColorStop(.055,A?"#eeb77d":"#ddcaaf"),N.addColorStop(.28,"#eddfce"),N.addColorStop(.86,"#efdfcb"),N.addColorStop(1,A?"#eac097":"#d9cab7"),Q.fillStyle=N,Q.fillRect(0,0,Y,X);for(let st=0;st<25e3;st++)Q.fillStyle=n()<.5?"#99644a0d":"#fff9e615",Q.fillRect(n()*Y,n()*X,n()*5,n()*5);for(let st of V){Q.save(),Q.translate(st*Y,X),Q.scale(1,2.6);let J=Q.createRadialGradient(0,0,0,0,0,.14*Y);J.addColorStop(0,"#fffeda"),J.addColorStop(.41,"#ffc161b0"),J.addColorStop(1,"#ffa04500"),Q.fillStyle=J,Q.fillRect(-.15*Y,-.15*Y,.3*Y,.15*Y),Q.restore()}},1024,384)}let M=u(!1,[]),y=u(!0,[.06,.329,.671,.94]),v=u(!1,[.03,.197,.398,.602,.803,.97]),U=[0,1,2].map(A=>s(A===0?12751968:5792360,(V,Q,Y)=>{let X=V.createLinearGradient(0,0,Q*.12,Y);X.addColorStop(0,"#241a13"),X.addColorStop(.28,["#916445","#887967","#596371"][A]),X.addColorStop(.81,["#fabe72","#c6a079","#98a5ad"][A]),X.addColorStop(1,"#453128"),V.fillStyle=X,V.fillRect(0,0,Q,Y);for(let N=0;N<35;N++)V.fillStyle=n()<.5?"#fff9e11a":"#16161a22",V.fillRect(n()*Q,0,n()*7,Y);V.fillStyle="#1c211f80";for(let N=0;N<50;N++)V.fillRect(N*5,Y*(.72+n()*.16+.08*Math.sin(N*.17)),6,Y*.4)},240,300)),D=0,P=0,B=new se().toNonIndexed(),m=new Me(.5,.5,1,7).rotateX(Math.PI/2).toNonIndexed();function b(A,V){D&&A.rotateY(D),P&&A.translate(0,0,P),t.has(V)||t.set(V,[]),t.get(V).push(A)}function C(A,V,Q,Y,X,N,st,J=0,rt=B,ut=0){let at=rt.clone().scale(Y,X,N);J&&at.rotateX(J),ut&&at.rotateZ(ut),b(at.translate(A,V,Q),st)}let E=B.clone();for(let[A,V]of Object.entries(B.attributes)){let Q=new Float32Array((V.count-6)*V.itemSize);Q.set(V.array.slice(0,18*V.itemSize)),Q.set(V.array.slice(24*V.itemSize),18*V.itemSize),E.setAttribute(A,new _e(Q,V.itemSize))}function G(A,V,Q,Y,X,N){C(A,V,Q+.015,Y+.116,X+.125,.076,f),C(A,V,Q+.061,Y+.035,X+.04,.041,a),C(A,V,Q+.086,Y-.087,X-.093,.02,N);for(let st of[-1,1])C(A+st*(Y-.045)/2,V,Q+.106,.056,X,.069,l),C(A,V+st*(X-.044)/2,Q+.106,Y,.054,.069,l);C(A,V,Q+.116,.067,X,.063,l),C(A,V+X*.246,Q+.11,Y,.06,.066,c);for(let st=-5;st<=5;st++)st&&C(A+st*Y/12,V,Q+.105,.017,X-.072,.026,a);for(let st of[-.39,-.329,.16,.371])C(A,V+X*st,Q+.118,Y-.047,.021,.032,a);C(A,V-X/2-.061,Q+.082,Y+.15,.069,.168,o)}function Z(A,V,Q,Y){C(A,V,Q+.045,Y,1.116,.097,f),C(A,V,Q+.103,Y-.069,1.046,.04,r);for(let X of[-1,1]){let N=A+X*Y*.238,st=[[.82,.81],[-.83,.81],[-.83,-.79],[.81,-.79],[.81,.46],[-.43,.46],[-.43,-.41],[.42,-.41],[.42,.13],[-.04,.13],[-.04,-.09]];for(let J=1;J<st.length;J++){let[rt,ut]=st[J-1],[at,W]=st[J];C(N+(rt+at)*X*Y*.117,V+(ut+W)*.252,Q+.137,Math.abs(rt-at)*Y*.234+.036,Math.abs(ut-W)*.504+.036,.045,f)}}}function z(A,V,Q){for(let Y=0;Y<3;Y++)C(A,V+Y*.086,Q+Y*.059,.115+Y*.105,.094,.164+Y*.116,Y===1?h:l)}C(0,7.24,-.37,12.6,8.52,9.76,r,0,E);for(let A of[-1,1]){C(A*5.238,5.825,4.85,2.124,5.69,.8,r);let V=A*5.059;C(V,7.42,5.26,1.39,7.94,.052,f);for(let Q of[4.355,7.2,10.045])G(V,Q,5.286,1.256,1.639,U[Q>9?2:1]);for(let Q of[5.778,8.623])Z(V,Q,5.286,1.39)}C(0,10.085,4.85,12.6,2.83,.8,M);for(let A of[-2.58,0,2.58])G(A,10.045,5.25,1.226,1.55,U[2]);for(let A of[4.4075,7.252]){C(0,A,4.63,8.357,2.855,.31,A<5?y:M);for(let V of[-2.741,0,2.741])G(V,A+.051,4.785,1.26,1.492,U[A<5?0:1]);C(0,A+1.27,5.08,8.394,.18,.41,l);for(let V of[-4.006,-1.371,1.371,4.006])z(V,A+1.01,5.072)}C(0,8.663,5.241,8.552,.148,.249,o),C(0,8.569,5.295,8.454,.06,.114,f),C(0,5.863,5.031,8.367,.41,.562,r),C(0,5.645,5.306,8.345,.055,.116,x),C(0,6.077,5.051,8.37,.054,.586,f);let L=new ei(.5),q=[s(4871466),s(7241788),s(3953454)];for(let A=0;A<118;A++){let V=(n()-.5)*8.154;C(V,6.16+n()*.117,4.94+n()*.228,.335,.18+n()*.248,.243,q[A%3],n(),L)}for(let A of[-1.371,1.371]){C(A,5.75,5.338,.166,5.538,.18,c),C(A-.037,5.75,5.432,.024,5.538,.012,h);for(let V=-8;V<=8;V++)if(Math.abs(V)>1){let Q=.953-Math.abs(V)*.044;C(A+V*.071,6.11+Q*.5,5.224,.024,Q,.03,l)}C(A,6.39,5.234,1.19,.034,.034,c),z(A,8.268,5.206)}for(let A of[-1,1]){D=A*Math.PI/2;for(let V of[-2.83,1.452]){for(let Q of[4.355,7.2,10.045])G(V*A,Q,6.3,1.168,1.622,U[2]);Z(V*A,5.778,6.3,1.337),Z(V*A,8.623,6.3,1.337)}}D=Math.PI;for(let A of[4.355,7.2,10.045])for(let V of[-4.32,-1.44,1.44,4.32])G(V,A,5.25,1.462,1.537,U[1]);D=0,C(0,13.013,-.34,12.6,2.954,9.502,v);for(let A of[-5.059,-2.58,0,2.58,5.059])G(A,13.118,4.411,1.37,1.514,U[2]);for(let A of[-1,1]){D=A*Math.PI/2;for(let V of[-1.92,2.32])G(V*A,13.118,6.3,1.267,1.49,U[2])}D=Math.PI;for(let A of[-4.31,-1.4,1.4,4.31])G(A,13.118,5.091,1.37,1.514,U[1]);function T(A,V,Q,Y,X,N){P=N;for(let st=0;st<4;st++){D=st*Math.PI/2;let J=st%2?Q:V,rt=st%2?V:Q,ut=Math.ceil(J*2/.192),at=2*J/ut,W=H=>.357*Math.pow(Math.max(0,1-(J-Math.abs(H))/1.28),3),I=[];for(let H=0;H<ut;H++){let k=H*at-J,j=k+at,it=k+at*.5,_t=A+W(k),ct=A+W(j),pt=(_t+ct)*.5,Ht=Math.atan2(ct-_t,at),Kt=Math.hypot(at,ct-_t)+.012,O=(It,vt,Ct,Pt)=>C(it,pt+It,rt+vt,Kt,Ct,.125,Pt,0,B,Ht);O(-.185,-.044,.339,c),O(-.184,.036,.113,g),O(-.19,.063,.051,x),O(-.326,-.032,.065,a);let w=k*(J-X)/J,nt=j*(J-X)/J;I.push(k,_t,rt,j,ct,rt,nt,A+Y,rt-X,k,_t,rt,nt,A+Y,rt-X,w,A+Y,rt-X);let ht=(w+nt)*.5,mt=new K(it-ht,pt-A-Y,X),ft=m.clone().scale(.103,.097,mt.length()+.085);ft.applyQuaternion(new nn().setFromUnitVectors(new K(0,0,1),mt.normalize())),b(ft.translate((it+ht)/2,(pt+A+Y)/2+.035,rt-X/2),H%3?p:_),C(it,pt+.016,rt+.025,.118,.102,.085,_,.18,m)}let S=new Pe;S.setAttribute("position",new ce(I,3)),S.setAttribute("uv",new ce(new Float32Array(I.length/3*2),2)),S.computeVertexNormals(),b(S,d),C(0,A-.213,rt-.494,2*J-.24,.142,.89,l);for(let H=-2;H<=2;H++)z(H*(J-.94)*.49,A-.574,rt-.743);for(let H of[-1,1])for(let k=0;k<6;k++){let j=k/6;C(H*(J-.48+.62*j),A+.147+.531*j*j,rt-.035,.22,.102,.129,d,0,B,H*Math.atan(1.65*j))}}D=0,C(0,A+Y-.084,0,2*(V-X)+.055,.187,2*(Q-X)+.046,p),P=0}let F=6.554;T(11.676,F,5.804,.41,1.43,0),T(14.704,F,5.354,1.234,5.354,-.34),C(0,15.959,-.34,2.64,.155,.201,d);for(let[A,V]of t){let Q=new Jt(Be(V,!1),A);Q.castShadow=Q.receiveShadow=!A.isMeshBasicMaterial,i.add(Q)}return i}function qc(i){let t=new Qt,e=new Qt,n=new Qt,s=Wc(),r=Xc();e.add(s),n.add(r),t.add(e,n);function o(x,g,u,M,y,v,U,D,P){let B=new ge({color:D,roughness:.85,map:P||null}),m=new Jt(new se(y,v,U),B);m.position.set(g,u,M),m.castShadow=m.receiveShadow=!0,x.add(m)}function a(x,g,u){let M=document.createElement("canvas");M.width=x,M.height=g;let y=M.getContext("2d");u(y,x,g);let v=new Ee(M);return v.colorSpace=ee,v.anisotropy=4,v}let c=a(1600,500,(x,g,u)=>{x.fillStyle="#6a2527",x.fillRect(0,0,g,u),x.strokeStyle="#dda26a",x.lineWidth=10,x.strokeRect(14,14,g-28,u-28),x.font="bold 265px STKaiti, KaiTi, serif",x.textAlign="center",x.shadowBlur=10,x.shadowColor="#280e14",x.shadowOffsetY=13,x.shadowOffsetX=9,x.fillStyle="#ee525a",Array.from("\u539F\u6709\u65C5\u9986").forEach((M,y)=>x.fillText(M,245+366*y,335))});o(e,-.36,4.33,5.35,8.54,2.67,.1,16777215,c);let l=a(1600,500,(x,g,u)=>{x.fillStyle="#412117",x.fillRect(0,0,g,u),x.strokeStyle="#e0b17b",x.lineWidth=5,x.strokeRect(15,15,g-30,u-30),x.strokeRect(25,25,g-50,u-50),x.textAlign="center",x.font="bold 268px STKaiti,KaiTi,serif",x.shadowColor="#280f02",x.shadowBlur=9,x.shadowOffsetY=10,x.shadowOffsetX=6,x.fillStyle="#ffd48a",Array.from("\u6C40\u6816\u6C11\u5BBF").forEach((M,y)=>x.fillText(M,248+y*368,337))});o(n,0,2.514,5.32,5.45,.54,.17,4728345),o(n,0,2.501,5.46,1.87,.466,.08,16777215,l);let h=6829598;for(let x of[-1,1]){for(let g of[1.02,2.48]){let u=x*g;o(n,u,1.24,5.42,.17,2.43,.19,h),o(n,u,.142,5.42,.245,.284,.263,10787984),o(n,u,2.304,5.427,.37,.14,.25,4596506),o(n,u,2.407,5.43,.514,.106,.285,h)}for(let g=0;g<8;g++)o(n,x*(1.19+.16*g),1.29,5.285,.037,1.95,.05,5253402);for(let g of[.42,1.985,2.186])o(n,x*1.755,g,5.275,1.48,.048,.07,5780252);o(n,x*1.755,2.205,5.34,1.12,.023,.041,16762236)}let f=[],d=[];for(let x=-19;x<=19;x++){let g=x*.15,u=.235*Math.pow(x/19,8),M=new se(.165,.061,.826).rotateX(.363);f.push(M.translate(g,2.977+u,5.536));let y=new Me(.047,.058,.84,9).rotateX(1.934);d.push(y.translate(g,3.017+u,5.539)),f.push(new se(.17,.103,.071).translate(g,2.808+u,5.898))}for(let[x,g]of[[f,4670793],[d,7894132]]){let u=new Jt(Be(x),new ge({color:g}));u.castShadow=u.receiveShadow=!0,n.add(u)}let p=a(2016,464,(x,g,u)=>{function M(v,U,D,P,B){x.fillStyle=B,x.fillRect(v,U,D,P)}function y(v,U,D,P){M(v,U,D,P,"#78827f");for(let B=0;B<2;B++)M(v+6+B*D/2,U+6,D/2-10,P-14,"#22302f");M(v+D/2+9,U+P*.5,8,95,"#b3b1a1"),M(v+D/2-16,U+P*.5,8,95,"#b3b1a1")}M(0,0,g,u,"#9f6c58"),M(0,0,570,u,"#a47372"),M(570,0,870,u,"#675348"),M(1440,0,576,u,"#b35f45"),y(9,100,263,360),y(288,95,258,285),M(564,86,355,380,"#1b110d");for(let v=0;v<13;v++)M(575+v*11,439-v*20,176,14,"#8a8580");y(941,72,447,392),M(1040,23,109,28,"#9b2820"),M(936,75,452,66,"#211b18"),x.font="38px STKaiti,serif",x.textAlign="center",x.fillStyle="#e5c99b",x.fillText("\u6B22 \u8FCE \u5149 \u4E34",1162,126),M(1440,0,576,97,"#881f17"),x.font="bold 54px Songti SC,serif",x.fillStyle="#f8efce",x.fillText("\u77F3\u78E8\u80A0\u7C89",1725,67),M(1462,99,531,365,"#aaa597");for(let v=99;v<464;v+=9)M(1462,v,531,3,"#83827b");M(0,0,570,93,"#9e2824"),x.fillStyle="#ffcb61",x.fillText("\u5BA2\u5BB6\u5C0F\u5403",275,75),M(32,18,488,4,"#dca776")});o(e,0,1.451,5.362,12.6,2.9,.138,16777215,p),o(n,0,2.766,5.549,5.47,.141,.665,4925725);let _=a(1220,288,(x,g,u)=>{x.fillStyle="#b7aea0",x.fillRect(0,0,g,u);for(let M=0;M<u;M+=36)for(let y=-32+M%72/36*32;y<g;y+=64)x.fillStyle=["#d2cabf","#d8d3c9","#d6cec4","#d1ccc5"][(M/36+Math.floor((y+40)/64))%4],x.fillRect(y,M,63,35)});return o(t,0,-.129,6.79,13.88,.25,3.13,16777215,_),o(t,0,-.126,8.39,13.88,.25,.164,11050896),o(t,0,-.218,9.21,13.88,.086,1.5,7960180),{shell:t,selectOld(x){e.visible=x,n.visible=i.visible=!x},cast(x){r.traverse(g=>{g.isMesh&&(g.castShadow=x)})}}}function Yc(){let i=new Qt,t=new Qt;t.visible=!1,i.name="\u5BA2\u623F\u5C42",t.name="\u5BA2\u623F\u5C42\u4E0A\u90E8";let e="#f5efdf",n="#be8754",s="#825537",r="#4b3a2d",o="#fffdf5",a="#e8dfce",c=new Map;function l(I,S){return new ge({color:I,roughness:.8,...S})}let h=l("#fff5d6",{emissive:"#ffcc79",emissiveIntensity:.84}),f=l("#e6f0f1",{emissive:"#e8f5f5",emissiveIntensity:.56}),d=l("#cf9b5f",{metalness:.46,roughness:.32}),p=l("#c1beb3",{metalness:.34,roughness:.32}),_=l("#a8caca",{transparent:!0,opacity:.23,depthWrite:!1,roughness:.12}),x=l("#fffdfa",{roughness:.28}),g=[["#788980","#b9b597","#cbb682"],["#bd7652","#cf9673","#bdb385"],["#78948e","#b5c7bb","#c89a60"]];function u(I,S=0){if(typeof document>"u")return null;let H=document.createElement("canvas");H.width=768,H.height=384;let k=H.getContext("2d"),j=113+S*3329,it=()=>(j=Math.imul(j,1664525)+1013904223>>>0,j/4294967296);if(I==="glow"){k.scale(2,1);let ct=k.createRadialGradient(192,192,0,192,192,192);ct.addColorStop(0,"#fff"),ct.addColorStop(.54,"#ffffff53"),ct.addColorStop(1,"#ffffff00"),k.fillStyle=ct,k.fillRect(0,0,384,384)}else if(I==="oak"||I==="grain"){if(k.fillStyle=I==="oak"?"#dfc098":"#fffdf6",k.fillRect(0,0,768,384),I==="oak")for(let ct=0;ct<18;ct++){let pt=ct*384/18;k.fillStyle="rgba(107,56,24,"+it()*.12+")",k.fillRect(0,pt,768,384/18),k.fillStyle="#85644755",k.fillRect(0,pt,768,1.1);for(let Ht=it()*250;Ht<768;Ht+=250+it()*180)k.fillRect(Ht,pt,1.3,21)}for(let ct=0;ct<2500;ct++){let pt=it()*768,Ht=it()*384;k.fillStyle=it()<.5?"#79462312":"#fff0c923",k.fillRect(pt,Ht,it()*123,it()*1.22)}}else{k.fillStyle="#f8efd9",k.fillRect(0,0,768,384),k.fillStyle="#be6c44",k.beginPath(),k.arc(496-S*61,116,44,0,Math.PI*2),k.fill();for(let ct=0;ct<4;ct++){k.fillStyle=["#ded8bd","#bfc4ae","#94a59a","#556d65"][ct],k.beginPath(),k.moveTo(0,384);for(let pt=0;pt<770;pt+=2)k.lineTo(pt,168+ct*53+Math.sin(pt/67+ct*3+S)*45+Math.cos(pt/20)*9+it()*6);k.lineTo(768,384),k.fill()}}let _t=new Ee(H);return _t.colorSpace=ee,_t.anisotropy=4,_t}let M=l("#ffffff",{map:u("oak")}),y=g.map((I,S)=>l("#ffffff",{map:u("ink",S)})),v=u("glow"),U=u("grain");c.set(n,l(n,{map:U})),c.set(s,l(s,{map:U}));let D=new me({color:"#ffbd6a",map:v,transparent:!0,opacity:.34,blending:vs,depthWrite:!1}),P=new me({color:"#38281d",map:v,transparent:!0,opacity:.47,depthWrite:!1}),B=new Qt,m=new Qt,b=B;function C(I,S,H,k,j){typeof j=="string"&&(c.has(j)||c.set(j,l(j)),j=c.get(j));let it=new Jt(I,j);return it.position.set(S,H,k),b.add(it),it}function E(I,S,H,k,j,it,_t,ct=0){return C(ct?new Wi(k,j,it,2,ct):new se(k,j,it),I,S,H,_t)}function G(I,S,H,k,j,it,_t){return C(new Me(k,j,it,20),I,S,H,_t)}function Z(I,S,H,k,j,it,_t){let ct=C(new rn(1,14,9),I,S,H,_t);return ct.scale.set(k*.5,j*.5,it*.5),ct}function z(I,S,H,k){C(new Ae(H*1.51,k*1.51),I,.009,S,P).rotation.x=-Math.PI/2}function L(I){let S=b;b=m,I(),b=S}function q(I,S,H,k,j=1.88,it=e){E(I,j/2,S,H,j,k,it),E(I,j+.008,S,H+.006,.016,k+.006,"#dfcfb3"),E(I,.042,S,H+.025,.088,k+.025,n),L(()=>E(I,(2.82+j)/2,S,H,2.82-j,k,it))}function T(I,S,H,k=.9){G(I,S+.15*k,H,.14*k,.1*k,.29*k,"#b48362"),G(I,S+.295*k,H,.126*k,.125*k,.008*k,"#4f4934");for(let j=0;j<12;j++){let it=j*2.4,_t=.2+.1*Math.cos(j*2.42),ct=Z(I+_t*k*.56*Math.cos(it),S+k*(.43+j*.012),H+_t*k*.56*Math.sin(it),.105*k,(.4+.13*Math.cos(j*3))*k,.047*k,["#577157","#849357","#485f45"][j%3]);ct.rotation.order="YXZ",ct.rotation.y=Math.PI/2-it,ct.rotation.x=.18+_t*2.4}}function F(I,S,H){G(I,S+.015,H,.09,.1,.03,d),G(I,S+.145,H,.012,.012,.27,d),G(I,S+.298,H,.108,.15,.195,h),G(I,S+.398,H,.04,.04,.009,d)}function A(I,S,H){z(.855,I,2.19,S+.19),E(.868,.155,I,2.08,.29,S+.085,s,.035),E(.862,.334,I,2.05,.19,S,o,.066),E(.822,.48,I,2.04,.205,S+.062,o,.088),E(1.135,.57,I,.265,.101,S+.056,"#f1ece2",.044),E(.22,.585,I,.482,.045,S+.064,H[0],.018);for(let k of[.008,.031,.406,.43])E(k,.61,I,.008,.005,S+.04,H[2]);for(let k of[-1,1]){E(.22,.511,I+k*(S/2+.034),.48,.157,.019,H[0],.008);let j=S>1.6?.41:0;k<0&&j===0||(E(1.6,.724,I+j*k,.49,.216,.756,"#fbf8f0",.101).rotation.z=.36,E(1.27,.671,I+k*j*.84,.345,.195,.606,"#fffdf9",.091).rotation.z=.18,E(1.09,.744,I+k*j*.73,.145,.306,.44,H[1],.058).rotation.z=-.21)}}function V(){E(-1.32,.012,1.08,1.405,.022,2.04,"#c4b5a4");for(let I=0;I<4;I++)E(-1.319,.025,.11+I*.5,1.394,.002,.006,"#a89f94");E(-1.985,.919,1.057,.109,1.832,1.976,"#b6ad9e");for(let I=0;I<3;I++)for(let S=0;S<3;S++)E(-1.921,.316+I*.607,.403+S*.655,.019,.602,.65,(I+S)%2?"#e5daca":"#e9dfd0");L(()=>E(-1.973,2.329,1.057,.119,.986,1.976,"#e9dfd0")),q(-1.345,2.085,1.49,.096,1.48,"#dfd2be"),q(-.637,1.59,.08,.925,1.49,"#d7c8af");for(let I of[.095,1.124])E(-.636,.872,I,.081,1.745,.049,s);E(-.633,1.759,.59,.08,.057,1.06,s),E(-.64,.875,1.248,.024,1.712,.76,_),L(()=>E(-.637,2.301,.6,.085,1.02,1.07,e)),z(-1.47,.313,.94,.48),E(-1.46,.54,.315,.941,.45,.449,n,.02),E(-1.46,.794,.315,.995,.064,.501,"#f5ebdc",.017),E(-1.532,.858,.357,.559,.102,.328,x,.044),E(-1.533,.911,.357,.456,.011,.237,"#d9d8d0",.004),G(-1.533,.921,.357,.023,.023,.007,p),G(-1.539,.919,.174,.018,.018,.21,p),E(-1.539,1.022,.246,.037,.035,.154,p),G(-1.526,1.461,.113,.371,.371,.038,h).rotation.x=Math.PI/2,G(-1.526,1.461,.133,.342,.342,.023,"#b4c6c3").rotation.x=Math.PI/2,G(-1.061,.909,.324,.043,.043,.163,"#87583b"),G(-1.061,1.01,.324,.02,.02,.052,r),E(-1.931,.397,.881,.19,.76,.363,x,.046),Z(-1.706,.24,.881,.474,.429,.35,x),Z(-1.67,.461,.881,.512,.07,.375,"#e4e2da"),Z(-1.67,.489,.881,.512,.053,.375,x);for(let I of[.613,1.165])E(-1.863,1.435,I,.119,.038,.034,d);G(-1.807,1.437,.889,.015,.015,.575,d).rotation.x=Math.PI/2;for(let I of[.77,1.009])E(-1.8,1.25,I,.053,.404,.219,o,.021),E(-1.77,1.106,I,.009,.017,.214,"#cab694");E(-1.552,.042,1.26,.944,.04,.022,p),E(-1.592,.855,1.26,.88,1.62,.019,_),E(-1.149,.852,1.26,.013,1.645,.023,p),G(-1.48,1.175,1.955,.018,.018,1.4,p),E(-1.48,1.873,1.85,.032,.035,.226,p),G(-1.48,1.836,1.734,.114,.114,.028,p),E(-1.48,.849,1.953,.25,.056,.094,p),E(-.859,.712,1.909,.302,.04,.186,s);for(let I of[-.924,-.816])G(I,.814,1.91,.037,.039,.17,I<-.9?"#805538":"#fff4da");E(-1.015,.033,1.849,.128,.015,.128,p)}function Q(){E(0,.31,4.4,4.077,.62,.152,e),E(0,.044,4.4,4.077,.088,.174,n);for(let I of[-1.674,1.674]){q(I,4.404,.714,.15,1.16),E(I,1.261,4.229,.546,1.32,.099,a);for(let S=0;S<7;S++){let H=I+(S-3)*.09,k=S%2?.02:0;G(H,.98,4.202+k,.058,.073,1.88,S%2?"#d3c4aa":"#e6dcc9"),L(()=>G(H,2.254,4.202+k,.056,.058,.67,S%2?"#d3c4aa":"#e6dcc9"))}}for(let I of[-1.308,0,1.308])E(I,.878,4.39,.046,.53,.052,r),L(()=>E(I,1.79,4.39,.046,1.306,.052,r));E(0,.642,4.342,2.73,.04,.23,n),E(0,1.139,4.39,2.66,.036,.045,r),E(0,.892,4.404,2.587,.477,.015,_),L(()=>{E(0,1.56,4.469,2.637,1.824,.032,f),E(0,2.45,4.392,2.685,.064,.068,r),E(0,2.647,4.4,2.72,.333,.155,e),E(0,2.583,4.223,4.049,.091,.126,n),E(0,2.53,4.211,3.862,.023,.052,h)})}function Y(){z(-1.772,3.033,.531,1.35),E(-1.768,.747,3.029,.539,.063,1.436,n,.021);for(let I of[2.383,3.671])E(-1.781,.365,I,.49,.721,.061,s);F(-1.803,.782,3.479),C(new Ae(.79,1.085),-2.012,1.074,3.479,D).rotation.y=Math.PI/2,E(-1.712,.8,3.043,.297,.033,.223,"#948569").rotation.y=.06,E(-1.707,.821,3.043,.28,.014,.209,"#fff5df").rotation.y=.06,E(-1.803,.817,2.586,.37,.061,.257,s,.019);for(let I of[-1.699,-1.858])G(I,.892,2.59,.052,.044,.087,x),G(I,.934,2.59,.042,.041,.008,"#c38c4f");z(-1.216,3.092,.47,.44);for(let I of[-1.38,-1.072])for(let S of[2.91,3.23])G(I,.226,S,.024,.02,.45,s);E(-1.222,.454,3.069,.443,.092,.432,"#a99471",.043);for(let I of[2.898,3.236])E(-1.026,.635,I,.033,.402,.04,s);E(-1,.804,3.073,.067,.126,.453,n,.032),T(-1.616,.024,3.969,.84),E(.61,.366,.334,1.926,.085,.478,n,.028);for(let I of[-.297,1.524])E(I,.17,.332,.051,.334,.43,s);for(let I=0;I<6;I++)E(.702+I*.126,.414,.332,.054,.012,.417,s);E(.57,1.74,.288,1.826,.043,.296,n,.016);for(let I=0;I<4;I++)G(-.152+I*.214,1.574,.213,.041,.041,.174,s).rotation.x=Math.PI/2;E(1.01,.813,.124,.874,.418,.11,n);for(let I=0;I<12;I++)E(.62+I*.071,.814,.193,.019,.4,.039,s);for(let I=0;I<2;I++)E(.048,.463+I*.082,.33,.38,.077,.286,o,.031)}function X(I,S,H){let k=g[S];E(0,-.028,2.248,4.14,.056,4.49,M),q(-.536,0,3.122,.14),q(2.027,0,.097,.14),E(1.501,.93,0,.944,1.86,.055,s),E(1.501,.95,-.036,.756,1.71,.019,n),E(1.501,.95,.035,.756,1.71,.019,n);for(let pt of[1.048,1.958])E(pt,.929,0,.057,1.875,.173,r);for(let pt of[-1,1])E(1.179,1.017,pt*.061,.082,.228,.036,r,.012),E(1.234,.995,pt*.098,.174,.029,.035,d);E(.746,1.4,-.102,.284,.26,.048,s,.017),E(.746,1.4,-.135,.258,.094,.015,Is(String(H),null,!0)).rotation.y=Math.PI,E(-.53,.418,-.085,3.086,.7,.036,"#ddbe95"),E(-.53,.063,-.114,3.036,.014,.014,h);for(let pt of[.775,.101])E(-.53,pt,-.104,3.092,.033,.037,s);for(let pt=0;pt<8;pt++)E(-1.96+pt*.384,.425,-.105,.013,.647,.018,n);E(-.656,1.405,-.095,1.201,.586,.039,s),E(-.656,1.405,-.116,1.151,.536,.012,o),C(new Ae(1.048,.457),-.656,1.405,-.125,y[S]).rotation.y=Math.PI,L(()=>{E(1.506,2.131,0,.961,.554,.056,s),E(1.506,2.602,0,.978,.409,.141,e),E(1.506,2.4,0,.987,.068,.189,r);for(let pt of[1.048,1.958])E(pt,2.113,0,.057,.501,.173,r);for(let pt of[1.12,3.51])G(.05,2.787,pt,.089,.089,.031,h)}),Q(),V();let j=I?2.348:2.577,it=I?3.515:3.07;E(1.938,.588,j,.107,1.175,it,n),E(1.87,.817,j,.059,.567,it-.113,"#c9b799",.026),E(1.914,1.19,j,.145,.029,it+.033,s),E(1.918,1.214,j,.057,.019,it-.045,h);let _t=I?1.851:1.441;E(1.947,1.569,j,.066,.538,_t,s),E(1.909,1.569,j,.014,.49,_t-.039,a);let ct=C(new Ae(_t-.106,.432),1.898,1.569,j,y[S]);ct.rotation.y=-Math.PI/2;for(let pt of[-1,1])for(let Ht=0;Ht<6;Ht++)E(1.962,1.579,j+pt*(it*.499-Ht*.063),.115,.704,.031,n);I?(A(1.463,1.2,k),A(3.233,1.2,k)):A(j,1.8,k);for(let pt of I?[j]:[1.352,3.805])z(1.622,pt,.516,.447),E(1.62,.309,pt,.501,.377,.421,s,.021),E(1.363,.386,pt,.025,.149,.389,n),E(1.36,.225,pt,.027,.144,.39,n),E(1.62,.511,pt,.559,.055,.466,n,.013),F(1.64,.546,pt),C(new Ae(.812,.668),1.809,.861,pt,D).rotation.y=-Math.PI/2,E(1.831,.852,pt,.022,.122,.16,s);Y()}E(0,-.187,0,12.63,.121,10.53,s),E(0,-.091,0,12.6,.089,10.5,"#e5ded1"),L(()=>{E(0,2.853,2.25,12.6,.077,6,o);for(let I of[-4.2,4.2])E(I,2.853,-3,4.2,.077,4.5,o);E(1.185,2.853,-1.77,1.83,.077,2.04,o)}),E(0,-.025,0,12.583,.05,1.506,"#d5c9b7"),E(0,.006,0,12.33,.01,.932,"#af9477");for(let I of[.39,-.39,.426,-.426])E(0,.014,I,12.29,.006,.012,"#69533b");for(let I of[-6.226,6.226]){q(I,0,.145,10.493,1.85);for(let S=-6;S<=6;S++)E(I-Math.sign(I)*.103,1.04,S*.107,.071,1.827,.043,n);G(I-Math.sign(I)*.195,1.278,0,.303,.303,.063,h).rotation.z=Math.PI/2,T(I-Math.sign(I)*.344,0,-Math.sign(I)*.308,1.119)}for(let I of[-2.1,2.1])for(let S of[-3,3])q(I,S,.127,4.493);for(let I of[-4.22,-2.11,0,2.11,4.22])if(L(()=>G(I,2.786,0,.084,.084,.019,h)),!(Math.abs(I)>3.5))for(let S of[-1,1])I===0&&S<0||(E(I,1.433,S*.625,.153,.341,.079,s),G(I,1.441,S*.548,.062,.062,.233,h),C(new Ae(.798,.976),I,1.43,S*.581,D).rotation.y=S===1?Math.PI:0);for(let[I,S,H,k,j]of[[-4.2,1,!0,2,201],[0,1,!1,1,203],[4.2,1,!1,0,205],[-4.2,-1,!1,0,202],[4.2,-1,!0,1,204]]){b=new Qt,B.add(b),b.position.set(I,0,S*.75),b.rotation.y=S>0?0:Math.PI;let it=m.children.length;X(H,k,j);let _t=m.children.splice(it),ct=new Qt;ct.position.copy(b.position),ct.rotation.copy(b.rotation),m.add(ct);for(let pt of _t)ct.add(pt)}b=B,q(-.001,-5.177,4.177,.142,1.28);let N=1.446;q(.27,-2.408,.119,3.316),E(.27,N/2,-4.587,.119,N,1.045,e),E(.27,N+1,-4.585,.084,2,1.026,n),E(.21,N+.976,-4.214,.042,.1,.14,d),q(1.23,-2.787,1.811,.138),E(0,-.025,-2.998,4.113,.05,4.466,"#ded5c3"),m.add(...Ha(2,E,{wood:n,walnut:s,brass:d,led:h,dark:r},y[1])),L(()=>{E(1.2,2.633,-1.799,1.7,.38,1.798,s),E(1.2,2.773,-.548,1.653,.029,.06,h)});let st=Is("2F","\u5BA2 \u623F");E(.239,1.551,-.715,.34,.682,.067,s),E(.239,1.551,-.675,.307,.641,.022,st),E(1.183,N/2,-3.981,1.705,N,2.245,"#ded5c3"),E(1.72,N+.616,-4.008,.602,1.205,1.919,s);for(let I of[.199,.655,1.109]){E(1.628,N+I,-4.008,.641,.037,1.96,n);for(let S of[-3.4,-3.97,-4.55])for(let H=0;H<3;H++)E(1.606,N+I+.065+H*.091,S,.431,.086,.402,H===0?a:o,.028)}let J=-3.94,rt=.33,ut=N/9,at=9*rt;E(-.917,(N-.045)/2,-4.52,2.185,N-.045,1.16,"#cba981"),E(-.917,N-.0225,-4.52,2.186,.045,1.16,n);for(let I=0;I<13;I++)E(-.882+I*.081,.69,J+.02,.036,1.345,.041,n);for(let I of[!1,!0]){let S=I?-.361:-1.475,H=I?1:-1,k=I?J:J+at,j=I?N:0;for(let it=0;it<9;it++){let _t=k+H*(it+.5)*rt,ct=j+(it+1)*ut,pt=I?ut+.012:ct-.033;E(S,ct-.033-pt/2,_t,1.065,pt,rt,"#dfcdad"),E(S,ct-.0165,_t,1.072,.033,rt,n),it%3===0&&E(S,ct-.046,_t-H*rt/2,.942,.012,.01,h);for(let Ht of[-1,1])G(S+Ht*.49,ct+.46,_t,.017,.017,.92,s)}for(let it of[-1,1])E(S+it*.49,j+N/2+ut/2+.92,k+H*at/2,.056,.056,Math.hypot(at,N),s).rotation.x=-H*Math.atan2(N,at)}E(-.918,N+.92+ut/2,J,.168,.056,.056,s),E(-.361,2*N-.066,-.86,1.072,.132,.22,n),E(-.361,N*1.5-.176,J+at/2,1.067,.119,Math.hypot(at,N),e).rotation.x=-Math.atan2(N,at),E(-2.151,.895,-.816,.181,1.79,.212,n),E(-2.151,1.407,-.697,.117,.313,.052,h),L(()=>{E(-.92,5.746,-2.25,2.36,.077,6,o),E(-2.1,4.27,-2.25,.127,2.9,6,e),E(.27,4.27,-2.408,.119,2.9,3.316,e),E(.27,4.579,-4.587,.119,2.266,1.045,e),E(0,4.27,-5.177,4.177,2.9,.142,e),E(-.92,4.27,.75,2.36,2.9,.121,e),E(1.18,4.29,-4,1.84,.077,2.5,o),E(2.1,3.536,-4,.127,1.432,2.5,e),E(1.23,3.536,-2.787,1.811,1.432,.138,e),E(-.953,2.685,-4.99,1.592,.889,.056,s),E(-.953,2.685,-4.95,1.537,.836,.029,y[1]);for(let I=0;I<=9;I++)G(-1.991+I*.122,2*N+.491,-.721,.016,.016,.982,s);E(-1.44,2*N+.982,-.721,1.178,.055,.056,s),E(-.953,4.01,-4.7,1.681,.037,.049,h);for(let I of[-1.475,-.361])E(I,5.69,-2.47,.055,.032,2.733,h)});function W(I,S){let H=new Map;I.updateMatrixWorld(!0),I.traverse(k=>{if(!k.isMesh)return;let j=k.geometry.index?k.geometry.toNonIndexed():k.geometry;j.applyMatrix4(k.matrixWorld),H.has(k.material)||H.set(k.material,[]),H.get(k.material).push(j)});for(let[k,j]of H){let it=Be(j,!1),_t=new Jt(it,k);_t.castShadow=!k.transparent&&k!==h&&I!==m,_t.receiveShadow=!k.transparent,S.add(_t)}}return W(B,i),W(m,t),i.add(t),{group:i,upper:t,views:{landing:{eye:[-1.267,1.502,.12],target:[-1.105,1.562,-2.682]},liftUpper:{eye:[1.036,1.486,-.429],target:[-3.347,1.179,.248]},hall:{eye:[5.366,1.46,-.103],target:[-.695,1.176,.152]},king:{eye:[3.206,1.302,3.166],target:[5.53,1.011,3.704]},twin:{eye:[-5.491,1.367,4.843],target:[-3.223,.934,3.154]},bath:{eye:[3.768,1.22,1.517],target:[2.601,.975,1.716]}},pins:{landing:[-1.133,1.402,-2.62],liftUpper:[1.201,1.47,-1.08],hall:[.489,1.385,.002],king:[5.014,1.53,3.425],twin:[-3.631,1.49,3.084],bath:[2.789,1.581,1.863]}}}var So=K,Ps=An.clamp;function Rm(i,t,e){let n=document.createElement("canvas"),s=n.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"}),r=s?new Gi({canvas:n,context:s,alpha:!0,antialias:!0}):zc(n);i.append(n),r.shadowMap.enabled=!0,r.shadowMap.type=wr,r.shadowMap.autoUpdate=!1;let o=new ye(42,1,.025,160),a=new ti,c=new Di(16772303,2);c.position.set(-5,12,7),c.castShadow=!0,Object.assign(c.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:.2,far:33}),c.shadow.mapSize.set(2048,2048),c.shadow.bias=-32e-5,c.shadow.normalBias=.016;let l=new xs(16775661,14730410,2.12),h=new Di(15791359,.6);h.position.set(2,4,-5);let f=new _s(16768944,3,5.8,1.45),d=new Jt(new Ae(65,65),new ms({color:4666393,opacity:.21}));d.rotation.x=-Math.PI/2,d.position.y=-.265,d.receiveShadow=!0,a.add(d,l,c,h,f);let p={},_,x,g,u,M,y,v,U,D,P,B,m,b,C,E,G=new Jt(new rn(131,48,24),new Ge({side:Se,depthWrite:!1,vertexShader:"varying float alt;void main(){alt=normalize(position).y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float alt;void main(){gl_FragColor=vec4(mix(vec3(0.95,0.945,0.89),vec3(.31,.65,.94),smoothstep(-.08,.48,alt)),1.);}"}));a.add(G);let Z=new us(14608106,30,112),z=new So(0,.55,.3);function L(){let J=!u;if(o.clearViewOffset(),J){let ut=An.degToRad(16.5);o.fov=33;let at=M/y,W=at<.86?.78:y<560?.59:.675,I=M<681&&y>M,S=I?Math.max(.32,(y-450)/y):W,k=((m===0?Math.max(9.5/S,10.25/at):Math.max((7.2*Math.sin(D)+1.45)/W,8.55/at))/Math.tan(ut)+(m===0?4.7:2.1))/P;o.position.setFromSphericalCoords(k,Math.PI/2-D,U).add(z),o.lookAt(z),o.setViewOffset(M,y,0,y*(I?m===0?.006:.045:y<560?.066:.049),M,y)}else o.fov=Ps((u==="far"?M<y?82:52:M/y<.83?83:u==="bath"?76:66)/P,30,105),o.position.copy(B),o.rotation.set(D,U,0,"YXZ"),f.position.copy(o.position),f.position.y=2.22;if(o.updateProjectionMatrix(),r.render(a,o),J){let rt=Object.entries(m===0?{entrance:[0,1.25,5.58],leftShop:[-4.6,1.25,5.58],rightShop:[5.47,1.25,5.58]}:g.pins).map(([ut,at])=>{let W=new So(...at).project(o);return[ut,(W.x+1)*M/2,(1-W.y)*y/2,W.z]});t(rt)}}function q(){C||(C=requestAnimationFrame(()=>{C=0,L()}))}function T(J=!0){let rt=i.clientWidth,ut=i.clientHeight;if(!rt||!ut)return;let at=Math.min(devicePixelRatio||1,2,Math.max(1,Math.sqrt(67e5/(rt*ut))));(M!==rt||y!==ut||v!==at)&&(M=rt,y=ut,v=at,s?r.setDrawingBufferSize(M,y,at):r.setSize(M,y,!1),o.aspect=M/y),J&&L()}function F(J=!0){if(A(),P=1,m===0&&!u)U=.33,D=.17;else if(!u)U=.38,D=.9;else{let{eye:rt,target:ut}=g.views[u];B=new So(...rt);let at=new So(...ut).sub(B).normalize();U=Math.atan2(-at.x,-at.z),D=Math.asin(at.y)}T(J)}function A(){cancelAnimationFrame(b),cancelAnimationFrame(C),C=0,E?.cancel()}function V(J,rt,ut=!0){A();let at=u,W=B?.clone(),I=U,S=D,H=J===0?1:J;if(p[H]||(p[H]=H===1?Vc():Yc()),!x&&H===1){let ct=Gc(),pt=p[1];pt.group.add(ct.group),pt.upper.add(ct.upper),Object.assign(pt.views,ct.views,{far:{eye:[8,3,28],target:[0,6.9,4.8]}}),Object.assign(pt.pins,ct.pins),x=qc(ct.eaves),p[1].group.add(x.shell)}x&&(x.shell.visible=H===1&&(J===0||!!rt),x.selectOld(!1),x.cast(J===0||rt==="entrance"));let k=H===1&&!!rt;k&&!_&&(_=Hc(),a.add(_)),_&&(_.visible=k),G.visible=k,a.fog=k?Z:null,g&&a.remove(g.group),g=p[H],a.add(g.group),m=J,u=rt;let j=J===0||rt==="entrance";z.set(0,j?7.7:.55,j?1:.3);let it=j?32:10;c.position.set(-5,12,7).multiplyScalar(j?2.2:1),Object.assign(c.shadow.camera,{left:-it,right:it,top:it,bottom:-it,far:j?86:33}),c.shadow.camera.updateProjectionMatrix(),g.upper.visible=j||!!rt,d.visible=!rt,f.visible=!!rt&&!j,l.intensity=j?1.76:rt?2.29:1.96,c.intensity=j?1.86:rt?1.55:2.02,r.shadowMap.needsUpdate=!0;let _t=ut&&at&&rt&&["entrance","lobby","desk","tea"].includes(at)&&["entrance","lobby","desk","tea"].includes(rt)&&at!==rt;if(F(!_t),_t){let O=function(w){let nt=Ps((w-Kt)/580,0,1),ht=nt*nt*(3-2*nt);B.lerpVectors(W,ct,ht),U=I+pt*ht,D=S+Ht*ht,L(),nt<1&&(b=requestAnimationFrame(O))},ct=B.clone(),pt=An.euclideanModulo(U-I+Math.PI,Math.PI*2)-Math.PI,Ht=D-S,Kt=performance.now();O(Kt)}else ut&&(E=n.animate?.([{opacity:.82},{opacity:1}],{duration:180,easing:"ease-out"}))}function Q(J){A(),P=Ps(P*J,u?.86:.68,u?1.98:2.5),q()}function Y(J,rt){A(),U+=(u?1:-1)*J/Math.min(M,y)*2.35,D=Ps(D+rt/Math.min(M,y)*(u?1.9:1.5),u?-1.27:m===0?-.04:.23,u?1.27:1.54),q()}let X=new Map,N=()=>{let[J,rt]=X.values();return Math.hypot(J.x-rt.x,J.y-rt.y)};n.addEventListener("pointerdown",J=>{e(),A(),n.setPointerCapture(J.pointerId),X.set(J.pointerId,J)}),n.addEventListener("pointermove",J=>{let rt=X.get(J.pointerId);if(!rt)return;let ut=X.size===2?N():0;X.set(J.pointerId,J),X.size===1?Y(J.x-rt.x,J.y-rt.y):ut&&Q(N()/ut)}),n.addEventListener("lostpointercapture",J=>X.delete(J.pointerId)),n.addEventListener("wheel",J=>{J.preventDefault(),e(),Q(Math.exp(-Ps(J.deltaY,-100,100)*.002))},{passive:!1});function st(J){x.selectOld(J),r.shadowMap.needsUpdate=!0,L()}return{show:V,stop:A,size:T,reset:F,enlarge:Q,rotate:Y,previous:st,walkable:!!s}}var wo={far:[["entrance",48,63,"\u8D70\u5230\u95E8\u53E3"],["leftShop",40.9,63,"\u5DE6\u94FA"],["rightShop",55.4,63,"\u53F3\u94FA"]],entrance:[["lobby",50,61,"\u8D70\u8FDB\u524D\u5385"],["leftShop",32.6,57],["rightShop",68.6,57],["far",3,54,"\u56DE\u8857\u5BF9\u9762"]],leftShop:[["entrance",1,59,"\u56DE\u5230\u95E8\u53E3"]],rightShop:[["entrance",1,59,"\u56DE\u5230\u95E8\u53E3"]],lobby:[["lift",53,56],["stairs",34,59],["desk",62,60],["tea",46.5,55],["entrance",2,58,"\u56DE\u5230\u95E8\u53E3"]],desk:[["lift",16,54],["lobby",80,61,"\u56DE\u5230\u524D\u5385"],["stairs",93,59]],tea:[["lift",80,56,"\u53BB\u7535\u68AF\u95F4"],["lobby",6,58,"\u56DE\u5230\u524D\u5385"]],stairs:[["landing",50,46,"\u4E0A\u4E8C\u697C"],["lobby",3,61,"\u56DE\u5230\u524D\u5385"]],landing:[["hall",54,59,"\u53BB\u8D70\u5ECA"],["stairs",37,59,"\u4E0B\u697C"],["liftUpper",88,55,"\u53BB\u7535\u68AF\u53E3"]],lift:[["liftUpper",50,56,"\u4E58\u68AF\u4E0A\u4E8C\u697C"],["tea",32,57],["lobby",96,60,"\u56DE\u5230\u524D\u5385"]],liftUpper:[["hall",50,58,"\u53BB\u5BA2\u623F"],["lift",23,56,"\u4E58\u68AF\u4E0B\u697C"],["landing",72,66,"\u53BB\u697C\u68AF\u53E3"]],hall:[["king",44.7,55],["twin",54.4,55],["liftUpper",6,55,"\u56DE\u7535\u68AF\u53E3"],["landing",30,63,"\u53BB\u697C\u68AF\u53E3"]],king:[["bath",77,54,"\u770B\u72EC\u536B"],["hall",91,58,"\u56DE\u8D70\u5ECA"]],twin:[["bath",18,56,"\u770B\u72EC\u536B"],["hall",3,56,"\u56DE\u8D70\u5ECA"]],bath:[["king",2,59,"\u56DE\u5927\u5E8A\u623F"],["twin",96,59,"\u56DE\u53CC\u5E8A\u623F"]]},bo=An.clamp,To=An.degToRad;function Im(i,t,e,n,s,r){let o=document.createElement("canvas"),a=o.getContext("webgl2",{antialias:!1}),c=a?new Gi({canvas:o,context:a}):Pm(o);i.append(o);let l=new ye(76,1,.01,160),h=new ti,f=new rn(65,128,80).scale(-1,1,1).rotateY(-Math.PI/2),d=new me,p={value:!0};d.onBeforeCompile=X=>{X.uniforms.flatScreen=p,X.vertexShader=`uniform bool flatScreen;
`+X.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      if(flatScreen && mvPosition.z < 0.0){
        gl_Position.xy *= -2.0*mvPosition.z/(length(mvPosition.xz)-mvPosition.z);
      }`)};let _=new Jt(f,d);h.add(_);let x,g,u,M,y,v,U,D,P,B,m,b,C;function E(){if(v=0,!d.map||U||D||i.hidden)return;let X=i.clientWidth,N=i.clientHeight,st=x==="far"?82:x==="entrance"?94:x==="lobby"?89:87;l.aspect=X/N;let J=x==="far"?Math.max(.249*X,Math.min(.49*X,.39*N)):x==="entrance"?Math.max(.3*X,Math.min(.48*X,.43*N)):Math.max(.335*X,X<N?Math.max(.31*N,.635*X):.5*N/Math.tan(To(st/2))),rt=Math.max(.255*X,J*M);l.fov=An.radToDeg(2*Math.atan(.5*N/rt)),l.rotation.set(To(u),To(-g),0,"YXZ"),l.updateProjectionMatrix(),c.render(h,l);let ut=y.map(([at,W])=>{let I=W.clone().applyMatrix4(l.matrixWorldInverse);if(I.z>=0)return[at,-10,-10,2];let S=2*rt/(Math.hypot(I.x,I.z)-I.z);return[at,X*.5+I.x*S,N*.5-I.y*S,0]});e(ut,g)}function G(){if(U||i.hidden)return;let X=i.clientWidth,N=i.clientHeight;if(!X||!N)return;let st=Math.min(devicePixelRatio||1,2,Math.max(1,Math.sqrt(67e5/(X*N))));(m!==X||b!==N||C!==st)&&(m=X,b=N,C=st,a?c.setDrawingBufferSize(X,N,st):(c.setPixelRatio(st),c.setSize(X,N))),cancelAnimationFrame(v),E()}function Z(){v||(v=requestAnimationFrame(E))}function z(X,N){g-=X*105/i.clientWidth/M,u=bo(u+N*84/i.clientHeight/M,-85,85),Z()}function L(X){M=bo(M*X,.82,2.3),Z()}function q(){g={far:-6,entrance:0,king:-20,twin:5}[x]??0,u={far:1,stairs:8,entrance:0,king:-16,twin:-14,bath:-11}[x]??-4,M=1,G()}function T(){D&&D.removeAttribute("src"),D=null,B?.cancel(),cancelAnimationFrame(v),v=0,i.classList.remove("loading"),V.clear()}function F(X,N,st){N!==d.map&&(P!==N&&P?.dispose(),P=d.map,d.map||(d.needsUpdate=!0),d.map=N),x=X,y=wo[X].map(([J,rt,ut])=>{let at=(rt/50-1)*Math.PI,W=(.5-ut/100)*Math.PI;return[J,new K(Math.sin(at)*Math.cos(W),Math.sin(W),-Math.cos(at)*Math.cos(W))]}),i.classList.remove("loading"),q(),st&&!U&&(B=o.animate?.([{opacity:.82},{opacity:1}],{duration:170,easing:"ease-out"})),r?.(X,!0)}async function A(X,N){if(T(),X===x)return F(X,d.map,!1);if(P?.name===X)return F(X,P,N);let st="p"+X[0].toUpperCase()+X.slice(1),J=D=new Image;J.fetchPriority="high",i.classList.add("loading");try{let ut=t[st]||await t.load(st);if(D!==J||i.hidden)return;J.src=ut,await J.decode()}catch{if(D!==J||i.hidden)return;D=null,i.classList.remove("loading"),r?r(X,!1):document.getElementById("gallery").click();return}if(D!==J||i.hidden)return;D=null;let rt=new Ce(J);rt.name=X,rt.colorSpace=ee,rt.wrapS=Bn,rt.anisotropy=4,rt.needsUpdate=!0,F(X,rt,N)}let V=new Map,Q=()=>{let[X,N]=V.values();return Math.hypot(X.x-N.x,X.y-N.y)};o.onpointerdown=X=>{n(),o.setPointerCapture(X.pointerId),V.set(X.pointerId,X)},o.onpointermove=X=>{let N=V.get(X.pointerId);if(!N)return;let st=V.size===2?Q():0;V.set(X.pointerId,X),V.size===1?z(X.x-N.x,X.y-N.y):st&&L(Q()/st)},o.onlostpointercapture=X=>V.delete(X.pointerId),o.addEventListener("wheel",X=>{X.preventDefault(),n(),L(Math.exp(-bo(X.deltaY,-120,120)*.002))},{passive:!1});async function Y(){if(!a)throw new Error("\u9700\u8981 WebGL 2");let X=await navigator.xr.requestSession("immersive-vr");c.xr.enabled=!0,c.xr.setReferenceSpaceType("local"),await c.xr.setSession(X),U=X,p.value=!1,l.rotation.set(0,0,0),c.setAnimationLoop(()=>c.render(h,l)),X.addEventListener("select",N=>s(N.inputSource.handedness==="left"?-1:1)),X.addEventListener("end",()=>{U=null,p.value=!0,c.setAnimationLoop(null),c.xr.enabled=!1,l.position.set(0,0,0),q()},{once:!0})}return{show:A,size:G,rotate:z,enlarge:L,reset:q,headset:Y,stop:T}}function Pm(i){let t=i.getContext("2d",{alpha:!1}),e=document.createElement("canvas"),n=e.getContext("2d",{willReadFrequently:!0}),s,r,o,a=1;function c(h,f){let d=Math.min(a,1350/h,1060/f);i.width=Math.round(h*d),i.height=Math.round(f*d),o=t.createImageData(i.width,i.height)}function l(h,f){f.updateMatrixWorld();let d=h.children[0].material.map.image;s!==d&&(s=d,e.width=s.width,e.height=s.height,n.drawImage(s,0,0),r=n.getImageData(0,0,s.width,s.height).data);let p=i.width,_=i.height,x=e.width,g=e.height,u=o.data,M=f.rotation.x,y=Math.sin(M),v=Math.cos(M),U=x*(.5-f.rotation.y/(Math.PI*2)),D=.5*_/Math.tan(To(f.fov*.5)),P=0;for(let B=0;B<_;B++){let m=_*.5-B-.5,b=.5-p*.5,C=D-.25*b*b/D,E=m*v+C*y,G=C*v-m*y,Z=U+Math.atan2(b,G)*x/(2*Math.PI),z=(.5-Math.atan2(E,Math.sqrt(b*b+G*G))/Math.PI)*g;for(let L=0;L<p;L+=4){b+=4,C=D-.25*b*b/D,E=m*v+C*y,G=C*v-m*y;let q=U+Math.atan2(b,G)*x/(2*Math.PI),T=(.5-Math.atan2(E,Math.sqrt(b*b+G*G))/Math.PI)*g,F=q-Z;Math.abs(F)>x*.5&&(F-=Math.sign(F)*x);for(let A=0;A<4&&L+A<p;A++){let V=Z+A*.25*F,Q=bo(z+A*.25*(T-z),0,g-1.001),Y=Math.floor(V),X=Q|0,N=V-Y,st=Q-X,J=(Y%x+x)%x,rt=(X*x+J)*4,ut=rt+(J===x-1?1-x:1)*4;for(let at=0;at<3;at++){let W=r[rt+at]*(1-N)+r[ut+at]*N,I=r[rt+x*4+at]*(1-N)+r[ut+x*4+at]*N;u[P++]=W+(I-W)*st}u[P++]=255}Z=q,z=T}}t.putImageData(o,0,0)}return{render:l,setSize:c,setPixelRatio:h=>a=h}}var Lm=[{id:"far",title:"\u73AF\u897F\u8DEF\u8857\u666F",short:"\u8857\u5BF9\u9762",floor:0,focus:49,line:"\u5DE6\u90BB\u7EA2\u697C\uFF0C\u53F3\u4FA7\u901A\u5F80\u9F99\u5C71\u4E2D\u5B66\u3002\u4E24\u94FA\u4E4B\u95F4\u662F\u6B63\u95E8\u3002",points:[["entrance",47.3,73,"\u8D70\u5230\u95E8\u53E3"],["leftShop",36.2,73,"\u5DE6\u94FA"],["rightShop",59.3,73,"\u53F3\u94FA"]],notes:[["\u53EA\u6539\u4E2D\u95F4\u8FD9\u4E00\u680B","\u7C73\u767D\u5899\u914D\u6DF1\u6728\u683C\u7A97\u3002\u4E24\u6839\u6728\u67F1\u7A7F\u8FC7\u4E8C\u3001\u4E09\u5C42\u7684\u51F9\u9762\uFF0C\u82B1\u69FD\u4E0B\u85CF\u4E00\u6761\u6696\u5149\u3002\u4E24\u4FA7\u7A97\u95F4\u7528\u56DE\u7EB9\u6536\u8FB9\u3002"],["\u5148\u8BA4\u6E05\u5B66\u6821\u5165\u53E3","\u9762\u5411\u6C11\u5BBF\uFF0C\u5DE6\u8FB9\u662F\u7A84\u7EA2\u697C\uFF0C\u53F3\u8FB9\u662F\u6709\u9EC4\u8272\u7F51\u683C\u7684\u6821\u95E8\u901A\u9053\u3002\u9F99\u5C71\u4E2D\u5B66\u6821\u95E8\u9000\u5728\u901A\u9053\u91CC\u9762\u3002\u4F4F\u5BA2\u4ECE\u6B63\u4E2D\u6728\u533E\u4E0B\u8FDB\u95E8\u3002"],["\u5728\u8857\u4E0A\u8BA4\u95E8","\u4E34\u8857\u706F\u5149\u96C6\u4E2D\u5728\u5C0F\u74E6\u6A90\u3001\u6728\u533E\u548C\u5165\u53E3\u5185\u4FA7\u3002\u76F8\u90BB\u7EA2\u697C\u3001\u901A\u9053\u548C\u7EFF\u5316\u5C9B\u90FD\u5728\u6539\u9020\u8303\u56F4\u5916\u3002\u70B9\u300C\u95E8\u9762\u7279\u5199\u300D\u53EF\u4EE5\u770B\u8FD1\u666F\u3002"]]},{id:"lobby",title:"\u5165\u6237\u524D\u5385",short:"\u5165\u6237\u524D\u5385",floor:1,focus:50,line:"\u5DE6\u8FB9\u4E0A\u697C\uFF0C\u53F3\u8FB9\u529E\u7406\u5165\u4F4F\uFF0C\u5F80\u91CC\u662F\u7535\u68AF\u548C\u8336\u5EA7\u3002",points:[["stairs",19,47],["tea",41,53],["lift",54,48],["desk",75,58],["entrance",50,74,"\u56DE\u5230\u95E8\u53E3"]],notes:[["\u8FDB\u95E8\u4E00\u773C\u770B\u660E\u767D","\u6CBF\u7528\u7167\u7247\u4E2D\u9760\u5DE6\u7684\u697C\u68AF\uFF0C\u53F3\u8FB9\u8BBE\u524D\u53F0\u3002\u4E24\u8005\u4E4B\u95F4\u7559\u51FA\u76F4\u884C\u7A7A\u95F4\uFF0C\u8BA9\u62C9\u7740\u7BB1\u5B50\u7684\u5BA2\u4EBA\u76F4\u63A5\u8D70\u5230\u7535\u68AF\u3002"],["\u628A\u94B1\u82B1\u5728\u5E38\u7528\u7684\u5730\u65B9","\u5730\u9762\u91C7\u7528\u8010\u78E8\u3001\u9632\u6ED1\u7684\u6D45\u8272\u7816\uFF0C\u6728\u683C\u6805\u7528\u5728\u6276\u624B\u8FB9\u548C\u63A5\u5F85\u53F0\uFF0C\u5165\u53E3\u7559\u4E00\u5F20\u6362\u978B\u7B49\u5019\u7684\u957F\u51F3\u3002"],["\u7535\u68AF\u53EA\u662F\u9884\u7559","\u56FE\u4E2D\u7535\u68AF\u5728\u540E\u65B9\u3002\u4E95\u9053\u3001\u57FA\u5751\u3001\u51C0\u9AD8\u548C\u697C\u677F\u627F\u91CD\u90FD\u8FD8\u9700\u8981\u73B0\u573A\u6838\u5B9E\uFF0C\u4E0D\u80FD\u6309\u56FE\u76F4\u63A5\u5F00\u5DE5\u3002"]]},{id:"king",title:"\u539F\u6728\u5927\u5E8A\u623F",short:"\u5927\u5E8A\u623F",floor:2,focus:61,line:"\u85E4\u7F16\u5E8A\u5934\u914D\u4E00\u5E45\u5C71\u6C34\uFF0C\u7A97\u8FB9\u7ED9\u5199\u5B57\u3001\u559D\u8336\u7559\u4E00\u5F20\u5C0F\u684C\u3002",points:[["bath",76,56,"\u770B\u72EC\u536B"],["hall",28,53,"\u56DE\u8D70\u5ECA"]],notes:[["\u4E00\u5F20\u5BBD\u5E8A","\u6837\u677F\u95F4\u6682\u6309\u4E00\u5F20 1.8 \u7C73\u5E8A\u6446\u653E\u3002\u5148\u786E\u8BA4\u4E24\u4FA7\u4E0B\u5E8A\u3001\u5F00\u95E8\u548C\u62C9\u7BB1\u5B50\u7684\u7A7A\u95F4\uFF0C\u518D\u5B9A\u5E8A\u5BBD\u3002"],["\u4E34\u8857\u5148\u89E3\u51B3\u7761\u7720","\u7A97\u8FB9\u8BBE\u53CC\u5C42\u7A97\u5E18\uFF0C\u591C\u91CC\u5B9E\u6D4B\u8F66\u6D41\u58F0\u540E\u518D\u9009\u5BC6\u5C01\u7A97\u548C\u73BB\u7483\u3002\u7A97\u5916\u666F\u8272\u4E3A\u8BBE\u8BA1\u60F3\u8C61\u3002"],["\u505A\u4E00\u95F4\u518D\u94FA\u5F00","\u5E8A\u5934\u6536\u597D\u5F00\u5173\u3001\u63D2\u5EA7\u548C\u9605\u8BFB\u706F\uFF0C\u767D\u8272\u5E8A\u54C1\u7EDF\u4E00\u89C4\u683C\u3002\u5148\u8BD5\u4F4F\u4E00\u665A\uFF0C\u518D\u590D\u5236\u5230\u5176\u4ED6\u623F\u95F4\u3002"]]},{id:"twin",title:"\u539F\u6728\u53CC\u5E8A\u623F",short:"\u53CC\u5E8A\u623F",floor:2,focus:49,line:"\u4E24\u5F20\u5E8A\u5171\u7528\u4E2D\u95F4\u7684\u5C0F\u67DC\uFF0C\u5404\u6709\u4E00\u76CF\u80FD\u5355\u72EC\u5F00\u5173\u7684\u706F\u3002",points:[["hall",25,51,"\u56DE\u8D70\u5ECA"],["bath",74,52,"\u770B\u72EC\u536B"]],notes:[["\u9002\u5408\u7ED3\u4F34\u4F4F","\u7528\u4E24\u5F20 1.2 \u7C73\u5E8A\u505A\u5E03\u7F6E\u793A\u610F\u3002\u5E8A\u95F4\u7559\u51FA\u8D70\u52A8\u548C\u94FA\u5E8A\u7684\u5BBD\u5EA6\uFF0C\u7A7A\u95F4\u592A\u7D27\u5C31\u51CF\u5C11\u4E0D\u5FC5\u8981\u7684\u67DC\u5B50\u3002"],["\u4E24\u4EBA\u5404\u81EA\u65B9\u4FBF","\u5E8A\u5934\u5404\u6709\u9605\u8BFB\u706F\u548C\u5145\u7535\u53E3\uFF0C\u884C\u674E\u5C3D\u91CF\u6536\u5728\u9760\u95E8\u4E00\u4FA7\uFF0C\u907F\u514D\u534A\u591C\u8981\u4ECE\u7BB1\u5B50\u4E4B\u95F4\u7A7F\u884C\u3002"],["\u4E24\u79CD\u623F\u578B\u5171\u7528\u6750\u6599","\u6CBF\u7528\u5927\u5E8A\u623F\u7684\u6728\u8272\u3001\u7A97\u5E18\u548C\u706F\u5177\uFF0C\u5907\u4EF6\u548C\u6E05\u6D01\u6D41\u7A0B\u66F4\u7EDF\u4E00\u3002\u53CC\u5E8A\u623F\u5B9E\u9645\u6570\u91CF\u6309\u623F\u95F4\u51C0\u5BBD\u518D\u5B9A\u3002"]]},{id:"bath",title:"\u72EC\u7ACB\u536B\u6D74",short:"\u72EC\u7ACB\u536B\u6D74",floor:2,focus:50,line:"\u5C3D\u91CF\u6CBF\u7528\u539F\u6765\u7684\u7BA1\u7EBF\uFF0C\u7528\u73BB\u7483\u9694\u65AD\u628A\u6DCB\u6D74\u6C34\u7559\u5728\u91CC\u9762\u3002",points:[["king",24,49,"\u56DE\u5927\u5E8A\u623F"],["twin",77,51,"\u56DE\u53CC\u5E8A\u623F"]],notes:[["\u5148\u68C0\u67E5\u539F\u6765\u7684\u72EC\u536B","\u539F\u65C5\u9986\u6BCF\u95F4\u90FD\u6709\u536B\u751F\u95F4\u3002\u4F18\u5148\u68C0\u67E5\u6F0F\u6C34\u3001\u5730\u6F0F\u53CD\u5473\u3001\u6392\u98CE\u548C\u697C\u4E0A\u540C\u65F6\u7528\u6C34\u65F6\u7684\u6C34\u538B\u3002"],["\u6309\u51C0\u5BBD\u51B3\u5B9A\u9694\u65AD","\u6709\u7A7A\u95F4\u65F6\u7528\u900F\u660E\u73BB\u7483\u5206\u51FA\u6DCB\u6D74\u533A\u3002\u7D27\u51D1\u623F\u578B\u9700\u8981\u590D\u6838\u5F00\u95E8\u3001\u8F6C\u8EAB\u548C\u5750\u4FBF\u5668\u5468\u8FB9\u51C0\u8DDD\u3002"],["\u6BCF\u5929\u90FD\u8981\u6E05\u6D01","\u9632\u6ED1\u5730\u7816\u3001\u6302\u5899\u6D74\u5BA4\u67DC\u548C\u4FBF\u4E8E\u68C0\u4FEE\u7684\u4E94\u91D1\u4F18\u5148\u3002\u955C\u524D\u548C\u6DCB\u6D74\u533A\u5404\u81EA\u8865\u5149\uFF0C\u907F\u514D\u8FC7\u6697\u3002"]]},{id:"entrance",title:"\u6CBF\u8857\u5165\u53E3",short:"\u6CBF\u8857\u5165\u53E3",floor:1,focus:50,line:"\u6728\u533E\u4E0B\u662F\u524D\u5385\u3002\u73BB\u7483\u95E8\u91CC\u9762\uFF0C\u5DE6\u8FB9\u4E0A\u697C\uFF0C\u53F3\u8FB9\u529E\u7406\u5165\u4F4F\u3002",points:[["lobby",50,62,"\u8D70\u8FDB\u524D\u5385"],["leftShop",10,57],["rightShop",90,57],["far",50,85,"\u56DE\u8857\u5BF9\u9762"]],notes:[["\u7AD9\u5728\u74E6\u6A90\u4E0B","\u7528\u77F3\u67F1\u811A\u3001\u6728\u683C\u6247\u548C\u4E00\u5757\u5C0F\u6728\u533E\u6846\u4F4F\u73BB\u7483\u95E8\u3002\u5927\u5802\u91CC\u7559\u4E00\u76CF\u6696\u706F\uFF0C\u5929\u9ED1\u540E\u4ECE\u8857\u5BF9\u9762\u4E5F\u80FD\u8BA4\u51FA\u5165\u53E3\u3002"],["\u5DE6\u53F3\u4E24\u94FA\u72EC\u7ACB","\u5DE6\u4FA7\u5C0F\u5403\uFF0C\u53F3\u4FA7\u624B\u4FE1\uFF0C\u4E24\u5BB6\u5E97\u5404\u81EA\u671D\u8857\u5F00\u95E8\u3002\u4EBA\u884C\u9053\u548C\u6821\u95E8\u901A\u9053\u90FD\u7559\u7ED9\u884C\u4EBA\u548C\u8F66\u8F86\u901A\u884C\u3002"],["\u5F00\u5DE5\u524D\u8981\u5B9E\u6D4B","\u6838\u5BF9\u53F0\u9636\u3001\u884C\u674E\u7BB1\u8FC7\u95E8\u3001\u96E8\u6C34\u5012\u704C\u548C\u758F\u6563\u51C0\u5BBD\u3002\u6A90\u53E3\u7684\u6311\u51FA\u5C3A\u5BF8\u53CA\u56FA\u5B9A\u65B9\u5F0F\u5F85\u6838\u3002"]]},{id:"leftShop",title:"\u5DE6\u4FA7\u5C0F\u5403\u94FA",short:"\u5DE6\u4FA7\u5C0F\u5403",floor:1,focus:52,line:"\u84B8\u67DC\u9760\u95E8\uFF0C\u6728\u684C\u9760\u5899\u3002\u65E9\u9910\u5BA2\u4EBA\u548C\u4F4F\u5BA2\u5206\u5F00\u8FDB\u51FA\u3002",points:[["entrance",49,65,"\u56DE\u5230\u95E8\u53E3"],["far",67,49,"\u53BB\u8857\u5BF9\u9762"]],notes:[["\u5DE6\u624B\u7684\u8001\u94FA\u9762","\u6309\u95E8\u9762\u7167\u7247\u4FDD\u7559\u72EC\u7ACB\u5F00\u95F4\u3002\u300C\u5BA2\u5BB6\u5C0F\u5403\u300D\u662F\u6682\u7528\u5E97\u540D\uFF0C\u684C\u6905\u3001\u84B8\u67DC\u548C\u5E97\u5185\u4EBA\u7269\u5747\u4E3A\u6A21\u62DF\u3002"],["\u72EC\u7ACB\u7ECF\u8425","\u5E97\u94FA\u548C\u524D\u5385\u4E0D\u6253\u901A\uFF0C\u65E9\u70B9\u6392\u961F\u3001\u8FDB\u8D27\u548C\u4F4F\u5BA2\u51FA\u5165\u5C3D\u91CF\u5206\u5F00\u3002\u51FA\u79DF\u524D\u6838\u5BF9\u6C34\u7535\u5206\u8868\u3001\u6392\u70DF\u548C\u9694\u97F3\u3002"]]},{id:"rightShop",title:"\u53F3\u4FA7\u624B\u4FE1\u94FA",short:"\u53F3\u4FA7\u624B\u4FE1",floor:1,focus:47,line:"\u9760\u6821\u95E8\u901A\u9053\u7684\u53F3\u94FA\uFF0C\u7528\u77F3\u67DC\u53F0\u548C\u6728\u67B6\u9648\u5217\u5BA2\u5BB6\u624B\u4FE1\u3002",points:[["entrance",49,65,"\u56DE\u5230\u95E8\u53E3"],["far",68,50,"\u53BB\u8857\u5BF9\u9762"]],notes:[["\u53F3\u8FB9\u7684\u6CBF\u8857\u7A97\u53E3","\u6309\u5916\u89C2\u53C2\u8003\u56FE\u8BBE\u60F3\u6210\u300C\u5BA2\u5BB6\u624B\u4FE1\u300D\u3002\u4F4E\u77F3\u67DC\u53F0\u65B9\u4FBF\u4ECE\u8857\u8FB9\u770B\u89C1\u5546\u54C1\uFF0C\u6728\u67B6\u548C\u6696\u706F\u5F80\u91CC\u5EF6\u4F38\u3002"],["\u4E0D\u5360\u6821\u95E8\u901A\u9053","\u9648\u5217\u548C\u6536\u94F6\u90FD\u5728\u5E97\u94FA\u5185\u5B8C\u6210\uFF0C\u51FA\u5165\u53E3\u671D\u8857\u3002\u5E97\u540D\u3001\u5546\u54C1\u548C\u7ECF\u8425\u65B9\u5F0F\u5747\u4E3A\u5C55\u793A\u8BBE\u60F3\uFF0C\u5C1A\u672A\u786E\u5B9A\u79DF\u6237\u3002"]]},{id:"desk",title:"\u63A5\u5F85\u524D\u53F0",short:"\u63A5\u5F85\u524D\u53F0",floor:1,focus:54,line:"\u6728\u683C\u6805\u6536\u5706\u89D2\uFF0C\u53F0\u9762\u4E00\u9AD8\u4E00\u4F4E\uFF0C\u7ED9\u884C\u674E\u7559\u4E2A\u4F4D\u7F6E\u3002",points:[["lobby",55,71,"\u56DE\u5230\u524D\u5385"],["lift",6,46,"\u53BB\u7535\u68AF\u95F4"]],notes:[["\u4E00\u4E2A\u4EBA\u4E5F\u597D\u7167\u770B","\u503C\u73ED\u4F4D\u9762\u5411\u5165\u53E3\uFF0C\u80FD\u770B\u5230\u697C\u68AF\u548C\u7535\u68AF\u65B9\u5411\u3002\u53F0\u4E0B\u7559\u7ED9\u7535\u8111\u4E3B\u673A\u3001\u6253\u5370\u673A\u548C\u6536\u7EB3\u67DC\uFF0C\u80CC\u540E\u9884\u7559\u5E03\u7EBF\u4F4D\u7F6E\u3002"],["\u9AD8\u4F4E\u53F0\u5206\u5F00","\u628A\u653E\u8BC1\u4EF6\u3001\u7B7E\u5B57\u7684\u53F0\u9762\u548C\u4E34\u65F6\u6401\u5305\u7684\u4F4E\u53F0\u5206\u5F00\uFF0C\u5165\u53E3\u901A\u9053\u91CC\u4E0D\u7528\u518D\u6446\u884C\u674E\u67B6\u3002"],["\u53D6\u6750\u6709\u8F7B\u91CD","\u8010\u64E6\u6D17\u7684\u6D45\u8272\u77F3\u6750\u505A\u53F0\u9762\uFF0C\u5BB9\u6613\u78D5\u78B0\u7684\u8F6C\u89D2\u505A\u5706\u89D2\u3002\u4E24\u76CF\u7EB8\u611F\u706F\u8D1F\u8D23\u6C1B\u56F4\uFF0C\u5DE5\u4F5C\u7167\u660E\u5355\u72EC\u8BBE\u7F6E\u3002"]]},{id:"tea",title:"\u7A97\u8FB9\u8336\u5EA7",short:"\u7A97\u8FB9\u8336\u5EA7",floor:1,focus:52,line:"\u5728\u524D\u5385\u6DF1\u5904\u7559\u4E00\u5F20\u8336\u684C\uFF0C\u7B49\u4EBA\u3001\u6B47\u811A\uFF0C\u4E5F\u80FD\u804A\u804A\u957F\u6C40\u3002",points:[["lobby",28,51,"\u56DE\u5230\u524D\u5385"],["lift",79,52,"\u53BB\u7535\u68AF\u95F4"]],notes:[["\u7559\u4E00\u5904\u5B89\u9759\u89D2\u843D","\u5728\u697C\u68AF\u540E\u4FA7\u8BBE\u56DB\u4EBA\u5C0F\u684C\uFF0C\u5BA2\u4EBA\u7B49\u5165\u4F4F\u6216\u7B49\u540C\u4F34\u90FD\u80FD\u5750\uFF0C\u524D\u53F0\u4E0D\u5FC5\u540C\u65F6\u517C\u4F5C\u4F11\u606F\u533A\u3002"],["\u5BB9\u6613\u6253\u7406","\u9009\u53EF\u64E6\u6D17\u7684\u5B9E\u6728\u684C\u9762\u548C\u4FBF\u4E8E\u632A\u52A8\u7684\u6905\u5B50\u3002\u8336\u6C34\u81EA\u53D6\uFF0C\u70ED\u6C34\u5668\u548C\u7535\u6E90\u8FDC\u79BB\u884C\u8D70\u8DEF\u7EBF\u3002"],["\u5149\u7EBF\u8981\u73B0\u573A\u786E\u8BA4","\u540E\u7A97\u548C\u7A97\u5916\u7EFF\u610F\u4E3A\u6C1B\u56F4\u8BBE\u60F3\u3002\u73B0\u573A\u5982\u679C\u65E0\u6CD5\u5F00\u7A97\uFF0C\u4FDD\u7559\u8336\u684C\u548C\u58C1\u706F\u5373\u53EF\u3002"]]},{id:"stairs",title:"\u4E00\u697C\u697C\u68AF\u95F4",short:"\u697C\u68AF\u95F4",floor:1,focus:48,line:"\u4ECE\u5DE6\u624B\u8FB9\u7684\u8001\u697C\u68AF\u4E0A\u697C\uFF0C\u6CBF\u6276\u624B\u8D70\u5230\u4E8C\u697C\u3002",points:[["landing",49,36,"\u4E0A\u4E8C\u697C"],["lobby",49,76,"\u56DE\u5230\u524D\u5385"]],notes:[["\u6CBF\u7528\u539F\u6709\u697C\u68AF","\u4FDD\u7559\u9760\u5DE6\u4E0A\u697C\u7684\u4F4D\u7F6E\uFF0C\u5C3D\u91CF\u5229\u7528\u539F\u6765\u7684\u77F3\u6750\u3002\u68C0\u67E5\u8E0F\u6B65\u8FB9\u89D2\u548C\u6276\u624B\u662F\u5426\u7262\u56FA\uFF0C\u518D\u51B3\u5B9A\u9700\u8981\u66F4\u6362\u7684\u90E8\u5206\u3002"],["\u665A\u4E0A\u4E0A\u697C\u770B\u811A\u4E0B","\u6276\u624B\u8FDE\u7EED\uFF0C\u8E0F\u6B65\u8FB9\u7F18\u505A\u9632\u6ED1\u548C\u7167\u660E\u3002\u5B9E\u9645\u5761\u5EA6\u3001\u8F6C\u6298\u548C\u697C\u68AF\u4E0A\u65B9\u51C0\u9AD8\u4EE5\u73B0\u573A\u4E3A\u51C6\u3002"]]},{id:"landing",title:"\u4E8C\u697C\u697C\u68AF\u53E3",short:"\u4E8C\u697C\u68AF\u53E3",floor:2,focus:55,line:"\u4E0A\u697C\u5148\u8BA4\u697C\u5C42\uFF0C\u5F80\u8D70\u5ECA\u627E\u623F\u95F4\uFF0C\u4E5F\u53EF\u4EE5\u53BB\u7535\u68AF\u53E3\u3002",points:[["hall",72,53,"\u8FDB\u8D70\u5ECA"],["stairs",34,65,"\u4E0B\u697C"],["liftUpper",54,42,"\u53BB\u7535\u68AF\u53E3"]],notes:[["\u4ECE\u697C\u68AF\u5230\u5BA2\u623F","\u5728\u8F6C\u89D2\u5904\u8BBE\u7F6E\u697C\u5C42\u53F7\u548C\u623F\u53F7\u65B9\u5411\u724C\uFF0C\u6276\u624B\u8FB9\u7559\u51FA\u8F6C\u8EAB\u4F4D\u7F6E\u3002"],["\u5E73\u53F0\u7559\u7A7A","\u8FD9\u91CC\u4E0D\u653E\u82B1\u76C6\u3001\u8FB9\u51E0\u6216\u5E03\u8349\u8F66\u3002\u5B9E\u9645\u51FA\u53E3\u548C\u8D70\u5ECA\u65B9\u5411\u5F85\u73B0\u573A\u6D4B\u91CF\u3002"]]},{id:"lift",title:"\u4E00\u697C\u7535\u68AF\u95F4",short:"\u7535\u68AF\u95F4",floor:1,focus:51,line:"\u8BBE\u60F3\u5728\u524D\u5385\u6DF1\u5904\u52A0\u88C5\u7535\u68AF\uFF0C\u95E8\u6253\u5F00\u5C31\u80FD\u770B\u89C1\u8F7F\u53A2\u3002",points:[["liftUpper",50,55,"\u4E58\u68AF\u4E0A\u4E8C\u697C"],["tea",23,52,"\u53BB\u8336\u5EA7"],["lobby",47,79,"\u56DE\u5230\u524D\u5385"]],notes:[["\u52A0\u68AF\u662F\u5F85\u6838\u5B9E\u7684\u8BBE\u60F3","\u4ECE\u524D\u5385\u6CBF\u7740\u524D\u53F0\u5F80\u91CC\u8D70\u5C31\u80FD\u5230\u7535\u68AF\u3002\u56FE\u4E2D\u6309\u7D27\u51D1\u578B\u7535\u68AF\u5C55\u793A\uFF0C\u5177\u4F53\u5C3A\u5BF8\u548C\u505A\u6CD5\u6CA1\u6709\u786E\u5B9A\u3002"],["\u5148\u786E\u8BA4\u80FD\u4E0D\u80FD\u88C5","\u9700\u8981\u73B0\u573A\u6838\u5BF9\u4E95\u9053\u3001\u57FA\u5751\u3001\u9876\u5C42\u9AD8\u5EA6\u3001\u627F\u91CD\u3001\u758F\u6563\u4E0E\u5BA1\u6279\u6761\u4EF6\uFF0C\u786E\u8BA4\u4F1A\u5360\u7528\u54EA\u4E9B\u623F\u95F4\uFF0C\u518D\u505A\u62A5\u4EF7\u3002"]]},{id:"liftUpper",title:"\u4E8C\u697C\u7535\u68AF\u53E3",short:"\u4E8C\u697C\u7535\u68AF",floor:2,focus:52,line:"\u7535\u68AF\u4E0E\u697C\u68AF\u90FD\u901A\u5411\u8FD9\u5C42\u8D70\u5ECA\uFF0C\u62AC\u5934\u5C31\u80FD\u8BA4\u51FA\u697C\u5C42\u3002",points:[["hall",73,53,"\u53BB\u5BA2\u623F"],["lift",37,51,"\u4E58\u68AF\u4E0B\u697C"],["landing",52,75,"\u53BB\u697C\u68AF\u53E3"]],notes:[["\u4E00\u773C\u627E\u5230\u65B9\u5411","\u5728\u7535\u68AF\u95E8\u8FB9\u663E\u793A\u697C\u5C42\uFF0C\u51FA\u95E8\u80FD\u770B\u6E05\u623F\u53F7\u65B9\u5411\u548C\u697C\u68AF\u4F4D\u7F6E\u3002"],["\u7ED9\u884C\u674E\u7559\u4F4D\u7F6E","\u7535\u68AF\u53E3\u4E0D\u5E03\u7F6E\u88C5\u9970\u67DC\uFF0C\u9884\u7559\u62C9\u7BB1\u8F6C\u5411\u7684\u7A7A\u95F4\u3002\u8BBE\u5907\u566A\u58F0\u53CA\u76F8\u90BB\u5BA2\u623F\u9694\u97F3\u9700\u8981\u5355\u72EC\u8BC4\u4F30\u3002"]]},{id:"hall",title:"\u5BA2\u623F\u8D70\u5ECA",short:"\u5BA2\u623F\u8D70\u5ECA",floor:2,focus:50,line:"\u51FA\u7535\u68AF\u5C31\u80FD\u8BA4\u6E05\u623F\u53F7\uFF0C\u591C\u91CC\u4E5F\u80FD\u770B\u5F97\u6E05\u811A\u4E0B\u3002",points:[["king",42,50],["twin",90,50],["landing",21,55,"\u56DE\u697C\u68AF\u53E3"]],notes:[["\u627E\u623F\u95F4\u7B80\u5355\u4E00\u70B9","\u7535\u68AF\u51FA\u6765\u5148\u770B\u5230\u697C\u5C42\u548C\u623F\u53F7\uFF0C\u623F\u95E8\u8FB9\u7528\u72EC\u7ACB\u5C0F\u706F\u7167\u4EAE\u95E8\u724C\uFF0C\u5149\u7EBF\u4E0D\u76F4\u5C04\u8FDB\u623F\u3002"],["\u8D70\u5ECA\u4E0D\u5806\u7269","\u884C\u674E\u3001\u6E05\u6D01\u8F66\u548C\u5E03\u8349\u67DC\u4E0D\u5E38\u9A7B\u8FC7\u9053\u3002\u5899\u811A\u914D\u8010\u64E6\u8E22\u811A\u7EBF\uFF0C\u843D\u5730\u706F\u5E26\u505A\u4F4E\u4EAE\u591C\u95F4\u5F15\u5BFC\u3002"],["\u51CF\u5C11\u8D70\u5ECA\u566A\u58F0","\u623F\u95E8\u52A0\u7F13\u51B2\u95ED\u95E8\u5668\u548C\u5BC6\u5C01\u6761\u3002\u6D88\u9632\u95E8\u3001\u758F\u6563\u7167\u660E\u4E0E\u901A\u884C\u5BBD\u5EA6\u987B\u53E6\u884C\u6838\u9A8C\u3002"]]}],Eo=Object.fromEntries(Lm.map((i,t)=>[i.id,{...i,index:t}]));var Dm={vr:'<path d="M6 5h12c2.2 0 3 .8 3.4 3.5l.5 6c.2 3-1 4.5-3.2 4.5h-3.1L13 16a1.3 1.3 0 0 0-2 0l-2.6 3H5.3c-2.2 0-3.4-1.5-3.2-4.5l.5-6C3 5.8 3.8 5 6 5Z"/><circle cx="7.5" cy="11.5" r="2.1"/><circle cx="16.5" cy="11.5" r="2.1"/>',compass:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',view:'<path d="M3 5q9 4 18 0v14q-9-4-18 0z"/><circle cx="15.5" cy="10" r="1.3"/><path d="m3 16 5.5-5 5.5 5"/>',box:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/>',ledger:'<path d="M4 20V10M10 20V4M16 20v-7M2 20h20M15 5h6m-6 4h6" />',book:'<path d="M3 4.5Q7 3 12 6q5-3 9-1.5v14Q16.5 17 12 20q-4.5-3-9-1.5zM12 6v14"/>',full:'<path d="M3 9V4q0-1 1-1h5m6 0h5q1 0 1 1v5M3 15v5q0 1 1 1h5m6 0h5q1 0 1-1v-5"/>',exit:'<path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/>',plus:'<path d="M5 12h14m-7-7v14"/>',minus:'<path d="M5 12h14"/>',reset:'<path d="M3 4v6h6M4 9a8.5 8.5 0 1 1 0 7"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11V16M12 8V8.1" stroke-width="2.1"/>',hot:'<path d="M1.5 12s3.9-7 10.5-7 10.5 7 10.5 7-3.9 7-10.5 7S1.5 12 1.5 12Z"/><circle cx="12" cy="12" r="3.2"/>',hide:'<path d="m3 3 18 18M9.4 5.4A11 11 0 0 1 12 5c6.6 0 10.5 7 10.5 7a20 20 0 0 1-3.1 3.8M6 6.6A18 18 0 0 0 1.5 12s3.9 7 10.5 7a12 12 0 0 0 5.5-1.5M9.7 9.7a3.2 3.2 0 0 0 4.6 4.6"/>',play:'<path stroke="none" fill="currentColor" d="M6 4.9a1.6 1.6 0 0 1 2.5-1.4l11.1 7.1a1.6 1.6 0 0 1 0 2.8L8.5 20.5A1.6 1.6 0 0 1 6 19Z"/>',pause:'<rect fill="currentColor" stroke="none" x="5.7" y="4" width="4.5" height="16" rx="1"/><rect fill="currentColor" stroke="none" x="14" y="4" width="4.5" height="16" rx="1"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',arrow:'<path d="M5 19 19 5M6 5h13v13" stroke-width="2"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',layers:'<path d="m12 2 10 5.5L12 13 2 7.5zM2 12l10 5.5L22 12M2 16.5 12 22l10-5.5"/>'},Wa=i=>'<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+Dm[i]+"</svg>";var Um={far:[50,94],entrance:[50,79],leftShop:[16,55],rightShop:[84,55],stairs:[39,52],desk:[62,55,90],lobby:[50,67],tea:[42,16],lift:[60,28]},Nm={landing:[39,32,170],liftUpper:[61,32,-90],hall:[49,50,-90],king:[84,78,90],twin:[18,78,45],bath:[72,62,-90]};function Fm(i,t){let e=i.querySelector("#location"),n=i.querySelector("#map"),s=c=>{n.hidden=!c,e.setAttribute("aria-expanded",String(c)),e.innerHTML=Wa(c?"close":"compass")+(c?"\u6536\u8D77\u4F4D\u7F6E":"\u770B\u4F4D\u7F6E")};e.onclick=()=>s(n.hidden);let r=document.createElement("div");r.id="route",i.append(r);function o(c,l){let h=document.createElement("button");return h.title=Eo[c].title,h.setAttribute("aria-label","\u524D\u5F80"+Eo[c].title),h.onclick=()=>{t(c),innerWidth<=680&&s(!1)},l&&(h.innerHTML=l+Wa("arrow")),h}function a(c){let l=c.floor===2,h=l?Nm:Um;n.innerHTML="<strong>"+(l?"\u4E8C\u697C\u5BA2\u623F\u5C42":"\u4E00\u697C\u4E0E\u6CBF\u8857")+' \xB7 \u4F4D\u7F6E\u793A\u610F</strong><div class="sketch"><svg viewBox="0 0 200 160" fill="#fff1" stroke="#fff9" stroke-width="2">'+(l?'<path d="M2 3H198V156H2Z M2 68H198M2 91H198M65 91V156M132 91V156M65 3V68M132 3V68M100 3V68 M132 112H156V91"/><path d="M68 18h29M68 24h29M68 30h29M68 36h29M68 42h29"/>':'<path d="M2 3H198V124H2Z M2 37H64V124M198 37H136V124M90 38V102H64M136 18H104V47H136"/><path d="M64 48H90M64 55H90M64 62H90M64 69H90M64 76H90M64 83H90M64 90H90M64 97H90"/><path d="M2 140H198" stroke-dasharray="10 6"/>')+"</svg></div>";for(let[f,[d,p,_=0]]of Object.entries(h)){let x=o(f);x.style.left=d+"%",x.style.top=p+"%",x.style.setProperty("--bearing",_+"deg"),x.classList.toggle("here",f===c.id),n.lastChild.append(x)}r.replaceChildren();for(let[f,,,d]of wo[c.id])r.append(o(f,d||Eo[f].short))}return{show:a,turn:c=>n.style.setProperty("--yaw",c+"deg")}}export{Fm as guide,wo as links,Rm as makeModel,Im as panorama};
