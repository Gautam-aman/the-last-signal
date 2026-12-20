var Ha="171";var Ku=0,Yc=1,ju=2;var rs=1,Wa=2,Qn=3,gi=0,Ft=1,ot=2,Xn=0,ar=1,qi=2,Zc=3,Kc=4,Ju=5,ki=100,Qu=101,$u=102,ed=103,td=104,nd=200,id=201,rd=202,sd=203,da=204,fa=205,od=206,ad=207,ld=208,cd=209,hd=210,ud=211,dd=212,fd=213,pd=214,Xa=0,qa=1,Ya=2,lr=3,Za=4,Ka=5,ja=6,Ja=7,jc=0,md=1,gd=2,_i=0,xd=1,vd=2,yd=3,Qa=4,_d=5,Md=6,bd=7,Fc="attached",$a="detached",Jc=300,xr=301,vr=302,el=303,tl=304,fo=306,xi=1e3,Zn=1001,pa=1002,Ht=1003,Sd=1004;var po=1005;var bt=1006,nl=1007;var qn=1008;var Ln=1009,Qc=1010,$c=1011,ss=1012,il=1013,$n=1014,Qt=1015,kt=1016,rl=1017,sl=1018,yr=1020,eh=35902,th=1021,nh=1022,ln=1023,ih=1024,rh=1025,or=1026,cr=1027,ol=1028,al=1029,sh=1030,ll=1031;var cl=1033,mo=33776,go=33777,xo=33778,vo=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,xl=37808,vl=37809,yl=37810,_l=37811,Ml=37812,bl=37813,Sl=37814,wl=37815,Tl=37816,Al=37817,El=37818,Cl=37819,Rl=37820,Il=37821,yo=36492,Pl=36494,Ll=36495,oh=36283,Dl=36284,Ul=36285,Nl=36286;var Us=2300,ma=2301,ua=2302,Bc=2400,Oc=2401,zc=2402;var wd=3200,Td=3201;var ah=0,Ad=1,Mi="",At="srgb",vi="srgb-linear",Ns="linear",ht="srgb";var sr=7680;var kc=519,Ed=512,Cd=513,Rd=514,lh=515,Id=516,Pd=517,Ld=518,Dd=519,ga=35044,_o=35048;var ch="300 es",Kn=2e3,Fs=2001,yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,Is=Math.PI/180,hr=180/Math.PI;function jn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function hh(i,e){return(i%e+e)%e}function Op(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function zp(i,e,t){return i!==e?(t-i)/(e-i):0}function Ps(i,e,t){return(1-t)*i+t*e}function kp(i,e,t,n){return Ps(i,e,1-Math.exp(-t*n))}function Vp(i,e=1){return e-Math.abs(hh(i,e*2)-e)}function Gp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xp(i,e){return i+Math.random()*(e-i)}function qp(i){return i*(.5-Math.random())}function Yp(i){i!==void 0&&(uu=i);let e=uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zp(i){return i*Is}function Kp(i){return i*hr}function jp(i){return(i&i-1)===0&&i!==0}function Jp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $p(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),d=s((e-n)/2),u=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xt={DEG2RAD:Is,RAD2DEG:hr,generateUUID:jn,clamp:Ye,euclideanModulo:hh,mapLinear:Op,inverseLerp:zp,lerp:Ps,damp:kp,pingpong:Vp,smoothstep:Gp,smootherstep:Hp,randInt:Wp,randFloat:Xp,randFloatSpread:qp,seededRandom:Yp,degToRad:Zp,radToDeg:Kp,isPowerOfTwo:jp,ceilPowerOfTwo:Jp,floorPowerOfTwo:Qp,setQuaternionFromProperEuler:$p,normalize:ct,denormalize:Gn},_e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],v=r[0],m=r[3],f=r[6],M=r[1],S=r[4],y=r[7],E=r[2],C=r[5],R=r[8];return s[0]=o*v+a*M+l*E,s[3]=o*m+a*S+l*C,s[6]=o*f+a*y+l*R,s[1]=c*v+h*M+d*E,s[4]=c*m+h*S+d*C,s[7]=c*f+h*y+d*R,s[2]=u*v+p*M+g*E,s[5]=u*m+p*S+g*C,s[8]=u*f+p*y+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,u=a*l-h*s,p=c*s-o*l,g=t*d+n*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(r*c-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=u*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lc.makeScale(e,t)),this}rotate(e){return this.premultiply(lc.makeRotation(-e)),this}translate(e,t){return this.premultiply(lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lc=new He;function uh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=Zr("canvas");return i.style.display="block",i}var du={};function _r(i){i in du||(du[i]=!0,console.warn(i))}function Nd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Fd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var fu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function em(){let i={enabled:!0,workingColorSpace:vi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ht&&(r.r=mi(r.r),r.g=mi(r.g),r.b=mi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ht&&(r.r=Yr(r.r),r.g=Yr(r.g),r.b=Yr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mi?Ns:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vi]:{primaries:e,whitePoint:n,transfer:Ns,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:ht,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var et=em();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ur,xa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ur===void 0&&(Ur=Zr("canvas")),Ur.width=e.width,Ur.height=e.height;let n=Ur.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ur}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=mi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tm=0,Bs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(cc(r[o].image)):s.push(cc(r[o]))}else s=cc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nm=0,_t=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Zn,r=Zn,s=bt,o=qn,a=ln,l=Ln,c=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=jn(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_t.DEFAULT_IMAGE=null;_t.DEFAULT_MAPPING=Jc;_t.DEFAULT_ANISOTROPY=1;var nt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(p+1)/2,E=(f+1)/2,C=(h+u)/4,R=(d+v)/4,b=(g+m)/4;return S>y&&S>E?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=C/n,s=R/n):y>E?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=C/r,s=b/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=R/s,r=b/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-v)/M,this.z=(u-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends yi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new _t(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Bs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Os=class extends _t{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kr=class extends _t{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],u=s[o+0],p=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(d!==v||l!==u||c!==p||h!==g){let m=1-a,f=l*u+c*p+h*g+d*v,M=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let E=Math.sqrt(S),C=Math.atan2(E,f*M);m=Math.sin(m*C)/E,a=Math.sin(a*C)/E}let y=a*M;if(l=l*m+u*y,c=c*m+p*y,h=h*m+g*y,d=d*m+v*y,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[o],u=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-a*p,e[t+2]=c*g+h*p+a*u-l*d,e[t+3]=h*g-a*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),d=a(s/2),u=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=r*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-s*d,this.z=r+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new k,mu=new Hn,Wn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zn):zn.fromBufferAttribute(s,o),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),ko.subVectors(this.max,bs),Nr.subVectors(e.a,bs),Fr.subVectors(e.b,bs),Br.subVectors(e.c,bs),Di.subVectors(Fr,Nr),Ui.subVectors(Br,Fr),tr.subVectors(Nr,Br);let t=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-tr.z,tr.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,tr.z,0,-tr.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-tr.y,tr.x,0];return!uc(t,Nr,Fr,Br,ko)||(t=[1,0,0,0,1,0,0,0,1],!uc(t,Nr,Fr,Br,ko))?!1:(Vo.crossVectors(Di,Ui),t=[Vo.x,Vo.y,Vo.z],uc(t,Nr,Fr,Br,ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},li=[new k,new k,new k,new k,new k,new k,new k,new k],zn=new k,zo=new Wn,Nr=new k,Fr=new k,Br=new k,Di=new k,Ui=new k,tr=new k,bs=new k,ko=new k,Vo=new k,nr=new k;function uc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){nr.fromArray(i,s);let a=r.x*Math.abs(nr.x)+r.y*Math.abs(nr.y)+r.z*Math.abs(nr.z),l=e.dot(nr),c=t.dot(nr),h=n.dot(nr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var im=new Wn,Ss=new k,dc=new k,dn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):im.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ss,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(dc)),this.expandByPoint(Ss.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ci=new k,fc=new k,Go=new k,Ni=new k,pc=new k,Ho=new k,mc=new k,ur=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fc.copy(e).add(t).multiplyScalar(.5),Go.copy(t).sub(e).normalize(),Ni.copy(this.origin).sub(fc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Go),a=Ni.dot(this.direction),l=-Ni.dot(Go),c=Ni.lengthSq(),h=Math.abs(1-o*o),d,u,p,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){let v=1/h;d*=v,u*=v,p=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(fc).addScaledVector(Go,u),p}intersectSphere(e,t){ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),r=ci.dot(ci)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,r,s){pc.subVectors(t,e),Ho.subVectors(n,e),mc.crossVectors(pc,Ho);let o=this.direction.dot(mc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,e);let l=a*this.direction.dot(Ho.crossVectors(Ni,Ho));if(l<0)return null;let c=a*this.direction.dot(pc.cross(Ni));if(c<0||l+c>o)return null;let h=-a*Ni.dot(mc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class i{constructor(e,t,n,r,s,o,a,l,c,h,d,u,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,d,u,p,g,v,m)}set(e,t,n,r,s,o,a,l,c,h,d,u,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Or.setFromMatrixColumn(e,0).length(),s=1/Or.setFromMatrixColumn(e,1).length(),o=1/Or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=o*h,p=o*d,g=a*h,v=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,g=c*h,v=c*d;t[0]=u+v*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,g=c*h,v=c*d;t[0]=u-v*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,p=o*d,g=a*h,v=a*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=v-u*d,t[8]=g*d+p,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-v*d}else if(e.order==="XZY"){let u=o*l,p=o*c,g=a*l,v=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=o*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rm,e,sm)}lookAt(e,t,n){let r=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Fi.crossVectors(n,yn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Fi.crossVectors(n,yn)),Fi.normalize(),Wo.crossVectors(yn,Fi),r[0]=Fi.x,r[4]=Wo.x,r[8]=yn.x,r[1]=Fi.y,r[5]=Wo.y,r[9]=yn.y,r[2]=Fi.z,r[6]=Wo.z,r[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],M=n[3],S=n[7],y=n[11],E=n[15],C=r[0],R=r[4],b=r[8],x=r[12],_=r[1],L=r[5],P=r[9],w=r[13],F=r[2],I=r[6],T=r[10],U=r[14],A=r[3],z=r[7],V=r[11],Y=r[15];return s[0]=o*C+a*_+l*F+c*A,s[4]=o*R+a*L+l*I+c*z,s[8]=o*b+a*P+l*T+c*V,s[12]=o*x+a*w+l*U+c*Y,s[1]=h*C+d*_+u*F+p*A,s[5]=h*R+d*L+u*I+p*z,s[9]=h*b+d*P+u*T+p*V,s[13]=h*x+d*w+u*U+p*Y,s[2]=g*C+v*_+m*F+f*A,s[6]=g*R+v*L+m*I+f*z,s[10]=g*b+v*P+m*T+f*V,s[14]=g*x+v*w+m*U+f*Y,s[3]=M*C+S*_+y*F+E*A,s[7]=M*R+S*L+y*I+E*z,s[11]=M*b+S*P+y*T+E*V,s[15]=M*x+S*w+y*U+E*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+s*l*d-r*c*d-s*a*u+n*c*u+r*a*p-n*l*p)+v*(+t*l*p-t*c*u+s*o*u-r*o*p+r*c*h-s*l*h)+m*(+t*c*d-t*a*p-s*o*d+n*o*p+s*a*h-n*c*h)+f*(-r*a*h-t*l*d+t*a*u+r*o*d-n*o*u+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],M=d*m*c-v*u*c+v*l*p-a*m*p-d*l*f+a*u*f,S=g*u*c-h*m*c-g*l*p+o*m*p+h*l*f-o*u*f,y=h*v*c-g*d*c+g*a*p-o*v*p-h*a*f+o*d*f,E=g*d*l-h*v*l-g*a*u+o*v*u+h*a*m-o*d*m,C=t*M+n*S+r*y+s*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=M*R,e[1]=(v*u*s-d*m*s-v*r*p+n*m*p+d*r*f-n*u*f)*R,e[2]=(a*m*s-v*l*s+v*r*c-n*m*c-a*r*f+n*l*f)*R,e[3]=(d*l*s-a*u*s-d*r*c+n*u*c+a*r*p-n*l*p)*R,e[4]=S*R,e[5]=(h*m*s-g*u*s+g*r*p-t*m*p-h*r*f+t*u*f)*R,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*f-t*l*f)*R,e[7]=(o*u*s-h*l*s+h*r*c-t*u*c-o*r*p+t*l*p)*R,e[8]=y*R,e[9]=(g*d*s-h*v*s-g*n*p+t*v*p+h*n*f-t*d*f)*R,e[10]=(o*v*s-g*a*s+g*n*c-t*v*c-o*n*f+t*a*f)*R,e[11]=(h*a*s-o*d*s-h*n*c+t*d*c+o*n*p-t*a*p)*R,e[12]=E*R,e[13]=(h*v*r-g*d*r+g*n*u-t*v*u-h*n*m+t*d*m)*R,e[14]=(g*a*r-o*v*r-g*n*l+t*v*l+o*n*m-t*a*m)*R,e[15]=(o*d*r-h*a*r+h*n*l-t*d*l-o*n*u+t*a*u)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,u=s*c,p=s*h,g=s*d,v=o*h,m=o*d,f=a*d,M=l*c,S=l*h,y=l*d,E=n.x,C=n.y,R=n.z;return r[0]=(1-(v+f))*E,r[1]=(p+y)*E,r[2]=(g-S)*E,r[3]=0,r[4]=(p-y)*C,r[5]=(1-(u+f))*C,r[6]=(m+M)*C,r[7]=0,r[8]=(g+S)*R,r[9]=(m-M)*R,r[10]=(1-(u+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Or.set(r[0],r[1],r[2]).length(),o=Or.set(r[4],r[5],r[6]).length(),a=Or.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],kn.copy(this);let c=1/s,h=1/o,d=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=d,kn.elements[9]*=d,kn.elements[10]*=d,t.setFromRotationMatrix(kn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Kn){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),d=(t+e)/(t-e),u=(n+r)/(n-r),p,g;if(a===Kn)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Fs)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Kn){let l=this.elements,c=1/(t-e),h=1/(n-r),d=1/(o-s),u=(t+e)*c,p=(n+r)*h,g,v;if(a===Kn)g=(o+s)*d,v=-2*d;else if(a===Fs)g=s*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Or=new k,kn=new Re,rm=new k(0,0,0),sm=new k(1,1,1),Fi=new k,Wo=new k,yn=new k,gu=new Re,xu=new Hn,Mn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xu.setFromEuler(this),this.setFromQuaternion(xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},om=0,vu=new k,zr=new Hn,hi=new Re,Xo=new k,ws=new k,am=new k,lm=new Hn,yu=new k(1,0,0),_u=new k(0,1,0),Mu=new k(0,0,1),bu={type:"added"},cm={type:"removed"},kr={type:"childadded",child:null},gc={type:"childremoved",child:null},xt=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new Mn,n=new Hn,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Re},normalMatrix:{value:new He}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,t){return zr.setFromAxisAngle(e,t),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(yu,e)}rotateY(e){return this.rotateOnAxis(_u,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return vu.copy(e).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yu,e)}translateY(e){return this.translateOnAxis(_u,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xo.copy(e):Xo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(ws,Xo,this.up):hi.lookAt(Xo,ws,this.up),this.quaternion.setFromRotationMatrix(hi),r&&(hi.extractRotation(r.matrixWorld),zr.setFromRotationMatrix(hi),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),kr.child=e,this.dispatchEvent(kr),kr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),gc.child=e,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),kr.child=e,this.dispatchEvent(kr),kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};xt.DEFAULT_UP=new k(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new k,ui=new k,xc=new k,di=new k,Vr=new k,Gr=new k,Su=new k,vc=new k,yc=new k,_c=new k,Mc=new nt,bc=new nt,Sc=new nt,zi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Vn.subVectors(e,t),r.cross(Vn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Vn.subVectors(r,t),ui.subVectors(n,t),xc.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(ui),l=Vn.dot(xc),c=ui.dot(ui),h=ui.dot(xc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Mc.setScalar(0),bc.setScalar(0),Sc.setScalar(0),Mc.fromBufferAttribute(e,t),bc.fromBufferAttribute(e,n),Sc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Mc,s.x),o.addScaledVector(bc,s.y),o.addScaledVector(Sc,s.z),o}static isFrontFacing(e,t,n,r){return Vn.subVectors(n,t),ui.subVectors(e,t),Vn.cross(ui).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Vn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Vr.subVectors(r,n),Gr.subVectors(s,n),vc.subVectors(e,n);let l=Vr.dot(vc),c=Gr.dot(vc);if(l<=0&&c<=0)return t.copy(n);yc.subVectors(e,r);let h=Vr.dot(yc),d=Gr.dot(yc);if(h>=0&&d<=h)return t.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Vr,o);_c.subVectors(e,s);let p=Vr.dot(_c),g=Gr.dot(_c);if(g>=0&&p<=g)return t.copy(s);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Gr,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Su.subVectors(s,r),a=(d-h)/(d-h+(p-g)),t.copy(r).addScaledVector(Su,a);let f=1/(m+v+u);return o=v*f,a=u*f,t.copy(n).addScaledVector(Vr,o).addScaledVector(Gr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},qo={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=et.workingColorSpace){if(e=hh(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=wc(o,s,e+1/3),this.g=wc(o,s,e),this.b=wc(o,s,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,t=At){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=Od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return et.fromWorkingColorSpace(Jt.copy(this),e),Math.round(Ye(Jt.r*255,0,255))*65536+Math.round(Ye(Jt.g*255,0,255))*256+Math.round(Ye(Jt.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Jt.copy(this),t);let n=Jt.r,r=Jt.g,s=Jt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=At){et.fromWorkingColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,r=Jt.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(qo);let n=Ps(Bi.h,qo.h,t),r=Ps(Bi.s,qo.s,t),s=Ps(Bi.l,qo.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new Ce;Ce.NAMES=Od;var hm=0,Jn=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=jn(),this.name="",this.type="Material",this.blending=ar,this.side=gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=fa,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sr,this.stencilZFail=sr,this.stencilZPass=sr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ar&&(n.blending=this.blending),this.side!==gi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==sr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==sr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bn=class extends Jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pi=um();function um(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function dm(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ye(i,-65504,65504),pi.floatView[0]=i;let e=pi.uint32View[0],t=e>>23&511;return pi.baseTable[t]+((e&8388607)>>pi.shiftTable[t])}function fm(i){let e=i>>10;return pi.uint32View[0]=pi.mantissaTable[pi.offsetTable[e]+(i&1023)]+pi.exponentTable[e],pi.floatView[0]}var os={toHalfFloat:dm,fromHalfFloat:fm},Pt=new k,Yo=new _e,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ga,this.updateRanges=[],this.gpuType=Qt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yo.fromBufferAttribute(this,t),Yo.applyMatrix3(e),this.setXY(t,Yo.x,Yo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ga&&(e.usage=this.usage),e}};var ks=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Vs=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ze=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},pm=0,Rn=new Re,Tc=new xt,Hr=new k,_n=new Wn,Ts=new Wn,zt=new k,je=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uh(e)?Vs:ks)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ts.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(_n.min,Ts.min),_n.expandByPoint(zt),zt.addVectors(_n.max,Ts.max),_n.expandByPoint(zt)):(_n.expandByPoint(Ts.min),_n.expandByPoint(Ts.max))}_n.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)zt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(zt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zt.fromBufferAttribute(a,c),l&&(Hr.fromBufferAttribute(e,c),zt.add(Hr)),r=Math.max(r,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<n.count;b++)a[b]=new k,l[b]=new k;let c=new k,h=new k,d=new k,u=new _e,p=new _e,g=new _e,v=new k,m=new k;function f(b,x,_){c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,x),d.fromBufferAttribute(n,_),u.fromBufferAttribute(s,b),p.fromBufferAttribute(s,x),g.fromBufferAttribute(s,_),h.sub(c),d.sub(c),p.sub(u),g.sub(u);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[b].add(v),a[x].add(v),a[_].add(v),l[b].add(m),l[x].add(m),l[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let b=0,x=M.length;b<x;++b){let _=M[b],L=_.start,P=_.count;for(let w=L,F=L+P;w<F;w+=3)f(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let S=new k,y=new k,E=new k,C=new k;function R(b){E.fromBufferAttribute(r,b),C.copy(E);let x=a[b];S.copy(x),S.sub(E.multiplyScalar(E.dot(x))).normalize(),y.crossVectors(C,x);let L=y.dot(l[b])<0?-1:1;o.setXYZW(b,S.x,S.y,S.z,L)}for(let b=0,x=M.length;b<x;++b){let _=M[b],L=_.start,P=_.count;for(let w=L,F=L+P;w<F;w+=3)R(e.getX(w+0)),R(e.getX(w+1)),R(e.getX(w+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,h=new k,d=new k;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new yt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wu=new Re,ir=new ur,Zo=new dn,Tu=new k,Ko=new k,jo=new k,Jo=new k,Ac=new k,Qo=new k,Au=new k,$o=new k,Ke=class extends xt{constructor(e=new je,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Qo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(Ac.fromBufferAttribute(d,e),o?Qo.addScaledVector(Ac,h):Qo.addScaledVector(Ac.sub(t),h))}t.add(Qo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),ir.copy(e.ray).recast(e.near),!(Zo.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Zo,Tu)===null||ir.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(wu.copy(s).invert(),ir.copy(e.ray).applyMatrix4(wu),!(n.boundingBox!==null&&ir.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ir)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,E=S;y<E;y+=3){let C=a.getX(y),R=a.getX(y+1),b=a.getX(y+2);r=ea(this,f,e,n,c,h,d,C,R,b),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let M=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);r=ea(this,o,e,n,c,h,d,M,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let m=u[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=M,E=S;y<E;y+=3){let C=y,R=y+1,b=y+2;r=ea(this,f,e,n,c,h,d,C,R,b),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let M=m,S=m+1,y=m+2;r=ea(this,o,e,n,c,h,d,M,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function mm(i,e,t,n,r,s,o,a){let l;if(e.side===Ft?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===gi,a),l===null)return null;$o.copy(a),$o.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:i}}function ea(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Ko),i.getVertexPosition(l,jo),i.getVertexPosition(c,Jo);let h=mm(i,e,t,n,Ko,jo,Jo,Au);if(h){let d=new k;zi.getBarycoord(Au,Ko,jo,Jo,d),r&&(h.uv=zi.getInterpolatedAttribute(r,a,l,c,d,new _e)),s&&(h.uv1=zi.getInterpolatedAttribute(s,a,l,c,d,new _e)),o&&(h.normal=zi.getInterpolatedAttribute(o,a,l,c,d,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new k,materialIndex:0};zi.getNormal(Ko,jo,Jo,u.normal),h.face=u,h.barycoord=d}return h}var sn=class i extends je{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function g(v,m,f,M,S,y,E,C,R,b,x){let _=y/R,L=E/b,P=y/2,w=E/2,F=C/2,I=R+1,T=b+1,U=0,A=0,z=new k;for(let V=0;V<T;V++){let Y=V*L-w;for(let J=0;J<I;J++){let ce=J*_-P;z[v]=ce*M,z[m]=Y*S,z[f]=F,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[f]=C>0?1:-1,h.push(z.x,z.y,z.z),d.push(J/R),d.push(1-V/b),U+=1}}for(let V=0;V<b;V++)for(let Y=0;Y<R;Y++){let J=u+Y+I*V,ce=u+Y+I*(V+1),j=u+(Y+1)+I*(V+1),Z=u+(Y+1)+I*V;l.push(J,ce,Z),l.push(ce,j,Z),A+=6}a.addGroup(p,A,x),p+=A,u+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Mr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=Mr(i[t]);for(let r in n)e[r]=n[r]}return e}function gm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Yi={clone:Mr,merge:$t},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dt=class extends Jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Gs=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new k,Eu=new _e,Cu=new _e,Lt=class extends Gs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Is*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(Is*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,Eu,Cu),t.subVectors(Cu,Eu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Is*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Wr=-90,Xr=1,ya=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Lt(Wr,Xr,e,t);r.layers=this.layers,this.add(r);let s=new Lt(Wr,Xr,e,t);s.layers=this.layers,this.add(s);let o=new Lt(Wr,Xr,e,t);o.layers=this.layers,this.add(o);let a=new Lt(Wr,Xr,e,t);a.layers=this.layers,this.add(a);let l=new Lt(Wr,Xr,e,t);l.layers=this.layers,this.add(l);let c=new Lt(Wr,Xr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hs=class extends _t{constructor(e,t,n,r,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:xr,super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_a=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:bt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sn(5,5,5),s=new dt({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:Xn});s.uniforms.tEquirect.value=t;let o=new Ke(r,s),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=bt),new ya(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Ws=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Xs=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ga,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new k,Jr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),n=ct(n,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var ta=new k,Ru=new k,qs=class extends xt{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,r=t.length;n<r;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,s;for(s=0;s<r.length&&!(t<r[s].distance);s++);return r.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let r=t.splice(n,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ta.setFromMatrixPosition(this.matrixWorld);let r=e.ray.origin.distanceTo(ta);this.getObjectForDistance(r).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){ta.setFromMatrixPosition(e.matrixWorld),Ru.setFromMatrixPosition(this.matrixWorld);let n=ta.distanceTo(Ru)/e.zoom;t[0].object.visible=!0;let r,s;for(r=1,s=t.length;r<s;r++){let o=t[r].distance;if(t[r].object.visible&&(o-=o*t[r].hysteresis),n>=o)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<s;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let r=0,s=n.length;r<s;r++){let o=n[r];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},Iu=new k,Pu=new nt,Lu=new nt,ym=new k,Du=new Re,na=new k,Ec=new dn,Uu=new Re,Cc=new ur,Ys=class extends Ke{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Fc,this.bindMatrix=new Re,this.bindMatrixInverse=new Re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,na),this.boundingBox.expandByPoint(na)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,na),this.boundingSphere.expandByPoint(na)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(r),e.ray.intersectsSphere(Ec)!==!1&&(Uu.copy(r).invert(),Cc.copy(e.ray).applyMatrix4(Uu),!(this.boundingBox!==null&&Cc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Fc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$a?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Pu.fromBufferAttribute(r.attributes.skinIndex,e),Lu.fromBufferAttribute(r.attributes.skinWeight,e),Iu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Lu.getComponent(s);if(o!==0){let a=Pu.getComponent(s);Du.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ym.copy(Iu).applyMatrix4(Du),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Qr=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends _t{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Ht,h=Ht,d,u){super(null,o,a,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nu=new Re,_m=new Re,Zs=class i{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Re)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Re;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:_m;Nu.multiplyMatrices(a,t[s]),Nu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vi(t,e,e,ln,Qt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Qr),this.bones.push(o),this.boneInverses.push(new Re().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},$r=class extends yt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qr=new Re,Fu=new Re,ia=[],Bu=new Wn,Mm=new Re,As=new Ke,Es=new dn,fn=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Mm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),Bu.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(Bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,qr),Es.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Es)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Es.copy(this.boundingSphere),Es.applyMatrix4(n),e.ray.intersectsSphere(Es)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qr),Fu.multiplyMatrices(n,qr),As.matrixWorld=Fu,As.raycast(e,ia);for(let o=0,a=ia.length;o<a;o++){let l=ia[o];l.instanceId=s,l.object=this,t.push(l)}ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(r*this.count),r,this.count,ol,Qt));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Rc=new k,bm=new k,Sm=new He,Yn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Rc.subVectors(n,t).cross(bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Rc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sm.getNormalMatrix(e),r=this.coplanarPoint(Rc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rr=new dn,ra=new k,Gi=class{constructor(e=new Yn,t=new Yn,n=new Yn,r=new Yn,s=new Yn,o=new Yn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],p=r[8],g=r[9],v=r[10],m=r[11],f=r[12],M=r[13],S=r[14],y=r[15];if(n[0].setComponents(l-s,u-c,m-p,y-f).normalize(),n[1].setComponents(l+s,u+c,m+p,y+f).normalize(),n[2].setComponents(l+o,u+h,m+g,y+M).normalize(),n[3].setComponents(l-o,u-h,m-g,y-M).normalize(),n[4].setComponents(l-a,u-d,m-v,y-S).normalize(),t===Kn)n[5].setComponents(l+a,u+d,m+v,y+S).normalize();else if(t===Fs)n[5].setComponents(a,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){return rr.center.set(0,0,0),rr.radius=.7071067811865476,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ra.x=r.normal.x>0?e.max.x:e.min.x,ra.y=r.normal.y>0?e.max.y:e.min.y,ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var es=class extends Jn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ma=new k,ba=new k,Ou=new Re,Cs=new ur,sa=new dn,Ic=new k,zu=new k,ts=class extends xt{constructor(e=new je,t=new es){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ma.fromBufferAttribute(t,r-1),ba.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ma.distanceTo(ba);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),sa.radius+=s,e.ray.intersectsSphere(sa)===!1)return;Ou.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(Ou);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let f=h.getX(v),M=h.getX(v+1),S=oa(this,e,Cs,l,f,M);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),f=oa(this,e,Cs,l,v,m);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let f=oa(this,e,Cs,l,v,v+1);f&&t.push(f)}if(this.isLineLoop){let v=oa(this,e,Cs,l,g-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function oa(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Ma.fromBufferAttribute(o,r),ba.fromBufferAttribute(o,s),t.distanceSqToSegment(Ma,ba,Ic,zu)>n)return;Ic.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ic);if(!(l<e.near||l>e.far))return{distance:l,point:zu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var ku=new k,Vu=new k,Ks=class extends ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)ku.fromBufferAttribute(t,r),Vu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ku.distanceTo(Vu);e.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sa=class extends Jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gu=new Re,Vc=new ur,aa=new dn,la=new k,js=class extends xt{constructor(e=new je,t=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),aa.radius+=s,e.ray.intersectsSphere(aa)===!1)return;Gu.copy(r).invert(),Vc.copy(e.ray).applyMatrix4(Gu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,v=p;g<v;g++){let m=c.getX(g);la.fromBufferAttribute(d,m),Hu(la,m,l,r,e,t,this)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=u,v=p;g<v;g++)la.fromBufferAttribute(d,g),Hu(la,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Hu(i,e,t,n,r,s,o){let a=Vc.distanceSqToPoint(i);if(a<t){let l=new k;Vc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var St=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Hi=class extends _t{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},dr=class extends _t{constructor(e,t,n,r,s,o,a,l,c,h=or){if(h!==or&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===or&&(n=$n),n===void 0&&h===cr&&(n=yr),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Ht,this.minFilter=l!==void 0?l:Ht,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],u=n[r+1]-h,p=(o-h)/u;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new _e:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new k,r=[],s=[],o=[],a=new k,l=new Re;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ye(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ye(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Js=class extends In{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new _e){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wa=class extends Js{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;u*=h,p*=h,r(o,a,u,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var ca=new k,Pc=new fh,Lc=new fh,Dc=new fh,ns=class extends In{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(ca.subVectors(r[0],r[1]).add(r[0]),c=ca);let d=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ca.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ca),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Pc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,m),Lc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,m),Dc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Lc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Dc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Pc.calc(l),Lc.calc(l),Dc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function wm(i,e){let t=1-i;return t*t*e}function Tm(i,e){return 2*(1-i)*i*e}function Am(i,e){return i*i*e}function Ls(i,e,t,n){return wm(i,e)+Tm(i,t)+Am(i,n)}function Em(i,e){let t=1-i;return t*t*t*e}function Cm(i,e){let t=1-i;return 3*t*t*i*e}function Rm(i,e){return 3*(1-i)*i*i*e}function Im(i,e){return i*i*i*e}function Ds(i,e,t,n,r){return Em(i,e)+Cm(i,t)+Rm(i,n)+Im(i,r)}var Ta=class extends In{constructor(e=new _e,t=new _e,n=new _e,r=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new _e){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ds(e,r.x,s.x,o.x,a.x),Ds(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends In{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ds(e,r.x,s.x,o.x,a.x),Ds(e,r.y,s.y,o.y,a.y),Ds(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends In{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends In{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends In{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ls(e,r.x,s.x,o.x),Ls(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends In{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ls(e,r.x,s.x,o.x),Ls(e,r.y,s.y,o.y),Ls(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Wu(a,l.x,c.x,h.x,d.x),Wu(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new _e().fromArray(r))}return this}},Pm=Object.freeze({__proto__:null,ArcCurve:wa,CatmullRomCurve3:ns,CubicBezierCurve:Ta,CubicBezierCurve3:Aa,EllipseCurve:Js,LineCurve:Ea,LineCurve3:Ca,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Qs,SplineCurve:Ia});var on=class i extends je{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],u=[],p=[],g=0,v=[],m=n/2,f=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ze(d,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(p,2));function M(){let y=new k,E=new k,C=0,R=(t-e)/n;for(let b=0;b<=s;b++){let x=[],_=b/s,L=_*(t-e)+e;for(let P=0;P<=r;P++){let w=P/r,F=w*l+a,I=Math.sin(F),T=Math.cos(F);E.x=L*I,E.y=-_*n+m,E.z=L*T,d.push(E.x,E.y,E.z),y.set(I,R,T).normalize(),u.push(y.x,y.y,y.z),p.push(w,1-_),x.push(g++)}v.push(x)}for(let b=0;b<r;b++)for(let x=0;x<s;x++){let _=v[x][b],L=v[x+1][b],P=v[x+1][b+1],w=v[x][b+1];(e>0||x!==0)&&(h.push(_,L,w),C+=3),(t>0||x!==s-1)&&(h.push(L,P,w),C+=3)}c.addGroup(f,C,0),f+=C}function S(y){let E=g,C=new _e,R=new k,b=0,x=y===!0?e:t,_=y===!0?1:-1;for(let P=1;P<=r;P++)d.push(0,m*_,0),u.push(0,_,0),p.push(.5,.5),g++;let L=g;for(let P=0;P<=r;P++){let F=P/r*l+a,I=Math.cos(F),T=Math.sin(F);R.x=x*T,R.y=m*_,R.z=x*I,d.push(R.x,R.y,R.z),u.push(0,_,0),C.x=I*.5+.5,C.y=T*.5*_+.5,p.push(C.x,C.y),g++}for(let P=0;P<r;P++){let w=E+P,F=L+P;y===!0?h.push(F,F+1,w):h.push(F+1,F,w),b+=3}c.addGroup(f,b,y===!0?1:2),f+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $s=class i extends je{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(s.slice(),3)),this.setAttribute("uv",new ze(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let S=new k,y=new k,E=new k;for(let C=0;C<t.length;C+=3)p(t[C+0],S),p(t[C+1],y),p(t[C+2],E),l(S,y,E,M)}function l(M,S,y,E){let C=E+1,R=[];for(let b=0;b<=C;b++){R[b]=[];let x=M.clone().lerp(y,b/C),_=S.clone().lerp(y,b/C),L=C-b;for(let P=0;P<=L;P++)P===0&&b===C?R[b][P]=x:R[b][P]=x.clone().lerp(_,P/L)}for(let b=0;b<C;b++)for(let x=0;x<2*(C-b)-1;x++){let _=Math.floor(x/2);x%2===0?(u(R[b][_+1]),u(R[b+1][_]),u(R[b][_])):(u(R[b][_+1]),u(R[b+1][_+1]),u(R[b+1][_]))}}function c(M){let S=new k;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(M),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function h(){let M=new k;for(let S=0;S<s.length;S+=3){M.x=s[S+0],M.y=s[S+1],M.z=s[S+2];let y=m(M)/2/Math.PI+.5,E=f(M)/Math.PI+.5;o.push(y,1-E)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){let S=o[M+0],y=o[M+2],E=o[M+4],C=Math.max(S,y,E),R=Math.min(S,y,E);C>.9&&R<.1&&(S<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function p(M,S){let y=M*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){let M=new k,S=new k,y=new k,E=new k,C=new _e,R=new _e,b=new _e;for(let x=0,_=0;x<s.length;x+=9,_+=6){M.set(s[x+0],s[x+1],s[x+2]),S.set(s[x+3],s[x+4],s[x+5]),y.set(s[x+6],s[x+7],s[x+8]),C.set(o[_+0],o[_+1]),R.set(o[_+2],o[_+3]),b.set(o[_+4],o[_+5]),E.copy(M).add(S).add(y).divideScalar(3);let L=m(E);v(C,_+0,M,L),v(R,_+2,S,L),v(b,_+4,y,L)}}function v(M,S,y,E){E<0&&M.x===1&&(o[S]=M.x-1),y.x===0&&y.z===0&&(o[S]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var eo=class i extends $s{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},to=class i extends $s{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},an=class i extends je{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,d=e/a,u=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let M=f*u-o;for(let S=0;S<c;S++){let y=S*d-s;g.push(y,-M,0),v.push(0,0,1),m.push(S/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){let S=M+c*f,y=M+c*(f+1),E=M+1+c*(f+1),C=M+1+c*f;p.push(S,y,C),p.push(y,E,C)}this.setIndex(p),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Wt=class i extends je{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new k,u=new k,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){let M=[],S=f/n,y=0;f===0&&o===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){let C=E/t;d.x=-e*Math.cos(r+C*s)*Math.sin(o+S*a),d.y=e*Math.cos(o+S*a),d.z=e*Math.sin(r+C*s)*Math.sin(o+S*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(C+y,1-S),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let S=h[f][M+1],y=h[f][M],E=h[f+1][M],C=h[f+1][M+1];(f!==0||o>0)&&p.push(S,y,C),(f!==n-1||l<Math.PI)&&p.push(y,E,C)}this.setIndex(p),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(v,3)),this.setAttribute("uv",new ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rt=class i extends je{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new k,d=new k,u=new k;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let v=g/r*s,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let v=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,M=(r+1)*p+g;o.push(v,m,M),o.push(m,f,M)}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var no=class i extends je{constructor(e=new Qs(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new _e,h=new k,d=[],u=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ze(d,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(p,2));function v(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),M(),f()}function m(S){h=e.getPointAt(S/t,h);let y=o.normals[S],E=o.binormals[S];for(let C=0;C<=r;C++){let R=C/r*Math.PI*2,b=Math.sin(R),x=-Math.cos(R);l.x=x*y.x+b*E.x,l.y=x*y.y+b*E.y,l.z=x*y.z+b*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let S=1;S<=t;S++)for(let y=1;y<=r;y++){let E=(r+1)*(S-1)+(y-1),C=(r+1)*S+(y-1),R=(r+1)*S+y,b=(r+1)*(S-1)+y;g.push(E,C,b),g.push(C,R,b)}}function M(){for(let S=0;S<=t;S++)for(let y=0;y<=r;y++)c.x=S/t,c.y=y/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Pm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var pn=class extends Jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Pa=class extends Jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},La=class extends Jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ha(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Da=class extends fr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oc:s=e,a=2*t-n;break;case zc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:o=e,l=2*n-t;break;case zc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),v=g*g,m=v*g,f=-u*m+2*u*v-u*g,M=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let E=0;E!==a;++E)s[E]=f*o[h+E]+M*o[c+E]+S*o[l+E]+y*o[d+E];return s}},Ua=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},Na=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case ma:t=this.InterpolantFactoryMethodLinear;break;case ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Lm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ua,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*n,u=d-n,p=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[u+g]||v!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=ma;var Wi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Us;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Pn{};Fa.prototype.ValueTypeName="color";var Ba=class extends Pn{};Ba.prototype.ValueTypeName="number";var Oa=class extends fr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Hn.slerpFlat(s,0,o,c-a,o,c,l);return s}},io=class extends Pn{InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="string";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Us;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Pn{};za.prototype.ValueTypeName="vector";var ro={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ka=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},zd=new ka,pr=class{constructor(e){this.manager=e!==void 0?e:zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var fi={},Gc=class extends Error{constructor(e,t){super(e),this.response=t}},Va=class extends pr{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=ro.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(fi[e]!==void 0){fi[e].push({onLoad:t,onProgress:n,onError:r});return}fi[e]=[],fi[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=fi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0,v=0,m=new ReadableStream({start(f){M();function M(){d.read().then(({done:S,value:y})=>{if(S)f.close();else{v+=y.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let C=0,R=h.length;C<R;C++){let b=h[C];b.onProgress&&b.onProgress(E)}f.enqueue(y),M()}},S=>{f.error(S)})}}});return new Response(m)}else throw new Gc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{ro.add(e,c);let h=fi[e];delete fi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=fi[e];if(h===void 0)throw this.manager.itemError(e),c;delete fi[e];for(let d=0,u=h.length;d<u;d++){let p=h[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var so=class extends pr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ro.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Zr("img");function l(){h(),ro.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){h(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var oo=class extends pr{constructor(e){super(e)}load(e,t,n,r){let s=this,o=new Vi,a=new Va(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:Zn,o.wrapT=c.wrapT!==void 0?c.wrapT:Zn,o.magFilter=c.magFilter!==void 0?c.magFilter:bt,o.minFilter=c.minFilter!==void 0?c.minFilter:bt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=qn),c.mipmapCount===1&&(o.minFilter=bt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,r),o}};var mr=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ao=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Uc=new Re,Xu=new k,qu=new k,lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gi,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xu),qu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qu),t.updateMatrixWorld(),Uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hc=class extends lo{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=hr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},co=class extends mr{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Hc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yu=new Re,Rs=new k,Nc=new k,Wc=class extends lo{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Rs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Rs),Nc.copy(n.position),Nc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nc),n.updateMatrixWorld(),r.makeTranslation(-Rs.x,-Rs.y,-Rs.z),Yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu)}},is=class extends mr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gr=class extends Gs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xc=class extends lo{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ho=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Xc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ga=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},uo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Zu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Zu(){return performance.now()}var ph="\\[\\]\\.:\\/",Dm=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",Um="[^"+ph.replace("\\.","")+"]",Nm=/((?:WC+[\/:])*)/.source.replace("WC",mh),Fm=/(WCOD+)?/.source.replace("WCOD",Um),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),zm=new RegExp("^"+Nm+Fm+Bm+Om+"$"),km=["material","materials","bones","map"],qc=class{constructor(e,t,n){let r=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dm,"")}static parseTrackName(e){let t=zm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);km.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=qc;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sy=new Float32Array(1);function gh(i,e,t,n){let r=Vm(n);switch(t){case th:return i*e;case ih:return i*e;case rh:return i*e*2;case ol:return i*e/r.components*r.byteLength;case al:return i*e/r.components*r.byteLength;case sh:return i*e*2/r.components*r.byteLength;case ll:return i*e*2/r.components*r.byteLength;case nh:return i*e*3/r.components*r.byteLength;case ln:return i*e*4/r.components*r.byteLength;case cl:return i*e*4/r.components*r.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:case fl:return Math.max(i,16)*Math.max(e,8)/4;case hl:case dl:return Math.max(i,8)*Math.max(e,8)/2;case pl:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yo:case Pl:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*16;case oh:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vm(i){switch(i){case Ln:case Qc:return{byteLength:1,components:1};case ss:case $c:case kt:return{byteLength:2,components:1};case rl:case sl:return{byteLength:2,components:4};case $n:case il:case Qt:return{byteLength:4,components:1};case eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ha}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ha);function hf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Xm(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],v=d[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let v=d[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e0=`#ifdef USE_BATCHING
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
#endif`,t0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s0=`#ifdef USE_IRIDESCENCE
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
#endif`,o0=`#ifdef USE_BUMPMAP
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
#endif`,a0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,m0=`#define PI 3.141592653589793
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
} // validated`,g0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",S0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,U0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B0=`uniform bool receiveShadow;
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
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H0=`PhysicalMaterial material;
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
#endif`,W0=`struct PhysicalMaterial {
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
}`,X0=`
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,pg=`#ifdef USE_NORMALMAP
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
#endif`,mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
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
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qg=`uniform sampler2D t2D;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`#include <common>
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
}`,Qg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$g=`#define DISTANCE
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
}`,ex=`#define DISTANCE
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`uniform float scale;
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
}`,rx=`uniform vec3 diffuse;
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
}`,sx=`#include <common>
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#define LAMBERT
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define MATCAP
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
}`,hx=`#define MATCAP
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
}`,ux=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,fx=`#define PHONG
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
}`,px=`#define PHONG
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
}`,mx=`#define STANDARD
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
}`,gx=`#define STANDARD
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
}`,xx=`#define TOON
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
}`,vx=`#define TOON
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
}`,yx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Sx=`uniform float rotation;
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
}`,wx=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:qm,alphahash_pars_fragment:Ym,alphamap_fragment:Zm,alphamap_pars_fragment:Km,alphatest_fragment:jm,alphatest_pars_fragment:Jm,aomap_fragment:Qm,aomap_pars_fragment:$m,batching_pars_vertex:e0,batching_vertex:t0,begin_vertex:n0,beginnormal_vertex:i0,bsdfs:r0,iridescence_fragment:s0,bumpmap_pars_fragment:o0,clipping_planes_fragment:a0,clipping_planes_pars_fragment:l0,clipping_planes_pars_vertex:c0,clipping_planes_vertex:h0,color_fragment:u0,color_pars_fragment:d0,color_pars_vertex:f0,color_vertex:p0,common:m0,cube_uv_reflection_fragment:g0,defaultnormal_vertex:x0,displacementmap_pars_vertex:v0,displacementmap_vertex:y0,emissivemap_fragment:_0,emissivemap_pars_fragment:M0,colorspace_fragment:b0,colorspace_pars_fragment:S0,envmap_fragment:w0,envmap_common_pars_fragment:T0,envmap_pars_fragment:A0,envmap_pars_vertex:E0,envmap_physical_pars_fragment:O0,envmap_vertex:C0,fog_vertex:R0,fog_pars_vertex:I0,fog_fragment:P0,fog_pars_fragment:L0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:U0,lights_lambert_fragment:N0,lights_lambert_pars_fragment:F0,lights_pars_begin:B0,lights_toon_fragment:z0,lights_toon_pars_fragment:k0,lights_phong_fragment:V0,lights_phong_pars_fragment:G0,lights_physical_fragment:H0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:J0,map_fragment:Q0,map_pars_fragment:$0,map_particle_fragment:eg,map_particle_pars_fragment:tg,metalnessmap_fragment:ng,metalnessmap_pars_fragment:ig,morphinstance_vertex:rg,morphcolor_vertex:sg,morphnormal_vertex:og,morphtarget_pars_vertex:ag,morphtarget_vertex:lg,normal_fragment_begin:cg,normal_fragment_maps:hg,normal_pars_fragment:ug,normal_pars_vertex:dg,normal_vertex:fg,normalmap_pars_fragment:pg,clearcoat_normal_fragment_begin:mg,clearcoat_normal_fragment_maps:gg,clearcoat_pars_fragment:xg,iridescence_pars_fragment:vg,opaque_fragment:yg,packing:_g,premultiplied_alpha_fragment:Mg,project_vertex:bg,dithering_fragment:Sg,dithering_pars_fragment:wg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Eg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Ig,skinbase_vertex:Pg,skinning_pars_vertex:Lg,skinning_vertex:Dg,skinnormal_vertex:Ug,specularmap_fragment:Ng,specularmap_pars_fragment:Fg,tonemapping_fragment:Bg,tonemapping_pars_fragment:Og,transmission_fragment:zg,transmission_pars_fragment:kg,uv_pars_fragment:Vg,uv_pars_vertex:Gg,uv_vertex:Hg,worldpos_vertex:Wg,background_vert:Xg,background_frag:qg,backgroundCube_vert:Yg,backgroundCube_frag:Zg,cube_vert:Kg,cube_frag:jg,depth_vert:Jg,depth_frag:Qg,distanceRGBA_vert:$g,distanceRGBA_frag:ex,equirect_vert:tx,equirect_frag:nx,linedashed_vert:ix,linedashed_frag:rx,meshbasic_vert:sx,meshbasic_frag:ox,meshlambert_vert:ax,meshlambert_frag:lx,meshmatcap_vert:cx,meshmatcap_frag:hx,meshnormal_vert:ux,meshnormal_frag:dx,meshphong_vert:fx,meshphong_frag:px,meshphysical_vert:mx,meshphysical_frag:gx,meshtoon_vert:xx,meshtoon_frag:vx,points_vert:yx,points_frag:_x,shadow_vert:Mx,shadow_frag:bx,sprite_vert:Sx,sprite_frag:wx},fe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},ei={basic:{uniforms:$t([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:$t([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:$t([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:$t([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:$t([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:$t([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:$t([fe.points,fe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:$t([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:$t([fe.common,fe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:$t([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:$t([fe.sprite,fe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:$t([fe.common,fe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:$t([fe.lights,fe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};ei.physical={uniforms:$t([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Fl={r:0,b:0,g:0},br=new Mn,Tx=new Re;function Ax(i,e,t,n,r,s,o){let a=new Ce(0),l=s===!0?0:1,c,h,d=null,u=0,p=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function v(S){let y=!1,E=g(S);E===null?f(a,l):E&&E.isColor&&(f(E,1),y=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,y){let E=g(y);E&&(E.isCubeTexture||E.mapping===fo)?(h===void 0&&(h=new Ke(new sn(1,1,1),new dt({name:"BackgroundCubeMaterial",uniforms:Mr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),br.copy(y.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(br)),h.material.toneMapped=et.getTransfer(E.colorSpace)!==ht,(d!==E||u!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ke(new an(2,2),new dt({name:"BackgroundMaterial",uniforms:Mr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=et.getTransfer(E.colorSpace)!==ht,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=E,u=E.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,y){S.getRGB(Fl,dh(i)),n.buffers.color.setClear(Fl.r,Fl.g,Fl.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:v,addToRenderList:m,dispose:M}}function Ex(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null),s=r,o=!1;function a(_,L,P,w,F){let I=!1,T=d(w,P,L);s!==T&&(s=T,c(s.object)),I=p(_,w,P,F),I&&g(_,w,P,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,y(_,L,P,w),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,L,P){let w=P.wireframe===!0,F=n[_.id];F===void 0&&(F={},n[_.id]=F);let I=F[L.id];I===void 0&&(I={},F[L.id]=I);let T=I[w];return T===void 0&&(T=u(l()),I[w]=T),T}function u(_){let L=[],P=[],w=[];for(let F=0;F<t;F++)L[F]=0,P[F]=0,w[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:w,object:_,attributes:{},index:null}}function p(_,L,P,w){let F=s.attributes,I=L.attributes,T=0,U=P.getAttributes();for(let A in U)if(U[A].location>=0){let V=F[A],Y=I[A];if(Y===void 0&&(A==="instanceMatrix"&&_.instanceMatrix&&(Y=_.instanceMatrix),A==="instanceColor"&&_.instanceColor&&(Y=_.instanceColor)),V===void 0||V.attribute!==Y||Y&&V.data!==Y.data)return!0;T++}return s.attributesNum!==T||s.index!==w}function g(_,L,P,w){let F={},I=L.attributes,T=0,U=P.getAttributes();for(let A in U)if(U[A].location>=0){let V=I[A];V===void 0&&(A==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),A==="instanceColor"&&_.instanceColor&&(V=_.instanceColor));let Y={};Y.attribute=V,V&&V.data&&(Y.data=V.data),F[A]=Y,T++}s.attributes=F,s.attributesNum=T,s.index=w}function v(){let _=s.newAttributes;for(let L=0,P=_.length;L<P;L++)_[L]=0}function m(_){f(_,0)}function f(_,L){let P=s.newAttributes,w=s.enabledAttributes,F=s.attributeDivisors;P[_]=1,w[_]===0&&(i.enableVertexAttribArray(_),w[_]=1),F[_]!==L&&(i.vertexAttribDivisor(_,L),F[_]=L)}function M(){let _=s.newAttributes,L=s.enabledAttributes;for(let P=0,w=L.length;P<w;P++)L[P]!==_[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function S(_,L,P,w,F,I,T){T===!0?i.vertexAttribIPointer(_,L,P,F,I):i.vertexAttribPointer(_,L,P,w,F,I)}function y(_,L,P,w){v();let F=w.attributes,I=P.getAttributes(),T=L.defaultAttributeValues;for(let U in I){let A=I[U];if(A.location>=0){let z=F[U];if(z===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),z!==void 0){let V=z.normalized,Y=z.itemSize,J=e.get(z);if(J===void 0)continue;let ce=J.buffer,j=J.type,Z=J.bytesPerElement,ee=j===i.INT||j===i.UNSIGNED_INT||z.gpuType===il;if(z.isInterleavedBufferAttribute){let H=z.data,O=H.stride,K=z.offset;if(H.isInstancedInterleavedBuffer){for(let Q=0;Q<A.locationSize;Q++)f(A.location+Q,H.meshPerAttribute);_.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Q=0;Q<A.locationSize;Q++)m(A.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let Q=0;Q<A.locationSize;Q++)S(A.location+Q,Y/A.locationSize,j,V,O*Z,(K+Y/A.locationSize*Q)*Z,ee)}else{if(z.isInstancedBufferAttribute){for(let H=0;H<A.locationSize;H++)f(A.location+H,z.meshPerAttribute);_.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let H=0;H<A.locationSize;H++)m(A.location+H);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let H=0;H<A.locationSize;H++)S(A.location+H,Y/A.locationSize,j,V,Y*Z,Y/A.locationSize*H*Z,ee)}}else if(T!==void 0){let V=T[U];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(A.location,V);break;case 3:i.vertexAttrib3fv(A.location,V);break;case 4:i.vertexAttrib4fv(A.location,V);break;default:i.vertexAttrib1fv(A.location,V)}}}}M()}function E(){b();for(let _ in n){let L=n[_];for(let P in L){let w=L[P];for(let F in w)h(w[F].object),delete w[F];delete L[P]}delete n[_]}}function C(_){if(n[_.id]===void 0)return;let L=n[_.id];for(let P in L){let w=L[P];for(let F in w)h(w[F].object),delete w[F];delete L[P]}delete n[_.id]}function R(_){for(let L in n){let P=n[L];if(P[_.id]===void 0)continue;let w=P[_.id];for(let F in w)h(w[F].object),delete w[F];delete P[_.id]}}function b(){x(),o=!0,s!==r&&(s=r,c(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:x,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function Cx(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),t.update(h,n,d))}function a(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];t.update(p,n,1)}function l(c,h,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Rx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let b=R===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Ln&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Qt&&!b)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:E,maxSamples:C}}function Ix(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Yn,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||r;return r=u,n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,f=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let M=s?0:n,S=M*4,y=f.clippingState||null;l.value=y,y=h(g,u,S,p);for(let E=0;E!==S;++E)y[E]=t[E];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,y=p;S!==v;++S,y+=4)o.copy(d[S]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Px(i){let e=new WeakMap;function t(o,a){return a===el?o.mapping=xr:a===tl&&(o.mapping=vr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===el||a===tl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _a(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var ls=4,kd=[.125,.215,.35,.446,.526,.582],Tr=20,xh=new gr,Vd=new Ce,vh=null,yh=0,_h=0,Mh=!1,wr=(1+Math.sqrt(5))/2,as=1/wr,Gd=[new k(-wr,as,0),new k(wr,as,0),new k(-as,0,wr),new k(as,0,wr),new k(0,wr,-as),new k(0,wr,as),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],hs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vh,yh,_h),this._renderer.xr.enabled=Mh,e.scissorTest=!1,Bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===xr||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),_h=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:kt,format:ln,colorSpace:vi,depthBuffer:!1},r=Hd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lx(s)),this._blurMaterial=Dx(s,e,t)}return r}_compileMaterial(e){let t=new Ke(this._lodPlanes[0],e);this._renderer.compile(t,xh)}_sceneToCubeUV(e,t,n,r){let a=new Lt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Vd),h.toneMapping=_i,h.autoClear=!1;let p=new bn({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new Ke(new sn,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Vd),v=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):M===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let S=this._cubeSize;Bl(r,M*S,f>2?S:0,S,S),h.setRenderTarget(r),v&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===xr||e.mapping===vr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Bl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,xh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Gd[(r-s-1)%Gd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ke(this._lodPlanes[r],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Tr-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Tr;m>Tr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Tr}`);let f=[],M=0;for(let R=0;R<Tr;++R){let b=R/v,x=Math.exp(-b*b/2);f.push(x),R===0?M+=x:R<m&&(M+=2*x)}for(let R=0;R<f.length;R++)f[R]=f[R]/M;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;let y=this._sizeLods[r],E=3*y*(r>S-ls?r-S+ls:0),C=4*(this._cubeSize-y);Bl(t,E,C,3*y,2*y),l.setRenderTarget(t),l.render(d,xh)}};function Lx(i){let e=[],t=[],n=[],r=i,s=i-ls+1+kd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-ls?l=kd[o-i+ls-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,v=3,m=2,f=1,M=new Float32Array(v*g*p),S=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,b=C>2?0:-1,x=[R,b,0,R+2/3,b,0,R+2/3,b+1,0,R,b,0,R+2/3,b+1,0,R,b+1,0];M.set(x,v*g*C),S.set(u,m*g*C);let _=[C,C,C,C,C,C];y.set(_,f*g*C)}let E=new je;E.setAttribute("position",new yt(M,v)),E.setAttribute("uv",new yt(S,m)),E.setAttribute("faceIndex",new yt(y,f)),e.push(E),r>ls&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hd(i,e,t){let n=new Nt(i,e,t);return n.texture.mapping=fo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Dx(i,e,t){let n=new Float32Array(Tr),r=new k(0,1,0);return new dt({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Wd(){return new dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Xd(){return new dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function Ux(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===el||l===tl,h=l===xr||l===vr;if(c||h){let d=e.get(a),u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new hs(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new hs(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Nx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Fx(i,e,t,n){let r={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete r[u.id];let p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(d){let u=[],p=d.index,g=d.attributes.position,v=0;if(p!==null){let M=p.array;v=p.version;for(let S=0,y=M.length;S<y;S+=3){let E=M[S+0],C=M[S+1],R=M[S+2];u.push(E,C,C,R,R,E)}}else if(g!==void 0){let M=g.array;v=g.version;for(let S=0,y=M.length/3-1;S<y;S+=3){let E=S+0,C=S+1,R=S+2;u.push(E,C,C,R,R,E)}}else return;let m=new(uh(u)?Vs:ks)(u,1);m.version=v;let f=s.get(d);f&&e.remove(f),s.set(d,m)}function h(d){let u=s.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Bx(i,e,t){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,s,u*o),t.update(p,n,1)}function c(u,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,u*o,g),t.update(p,n,g))}function h(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function d(u,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,u,0,v,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*v[M];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Ox(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function zx(i,e,t){let n=new WeakMap,r=new nt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==d){let x=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=a.attributes.position.count*S,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*E*4*d),R=new Os(C,y,E,d);R.type=Qt,R.needsUpdate=!0;let b=S*4;for(let _=0;_<d;_++){let L=m[_],P=f[_],w=M[_],F=y*E*4*_;for(let I=0;I<L.count;I++){let T=I*b;p===!0&&(r.fromBufferAttribute(L,I),C[F+T+0]=r.x,C[F+T+1]=r.y,C[F+T+2]=r.z,C[F+T+3]=0),g===!0&&(r.fromBufferAttribute(P,I),C[F+T+4]=r.x,C[F+T+5]=r.y,C[F+T+6]=r.z,C[F+T+7]=0),v===!0&&(r.fromBufferAttribute(w,I),C[F+T+8]=r.x,C[F+T+9]=r.y,C[F+T+10]=r.z,C[F+T+11]=w.itemSize===4?r.w:1)}}u={count:d,texture:R,size:new _e(y,E)},n.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function kx(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;r.get(u)!==c&&(u.update(),r.set(u,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var uf=new _t,qd=new dr(1,1),df=new Os,ff=new Kr,pf=new Hs,Yd=[],Zd=[],Kd=new Float32Array(16),jd=new Float32Array(9),Jd=new Float32Array(4);function us(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Yd[r];if(s===void 0&&(s=new Float32Array(r),Yd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kl(i,e){let t=Zd[e];t===void 0&&(t=new Int32Array(e),Zd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Vx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function Hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function Xx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),Ot(t,n)}}function qx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;jd.set(n),i.uniformMatrix3fv(this.addr,!1,jd),Ot(t,n)}}function Yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Bt(t,n))return;Kd.set(n),i.uniformMatrix4fv(this.addr,!1,Kd),Ot(t,n)}}function Zx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function Qx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function t1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function n1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(qd.compareFunction=lh,s=qd):s=uf,t.setTexture2D(e||s,r)}function i1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ff,r)}function r1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||pf,r)}function s1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||df,r)}function o1(i){switch(i){case 5126:return Vx;case 35664:return Gx;case 35665:return Hx;case 35666:return Wx;case 35674:return Xx;case 35675:return qx;case 35676:return Yx;case 5124:case 35670:return Zx;case 35667:case 35671:return Kx;case 35668:case 35672:return jx;case 35669:case 35673:return Jx;case 5125:return Qx;case 36294:return $x;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return s1}}function a1(i,e){i.uniform1fv(this.addr,e)}function l1(i,e){let t=us(e,this.size,2);i.uniform2fv(this.addr,t)}function c1(i,e){let t=us(e,this.size,3);i.uniform3fv(this.addr,t)}function h1(i,e){let t=us(e,this.size,4);i.uniform4fv(this.addr,t)}function u1(i,e){let t=us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function d1(i,e){let t=us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function f1(i,e){let t=us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function p1(i,e){i.uniform1iv(this.addr,e)}function m1(i,e){i.uniform2iv(this.addr,e)}function g1(i,e){i.uniform3iv(this.addr,e)}function x1(i,e){i.uniform4iv(this.addr,e)}function v1(i,e){i.uniform1uiv(this.addr,e)}function y1(i,e){i.uniform2uiv(this.addr,e)}function _1(i,e){i.uniform3uiv(this.addr,e)}function M1(i,e){i.uniform4uiv(this.addr,e)}function b1(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||uf,s[o])}function S1(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ff,s[o])}function w1(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||pf,s[o])}function T1(i,e,t){let n=this.cache,r=e.length,s=kl(t,r);Bt(n,s)||(i.uniform1iv(this.addr,s),Ot(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||df,s[o])}function A1(i){switch(i){case 5126:return a1;case 35664:return l1;case 35665:return c1;case 35666:return h1;case 35674:return u1;case 35675:return d1;case 35676:return f1;case 5124:case 35670:return p1;case 35667:case 35671:return m1;case 35668:case 35672:return g1;case 35669:case 35673:return x1;case 5125:return v1;case 36294:return y1;case 36295:return _1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return b1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return w1;case 36289:case 36303:case 36311:case 36292:return T1}}var Sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=o1(t.type)}},wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A1(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function Qd(i,e){i.seq.push(e),i.map[e.id]=e}function E1(i,e,t){let n=i.name,r=n.length;for(bh.lastIndex=0;;){let s=bh.exec(n),o=bh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Qd(t,c===void 0?new Sh(a,i,e):new wh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Th(a),Qd(t,d)),t=d}}}var cs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);E1(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function $d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var C1=37297,R1=0;function I1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ef=new He;function P1(i){et._getMatrix(ef,et.workingColorSpace,i);let e=`mat3( ${ef.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case Ns:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function tf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+I1(i.getShaderSource(e),o)}else return r}function L1(i,e){let t=P1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function D1(i,e){let t;switch(e){case xd:t="Linear";break;case vd:t="Reinhard";break;case yd:t="Cineon";break;case Qa:t="ACESFilmic";break;case Md:t="AgX";break;case bd:t="Neutral";break;case _d:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new k;function U1(){et.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function F1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Mo(i){return i!==""}function nf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function rf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var O1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(O1,k1)}var z1=new Map;function k1(i,e){let t=We[e];if(t===void 0){let n=z1.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}var V1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sf(i){return i.replace(V1,G1)}function G1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function of(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function H1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rs?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Wa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function W1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case vr:e="ENVMAP_TYPE_CUBE";break;case fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function X1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case vr:e="ENVMAP_MODE_REFRACTION";break}return e}function q1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jc:e="ENVMAP_BLENDING_MULTIPLY";break;case md:e="ENVMAP_BLENDING_MIX";break;case gd:e="ENVMAP_BLENDING_ADD";break}return e}function Y1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Z1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=H1(t),c=W1(t),h=X1(t),d=q1(t),u=Y1(t),p=N1(t),g=F1(s),v=r.createProgram(),m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),f.length>0&&(f+=`
`)):(m=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),f=[of(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?We.tonemapping_pars_fragment:"",t.toneMapping!==_i?D1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,L1("linearToOutputTexel",t.outputColorSpace),U1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),o=Ah(o),o=nf(o,t),o=rf(o,t),a=Ah(a),a=nf(a,t),a=rf(a,t),o=sf(o),a=sf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=M+m+o,y=M+f+a,E=$d(r,r.VERTEX_SHADER,S),C=$d(r,r.FRAGMENT_SHADER,y);r.attachShader(v,E),r.attachShader(v,C),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function R(L){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(v).trim(),w=r.getShaderInfoLog(E).trim(),F=r.getShaderInfoLog(C).trim(),I=!0,T=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,E,C);else{let U=tf(r,E,"vertex"),A=tf(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+U+`
`+A)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(w===""||F==="")&&(T=!1);T&&(L.diagnostics={runnable:I,programLog:P,vertexShader:{log:w,prefix:m},fragmentShader:{log:F,prefix:f}})}r.deleteShader(E),r.deleteShader(C),b=new cs(r,v),x=B1(r,v)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(v,C1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=R1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=C,this}var K1=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=K1++,this.code=e,this.usedTimes=0}};function j1(i,e,t,n,r,s,o){let a=new zs,l=new Eh,c=new Set,h=[],d=r.logarithmicDepthBuffer,u=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,_,L,P,w){let F=P.fog,I=w.geometry,T=x.isMeshStandardMaterial?P.environment:null,U=(x.isMeshStandardMaterial?t:e).get(x.envMap||T),A=U&&U.mapping===fo?U.image.height:null,z=g[x.type];x.precision!==null&&(p=r.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,Y=V!==void 0?V.length:0,J=0;I.morphAttributes.position!==void 0&&(J=1),I.morphAttributes.normal!==void 0&&(J=2),I.morphAttributes.color!==void 0&&(J=3);let ce,j,Z,ee;if(z){let lt=ei[z];ce=lt.vertexShader,j=lt.fragmentShader}else ce=x.vertexShader,j=x.fragmentShader,l.update(x),Z=l.getVertexShaderID(x),ee=l.getFragmentShaderID(x);let H=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),K=w.isInstancedMesh===!0,Q=w.isBatchedMesh===!0,ie=!!x.map,ue=!!x.matcap,pe=!!U,G=!!x.aoMap,it=!!x.lightMap,Ue=!!x.bumpMap,Ge=!!x.normalMap,Me=!!x.displacementMap,Ze=!!x.emissiveMap,be=!!x.metalnessMap,B=!!x.roughnessMap,D=x.anisotropy>0,$=x.clearcoat>0,se=x.dispersion>0,le=x.iridescence>0,oe=x.sheen>0,Pe=x.transmission>0,xe=D&&!!x.anisotropyMap,we=$&&!!x.clearcoatMap,Qe=$&&!!x.clearcoatNormalMap,de=$&&!!x.clearcoatRoughnessMap,Te=le&&!!x.iridescenceMap,Ne=le&&!!x.iridescenceThicknessMap,Be=oe&&!!x.sheenColorMap,Ae=oe&&!!x.sheenRoughnessMap,Je=!!x.specularMap,qe=!!x.specularColorMap,ft=!!x.specularIntensityMap,W=Pe&&!!x.transmissionMap,me=Pe&&!!x.thicknessMap,re=!!x.gradientMap,ae=!!x.alphaMap,ye=x.alphaTest>0,ve=!!x.alphaHash,Xe=!!x.extensions,wt=_i;x.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(wt=i.toneMapping);let Kt={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:j,defines:x.defines,customVertexShaderID:Z,customFragmentShaderID:ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Q,batchingColor:Q&&w._colorsTexture!==null,instancing:K,instancingColor:K&&w.instanceColor!==null,instancingMorph:K&&w.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:vi,alphaToCoverage:!!x.alphaToCoverage,map:ie,matcap:ue,envMap:pe,envMapMode:pe&&U.mapping,envMapCubeUVHeight:A,aoMap:G,lightMap:it,bumpMap:Ue,normalMap:Ge,displacementMap:u&&Me,emissiveMap:Ze,normalMapObjectSpace:Ge&&x.normalMapType===Ad,normalMapTangentSpace:Ge&&x.normalMapType===ah,metalnessMap:be,roughnessMap:B,anisotropy:D,anisotropyMap:xe,clearcoat:$,clearcoatMap:we,clearcoatNormalMap:Qe,clearcoatRoughnessMap:de,dispersion:se,iridescence:le,iridescenceMap:Te,iridescenceThicknessMap:Ne,sheen:oe,sheenColorMap:Be,sheenRoughnessMap:Ae,specularMap:Je,specularColorMap:qe,specularIntensityMap:ft,transmission:Pe,transmissionMap:W,thicknessMap:me,gradientMap:re,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:ae,alphaTest:ye,alphaHash:ve,combine:x.combine,mapUv:ie&&v(x.map.channel),aoMapUv:G&&v(x.aoMap.channel),lightMapUv:it&&v(x.lightMap.channel),bumpMapUv:Ue&&v(x.bumpMap.channel),normalMapUv:Ge&&v(x.normalMap.channel),displacementMapUv:Me&&v(x.displacementMap.channel),emissiveMapUv:Ze&&v(x.emissiveMap.channel),metalnessMapUv:be&&v(x.metalnessMap.channel),roughnessMapUv:B&&v(x.roughnessMap.channel),anisotropyMapUv:xe&&v(x.anisotropyMap.channel),clearcoatMapUv:we&&v(x.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&v(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&v(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&v(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&v(x.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&v(x.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(x.sheenRoughnessMap.channel),specularMapUv:Je&&v(x.specularMap.channel),specularColorMapUv:qe&&v(x.specularColorMap.channel),specularIntensityMapUv:ft&&v(x.specularIntensityMap.channel),transmissionMapUv:W&&v(x.transmissionMap.channel),thicknessMapUv:me&&v(x.thicknessMap.channel),alphaMapUv:ae&&v(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ge||D),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!I.attributes.uv&&(ie||ae),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:O,skinning:w.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:J,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:ie&&x.map.isVideoTexture===!0&&et.getTransfer(x.map.colorSpace)===ht,decodeVideoTextureEmissive:Ze&&x.emissiveMap.isVideoTexture===!0&&et.getTransfer(x.emissiveMap.colorSpace)===ht,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ot,flipSided:x.side===Ft,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function f(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)_.push(L),_.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(M(_,x),S(_,x),_.push(i.outputColorSpace)),_.push(x.customProgramCacheKey),_.join()}function M(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapCubeUVHeight),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.morphAttributeCount),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbes),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function S(x,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){let _=g[x.type],L;if(_){let P=ei[_];L=Yi.clone(P.uniforms)}else L=x.uniforms;return L}function E(x,_){let L;for(let P=0,w=h.length;P<w;P++){let F=h[P];if(F.cacheKey===_){L=F,++L.usedTimes;break}}return L===void 0&&(L=new Z1(i,_,x,s),h.push(L)),L}function C(x){if(--x.usedTimes===0){let _=h.indexOf(x);h[_]=h[h.length-1],h.pop(),x.destroy()}}function R(x){l.remove(x)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:E,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:b}}function J1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Q1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function af(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,u,p,g,v,m){let f=i[e];return f===void 0?(f={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[e]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=m),e++,f}function a(d,u,p,g,v,m){let f=o(d,u,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(d,u,p,g,v,m){let f=o(d,u,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(d,u){t.length>1&&t.sort(d||Q1),n.length>1&&n.sort(u||af),r.length>1&&r.sort(u||af)}function h(){for(let d=e,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function $1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new lf,i.set(n,[o])):r>=s.length?(o=new lf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ce};break;case"SpotLight":t={position:new k,direction:new k,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var nv=0;function iv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rv(i){let e=new ev,t=tv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let r=new k,s=new Re,o=new Re;function a(c){let h=0,d=0,u=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,M=0,S=0,y=0,E=0,C=0,R=0;c.sort(iv);for(let x=0,_=c.length;x<_;x++){let L=c[x],P=L.color,w=L.intensity,F=L.distance,I=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=P.r*w,d+=P.g*w,u+=P.b*w;else if(L.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(L.sh.coefficients[T],w);R++}else if(L.isDirectionalLight){let T=e.get(L);if(T.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let U=L.shadow,A=t.get(L);A.shadowIntensity=U.intensity,A.shadowBias=U.bias,A.shadowNormalBias=U.normalBias,A.shadowRadius=U.radius,A.shadowMapSize=U.mapSize,n.directionalShadow[p]=A,n.directionalShadowMap[p]=I,n.directionalShadowMatrix[p]=L.shadow.matrix,M++}n.directional[p]=T,p++}else if(L.isSpotLight){let T=e.get(L);T.position.setFromMatrixPosition(L.matrixWorld),T.color.copy(P).multiplyScalar(w),T.distance=F,T.coneCos=Math.cos(L.angle),T.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),T.decay=L.decay,n.spot[v]=T;let U=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,U.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[v]=U.matrix,L.castShadow){let A=t.get(L);A.shadowIntensity=U.intensity,A.shadowBias=U.bias,A.shadowNormalBias=U.normalBias,A.shadowRadius=U.radius,A.shadowMapSize=U.mapSize,n.spotShadow[v]=A,n.spotShadowMap[v]=I,y++}v++}else if(L.isRectAreaLight){let T=e.get(L);T.color.copy(P).multiplyScalar(w),T.halfWidth.set(L.width*.5,0,0),T.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=T,m++}else if(L.isPointLight){let T=e.get(L);if(T.color.copy(L.color).multiplyScalar(L.intensity),T.distance=L.distance,T.decay=L.decay,L.castShadow){let U=L.shadow,A=t.get(L);A.shadowIntensity=U.intensity,A.shadowBias=U.bias,A.shadowNormalBias=U.normalBias,A.shadowRadius=U.radius,A.shadowMapSize=U.mapSize,A.shadowCameraNear=U.camera.near,A.shadowCameraFar=U.camera.far,n.pointShadow[g]=A,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=T,g++}else if(L.isHemisphereLight){let T=e.get(L);T.skyColor.copy(L.color).multiplyScalar(w),T.groundColor.copy(L.groundColor).multiplyScalar(w),n.hemi[f]=T,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let b=n.hash;(b.directionalLength!==p||b.pointLength!==g||b.spotLength!==v||b.rectAreaLength!==m||b.hemiLength!==f||b.numDirectionalShadows!==M||b.numPointShadows!==S||b.numSpotShadows!==y||b.numSpotMaps!==E||b.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,b.directionalLength=p,b.pointLength=g,b.spotLength=v,b.rectAreaLength=m,b.hemiLength=f,b.numDirectionalShadows=M,b.numPointShadows=S,b.numSpotShadows=y,b.numSpotMaps=E,b.numLightProbes=R,n.version=nv++)}function l(c,h){let d=0,u=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){let S=c[f];if(S.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(S.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function cf(i){let e=new rv(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function sv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new cf(i),e.set(r,[a])):s>=o.length?(a=new cf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,av=`uniform sampler2D shadow_pass;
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
}`;function lv(i,e,t){let n=new Gi,r=new _e,s=new _e,o=new nt,a=new Pa({depthPacking:Td}),l=new La,c={},h=t.maxTextureSize,d={[gi]:Ft,[Ft]:gi,[ot]:ot},u=new dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:ov,fragmentShader:av}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ke(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let f=this.type;this.render=function(C,R,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let x=i.getRenderTarget(),_=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Xn),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let w=f!==Qn&&this.type===Qn,F=f===Qn&&this.type!==Qn;for(let I=0,T=C.length;I<T;I++){let U=C[I],A=U.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;r.copy(A.mapSize);let z=A.getFrameExtents();if(r.multiply(z),s.copy(A.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/z.x),r.x=s.x*z.x,A.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/z.y),r.y=s.y*z.y,A.mapSize.y=s.y)),A.map===null||w===!0||F===!0){let Y=this.type!==Qn?{minFilter:Ht,magFilter:Ht}:{};A.map!==null&&A.map.dispose(),A.map=new Nt(r.x,r.y,Y),A.map.texture.name=U.name+".shadowMap",A.camera.updateProjectionMatrix()}i.setRenderTarget(A.map),i.clear();let V=A.getViewportCount();for(let Y=0;Y<V;Y++){let J=A.getViewport(Y);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),P.viewport(o),A.updateMatrices(U,Y),n=A.getFrustum(),y(R,b,A.camera,U,this.type)}A.isPointLightShadow!==!0&&this.type===Qn&&M(A,b),A.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(x,_,L)};function M(C,R){let b=e.update(v);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Nt(r.x,r.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,b,u,v,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,b,p,v,null)}function S(C,R,b,x){let _=null,L=b.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)_=L;else if(_=b.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let P=_.uuid,w=R.uuid,F=c[P];F===void 0&&(F={},c[P]=F);let I=F[w];I===void 0&&(I=_.clone(),F[w]=I,R.addEventListener("dispose",E)),_=I}if(_.visible=R.visible,_.wireframe=R.wireframe,x===Qn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:d[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,b.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let P=i.properties.get(_);P.light=b}return _}function y(C,R,b,x,_){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===Qn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,C.matrixWorld);let w=e.update(C),F=C.material;if(Array.isArray(F)){let I=w.groups;for(let T=0,U=I.length;T<U;T++){let A=I[T],z=F[A.materialIndex];if(z&&z.visible){let V=S(C,z,x,_);C.onBeforeShadow(i,C,R,b,w,V,A),i.renderBufferDirect(b,null,w,V,C,A),C.onAfterShadow(i,C,R,b,w,V,A)}}}else if(F.visible){let I=S(C,F,x,_);C.onBeforeShadow(i,C,R,b,w,I,null),i.renderBufferDirect(b,null,w,I,C,null),C.onAfterShadow(i,C,R,b,w,I,null)}}let P=C.children;for(let w=0,F=P.length;w<F;w++)y(P[w],R,b,x,_)}function E(C){C.target.removeEventListener("dispose",E);for(let b in c){let x=c[b],_=C.target.uuid;_ in x&&(x[_].dispose(),delete x[_])}}}var cv={[Xa]:qa,[Ya]:ja,[Za]:Ja,[lr]:Ka,[qa]:Xa,[ja]:Ya,[Ja]:Za,[Ka]:lr};function hv(i,e){function t(){let W=!1,me=new nt,re=null,ae=new nt(0,0,0,0);return{setMask:function(ye){re!==ye&&!W&&(i.colorMask(ye,ye,ye,ye),re=ye)},setLocked:function(ye){W=ye},setClear:function(ye,ve,Xe,wt,Kt){Kt===!0&&(ye*=wt,ve*=wt,Xe*=wt),me.set(ye,ve,Xe,wt),ae.equals(me)===!1&&(i.clearColor(ye,ve,Xe,wt),ae.copy(me))},reset:function(){W=!1,re=null,ae.set(-1,0,0,0)}}}function n(){let W=!1,me=!1,re=null,ae=null,ye=null;return{setReversed:function(ve){if(me!==ve){let Xe=e.get("EXT_clip_control");me?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);let wt=ye;ye=null,this.setClear(wt)}me=ve},getReversed:function(){return me},setTest:function(ve){ve?H(i.DEPTH_TEST):O(i.DEPTH_TEST)},setMask:function(ve){re!==ve&&!W&&(i.depthMask(ve),re=ve)},setFunc:function(ve){if(me&&(ve=cv[ve]),ae!==ve){switch(ve){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case ja:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ve}},setLocked:function(ve){W=ve},setClear:function(ve){ye!==ve&&(me&&(ve=1-ve),i.clearDepth(ve),ye=ve)},reset:function(){W=!1,re=null,ae=null,ye=null,me=!1}}}function r(){let W=!1,me=null,re=null,ae=null,ye=null,ve=null,Xe=null,wt=null,Kt=null;return{setTest:function(lt){W||(lt?H(i.STENCIL_TEST):O(i.STENCIL_TEST))},setMask:function(lt){me!==lt&&!W&&(i.stencilMask(lt),me=lt)},setFunc:function(lt,Bn,ai){(re!==lt||ae!==Bn||ye!==ai)&&(i.stencilFunc(lt,Bn,ai),re=lt,ae=Bn,ye=ai)},setOp:function(lt,Bn,ai){(ve!==lt||Xe!==Bn||wt!==ai)&&(i.stencilOp(lt,Bn,ai),ve=lt,Xe=Bn,wt=ai)},setLocked:function(lt){W=lt},setClear:function(lt){Kt!==lt&&(i.clearStencil(lt),Kt=lt)},reset:function(){W=!1,me=null,re=null,ae=null,ye=null,ve=null,Xe=null,wt=null,Kt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,M=null,S=null,y=null,E=null,C=null,R=new Ce(0,0,0),b=0,x=!1,_=null,L=null,P=null,w=null,F=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,U=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(A)[1]),T=U>=1):A.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),T=U>=2);let z=null,V={},Y=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),ce=new nt().fromArray(Y),j=new nt().fromArray(J);function Z(W,me,re,ae){let ye=new Uint8Array(4),ve=i.createTexture();i.bindTexture(W,ve),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<re;Xe++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(me+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return ve}let ee={};ee[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(lr),Ue(!1),Ge(Yc),H(i.CULL_FACE),G(Xn);function H(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function O(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function K(W,me){return d[W]!==me?(i.bindFramebuffer(W,me),d[W]=me,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=me),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Q(W,me){let re=p,ae=!1;if(W){re=u.get(me),re===void 0&&(re=[],u.set(me,re));let ye=W.textures;if(re.length!==ye.length||re[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Xe=ye.length;ve<Xe;ve++)re[ve]=i.COLOR_ATTACHMENT0+ve;re.length=ye.length,ae=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,ae=!0);ae&&i.drawBuffers(re)}function ie(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let ue={[ki]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};ue[ed]=i.MIN,ue[td]=i.MAX;let pe={[nd]:i.ZERO,[id]:i.ONE,[rd]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[hd]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[od]:i.DST_ALPHA,[sd]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[dd]:i.ONE_MINUS_CONSTANT_COLOR,[fd]:i.CONSTANT_ALPHA,[pd]:i.ONE_MINUS_CONSTANT_ALPHA};function G(W,me,re,ae,ye,ve,Xe,wt,Kt,lt){if(W===Xn){v===!0&&(O(i.BLEND),v=!1);return}if(v===!1&&(H(i.BLEND),v=!0),W!==Ju){if(W!==m||lt!==x){if((f!==ki||y!==ki)&&(i.blendEquation(i.FUNC_ADD),f=ki,y=ki),lt)switch(W){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}M=null,S=null,E=null,C=null,R.set(0,0,0),b=0,m=W,x=lt}return}ye=ye||me,ve=ve||re,Xe=Xe||ae,(me!==f||ye!==y)&&(i.blendEquationSeparate(ue[me],ue[ye]),f=me,y=ye),(re!==M||ae!==S||ve!==E||Xe!==C)&&(i.blendFuncSeparate(pe[re],pe[ae],pe[ve],pe[Xe]),M=re,S=ae,E=ve,C=Xe),(wt.equals(R)===!1||Kt!==b)&&(i.blendColor(wt.r,wt.g,wt.b,Kt),R.copy(wt),b=Kt),m=W,x=!1}function it(W,me){W.side===ot?O(i.CULL_FACE):H(i.CULL_FACE);let re=W.side===Ft;me&&(re=!re),Ue(re),W.blending===ar&&W.transparent===!1?G(Xn):G(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let ae=W.stencilWrite;a.setTest(ae),ae&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ze(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):O(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(W){_!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),_=W)}function Ge(W){W!==Ku?(H(i.CULL_FACE),W!==L&&(W===Yc?i.cullFace(i.BACK):W===ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):O(i.CULL_FACE),L=W}function Me(W){W!==P&&(T&&i.lineWidth(W),P=W)}function Ze(W,me,re){W?(H(i.POLYGON_OFFSET_FILL),(w!==me||F!==re)&&(i.polygonOffset(me,re),w=me,F=re)):O(i.POLYGON_OFFSET_FILL)}function be(W){W?H(i.SCISSOR_TEST):O(i.SCISSOR_TEST)}function B(W){W===void 0&&(W=i.TEXTURE0+I-1),z!==W&&(i.activeTexture(W),z=W)}function D(W,me,re){re===void 0&&(z===null?re=i.TEXTURE0+I-1:re=z);let ae=V[re];ae===void 0&&(ae={type:void 0,texture:void 0},V[re]=ae),(ae.type!==W||ae.texture!==me)&&(z!==re&&(i.activeTexture(re),z=re),i.bindTexture(W,me||ee[W]),ae.type=W,ae.texture=me)}function $(){let W=V[z];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function se(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function le(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function de(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(W){ce.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ce.copy(W))}function Ae(W){j.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),j.copy(W))}function Je(W,me){let re=c.get(me);re===void 0&&(re=new WeakMap,c.set(me,re));let ae=re.get(W);ae===void 0&&(ae=i.getUniformBlockIndex(me,W.name),re.set(W,ae))}function qe(W,me){let ae=c.get(me).get(W);l.get(me)!==ae&&(i.uniformBlockBinding(me,ae,W.__bindingPointIndex),l.set(me,ae))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},z=null,V={},d={},u=new WeakMap,p=[],g=null,v=!1,m=null,f=null,M=null,S=null,y=null,E=null,C=null,R=new Ce(0,0,0),b=0,x=!1,_=null,L=null,P=null,w=null,F=null,ce.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:H,disable:O,bindFramebuffer:K,drawBuffers:Q,useProgram:ie,setBlending:G,setMaterial:it,setFlipSided:Ue,setCullFace:Ge,setLineWidth:Me,setPolygonOffset:Ze,setScissorTest:be,activeTexture:B,bindTexture:D,unbindTexture:$,compressedTexImage2D:se,compressedTexImage3D:le,texImage2D:Te,texImage3D:Ne,updateUBOMapping:Je,uniformBlockBinding:qe,texStorage2D:Qe,texStorage3D:de,texSubImage2D:oe,texSubImage3D:Pe,compressedTexSubImage2D:xe,compressedTexSubImage3D:we,scissor:Be,viewport:Ae,reset:ft}}function uv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _e,h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,D){return p?new OffscreenCanvas(B,D):Zr("canvas")}function v(B,D,$){let se=1,le=be(B);if((le.width>$||le.height>$)&&(se=$/Math.max(le.width,le.height)),se<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let oe=Math.floor(se*le.width),Pe=Math.floor(se*le.height);d===void 0&&(d=g(oe,Pe));let xe=D?g(oe,Pe):d;return xe.width=oe,xe.height=Pe,xe.getContext("2d").drawImage(B,0,0,oe,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+oe+"x"+Pe+")."),xe}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),B;return B}function m(B){return B.generateMipmaps}function f(B){i.generateMipmap(B)}function M(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(B,D,$,se,le=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let oe=D;if(D===i.RED&&($===i.FLOAT&&(oe=i.R32F),$===i.HALF_FLOAT&&(oe=i.R16F),$===i.UNSIGNED_BYTE&&(oe=i.R8)),D===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.R8UI),$===i.UNSIGNED_SHORT&&(oe=i.R16UI),$===i.UNSIGNED_INT&&(oe=i.R32UI),$===i.BYTE&&(oe=i.R8I),$===i.SHORT&&(oe=i.R16I),$===i.INT&&(oe=i.R32I)),D===i.RG&&($===i.FLOAT&&(oe=i.RG32F),$===i.HALF_FLOAT&&(oe=i.RG16F),$===i.UNSIGNED_BYTE&&(oe=i.RG8)),D===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.RG8UI),$===i.UNSIGNED_SHORT&&(oe=i.RG16UI),$===i.UNSIGNED_INT&&(oe=i.RG32UI),$===i.BYTE&&(oe=i.RG8I),$===i.SHORT&&(oe=i.RG16I),$===i.INT&&(oe=i.RG32I)),D===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),$===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),$===i.UNSIGNED_INT&&(oe=i.RGB32UI),$===i.BYTE&&(oe=i.RGB8I),$===i.SHORT&&(oe=i.RGB16I),$===i.INT&&(oe=i.RGB32I)),D===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),$===i.UNSIGNED_INT&&(oe=i.RGBA32UI),$===i.BYTE&&(oe=i.RGBA8I),$===i.SHORT&&(oe=i.RGBA16I),$===i.INT&&(oe=i.RGBA32I)),D===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),D===i.RGBA){let Pe=le?Ns:et.getTransfer(se);$===i.FLOAT&&(oe=i.RGBA32F),$===i.HALF_FLOAT&&(oe=i.RGBA16F),$===i.UNSIGNED_BYTE&&(oe=Pe===ht?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function y(B,D){let $;return B?D===null||D===$n||D===yr?$=i.DEPTH24_STENCIL8:D===Qt?$=i.DEPTH32F_STENCIL8:D===ss&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===$n||D===yr?$=i.DEPTH_COMPONENT24:D===Qt?$=i.DEPTH_COMPONENT32F:D===ss&&($=i.DEPTH_COMPONENT16),$}function E(B,D){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ht&&B.minFilter!==bt?Math.log2(Math.max(D.width,D.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?D.mipmaps.length:1}function C(B){let D=B.target;D.removeEventListener("dispose",C),b(D),D.isVideoTexture&&h.delete(D)}function R(B){let D=B.target;D.removeEventListener("dispose",R),_(D)}function b(B){let D=n.get(B);if(D.__webglInit===void 0)return;let $=B.source,se=u.get($);if(se){let le=se[D.__cacheKey];le.usedTimes--,le.usedTimes===0&&x(B),Object.keys(se).length===0&&u.delete($)}n.remove(B)}function x(B){let D=n.get(B);i.deleteTexture(D.__webglTexture);let $=B.source,se=u.get($);delete se[D.__cacheKey],o.memory.textures--}function _(B){let D=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(D.__webglFramebuffer[se]))for(let le=0;le<D.__webglFramebuffer[se].length;le++)i.deleteFramebuffer(D.__webglFramebuffer[se][le]);else i.deleteFramebuffer(D.__webglFramebuffer[se]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[se])}else{if(Array.isArray(D.__webglFramebuffer))for(let se=0;se<D.__webglFramebuffer.length;se++)i.deleteFramebuffer(D.__webglFramebuffer[se]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let se=0;se<D.__webglColorRenderbuffer.length;se++)D.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[se]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let $=B.textures;for(let se=0,le=$.length;se<le;se++){let oe=n.get($[se]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove($[se])}n.remove(B)}let L=0;function P(){L=0}function w(){let B=L;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),L+=1,B}function F(B){let D=[];return D.push(B.wrapS),D.push(B.wrapT),D.push(B.wrapR||0),D.push(B.magFilter),D.push(B.minFilter),D.push(B.anisotropy),D.push(B.internalFormat),D.push(B.format),D.push(B.type),D.push(B.generateMipmaps),D.push(B.premultiplyAlpha),D.push(B.flipY),D.push(B.unpackAlignment),D.push(B.colorSpace),D.join()}function I(B,D){let $=n.get(B);if(B.isVideoTexture&&Me(B),B.isRenderTargetTexture===!1&&B.version>0&&$.__version!==B.version){let se=B.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j($,B,D);return}}t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+D)}function T(B,D){let $=n.get(B);if(B.version>0&&$.__version!==B.version){j($,B,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+D)}function U(B,D){let $=n.get(B);if(B.version>0&&$.__version!==B.version){j($,B,D);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+D)}function A(B,D){let $=n.get(B);if(B.version>0&&$.__version!==B.version){Z($,B,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+D)}let z={[xi]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},V={[Ht]:i.NEAREST,[Sd]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[bt]:i.LINEAR,[nl]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},Y={[Ed]:i.NEVER,[Dd]:i.ALWAYS,[Cd]:i.LESS,[lh]:i.LEQUAL,[Rd]:i.EQUAL,[Ld]:i.GEQUAL,[Id]:i.GREATER,[Pd]:i.NOTEQUAL};function J(B,D){if(D.type===Qt&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===bt||D.magFilter===nl||D.magFilter===po||D.magFilter===qn||D.minFilter===bt||D.minFilter===nl||D.minFilter===po||D.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,z[D.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,z[D.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,z[D.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,V[D.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,V[D.minFilter]),D.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Y[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Ht||D.minFilter!==po&&D.minFilter!==qn||D.type===Qt&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function ce(B,D){let $=!1;B.__webglInit===void 0&&(B.__webglInit=!0,D.addEventListener("dispose",C));let se=D.source,le=u.get(se);le===void 0&&(le={},u.set(se,le));let oe=F(D);if(oe!==B.__cacheKey){le[oe]===void 0&&(le[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),le[oe].usedTimes++;let Pe=le[B.__cacheKey];Pe!==void 0&&(le[B.__cacheKey].usedTimes--,Pe.usedTimes===0&&x(D)),B.__cacheKey=oe,B.__webglTexture=le[oe].texture}return $}function j(B,D,$){let se=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(se=i.TEXTURE_3D);let le=ce(B,D),oe=D.source;t.bindTexture(se,B.__webglTexture,i.TEXTURE0+$);let Pe=n.get(oe);if(oe.version!==Pe.__version||le===!0){t.activeTexture(i.TEXTURE0+$);let xe=et.getPrimaries(et.workingColorSpace),we=D.colorSpace===Mi?null:et.getPrimaries(D.colorSpace),Qe=D.colorSpace===Mi||xe===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let de=v(D.image,!1,r.maxTextureSize);de=Ze(D,de);let Te=s.convert(D.format,D.colorSpace),Ne=s.convert(D.type),Be=S(D.internalFormat,Te,Ne,D.colorSpace,D.isVideoTexture);J(se,D);let Ae,Je=D.mipmaps,qe=D.isVideoTexture!==!0,ft=Pe.__version===void 0||le===!0,W=oe.dataReady,me=E(D,de);if(D.isDepthTexture)Be=y(D.format===cr,D.type),ft&&(qe?t.texStorage2D(i.TEXTURE_2D,1,Be,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Be,de.width,de.height,0,Te,Ne,null));else if(D.isDataTexture)if(Je.length>0){qe&&ft&&t.texStorage2D(i.TEXTURE_2D,me,Be,Je[0].width,Je[0].height);for(let re=0,ae=Je.length;re<ae;re++)Ae=Je[re],qe?W&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ae.width,Ae.height,Te,Ne,Ae.data):t.texImage2D(i.TEXTURE_2D,re,Be,Ae.width,Ae.height,0,Te,Ne,Ae.data);D.generateMipmaps=!1}else qe?(ft&&t.texStorage2D(i.TEXTURE_2D,me,Be,de.width,de.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de.width,de.height,Te,Ne,de.data)):t.texImage2D(i.TEXTURE_2D,0,Be,de.width,de.height,0,Te,Ne,de.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){qe&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Be,Je[0].width,Je[0].height,de.depth);for(let re=0,ae=Je.length;re<ae;re++)if(Ae=Je[re],D.format!==ln)if(Te!==null)if(qe){if(W)if(D.layerUpdates.size>0){let ye=gh(Ae.width,Ae.height,D.format,D.type);for(let ve of D.layerUpdates){let Xe=Ae.data.subarray(ve*ye/Ae.data.BYTES_PER_ELEMENT,(ve+1)*ye/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,ve,Ae.width,Ae.height,1,Te,Xe)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Ae.width,Ae.height,de.depth,Te,Ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Be,Ae.width,Ae.height,de.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qe?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Ae.width,Ae.height,de.depth,Te,Ne,Ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Be,Ae.width,Ae.height,de.depth,0,Te,Ne,Ae.data)}else{qe&&ft&&t.texStorage2D(i.TEXTURE_2D,me,Be,Je[0].width,Je[0].height);for(let re=0,ae=Je.length;re<ae;re++)Ae=Je[re],D.format!==ln?Te!==null?qe?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Ae.width,Ae.height,Te,Ae.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Be,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qe?W&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Ae.width,Ae.height,Te,Ne,Ae.data):t.texImage2D(i.TEXTURE_2D,re,Be,Ae.width,Ae.height,0,Te,Ne,Ae.data)}else if(D.isDataArrayTexture)if(qe){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Be,de.width,de.height,de.depth),W)if(D.layerUpdates.size>0){let re=gh(de.width,de.height,D.format,D.type);for(let ae of D.layerUpdates){let ye=de.data.subarray(ae*re/de.data.BYTES_PER_ELEMENT,(ae+1)*re/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,de.width,de.height,1,Te,Ne,ye)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Te,Ne,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,de.width,de.height,de.depth,0,Te,Ne,de.data);else if(D.isData3DTexture)qe?(ft&&t.texStorage3D(i.TEXTURE_3D,me,Be,de.width,de.height,de.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Te,Ne,de.data)):t.texImage3D(i.TEXTURE_3D,0,Be,de.width,de.height,de.depth,0,Te,Ne,de.data);else if(D.isFramebufferTexture){if(ft)if(qe)t.texStorage2D(i.TEXTURE_2D,me,Be,de.width,de.height);else{let re=de.width,ae=de.height;for(let ye=0;ye<me;ye++)t.texImage2D(i.TEXTURE_2D,ye,Be,re,ae,0,Te,Ne,null),re>>=1,ae>>=1}}else if(Je.length>0){if(qe&&ft){let re=be(Je[0]);t.texStorage2D(i.TEXTURE_2D,me,Be,re.width,re.height)}for(let re=0,ae=Je.length;re<ae;re++)Ae=Je[re],qe?W&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Te,Ne,Ae):t.texImage2D(i.TEXTURE_2D,re,Be,Te,Ne,Ae);D.generateMipmaps=!1}else if(qe){if(ft){let re=be(de);t.texStorage2D(i.TEXTURE_2D,me,Be,re.width,re.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ne,de)}else t.texImage2D(i.TEXTURE_2D,0,Be,Te,Ne,de);m(D)&&f(se),Pe.__version=oe.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function Z(B,D,$){if(D.image.length!==6)return;let se=ce(B,D),le=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+$);let oe=n.get(le);if(le.version!==oe.__version||se===!0){t.activeTexture(i.TEXTURE0+$);let Pe=et.getPrimaries(et.workingColorSpace),xe=D.colorSpace===Mi?null:et.getPrimaries(D.colorSpace),we=D.colorSpace===Mi||Pe===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Qe=D.isCompressedTexture||D.image[0].isCompressedTexture,de=D.image[0]&&D.image[0].isDataTexture,Te=[];for(let ae=0;ae<6;ae++)!Qe&&!de?Te[ae]=v(D.image[ae],!0,r.maxCubemapSize):Te[ae]=de?D.image[ae].image:D.image[ae],Te[ae]=Ze(D,Te[ae]);let Ne=Te[0],Be=s.convert(D.format,D.colorSpace),Ae=s.convert(D.type),Je=S(D.internalFormat,Be,Ae,D.colorSpace),qe=D.isVideoTexture!==!0,ft=oe.__version===void 0||se===!0,W=le.dataReady,me=E(D,Ne);J(i.TEXTURE_CUBE_MAP,D);let re;if(Qe){qe&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Je,Ne.width,Ne.height);for(let ae=0;ae<6;ae++){re=Te[ae].mipmaps;for(let ye=0;ye<re.length;ye++){let ve=re[ye];D.format!==ln?Be!==null?qe?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,0,0,ve.width,ve.height,Be,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,Je,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,0,0,ve.width,ve.height,Be,Ae,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye,Je,ve.width,ve.height,0,Be,Ae,ve.data)}}}else{if(re=D.mipmaps,qe&&ft){re.length>0&&me++;let ae=be(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,Je,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(de){qe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Te[ae].width,Te[ae].height,Be,Ae,Te[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,Te[ae].width,Te[ae].height,0,Be,Ae,Te[ae].data);for(let ye=0;ye<re.length;ye++){let Xe=re[ye].image[ae].image;qe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,0,0,Xe.width,Xe.height,Be,Ae,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,Je,Xe.width,Xe.height,0,Be,Ae,Xe.data)}}else{qe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Be,Ae,Te[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Je,Be,Ae,Te[ae]);for(let ye=0;ye<re.length;ye++){let ve=re[ye];qe?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,0,0,Be,Ae,ve.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ye+1,Je,Be,Ae,ve.image[ae])}}}m(D)&&f(i.TEXTURE_CUBE_MAP),oe.__version=le.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function ee(B,D,$,se,le,oe){let Pe=s.convert($.format,$.colorSpace),xe=s.convert($.type),we=S($.internalFormat,Pe,xe,$.colorSpace),Qe=n.get(D),de=n.get($);if(de.__renderTarget=D,!Qe.__hasExternalTextures){let Te=Math.max(1,D.width>>oe),Ne=Math.max(1,D.height>>oe);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,oe,we,Te,Ne,D.depth,0,Pe,xe,null):t.texImage2D(le,oe,we,Te,Ne,0,Pe,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),Ge(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,le,de.__webglTexture,0,Ue(D)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,le,de.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function H(B,D,$){if(i.bindRenderbuffer(i.RENDERBUFFER,B),D.depthBuffer){let se=D.depthTexture,le=se&&se.isDepthTexture?se.type:null,oe=y(D.stencilBuffer,le),Pe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=Ue(D);Ge(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,oe,D.width,D.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,oe,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,oe,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,B)}else{let se=D.textures;for(let le=0;le<se.length;le++){let oe=se[le],Pe=s.convert(oe.format,oe.colorSpace),xe=s.convert(oe.type),we=S(oe.internalFormat,Pe,xe,oe.colorSpace),Qe=Ue(D);$&&Ge(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,we,D.width,D.height):Ge(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,we,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,we,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function O(B,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let se=n.get(D.depthTexture);se.__renderTarget=D,(!se.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),I(D.depthTexture,0);let le=se.__webglTexture,oe=Ue(D);if(D.depthTexture.format===or)Ge(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(D.depthTexture.format===cr)Ge(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function K(B){let D=n.get(B),$=B.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==B.depthTexture){let se=B.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),se){let le=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,se.removeEventListener("dispose",le)};se.addEventListener("dispose",le),D.__depthDisposeCallback=le}D.__boundDepthTexture=se}if(B.depthTexture&&!D.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");O(D.__webglFramebuffer,B)}else if($){D.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[se]),D.__webglDepthbuffer[se]===void 0)D.__webglDepthbuffer[se]=i.createRenderbuffer(),H(D.__webglDepthbuffer[se],B,!1);else{let le=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=D.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),H(D.__webglDepthbuffer,B,!1);else{let se=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(B,D,$){let se=n.get(B);D!==void 0&&ee(se.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&K(B)}function ie(B){let D=B.texture,$=n.get(B),se=n.get(D);B.addEventListener("dispose",R);let le=B.textures,oe=B.isWebGLCubeRenderTarget===!0,Pe=le.length>1;if(Pe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=D.version,o.memory.textures++),oe){$.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(D.mipmaps&&D.mipmaps.length>0){$.__webglFramebuffer[xe]=[];for(let we=0;we<D.mipmaps.length;we++)$.__webglFramebuffer[xe][we]=i.createFramebuffer()}else $.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){$.__webglFramebuffer=[];for(let xe=0;xe<D.mipmaps.length;xe++)$.__webglFramebuffer[xe]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let xe=0,we=le.length;xe<we;xe++){let Qe=n.get(le[xe]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&Ge(B)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let xe=0;xe<le.length;xe++){let we=le[xe];$.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[xe]);let Qe=s.convert(we.format,we.colorSpace),de=s.convert(we.type),Te=S(we.internalFormat,Qe,de,we.colorSpace,B.isXRRenderTarget===!0),Ne=Ue(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Te,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,$.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),H($.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),J(i.TEXTURE_CUBE_MAP,D);for(let xe=0;xe<6;xe++)if(D.mipmaps&&D.mipmaps.length>0)for(let we=0;we<D.mipmaps.length;we++)ee($.__webglFramebuffer[xe][we],B,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,we);else ee($.__webglFramebuffer[xe],B,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(D)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let xe=0,we=le.length;xe<we;xe++){let Qe=le[xe],de=n.get(Qe);t.bindTexture(i.TEXTURE_2D,de.__webglTexture),J(i.TEXTURE_2D,Qe),ee($.__webglFramebuffer,B,Qe,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),m(Qe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(xe=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,se.__webglTexture),J(xe,D),D.mipmaps&&D.mipmaps.length>0)for(let we=0;we<D.mipmaps.length;we++)ee($.__webglFramebuffer[we],B,D,i.COLOR_ATTACHMENT0,xe,we);else ee($.__webglFramebuffer,B,D,i.COLOR_ATTACHMENT0,xe,0);m(D)&&f(xe),t.unbindTexture()}B.depthBuffer&&K(B)}function ue(B){let D=B.textures;for(let $=0,se=D.length;$<se;$++){let le=D[$];if(m(le)){let oe=M(B),Pe=n.get(le).__webglTexture;t.bindTexture(oe,Pe),f(oe),t.unbindTexture()}}}let pe=[],G=[];function it(B){if(B.samples>0){if(Ge(B)===!1){let D=B.textures,$=B.width,se=B.height,le=i.COLOR_BUFFER_BIT,oe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(B),xe=D.length>1;if(xe)for(let we=0;we<D.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let we=0;we<D.length;we++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);let Qe=n.get(D[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,$,se,0,0,$,se,le,i.NEAREST),l===!0&&(pe.length=0,G.length=0,pe.push(i.COLOR_ATTACHMENT0+we),B.depthBuffer&&B.resolveDepthBuffer===!1&&(pe.push(oe),G.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let we=0;we<D.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[we]);let Qe=n.get(D[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let D=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Ue(B){return Math.min(r.maxSamples,B.samples)}function Ge(B){let D=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Me(B){let D=o.render.frame;h.get(B)!==D&&(h.set(B,D),B.update())}function Ze(B,D){let $=B.colorSpace,se=B.format,le=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||$!==vi&&$!==Mi&&(et.getTransfer($)===ht?(se!==ln||le!==Ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),D}function be(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=P,this.setTexture2D=I,this.setTexture2DArray=T,this.setTexture3D=U,this.setTextureCube=A,this.rebindTextures=Q,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ge}function dv(i,e){function t(n,r=Mi){let s,o=et.getTransfer(r);if(n===Ln)return i.UNSIGNED_BYTE;if(n===rl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qc)return i.BYTE;if(n===$c)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Qt)return i.FLOAT;if(n===kt)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===nh)return i.RGB;if(n===ln)return i.RGBA;if(n===ih)return i.LUMINANCE;if(n===rh)return i.LUMINANCE_ALPHA;if(n===or)return i.DEPTH_COMPONENT;if(n===cr)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===al)return i.RED_INTEGER;if(n===sh)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===mo||n===go||n===xo||n===vo)if(o===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===mo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===vo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===mo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===vo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===dl||n===fl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===hl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===pl||n===ml)return o===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===gl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xl||n===vl||n===yl||n===_l||n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Il)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===xl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return o===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yo||n===Pl||n===Ll)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===yo)return o===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oh||n===Dl||n===Ul||n===Nl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var fv={type:"move"},bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mv=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new _t,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new dt({vertexShader:pv,fragmentShader:mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends yi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,v=new Rh,m=t.getContextAttributes(),f=null,M=null,S=[],y=[],E=new _e,C=null,R=new Lt;R.viewport=new nt;let b=new Lt;b.viewport=new nt;let x=[R,b],_=new Ga,L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Z=S[j];return Z===void 0&&(Z=new bo,S[j]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(j){let Z=S[j];return Z===void 0&&(Z=new bo,S[j]=Z),Z.getGripSpace()},this.getHand=function(j){let Z=S[j];return Z===void 0&&(Z=new bo,S[j]=Z),Z.getHandSpace()};function w(j){let Z=y.indexOf(j.inputSource);if(Z===-1)return;let ee=S[Z];ee!==void 0&&(ee.update(j.inputSource,j.frame,c||o),ee.dispatchEvent({type:j.type,data:j.inputSource}))}function F(){r.removeEventListener("select",w),r.removeEventListener("selectstart",w),r.removeEventListener("selectend",w),r.removeEventListener("squeeze",w),r.removeEventListener("squeezestart",w),r.removeEventListener("squeezeend",w),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",I);for(let j=0;j<S.length;j++){let Z=y[j];Z!==null&&(y[j]=null,S[j].disconnect(Z))}L=null,P=null,v.reset(),e.setRenderTarget(f),p=null,u=null,d=null,r=null,M=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",w),r.addEventListener("selectstart",w),r.addEventListener("selectend",w),r.addEventListener("squeeze",w),r.addEventListener("squeezestart",w),r.addEventListener("squeezeend",w),r.addEventListener("end",F),r.addEventListener("inputsourceschange",I),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0){let Z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Z),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Nt(p.framebufferWidth,p.framebufferHeight,{format:ln,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Z=null,ee=null,H=null;m.depth&&(H=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Z=m.stencil?cr:or,ee=m.stencil?yr:$n);let O={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:s};d=new XRWebGLBinding(r,t),u=d.createProjectionLayer(O),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Nt(u.textureWidth,u.textureHeight,{format:ln,type:Ln,depthTexture:new dr(u.textureWidth,u.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(j){for(let Z=0;Z<j.removed.length;Z++){let ee=j.removed[Z],H=y.indexOf(ee);H>=0&&(y[H]=null,S[H].disconnect(ee))}for(let Z=0;Z<j.added.length;Z++){let ee=j.added[Z],H=y.indexOf(ee);if(H===-1){for(let K=0;K<S.length;K++)if(K>=y.length){y.push(ee),H=K;break}else if(y[K]===null){y[K]=ee,H=K;break}if(H===-1)break}let O=S[H];O&&O.connect(ee)}}let T=new k,U=new k;function A(j,Z,ee){T.setFromMatrixPosition(Z.matrixWorld),U.setFromMatrixPosition(ee.matrixWorld);let H=T.distanceTo(U),O=Z.projectionMatrix.elements,K=ee.projectionMatrix.elements,Q=O[14]/(O[10]-1),ie=O[14]/(O[10]+1),ue=(O[9]+1)/O[5],pe=(O[9]-1)/O[5],G=(O[8]-1)/O[0],it=(K[8]+1)/K[0],Ue=Q*G,Ge=Q*it,Me=H/(-G+it),Ze=Me*-G;if(Z.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ze),j.translateZ(Me),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),O[10]===-1)j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let be=Q+Me,B=ie+Me,D=Ue-Ze,$=Ge+(H-Ze),se=ue*ie/B*be,le=pe*ie/B*be;j.projectionMatrix.makePerspective(D,$,se,le,be,B),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function z(j,Z){Z===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(Z.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let Z=j.near,ee=j.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(ee=v.depthFar)),_.near=b.near=R.near=Z,_.far=b.far=R.far=ee,(L!==_.near||P!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),L=_.near,P=_.far),R.layers.mask=j.layers.mask|2,b.layers.mask=j.layers.mask|4,_.layers.mask=R.layers.mask|b.layers.mask;let H=j.parent,O=_.cameras;z(_,H);for(let K=0;K<O.length;K++)z(O[K],H);O.length===2?A(_,R,b):_.projectionMatrix.copy(R.projectionMatrix),V(j,_,H)};function V(j,Z,ee){ee===null?j.matrix.copy(Z.matrixWorld):(j.matrix.copy(ee.matrixWorld),j.matrix.invert(),j.matrix.multiply(Z.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Z.projectionMatrix),j.projectionMatrixInverse.copy(Z.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=hr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Y=null;function J(j,Z){if(h=Z.getViewerPose(c||o),g=Z,h!==null){let ee=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let H=!1;ee.length!==_.cameras.length&&(_.cameras.length=0,H=!0);for(let K=0;K<ee.length;K++){let Q=ee[K],ie=null;if(p!==null)ie=p.getViewport(Q);else{let pe=d.getViewSubImage(u,Q);ie=pe.viewport,K===0&&(e.setRenderTargetTextures(M,pe.colorTexture,u.ignoreDepthValues?void 0:pe.depthStencilTexture),e.setRenderTarget(M))}let ue=x[K];ue===void 0&&(ue=new Lt,ue.layers.enable(K),ue.viewport=new nt,x[K]=ue),ue.matrix.fromArray(Q.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(Q.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(ie.x,ie.y,ie.width,ie.height),K===0&&(_.matrix.copy(ue.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),H===!0&&_.cameras.push(ue)}let O=r.enabledFeatures;if(O&&O.includes("depth-sensing")){let K=d.getDepthInformation(ee[0]);K&&K.isValid&&K.texture&&v.init(e,K,r.renderState)}}for(let ee=0;ee<S.length;ee++){let H=y[ee],O=S[ee];H!==null&&O!==void 0&&O.update(H,Z,c||o)}Y&&Y(j,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),g=null}let ce=new hf;ce.setAnimationLoop(J),this.setAnimationLoop=function(j){Y=j},this.dispose=function(){}}},Sr=new Mn,gv=new Re;function xv(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,dh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,M,S,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),d(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,M,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ft&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ft&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=e.get(f),S=M.envMap,y=M.envMapRotation;S&&(m.envMap.value=S,Sr.copy(y),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),m.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(Sr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ft&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function vv(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let y=S.program;n.uniformBlockBinding(M,y)}function c(M,S){let y=r[M.id];y===void 0&&(g(M),y=h(M),r[M.id]=y,M.addEventListener("dispose",m));let E=S.program;n.updateUBOMapping(M,E);let C=e.render.frame;s[M.id]!==C&&(u(M),s[M.id]=C)}function h(M){let S=d();M.__bindingPointIndex=S;let y=i.createBuffer(),E=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){let S=r[M.id],y=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,R=y.length;C<R;C++){let b=Array.isArray(y[C])?y[C]:[y[C]];for(let x=0,_=b.length;x<_;x++){let L=b[x];if(p(L,C,x,E)===!0){let P=L.__offset,w=Array.isArray(L.value)?L.value:[L.value],F=0;for(let I=0;I<w.length;I++){let T=w[I],U=v(T);typeof T=="number"||typeof T=="boolean"?(L.__data[0]=T,i.bufferSubData(i.UNIFORM_BUFFER,P+F,L.__data)):T.isMatrix3?(L.__data[0]=T.elements[0],L.__data[1]=T.elements[1],L.__data[2]=T.elements[2],L.__data[3]=0,L.__data[4]=T.elements[3],L.__data[5]=T.elements[4],L.__data[6]=T.elements[5],L.__data[7]=0,L.__data[8]=T.elements[6],L.__data[9]=T.elements[7],L.__data[10]=T.elements[8],L.__data[11]=0):(T.toArray(L.__data,F),F+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,S,y,E){let C=M.value,R=S+"_"+y;if(E[R]===void 0)return typeof C=="number"||typeof C=="boolean"?E[R]=C:E[R]=C.clone(),!0;{let b=E[R];if(typeof C=="number"||typeof C=="boolean"){if(b!==C)return E[R]=C,!0}else if(b.equals(C)===!1)return b.copy(C),!0}return!1}function g(M){let S=M.uniforms,y=0,E=16;for(let R=0,b=S.length;R<b;R++){let x=Array.isArray(S[R])?S[R]:[S[R]];for(let _=0,L=x.length;_<L;_++){let P=x[_],w=Array.isArray(P.value)?P.value:[P.value];for(let F=0,I=w.length;F<I;F++){let T=w[F],U=v(T),A=y%E,z=A%U.boundary,V=A+z;y+=z,V!==0&&E-V<U.storage&&(y+=E-V),P.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=U.storage}}}let C=y%E;return C>0&&(y+=E-C),M.__size=y,M.__cache={},this}function v(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function f(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var zl=class{constructor(e={}){let{canvas:t=Ud(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=At,this.toneMapping=_i,this.toneMappingExposure=1;let y=this,E=!1,C=0,R=0,b=null,x=-1,_=null,L=new nt,P=new nt,w=null,F=new Ce(0),I=0,T=t.width,U=t.height,A=1,z=null,V=null,Y=new nt(0,0,T,U),J=new nt(0,0,T,U),ce=!1,j=new Gi,Z=!1,ee=!1,H=new Re,O=new Re,K=new k,Q=new nt,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function pe(){return b===null?A:1}let G=n;function it(N,X){return t.getContext(N,X)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ha}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ve,!1),G===null){let X="webgl2";if(G=it(X,N),G===null)throw it(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Ue,Ge,Me,Ze,be,B,D,$,se,le,oe,Pe,xe,we,Qe,de,Te,Ne,Be,Ae,Je,qe,ft,W;function me(){Ue=new Nx(G),Ue.init(),qe=new dv(G,Ue),Ge=new Rx(G,Ue,e,qe),Me=new hv(G,Ue),Ge.reverseDepthBuffer&&u&&Me.buffers.depth.setReversed(!0),Ze=new Ox(G),be=new J1,B=new uv(G,Ue,Me,be,Ge,qe,Ze),D=new Px(y),$=new Ux(y),se=new Xm(G),ft=new Ex(G,se),le=new Fx(G,se,Ze,ft),oe=new kx(G,le,se,Ze),Be=new zx(G,Ge,B),de=new Ix(be),Pe=new j1(y,D,$,Ue,Ge,ft,de),xe=new xv(y,be),we=new $1,Qe=new sv(Ue),Ne=new Ax(y,D,$,Me,oe,p,l),Te=new lv(y,oe,Ge),W=new vv(G,Ze,Ge,Me),Ae=new Cx(G,Ue,Ze),Je=new Bx(G,Ue,Ze),Ze.programs=Pe.programs,y.capabilities=Ge,y.extensions=Ue,y.properties=be,y.renderLists=we,y.shadowMap=Te,y.state=Me,y.info=Ze}me();let re=new Ih(y,G);this.xr=re,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let N=Ue.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=Ue.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(N){N!==void 0&&(A=N,this.setSize(T,U,!1))},this.getSize=function(N){return N.set(T,U)},this.setSize=function(N,X,te=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=N,U=X,t.width=Math.floor(N*A),t.height=Math.floor(X*A),te===!0&&(t.style.width=N+"px",t.style.height=X+"px"),this.setViewport(0,0,N,X)},this.getDrawingBufferSize=function(N){return N.set(T*A,U*A).floor()},this.setDrawingBufferSize=function(N,X,te){T=N,U=X,A=te,t.width=Math.floor(N*te),t.height=Math.floor(X*te),this.setViewport(0,0,N,X)},this.getCurrentViewport=function(N){return N.copy(L)},this.getViewport=function(N){return N.copy(Y)},this.setViewport=function(N,X,te,ne){N.isVector4?Y.set(N.x,N.y,N.z,N.w):Y.set(N,X,te,ne),Me.viewport(L.copy(Y).multiplyScalar(A).round())},this.getScissor=function(N){return N.copy(J)},this.setScissor=function(N,X,te,ne){N.isVector4?J.set(N.x,N.y,N.z,N.w):J.set(N,X,te,ne),Me.scissor(P.copy(J).multiplyScalar(A).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(N){Me.setScissorTest(ce=N)},this.setOpaqueSort=function(N){z=N},this.setTransparentSort=function(N){V=N},this.getClearColor=function(N){return N.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(N=!0,X=!0,te=!0){let ne=0;if(N){let q=!1;if(b!==null){let he=b.texture.format;q=he===cl||he===ll||he===al}if(q){let he=b.texture.type,ge=he===Ln||he===$n||he===ss||he===yr||he===rl||he===sl,Se=Ne.getClearColor(),Ee=Ne.getClearAlpha(),Oe=Se.r,ke=Se.g,Le=Se.b;ge?(g[0]=Oe,g[1]=ke,g[2]=Le,g[3]=Ee,G.clearBufferuiv(G.COLOR,0,g)):(v[0]=Oe,v[1]=ke,v[2]=Le,v[3]=Ee,G.clearBufferiv(G.COLOR,0,v))}else ne|=G.COLOR_BUFFER_BIT}X&&(ne|=G.DEPTH_BUFFER_BIT),te&&(ne|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Ne.dispose(),we.dispose(),Qe.dispose(),be.dispose(),D.dispose(),$.dispose(),oe.dispose(),ft.dispose(),W.dispose(),Pe.dispose(),re.dispose(),re.removeEventListener("sessionstart",ru),re.removeEventListener("sessionend",su),$i.stop()};function ae(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let N=Ze.autoReset,X=Te.enabled,te=Te.autoUpdate,ne=Te.needsUpdate,q=Te.type;me(),Ze.autoReset=N,Te.enabled=X,Te.autoUpdate=te,Te.needsUpdate=ne,Te.type=q}function ve(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Xe(N){let X=N.target;X.removeEventListener("dispose",Xe),wt(X)}function wt(N){Kt(N),be.remove(N)}function Kt(N){let X=be.get(N).programs;X!==void 0&&(X.forEach(function(te){Pe.releaseProgram(te)}),N.isShaderMaterial&&Pe.releaseShaderCache(N))}this.renderBufferDirect=function(N,X,te,ne,q,he){X===null&&(X=ie);let ge=q.isMesh&&q.matrixWorld.determinant()<0,Se=Dp(N,X,te,ne,q);Me.setMaterial(ne,ge);let Ee=te.index,Oe=1;if(ne.wireframe===!0){if(Ee=le.getWireframeAttribute(te),Ee===void 0)return;Oe=2}let ke=te.drawRange,Le=te.attributes.position,$e=ke.start*Oe,rt=(ke.start+ke.count)*Oe;he!==null&&($e=Math.max($e,he.start*Oe),rt=Math.min(rt,(he.start+he.count)*Oe)),Ee!==null?($e=Math.max($e,0),rt=Math.min(rt,Ee.count)):Le!=null&&($e=Math.max($e,0),rt=Math.min(rt,Le.count));let It=rt-$e;if(It<0||It===1/0)return;ft.setup(q,ne,Se,te,Ee);let Tt,tt=Ae;if(Ee!==null&&(Tt=se.get(Ee),tt=Je,tt.setIndex(Tt)),q.isMesh)ne.wireframe===!0?(Me.setLineWidth(ne.wireframeLinewidth*pe()),tt.setMode(G.LINES)):tt.setMode(G.TRIANGLES);else if(q.isLine){let De=ne.linewidth;De===void 0&&(De=1),Me.setLineWidth(De*pe()),q.isLineSegments?tt.setMode(G.LINES):q.isLineLoop?tt.setMode(G.LINE_LOOP):tt.setMode(G.LINE_STRIP)}else q.isPoints?tt.setMode(G.POINTS):q.isSprite&&tt.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)tt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))tt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let De=q._multiDrawStarts,Gt=q._multiDrawCounts,st=q._multiDrawCount,On=Ee?se.get(Ee).bytesPerElement:1,Dr=be.get(ne).currentProgram.getUniforms();for(let vn=0;vn<st;vn++)Dr.setValue(G,"_gl_DrawID",vn),tt.render(De[vn]/On,Gt[vn])}else if(q.isInstancedMesh)tt.renderInstances($e,It,q.count);else if(te.isInstancedBufferGeometry){let De=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Gt=Math.min(te.instanceCount,De);tt.renderInstances($e,It,Gt)}else tt.render($e,It)};function lt(N,X,te){N.transparent===!0&&N.side===ot&&N.forceSinglePass===!1?(N.side=Ft,N.needsUpdate=!0,Oo(N,X,te),N.side=gi,N.needsUpdate=!0,Oo(N,X,te),N.side=ot):Oo(N,X,te)}this.compile=function(N,X,te=null){te===null&&(te=N),f=Qe.get(te),f.init(X),S.push(f),te.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),N!==te&&N.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights();let ne=new Set;return N.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let he=q.material;if(he)if(Array.isArray(he))for(let ge=0;ge<he.length;ge++){let Se=he[ge];lt(Se,te,q),ne.add(Se)}else lt(he,te,q),ne.add(he)}),S.pop(),f=null,ne},this.compileAsync=function(N,X,te=null){let ne=this.compile(N,X,te);return new Promise(q=>{function he(){if(ne.forEach(function(ge){be.get(ge).currentProgram.isReady()&&ne.delete(ge)}),ne.size===0){q(N);return}setTimeout(he,10)}Ue.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Bn=null;function ai(N){Bn&&Bn(N)}function ru(){$i.stop()}function su(){$i.start()}let $i=new hf;$i.setAnimationLoop(ai),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(N){Bn=N,re.setAnimationLoop(N),N===null?$i.stop():$i.start()},re.addEventListener("sessionstart",ru),re.addEventListener("sessionend",su),this.render=function(N,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(X),X=re.getCamera()),N.isScene===!0&&N.onBeforeRender(y,N,X,b),f=Qe.get(N,S.length),f.init(X),S.push(f),O.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),j.setFromProjectionMatrix(O),ee=this.localClippingEnabled,Z=de.init(this.clippingPlanes,ee),m=we.get(N,M.length),m.init(),M.push(m),re.enabled===!0&&re.isPresenting===!0){let he=y.xr.getDepthSensingMesh();he!==null&&oc(he,X,-1/0,y.sortObjects)}oc(N,X,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(z,V),ue=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,ue&&Ne.addToRenderList(m,N),this.info.render.frame++,Z===!0&&de.beginShadows();let te=f.state.shadowsArray;Te.render(te,N,X),Z===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,q=m.transmissive;if(f.setupLights(),X.isArrayCamera){let he=X.cameras;if(q.length>0)for(let ge=0,Se=he.length;ge<Se;ge++){let Ee=he[ge];au(ne,q,N,Ee)}ue&&Ne.render(N);for(let ge=0,Se=he.length;ge<Se;ge++){let Ee=he[ge];ou(m,N,Ee,Ee.viewport)}}else q.length>0&&au(ne,q,N,X),ue&&Ne.render(N),ou(m,N,X);b!==null&&(B.updateMultisampleRenderTarget(b),B.updateRenderTargetMipmap(b)),N.isScene===!0&&N.onAfterRender(y,N,X),ft.resetDefaultState(),x=-1,_=null,S.pop(),S.length>0?(f=S[S.length-1],Z===!0&&de.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function oc(N,X,te,ne){if(N.visible===!1)return;if(N.layers.test(X.layers)){if(N.isGroup)te=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(X);else if(N.isLight)f.pushLight(N),N.castShadow&&f.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||j.intersectsSprite(N)){ne&&Q.setFromMatrixPosition(N.matrixWorld).applyMatrix4(O);let ge=oe.update(N),Se=N.material;Se.visible&&m.push(N,ge,Se,te,Q.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||j.intersectsObject(N))){let ge=oe.update(N),Se=N.material;if(ne&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Q.copy(N.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Q.copy(ge.boundingSphere.center)),Q.applyMatrix4(N.matrixWorld).applyMatrix4(O)),Array.isArray(Se)){let Ee=ge.groups;for(let Oe=0,ke=Ee.length;Oe<ke;Oe++){let Le=Ee[Oe],$e=Se[Le.materialIndex];$e&&$e.visible&&m.push(N,ge,$e,te,Q.z,Le)}}else Se.visible&&m.push(N,ge,Se,te,Q.z,null)}}let he=N.children;for(let ge=0,Se=he.length;ge<Se;ge++)oc(he[ge],X,te,ne)}function ou(N,X,te,ne){let q=N.opaque,he=N.transmissive,ge=N.transparent;f.setupLightsView(te),Z===!0&&de.setGlobalState(y.clippingPlanes,te),ne&&Me.viewport(L.copy(ne)),q.length>0&&Bo(q,X,te),he.length>0&&Bo(he,X,te),ge.length>0&&Bo(ge,X,te),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function au(N,X,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ne.id]===void 0&&(f.state.transmissionRenderTarget[ne.id]=new Nt(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?kt:Ln,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let he=f.state.transmissionRenderTarget[ne.id],ge=ne.viewport||L;he.setSize(ge.z,ge.w);let Se=y.getRenderTarget();y.setRenderTarget(he),y.getClearColor(F),I=y.getClearAlpha(),I<1&&y.setClearColor(16777215,.5),y.clear(),ue&&Ne.render(te);let Ee=y.toneMapping;y.toneMapping=_i;let Oe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),f.setupLightsView(ne),Z===!0&&de.setGlobalState(y.clippingPlanes,ne),Bo(N,te,ne),B.updateMultisampleRenderTarget(he),B.updateRenderTargetMipmap(he),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Le=0,$e=X.length;Le<$e;Le++){let rt=X[Le],It=rt.object,Tt=rt.geometry,tt=rt.material,De=rt.group;if(tt.side===ot&&It.layers.test(ne.layers)){let Gt=tt.side;tt.side=Ft,tt.needsUpdate=!0,lu(It,te,ne,Tt,tt,De),tt.side=Gt,tt.needsUpdate=!0,ke=!0}}ke===!0&&(B.updateMultisampleRenderTarget(he),B.updateRenderTargetMipmap(he))}y.setRenderTarget(Se),y.setClearColor(F,I),Oe!==void 0&&(ne.viewport=Oe),y.toneMapping=Ee}function Bo(N,X,te){let ne=X.isScene===!0?X.overrideMaterial:null;for(let q=0,he=N.length;q<he;q++){let ge=N[q],Se=ge.object,Ee=ge.geometry,Oe=ne===null?ge.material:ne,ke=ge.group;Se.layers.test(te.layers)&&lu(Se,X,te,Ee,Oe,ke)}}function lu(N,X,te,ne,q,he){N.onBeforeRender(y,X,te,ne,q,he),N.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),q.onBeforeRender(y,X,te,ne,N,he),q.transparent===!0&&q.side===ot&&q.forceSinglePass===!1?(q.side=Ft,q.needsUpdate=!0,y.renderBufferDirect(te,X,ne,q,N,he),q.side=gi,q.needsUpdate=!0,y.renderBufferDirect(te,X,ne,q,N,he),q.side=ot):y.renderBufferDirect(te,X,ne,q,N,he),N.onAfterRender(y,X,te,ne,q,he)}function Oo(N,X,te){X.isScene!==!0&&(X=ie);let ne=be.get(N),q=f.state.lights,he=f.state.shadowsArray,ge=q.state.version,Se=Pe.getParameters(N,q.state,he,X,te),Ee=Pe.getProgramCacheKey(Se),Oe=ne.programs;ne.environment=N.isMeshStandardMaterial?X.environment:null,ne.fog=X.fog,ne.envMap=(N.isMeshStandardMaterial?$:D).get(N.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&N.envMap===null?X.environmentRotation:N.envMapRotation,Oe===void 0&&(N.addEventListener("dispose",Xe),Oe=new Map,ne.programs=Oe);let ke=Oe.get(Ee);if(ke!==void 0){if(ne.currentProgram===ke&&ne.lightsStateVersion===ge)return hu(N,Se),ke}else Se.uniforms=Pe.getUniforms(N),N.onBeforeCompile(Se,y),ke=Pe.acquireProgram(Se,Ee),Oe.set(Ee,ke),ne.uniforms=Se.uniforms;let Le=ne.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Le.clippingPlanes=de.uniform),hu(N,Se),ne.needsLights=Np(N),ne.lightsStateVersion=ge,ne.needsLights&&(Le.ambientLightColor.value=q.state.ambient,Le.lightProbe.value=q.state.probe,Le.directionalLights.value=q.state.directional,Le.directionalLightShadows.value=q.state.directionalShadow,Le.spotLights.value=q.state.spot,Le.spotLightShadows.value=q.state.spotShadow,Le.rectAreaLights.value=q.state.rectArea,Le.ltc_1.value=q.state.rectAreaLTC1,Le.ltc_2.value=q.state.rectAreaLTC2,Le.pointLights.value=q.state.point,Le.pointLightShadows.value=q.state.pointShadow,Le.hemisphereLights.value=q.state.hemi,Le.directionalShadowMap.value=q.state.directionalShadowMap,Le.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Le.spotShadowMap.value=q.state.spotShadowMap,Le.spotLightMatrix.value=q.state.spotLightMatrix,Le.spotLightMap.value=q.state.spotLightMap,Le.pointShadowMap.value=q.state.pointShadowMap,Le.pointShadowMatrix.value=q.state.pointShadowMatrix),ne.currentProgram=ke,ne.uniformsList=null,ke}function cu(N){if(N.uniformsList===null){let X=N.currentProgram.getUniforms();N.uniformsList=cs.seqWithValue(X.seq,N.uniforms)}return N.uniformsList}function hu(N,X){let te=be.get(N);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function Dp(N,X,te,ne,q){X.isScene!==!0&&(X=ie),B.resetTextureUnits();let he=X.fog,ge=ne.isMeshStandardMaterial?X.environment:null,Se=b===null?y.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:vi,Ee=(ne.isMeshStandardMaterial?$:D).get(ne.envMap||ge),Oe=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ke=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Le=!!te.morphAttributes.position,$e=!!te.morphAttributes.normal,rt=!!te.morphAttributes.color,It=_i;ne.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(It=y.toneMapping);let Tt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,tt=Tt!==void 0?Tt.length:0,De=be.get(ne),Gt=f.state.lights;if(Z===!0&&(ee===!0||N!==_)){let nn=N===_&&ne.id===x;de.setState(ne,N,nn)}let st=!1;ne.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Gt.state.version||De.outputColorSpace!==Se||q.isBatchedMesh&&De.batching===!1||!q.isBatchedMesh&&De.batching===!0||q.isBatchedMesh&&De.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&De.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&De.instancing===!1||!q.isInstancedMesh&&De.instancing===!0||q.isSkinnedMesh&&De.skinning===!1||!q.isSkinnedMesh&&De.skinning===!0||q.isInstancedMesh&&De.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&De.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&De.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&De.instancingMorph===!1&&q.morphTexture!==null||De.envMap!==Ee||ne.fog===!0&&De.fog!==he||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==de.numPlanes||De.numIntersection!==de.numIntersection)||De.vertexAlphas!==Oe||De.vertexTangents!==ke||De.morphTargets!==Le||De.morphNormals!==$e||De.morphColors!==rt||De.toneMapping!==It||De.morphTargetsCount!==tt)&&(st=!0):(st=!0,De.__version=ne.version);let On=De.currentProgram;st===!0&&(On=Oo(ne,X,q));let Dr=!1,vn=!1,Ms=!1,vt=On.getUniforms(),En=De.uniforms;if(Me.useProgram(On.program)&&(Dr=!0,vn=!0,Ms=!0),ne.id!==x&&(x=ne.id,vn=!0),Dr||_!==N){Me.buffers.depth.getReversed()?(H.copy(N.projectionMatrix),Fd(H),Bd(H),vt.setValue(G,"projectionMatrix",H)):vt.setValue(G,"projectionMatrix",N.projectionMatrix),vt.setValue(G,"viewMatrix",N.matrixWorldInverse);let un=vt.map.cameraPosition;un!==void 0&&un.setValue(G,K.setFromMatrixPosition(N.matrixWorld)),Ge.logarithmicDepthBuffer&&vt.setValue(G,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&vt.setValue(G,"isOrthographic",N.isOrthographicCamera===!0),_!==N&&(_=N,vn=!0,Ms=!0)}if(q.isSkinnedMesh){vt.setOptional(G,q,"bindMatrix"),vt.setOptional(G,q,"bindMatrixInverse");let nn=q.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),vt.setValue(G,"boneTexture",nn.boneTexture,B))}q.isBatchedMesh&&(vt.setOptional(G,q,"batchingTexture"),vt.setValue(G,"batchingTexture",q._matricesTexture,B),vt.setOptional(G,q,"batchingIdTexture"),vt.setValue(G,"batchingIdTexture",q._indirectTexture,B),vt.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&vt.setValue(G,"batchingColorTexture",q._colorsTexture,B));let Cn=te.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&Be.update(q,te,On),(vn||De.receiveShadow!==q.receiveShadow)&&(De.receiveShadow=q.receiveShadow,vt.setValue(G,"receiveShadow",q.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(En.envMap.value=Ee,En.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&X.environment!==null&&(En.envMapIntensity.value=X.environmentIntensity),vn&&(vt.setValue(G,"toneMappingExposure",y.toneMappingExposure),De.needsLights&&Up(En,Ms),he&&ne.fog===!0&&xe.refreshFogUniforms(En,he),xe.refreshMaterialUniforms(En,ne,A,U,f.state.transmissionRenderTarget[N.id]),cs.upload(G,cu(De),En,B)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(cs.upload(G,cu(De),En,B),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&vt.setValue(G,"center",q.center),vt.setValue(G,"modelViewMatrix",q.modelViewMatrix),vt.setValue(G,"normalMatrix",q.normalMatrix),vt.setValue(G,"modelMatrix",q.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let nn=ne.uniformsGroups;for(let un=0,ac=nn.length;un<ac;un++){let er=nn[un];W.update(er,On),W.bind(er,On)}}return On}function Up(N,X){N.ambientLightColor.needsUpdate=X,N.lightProbe.needsUpdate=X,N.directionalLights.needsUpdate=X,N.directionalLightShadows.needsUpdate=X,N.pointLights.needsUpdate=X,N.pointLightShadows.needsUpdate=X,N.spotLights.needsUpdate=X,N.spotLightShadows.needsUpdate=X,N.rectAreaLights.needsUpdate=X,N.hemisphereLights.needsUpdate=X}function Np(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(N,X,te){be.get(N.texture).__webglTexture=X,be.get(N.depthTexture).__webglTexture=te;let ne=be.get(N);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||Ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,X){let te=be.get(N);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(N,X=0,te=0){b=N,C=X,R=te;let ne=!0,q=null,he=!1,ge=!1;if(N){let Ee=be.get(N);if(Ee.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(G.FRAMEBUFFER,null),ne=!1;else if(Ee.__webglFramebuffer===void 0)B.setupRenderTarget(N);else if(Ee.__hasExternalTextures)B.rebindTextures(N,be.get(N.texture).__webglTexture,be.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let Le=N.depthTexture;if(Ee.__boundDepthTexture!==Le){if(Le!==null&&be.has(Le)&&(N.width!==Le.image.width||N.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(N)}}let Oe=N.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ge=!0);let ke=be.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ke[X])?q=ke[X][te]:q=ke[X],he=!0):N.samples>0&&B.useMultisampledRTT(N)===!1?q=be.get(N).__webglMultisampledFramebuffer:Array.isArray(ke)?q=ke[te]:q=ke,L.copy(N.viewport),P.copy(N.scissor),w=N.scissorTest}else L.copy(Y).multiplyScalar(A).floor(),P.copy(J).multiplyScalar(A).floor(),w=ce;if(Me.bindFramebuffer(G.FRAMEBUFFER,q)&&ne&&Me.drawBuffers(N,q),Me.viewport(L),Me.scissor(P),Me.setScissorTest(w),he){let Ee=be.get(N.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ee.__webglTexture,te)}else if(ge){let Ee=be.get(N.texture),Oe=X||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ee.__webglTexture,te||0,Oe)}x=-1},this.readRenderTargetPixels=function(N,X,te,ne,q,he,ge){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=be.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge]),Se){Me.bindFramebuffer(G.FRAMEBUFFER,Se);try{let Ee=N.texture,Oe=Ee.format,ke=Ee.type;if(!Ge.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=N.width-ne&&te>=0&&te<=N.height-q&&G.readPixels(X,te,ne,q,qe.convert(Oe),qe.convert(ke),he)}finally{let Ee=b!==null?be.get(b).__webglFramebuffer:null;Me.bindFramebuffer(G.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(N,X,te,ne,q,he,ge){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=be.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge]),Se){let Ee=N.texture,Oe=Ee.format,ke=Ee.type;if(!Ge.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=N.width-ne&&te>=0&&te<=N.height-q){Me.bindFramebuffer(G.FRAMEBUFFER,Se);let Le=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Le),G.bufferData(G.PIXEL_PACK_BUFFER,he.byteLength,G.STREAM_READ),G.readPixels(X,te,ne,q,qe.convert(Oe),qe.convert(ke),0);let $e=b!==null?be.get(b).__webglFramebuffer:null;Me.bindFramebuffer(G.FRAMEBUFFER,$e);let rt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Nd(G,rt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Le),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,he),G.deleteBuffer(Le),G.deleteSync(rt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,X=null,te=0){N.isTexture!==!0&&(_r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,N=arguments[1]);let ne=Math.pow(2,-te),q=Math.floor(N.image.width*ne),he=Math.floor(N.image.height*ne),ge=X!==null?X.x:0,Se=X!==null?X.y:0;B.setTexture2D(N,0),G.copyTexSubImage2D(G.TEXTURE_2D,te,0,0,ge,Se,q,he),Me.unbindTexture()};let Fp=G.createFramebuffer(),Bp=G.createFramebuffer();this.copyTextureToTexture=function(N,X,te=null,ne=null,q=0,he=null){N.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,N=arguments[1],X=arguments[2],he=arguments[3]||0,te=null),he===null&&(q!==0?(_r("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=q,q=0):he=0);let ge,Se,Ee,Oe,ke,Le,$e,rt,It,Tt=N.isCompressedTexture?N.mipmaps[he]:N.image;if(te!==null)ge=te.max.x-te.min.x,Se=te.max.y-te.min.y,Ee=te.isBox3?te.max.z-te.min.z:1,Oe=te.min.x,ke=te.min.y,Le=te.isBox3?te.min.z:0;else{let Cn=Math.pow(2,-q);ge=Math.floor(Tt.width*Cn),Se=Math.floor(Tt.height*Cn),N.isDataArrayTexture?Ee=Tt.depth:N.isData3DTexture?Ee=Math.floor(Tt.depth*Cn):Ee=1,Oe=0,ke=0,Le=0}ne!==null?($e=ne.x,rt=ne.y,It=ne.z):($e=0,rt=0,It=0);let tt=qe.convert(X.format),De=qe.convert(X.type),Gt;X.isData3DTexture?(B.setTexture3D(X,0),Gt=G.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(B.setTexture2DArray(X,0),Gt=G.TEXTURE_2D_ARRAY):(B.setTexture2D(X,0),Gt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let st=G.getParameter(G.UNPACK_ROW_LENGTH),On=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Dr=G.getParameter(G.UNPACK_SKIP_PIXELS),vn=G.getParameter(G.UNPACK_SKIP_ROWS),Ms=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Tt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Tt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Oe),G.pixelStorei(G.UNPACK_SKIP_ROWS,ke),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Le);let vt=N.isDataArrayTexture||N.isData3DTexture,En=X.isDataArrayTexture||X.isData3DTexture;if(N.isDepthTexture){let Cn=be.get(N),nn=be.get(X),un=be.get(Cn.__renderTarget),ac=be.get(nn.__renderTarget);Me.bindFramebuffer(G.READ_FRAMEBUFFER,un.__webglFramebuffer),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,ac.__webglFramebuffer);for(let er=0;er<Ee;er++)vt&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,be.get(N).__webglTexture,q,Le+er),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,be.get(X).__webglTexture,he,It+er)),G.blitFramebuffer(Oe,ke,ge,Se,$e,rt,ge,Se,G.DEPTH_BUFFER_BIT,G.NEAREST);Me.bindFramebuffer(G.READ_FRAMEBUFFER,null),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||N.isRenderTargetTexture||be.has(N)){let Cn=be.get(N),nn=be.get(X);Me.bindFramebuffer(G.READ_FRAMEBUFFER,Fp),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,Bp);for(let un=0;un<Ee;un++)vt?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Cn.__webglTexture,q,Le+un):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Cn.__webglTexture,q),En?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,nn.__webglTexture,he,It+un):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,nn.__webglTexture,he),q!==0?G.blitFramebuffer(Oe,ke,ge,Se,$e,rt,ge,Se,G.COLOR_BUFFER_BIT,G.NEAREST):En?G.copyTexSubImage3D(Gt,he,$e,rt,It+un,Oe,ke,ge,Se):G.copyTexSubImage2D(Gt,he,$e,rt,Oe,ke,ge,Se);Me.bindFramebuffer(G.READ_FRAMEBUFFER,null),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else En?N.isDataTexture||N.isData3DTexture?G.texSubImage3D(Gt,he,$e,rt,It,ge,Se,Ee,tt,De,Tt.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(Gt,he,$e,rt,It,ge,Se,Ee,tt,Tt.data):G.texSubImage3D(Gt,he,$e,rt,It,ge,Se,Ee,tt,De,Tt):N.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,he,$e,rt,ge,Se,tt,De,Tt.data):N.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,he,$e,rt,Tt.width,Tt.height,tt,Tt.data):G.texSubImage2D(G.TEXTURE_2D,he,$e,rt,ge,Se,tt,De,Tt);G.pixelStorei(G.UNPACK_ROW_LENGTH,st),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,On),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Dr),G.pixelStorei(G.UNPACK_SKIP_ROWS,vn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ms),he===0&&X.generateMipmaps&&G.generateMipmap(Gt),Me.unbindTexture()},this.copyTextureToTexture3D=function(N,X,te=null,ne=null,q=0){return N.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,N=arguments[2],X=arguments[3],q=arguments[4]||0),_r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,X,te,ne,q)},this.initRenderTarget=function(N){be.get(N).__webglFramebuffer===void 0&&B.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?B.setTextureCube(N,0):N.isData3DTexture?B.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?B.setTexture2DArray(N,0):B.setTexture2D(N,0),Me.unbindTexture()},this.resetState=function(){C=0,R=0,b=null,Me.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};async function mf(i){let e=new WebAssembly.Instance(new WebAssembly.Module(await window.gameBytes("software.wasm"))).exports,t=i.getContext("2d",{alpha:!1});if(!t)throw Error("Canvas is unavailable");let n=e.memory;n.grow(2048);let r=e.__heap_base.value,s=new WeakMap,o=new WeakMap,a,l=r,c=n.buffer,h=new Float32Array(c,e.matrices(),16*19),d=P=>{let w=r;if(r+=P+7&-8,r>c.byteLength)throw Error("Scene too large for software mode");return w},u=d(24*55e4),p=r,g=document.createElement("canvas"),v=g.getContext("2d",{willReadFrequently:!0});function m(P){if(!P?.width)return[0,1,1];if(o.has(P))return o.get(P);let w=Math.min(1,512/Math.max(P.width,P.height)),F=g.width=Math.max(1,Math.round(P.width*w)),I=g.height=Math.max(1,Math.round(P.height*w));v.drawImage(P,0,0,F,I);let T=d(F*I*4);new Uint8Array(c,T,F*I*4).set(v.getImageData(0,0,F,I).data);let U=[T,F,I];return o.set(P,U),U}function f(P){if(s.has(P))return s.get(P);let{position:w,normal:F,uv:I,skinIndex:T,skinWeight:U}=P.attributes,A=P.index?.array,z=A&&T?Array.from(new Set(A)):null,V=z?z.length:w.count;if(V>55e4)return null;let Y=d(V*32),J=new Float32Array(c,Y,V*8),ce=T?d(V*32):0,j=T&&new Float32Array(c,ce,V*8),Z=A?d(A.length*4):0,ee=z?new Uint32Array(w.count):null;for(let O=0;O<V;O++){let K=z?z[O]:O,Q=O*8;if(z&&(ee[K]=O),J[Q]=w.getX(K),J[Q+1]=w.getY(K),J[Q+2]=w.getZ(K),F&&(J[Q+3]=F.getX(K),J[Q+4]=F.getY(K),J[Q+5]=F.getZ(K)),I&&(J[Q+6]=I.getX(K),J[Q+7]=I.getY(K)),T)for(let ie=0;ie<4;ie++)j[Q+ie]=T.getComponent(K,ie),j[Q+4+ie]=U.getComponent(K,ie)}if(A){let O=new Uint32Array(c,Z,A.length);if(z)for(let K=0;K<A.length;K++)O[K]=ee[A[K]];else O.set(A)}let H={ptr:Y,count:V,bones:ce,ip:Z,len:A?A.length:V};return s.set(P,H),H}let M=new Gi,S=new Re,y=new Re,E=new Ce,C=new dn,R=new k,b=P=>P>>16|P&65280|(P&255)<<16,x={render:{triangles:0}};function _(P,w,F,I){let T=Math.min(1,1280/P,800/w,Math.sqrt([205e3,325e3,515e3,855e3][F]/(P*w)))*I;i.width=Math.max(1,Math.floor(P*T)),i.height=Math.max(1,Math.floor(w*T)),i.style.width=P+"px",i.style.height=w+"px",a=new ImageData(new Uint8ClampedArray(c,e.screen(),i.width*i.height*4),i.width,i.height)}function L(P,w,F){let I=i.width,T=i.height,U=F.uniforms;w.updateMatrixWorld(),P.updateMatrixWorld(),S.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),M.setFromProjectionMatrix(S),h.set(w.matrixWorldInverse.elements),R.set(3330,1352,585).transformDirection(w.matrixWorldInverse);let A=I*.5*w.projectionMatrix.elements[0],z=T*.5*w.projectionMatrix.elements[5];e.begin(I,T,A,z,b(P.fog.color.getHex()),U.night.value,U.rain.value,R.z<0?I/2-A*R.x/R.z:-9e3,T/2+z*R.y/R.z,U.time.value),x.render.triangles=0;let V=[],Y=[];function J(Z){if(Z.isLOD&&Z.update(w),Z.isSkinnedMesh&&Z.name==="Skin"&&Y.push(Z.parent.position),!Z.isMesh||!Z.visible)return;let ee=Z.geometry,H=Z.material;if(!(!H?.color||!H.visible||H.opacity<.09)){if(H.transparent&&H.opacity<.99){V.push(Z);return}ce(Z,ee,H)}}function ce(Z,ee,H){let O=F.surfaces.indexOf(H)+1;ee.boundingSphere||ee.computeBoundingSphere();let K=Z.isInstancedMesh?Z.count:1,Q,ie;for(let ue=0;ue<K;ue++){if(K>1||Z.isInstancedMesh?(Z.getMatrixAt(ue,y),y.premultiply(Z.matrixWorld)):y.copy(Z.matrixWorld),C.copy(ee.boundingSphere).applyMatrix4(y),Z.isSkinnedMesh&&(C.radius+=115),!M.intersectsSphere(C))continue;let pe=C.center.distanceTo(w.position);if(pe-C.radius>11400||C.radius*z<pe*1.1||(r>c.byteLength-32e6&&(r=p,s=new WeakMap,o=new WeakMap,Q=null,ie=null),Q??=f(ee),!Q))continue;if(ie||(ie=m(H.map?.image)),h.set(y.elements,16),Z.isSkinnedMesh)for(let it=0;it<17;it++)h.set(Z.skeleton.bones[it].matrixWorld.elements,32+it*16);E.copy(H.color),Z.instanceColor?Z.getColorAt(ue,E):H.vertexColors&&E.setHex(4481851);let G=H.emissive?.getHex()?Math.min(1.4,H.emissiveIntensity*.55):0;e.draw(Q.ptr,Q.count,u,Q.bones,O),e.paint(Q.ip,Q.len,u,b(E.getHex()),ie[0],ie[1],ie[2],G,H.opacity,O),x.render.triangles+=Q.len/3}}P.traverseVisible(J);for(let Z of V)ce(Z,Z.geometry,Z.material);for(let Z of Y)if(!(Z.z<0)){for(let ee=1;ee<=4;ee++)e.shade(Z.x-ee*37,Z.y-ee*14,Z.z,45,.18*(1-U.night.value));e.shade(Z.x,Z.y,Z.z,52,.56)}let j=U.wheel.value;if(e.shade(j.x,j.y,j.z,89,.31),t.putImageData(a,0,0),U.rain.value){t.strokeStyle="#d9eef261",t.beginPath();for(let Z=0;Z<500;Z++){let ee=(Z*37.7+U.time.value*117)%I,H=(Z*Z*1.71+U.time.value*641)%T;t.moveTo(ee,H),t.lineTo(ee+2,H+10)}t.stroke()}}return{domElement:i,info:x,setSize:_,render:L,shadowMap:{}}}var gf=["Home","At work","Market run","Going home"],yv="Leela Devika Ashraf Sarita Roshan Kiran Mariam Faisal Tara Nandu Malu Vivek Anju Cyrus Jeena Amala Arvind Shyla Dinesh Subin Farah Jaya Manu Asha Veena Jomon Zoya Rekha Hari Aparna Joseph Farida Joy Geetha Ameen Sanjay Nitya Pavan Anoop Sandra Usha Rafi Lakshmi Basil Minu Renuka Ramesh Noor Akhil Roshni Vijay Hema Arathi Suresh".split(" "),_v=[["Shopkeeper","Do you still sell batteries?","Just the big torch cells. Somebody bought all the little ones before the power cut.","Who keeps the keys?","My aunt has one. There\u2019s another on a string around the cat\u2019s neck.","How late are you open?","Until the bus comes. Some evenings that means I sleep here."],["Fisher","How was the catch?","Silver bellies. Enough to feed six families if the ice holds.","Is the channel safe?","Watch the brown water past the landing. That\u2019s where the river pushes back.","Who goes out first?","The sisters in the green boat. They read the surf better than any of us."],["Coast guard","How do I read the light?","Two short turns and a pause. If it stays still, call the pier.","Did you see Arun?","I saw a jacket like his drying on the rail. By morning it was gone.","What\u2019s in the log?","A line of wet ink halfway down an otherwise dry page."],["Driver","What\u2019s the fastest route?","Take Clinic Road before school lets out. After that, walk.","Do you drive at night?","Only with a passenger. The meter ticks when I\u2019m standing still.","Can I get a lift?","I\u2019m off duty. Flag down a car on the avenue."],["Nurse","Why is this wing closed?","The pipes burst years ago. We still hear the call bells.","Who kept the records?","A clerk with a red bicycle. She copied every name twice.","Are you getting any rest?","An hour on the bench between rounds. I count every minute of it."],["Student","What are you studying?","Acoustics. My project is a map of sounds that vanished from this town.","What\u2019s that recorder for?","My grandmother wants to hear the last steam whistle again.","How do you get home?","The late train. I know the stops from the smell of the food."],["Deck officer","When does the ferry sail?","After the second bell. The first is for our dog to come aboard.","Where does it go?","Across the inlet to the old rope works. My father used to swim it.","What\u2019s in the hold?","Empty crates. One rattles even when you turn it upside down."],["Market porter","What\u2019s in the blue sacks?","Cardamom from the hills. You can tell which road I took by the scent.","Are you hiring?","Ask the traders early, before the first baskets hit the scales.","What does a day pay?","Enough for rent if my shoulder holds up. Tea comes free."],["Patrol officer","How is the night watch?","Quiet until the dogs start barking. Then every phone rings at once.","What happens after a report?","We check the last place a witness saw someone. A clear sighting changes the search.","Where is your post?","Under the banyan. The shade is good and the tea is better."]],Mv=["My mother says I waved at her from a train. I\u2019ve never left Neeram.","The lamp was hot before I plugged it in.","There was a wet umbrella by my bed this morning. Mine is still on the bus.","I keep finding a second lunch wrapped in banana leaf.","I marked my wrist in ink. Someone had added a question mark.","The clock stopped, but the tide kept coming in."],xf=yv.map((i,e)=>{let[t,...n]=_v[e%9];return[i,t,["Meera, a word before you go?","Did your radio pick up that whistle?","I was hoping I\u2019d run into you.","Look, the clock\u2019s lost a minute again.","Meera, I\u2019ve been meaning to tell you something.","Do you remember last night?"][Math.floor(e/9)],...n,"Anything strange lately?",Mv[(e+Math.floor(e/9))%6]]}),vf=["I\u2019m making a cradle from the last good plank in my father\u2019s boat.","Jasmine for the weddings, marigolds for the boats. My sister does the weaving.","I want to be skipper before my little boy finishes school.","I salt what\u2019s left for the families who can\u2019t get here before dawn.","I keep a kettle going for the night crews. No one should have to wait in the dark.","I punch a ticket for every empty seat at midnight. It helps me count who\u2019s missing.","I put a flower inside the first block every morning. It tells me how fast the ice melts.","Every week I put the same red mark on the rocks. The sea keeps rubbing it out.","There\u2019s a blanket in the cab that smells of eucalyptus. It calms the children.","I walk the old ward at dusk. It\u2019s how I remember the people we lost.","I collect the tickets that nobody claims. One day I\u2019ll take that train myself.","I can tell which bolt is loose from the deck above. I learned that from my father.","I write the prices in chalk so the rain can have the last word.","I planted two palms when my daughters were born. The taller one is the younger child."];function yf(i,e){let t=i.trim().toLowerCase();if(/sorry|thank|help you|apolog/.test(t))return 5;if(/lying|liar|shut up|hate/.test(t))return 6;if(/rain|weather|going|work|where are|home|shift/.test(t))return 4;if(/hour|memory|strange|night|forgot|remember/.test(t))return e.length>9?3:2;let n=0,r=-1;for(let s=3;s<e.length;s+=2){let o=(e[s]+" "+e[s+1]).toLowerCase().split(/\W+/).filter(a=>a.length>3&&!["have","what","from","that","this","your","with","about","they","where","does","were"].includes(a)&&t.includes(a)).length;o>n&&(n=o,r=(s-3)/2)}return r}var bv=[["Radio Works",0,-40500],["Fish landing",-15500,-40500],["Lighthouse",15900,-40500],["Clinic",6500,-21100],["Hospital",29e3,-5700],["Railway halt",6500,22700],["Ferry pier",-33400,-40500],["Spice market",-15500,-23e3],["Coconut grove",-33400,32900],["Cape Road grid",50800,-40500],["North bend",68200,-40500],["Slipway",-15500,-43300],["Back counter",-710,-40500]],Lh=[["Ice run","A trawler needs new relay coils.",[[0,"Load the coils"],[1,"Deliver to the boat crew"]]],["Late fare","A porter missed his bus. Bring a car or an auto.",[[5,"Pick up Ajith","cab"],[6,"Drop off at the ferry","cab"]]],["Salt sprint","Take a supercar to Cape Road. Race two rivals over 174 m. Accept from inside a GT to go straight to the grid.",[[9,"Start in a supercar","gt"],[10,"Finish","finish"]]],["Evening catch","Watch the float and strike on the tug.",[[11,"Cast from the jetty","fish"]]],["Valve service","A receiver whistles at the top of the dial.",[[12,"Tune the receiver","tune"]]],["The brass token","A passenger left an unclaimed locker key.",[[6,"Collect a key"],[5,"Open the locker"],[1,"Return the net weights"]]],["A song for Babu","The children want to play a get-well song.",[[3,"Take Babu\u2019s request"],[0,"Record the chorus","tune"],[4,"Play the song"]]],["Ink in the tide","A dye stain on the nets threatens the catch.",[[1,"Collect a stained float","fish"],[7,"Trace the indigo"],[3,"Hand over the sample"]]],["Four empty chairs","A school reunion is missing its photograph.",[[8,"Check the old class bench"],[5,"Claim the photo envelope"],[7,"Give the print to the tea stall"]]],["False sunrise","A stray lamp is turning the boats inland.",[[2,"Read the keeper\u2019s log"],[6,"Retune the berth light","tune"],[2,"Confirm the bearing"]]],["The last matinee","Save a travelling cinema\u2019s final screening.",[[7,"Find a drive belt"],[5,"Collect the projectionist","cab"],[8,"Start the projector","tune"]]]];function So(i){let e=Lh[i[18]-1],t=e?.[2][i[19]];if(!t)return null;let[n,r,s]=t,[o,a,l]=bv[n];return{title:e[0],place:o,x:a,y:l,text:r,mode:s}}function Vl(i,e){return e<0||e>6?null:i[18]===2&&i[19]===1?"Ajith":i[18]===11&&i[19]===2?"Projectionist":null}function Dh(i,e){return i==="gt"||i==="finish"?e[97]>=0&&e[100]>=1&&e[100]<=3:i==="cab"?e[97]>=0&&e[100]<=6:!0}function _f(i,e){return 1+ +(e[8+12*42]>i)+ +(e[8+12*43]>i)}function Mf(i){return i<3e3?"Get ready\u3000"+Math.ceil((3e3-i)/1e3):"Go\u3000"+((i-3e3)/1e3).toFixed(1)+" s"}var Ar=[["Radio Works garage",-480,-40500],["Inlet Motors",2410,-40500],["Harbour Arms",-2100,-40500],["Marigold Tailors",3740,-40500],["Kaveri Meals",-3400,-40500],["Fish landing boat",-14070,-44120],["Cape Road Fuels",55600,-39600],["Coir mill",64200,-39050]],bf=[["Manoj \xB7 Conductor","A porter at the railway halt needs a lift to the ferry. Any car or auto will do.",[6500,22700]],["Leela \xB7 Landing","Bring coils from Radio Works. Try the slipway for fish and walk along the north edge for the launch.",[-15500,-40500]],["Nandu \xB7 Parts","My delivery went missing by the spice market. Check the road just east of the crossing.",[-15500,-23e3]],["Ambika \xB7 Garage","Buy at Inlet Motors, then collect just south of your workshop. Return here to store your vehicle.",[-480,-40500]]];function Uh(i){let e=Math.floor(i)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function Sf({menu:i,close:e,book:t,work:n,notice:r}){function s(l){t[22]=l+1,e(),r("Pinned \xB7 "+o(l)[0])}function o(l){if(l<0)return null;if(l<Ar.length)return Ar[l];let c=bf[l-Ar.length];return c&&[c[0],...c[2]]}function a(l){i("Meera\u2019s phone",[["Work board",()=>n.list()],["Local stories",()=>n.list(!0)],["Contacts",()=>i("Contacts",bf.map(([c,h],d)=>[c,()=>i(c,[["Pin meeting point",()=>s(d+Ar.length)],["Work board",()=>n.list()]],h)]))],["Waypoints",()=>i("Where to?",Ar.map(([c],h)=>[c,()=>s(h)]).concat([["Clear pin",()=>{t[22]=0,e()}]]))],["Save or load",()=>{e(),document.getElementById("saveButton").click()}],["Blood effects \xB7 "+(t[17]?"On":"Off"),()=>{t[17]^=1,a(l)}]],Uh(l[880])+"\u3000\xB7\u3000"+(l[881]?"Monsoon":"Neeram coast"))}return{open:a,target:()=>o(t[22]-1)}}function wf({book:i,a:e,w:t,menu:n,close:r,pane:s,notice:o}){let a=0;function l(u=!1){let p=Lh.flatMap(([g,v],m)=>{if(u!==m>=5)return[];let f=i[20]&1<<m+1;return[[g+(f?"\u3000\u2713":""),()=>n(g,f?[]:[["Take job",()=>{if(r(),t.order(3,m+1),a=0,m===2&&Dh("gt",e)&&t.order(7,0)){o("");return}o(g+" \xB7 Job accepted")}]],v+(f?"\u3000Completed.":""))]]});u||p.push(["Local stories\u3000\u2192",()=>l(!0)]),i[18]&&p.push(["Cancel current job",()=>{t.order(3,0),r()}]),n(u?"Local stories":"Work board",p,"Accepting a job replaces your current route.")}function c(){let u=t.order(4,0);o(u>1?"Paid\u3000+ \u20B9 "+u:u?"Checkpoint complete":"Time expired")}function h(){let u=So(i);if(!u||Math.hypot(u.x-e[12],u.y-e[13])>610)return!1;if(!Dh(u.mode,e))return o(u.mode==="cab"?"Bring a car or an auto":"Bring a supercar"),!0;if(u.mode==="gt")return t.order(7,0)?o(""):o("Clear the grid and lose any pursuit"),!0;if(u.mode==="finish")return!0;if(u.mode==="fish"){let p=e[14];if(!a||p<a||p>a+3)return a=p+1.2,o("Line out \xB7 Wait for the tug"),!0;p-a<1.25?(a=0,c()):(a=0,o("It got away \xB7 Cast again"))}else if(u.mode==="tune"){let p=87+i[18]*7%18,g=v=>n("Shortwave bench",[["\u2212 1 MHz",()=>g(v-1)],["+ 1 MHz",()=>g(v+1)],["Lock frequency",()=>{v===p?(r(),c()):g(v)}]],v+" MHz\u3000 /\u3000 Signal "+Math.max(0,100-15*Math.abs(v-p))+"% \xB7 Lock at 100%");g(p+(i[18]%2?3:-4))}else c();return!0}function d(){let u=So(i);if(u?.mode==="finish")return i[23]===2?(t.order(3,3),o("Sprint lost \xB7 Select Salt sprint to retry"),""):i[23]===1?(c(),""):Mf(i[21])+"\u3000\xB7\u3000"+Math.max(0,Math.round((u.x-e[12])/100))+" m to finish";if(u?.mode==="fish"&&e[14]>=a&&a&&e[14]-a<1.25&&o("Tug!\u3000F\u3000Reel in now"),!u)return"";let p=Math.hypot(u.x-e[12],u.y-e[13])/100,g=Vl(i,e[97]>=0?e[100]:-1);return(g?g+" aboard \xB7 ":"")+(p<6.1&&u.mode!=="finish"?"F\u3000":"")+u.text+" \xB7 "+u.place+"\u3000"+Math.round(p)+" m"}return{list:l,tick:d,interact:h}}function Af(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new je,c=0;for(let h=0;h<i.length;++h){let d=i[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+h);h+=i[u].attributes.position.count}l.setIndex(d)}for(let h in s){let d=Tf(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][u]);let g=Tf(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Tf(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new yt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=h.count;u<p;u++)for(let g=0;g<t;g++){let v=h.getComponent(u,g);a.setComponent(u+d,g,v)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var wo=new k;function Dn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;wo.copy(e),wo[n]=0,wo.normalize();let c=.5*o/(o+a),h=1-wo.angleTo(i)/l;return Math.sign(wo[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Zi=class extends sn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,l=new k,c=new k(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,g=new k,v=.5/r;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),u[f+0]=Dn(g,l,"z","y",s,n),u[f+1]=1-Dn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),u[f+0]=1-Dn(g,l,"z","y",s,n),u[f+1]=1-Dn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),u[f+0]=1-Dn(g,l,"x","z",s,e),u[f+1]=Dn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),u[f+0]=1-Dn(g,l,"x","z",s,e),u[f+1]=1-Dn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),u[f+0]=1-Dn(g,l,"x","y",s,e),u[f+1]=1-Dn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),u[f+0]=Dn(g,l,"x","y",s,e),u[f+1]=1-Dn(g,l,"y","x",s,t);break}}};var Gl=class extends oo{constructor(e){super(e),this.type=kt}parse(e){let o=function(b,x){switch(b){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(x||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(x||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(x||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(x||""))}},h=`
`,d=function(b,x,_){x=x||1024;let P=b.pos,w=-1,F=0,I="",T=String.fromCharCode.apply(null,new Uint16Array(b.subarray(P,P+128)));for(;0>(w=T.indexOf(h))&&F<x&&P<b.byteLength;)I+=T,F+=T.length,P+=128,T+=String.fromCharCode.apply(null,new Uint16Array(b.subarray(P,P+128)));return-1<w?(_!==!1&&(b.pos+=F+w+1),I+T.slice(0,w)):!1},u=function(b){let x=/^#\?(\S+)/,_=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,w=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,F={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},I,T;for((b.pos>=b.byteLength||!(I=d(b)))&&o(1,"no header found"),(T=I.match(x))||o(3,"bad initial token"),F.valid|=1,F.programtype=T[1],F.string+=I+`
`;I=d(b),I!==!1;){if(F.string+=I+`
`,I.charAt(0)==="#"){F.comments+=I+`
`;continue}if((T=I.match(_))&&(F.gamma=parseFloat(T[1])),(T=I.match(L))&&(F.exposure=parseFloat(T[1])),(T=I.match(P))&&(F.valid|=2,F.format=T[1]),(T=I.match(w))&&(F.valid|=4,F.height=parseInt(T[1],10),F.width=parseInt(T[2],10)),F.valid&2&&F.valid&4)break}return F.valid&2||o(3,"missing format specifier"),F.valid&4||o(3,"missing image size specifier"),F},p=function(b,x,_){let L=x;if(L<8||L>32767||b[0]!==2||b[1]!==2||b[2]&128)return new Uint8Array(b);L!==(b[2]<<8|b[3])&&o(3,"wrong scanline width");let P=new Uint8Array(4*x*_);P.length||o(4,"unable to allocate buffer space");let w=0,F=0,I=4*L,T=new Uint8Array(4),U=new Uint8Array(I),A=_;for(;A>0&&F<b.byteLength;){F+4>b.byteLength&&o(1),T[0]=b[F++],T[1]=b[F++],T[2]=b[F++],T[3]=b[F++],(T[0]!=2||T[1]!=2||(T[2]<<8|T[3])!=L)&&o(3,"bad rgbe scanline format");let z=0,V;for(;z<I&&F<b.byteLength;){V=b[F++];let J=V>128;if(J&&(V-=128),(V===0||z+V>I)&&o(3,"bad scanline data"),J){let ce=b[F++];for(let j=0;j<V;j++)U[z++]=ce}else U.set(b.subarray(F,F+V),z),z+=V,F+=V}let Y=L;for(let J=0;J<Y;J++){let ce=0;P[w]=U[J+ce],ce+=L,P[w+1]=U[J+ce],ce+=L,P[w+2]=U[J+ce],ce+=L,P[w+3]=U[J+ce],w+=4}A--}return P},g=function(b,x,_,L){let P=b[x+3],w=Math.pow(2,P-128)/255;_[L+0]=b[x+0]*w,_[L+1]=b[x+1]*w,_[L+2]=b[x+2]*w,_[L+3]=1},v=function(b,x,_,L){let P=b[x+3],w=Math.pow(2,P-128)/255;_[L+0]=os.toHalfFloat(Math.min(b[x+0]*w,65504)),_[L+1]=os.toHalfFloat(Math.min(b[x+1]*w,65504)),_[L+2]=os.toHalfFloat(Math.min(b[x+2]*w,65504)),_[L+3]=os.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let f=u(m),M=f.width,S=f.height,y=p(m.subarray(m.pos),M,S),E,C,R;switch(this.type){case Qt:R=y.length/4;let b=new Float32Array(R*4);for(let _=0;_<R;_++)g(y,_*4,b,_*4);E=b,C=Qt;break;case kt:R=y.length/4;let x=new Uint16Array(R*4);for(let _=0;_<R;_++)v(y,_*4,x,_*4);E=x,C=kt;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:M,height:S,data:E,header:f.string,gamma:f.gamma,exposure:f.exposure,type:C}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(o,a){switch(o.type){case Qt:case kt:o.colorSpace=vi,o.minFilter=bt,o.magFilter=bt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,n,r)}};var Sv={road:"asphalt_02",stone:"concrete_pavement_02",lime:"plastered_wall_03",paint:"peeling_painted_wall",iron:"rusty_metal_02",hide:"brown_leather",weave:"cotton_jersey",denim:"denim_fabric"},Ef=new Set(["road","hide","weave","denim"]),Wl={},wv=new so,Hl=0,Cf=-1;function mn(i,e=1,t=.72){let[n,r,s]=Wl[i];return{map:n,normalMap:r,normalScale:new _e(e,e),roughnessMap:s,aoMap:s,metalnessMap:s,aoMapIntensity:t}}async function Xl(i){let e=Math.max(i-1,0);if(e===Cf)return;Cf=e;let t=++Hl;document.body.dataset.stock="loading";let n=[];for(let[s,o]of Object.entries(Sv)){if(Wl[s]&&!Ef.has(s))continue;let a=Ef.has(s)?["small_","mid_",""][e]:"";Wl[s]??=["Diffuse","nor_gl","arm"].map((l,c)=>{let h=new _t;return c||(h.colorSpace=At),h.wrapS=h.wrapT=xi,h}),["Diffuse","nor_gl","arm"].forEach((l,c)=>n.push(async()=>{let h=Wl[s][c],d=await wv.loadAsync(window.assetURL(a+o+"_"+l+".jpg"));t===Hl&&(h.image&&h.dispose(),h.image=d,h.anisotropy=[2,2,4,8][i],h.needsUpdate=!0)}))}async function r(){for(;n.length&&t===Hl;)await n.shift()()}await Promise.all(Array.from({length:4},r)),t===Hl&&(document.body.dataset.stock="ready")}async function Rf(i,e,t){let n=new hs(i);n.compileEquirectangularShader();let[r]=await Promise.all([new Gl().loadAsync(window.assetURL("sunset.hdr")),Xl(t)]),s=n.fromEquirectangular(r);e.environment=s.texture,e.environmentRotation.set(Math.PI/2,0,-.34,"ZXY"),e.environmentIntensity=.52,r.dispose(),n.dispose()}function ql(i){let e=We.shadowmap_pars_fragment;i.fragmentShader=i.fragmentShader.replace("#include <shadowmap_pars_fragment>",e.replace("float dx0 = - texelSize.x * shadowRadius;",`
    float reach=0.,hits=0.;
    for(int i=0;i<4;i++){
      vec2 axis=vec2((i==0||i==3)?1.:-1.,i<2?1.:-1.);
      float block=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+axis*texelSize*2.25));
      float gap=shadowCoord.z-block;
      reach+=max(gap,0.);hits+=step(.0001,gap);
    }
    shadowRadius=clamp(.95+95.*reach/max(hits,1.),1.,4.2);
    float dx0 = - texelSize.x * shadowRadius;
 `))}var To=(...i)=>new k(...i),Ie=(i,e=.64,t=.03,n={})=>new Sn({color:i,roughness:e,metalness:t,...n});function qt(){let i=new Map;function e(o,a,l=0,c=0,h=0){i.has(o)||i.set(o,[]),i.get(o).push(a.translate(l,c,h))}function t(o,a,l,c=0,h=[0,0,0]){let d=c?new Zi(...l,1,c):new sn(...l);e(o,d.applyMatrix4(new Re().makeRotationFromEuler(new Mn(...h))),...a)}function n(o,a,l,c,h=10,d=c){let u=To(...l).sub(To(...a)),p=To(...a).addScaledVector(u,.5),g=new on(d,c,u.length(),h);g.applyQuaternion(new Hn().setFromUnitVectors(To(0,1,0),u.normalize())),e(o,g,...p.toArray())}function r(o,a,l,c=12,h=6){e(o,new no(new ns(a.map(d=>To(...d))),c,l,h,!1))}function s(){let o=new St;for(let[a,l]of i){let c=Af(l.map(d=>d.index?d.toNonIndexed():d)),h=new Ke(c,a);h.castShadow=h.receiveShadow=!0,o.add(h)}return i.clear(),o}return{add:e,box:t,pipe:n,cable:r,group:s}}function If(i){let e=[],t=[],n=[];for(let o=0;o<i.length;o++){let[a,l,c,h]=i[o];for(let d=0;d<=32;d++){let u=Math.PI*2*d/32;e.push(a,c*Math.sin(u),l-h*Math.cos(u)),t.push(o/(i.length-1),d/32);let p=o*33+d;o&&d&&n.push(p-1,p-32-2,p,p,p-32-2,p-32-1)}}let s=new je;return s.setIndex(n),s.setAttribute("position",new ze(e,3)),s.setAttribute("uv",new ze(t,2)),s.computeVertexNormals(),s}function Pf(i){let e=Ie(14539986,.17,.96,{envMapIntensity:1.45}),t=Ie(9801339,.35,.81),n=Ie(2302756,.75,0),r=Ie(1579546,.82,0),s=Ie(2631721,.29,.63),o=Ie(6299158,.26,.39,{clearcoat:.88,clearcoatRoughness:.12}),a=Ie(12751446,.31,.74),l=Ie(9466475,.84,0,{...mn("hide",.45),sheen:.33,sheenColor:new Ce(8349782)}),c=Ie(9048331,.21,.24,{emissive:7803653,clearcoat:1}),h=Ie(15302946,.27,.1,{emissive:4727048}),d=Ie(16772304,.21,.35,{emissive:16767640}),u=new qs,p=[];for(let m of[!0,!1]){let{box:f,pipe:M,cable:S,add:y,group:E}=qt(),C=m?44:18,R=(w,F,I,T,U,A,z=C)=>y(w,new Rt(U,A,m?12:7,z).rotateX(Math.PI/2),F,I,T);R(n,0,0,0,25.9,5.17,C*2);for(let w of[-1,1])if(R(e,0,w*2.45,0,21.12,.88),R(n,0,w*4.85,0,25.1,.46),m){R(t,0,w*4.58,0,11.5,1.5);for(let F=0;F<64;F++){let I=F*Math.PI/32;f(r,[Math.sin(I)*30.66,w*2.34,Math.cos(I)*30.66],[1.83,4.45,1.14],0,[0,I,.38*w,"YXZ"])}}for(let w=0;w<(m?36:16);w++){let F=w*Math.PI*2/(m?36:16);M(e,[Math.sin(F-.6)*5.4,w%2?3:-3,Math.cos(F-.6)*5.4],[Math.sin(F)*21,0,Math.cos(F)*21],.3,5)}M(s,[0,-6,0],[0,6,0],7,C),M(e,[0,-7,0],[0,7,0],5.9,C);let b=E(),x=b.clone();b.position.set(-66,0,31.6),x.position.set(66,0,31.6),p.push(b,x);for(let w of[-1,1]){let F=new Rt(33.65,7.1,10,C,.94*Math.PI),I=F.attributes.position;for(let U=0;U<I.count;U++){let A=I.getX(U),z=I.getY(U),V=Math.hypot(A,z);I.setXYZ(U,A*(34+(V-33.65)*.26)/V,z*(34+(V-33.65)*.26)/V,I.getZ(U))}F.computeVertexNormals(),y(o,F.rotateZ(w>0?.31:-.23).rotateX(Math.PI/2),w*66,0,31.6);let T=w*9;if(M(s,[66,T,31],[53,T,63],3.25),M(e,[54,T,59],[36,T,104],2.2),M(e,[66,T,31],[82,T,62],.73),M(e,[66,T,31],[48,T,59],.73),M(s,[-66,T,31],[-4,T,39],2.45),M(e,[-66,T,31],[-48,T,72],2.52),m){let U=[];for(let A=0;A<=66;A++){let z=A/66;U.push([-62+11*z+3*Math.cos(z*17*Math.PI),T+3*Math.sin(z*17*Math.PI),40+25*z])}S(s,U,.82,100,5)}if(M(s,[-68,T,69],[34,T,72],2.52),S(s,[[35,T,83],[30,T,49],[12,T,25],[-23,T,27],[-45,T,70]],2.35),S(e,[[34,0,104],[37,w*13,107],[32,w*24,109],[29,w*37,109]],1.45),M(n,[32,w*24,109],[29,w*37,109],2.2),M(e,[31,w*22,110],[35,w*36,108],.83),S(e,[[32,w*21,110],[33,w*23,120],[33,w*31,126]],.72),y(s,new Wt(1,16,10).scale(1.95,6.4,5.55),33,31*w,126),M(e,[31.7,w*31,126],[30.98,w*31,126],5.26,22),m)for(let U=0;U<2;U++)S(n,[[32,w*(21+U),109],[48,w*(21+U),99],[45,w*10,75],[24,w*12,53+U]],.36);M(s,[-80,0,63],[-80,w*18,63],1.23),M(e,[-77,w*18,63],[-82,w*18,63],3.42,16),M(h,[-82,w*18,63],[-84,w*18,63],3,16),M(n,[1,12*w,31],[1,26*w,31],2.3),M(e,[-68,0,31],[-68,w*12,31],1.88)}let _=[[-10,80,.1,.1],[-8,80,6,7],[-1,81,12,10],[10,83,17,14],[20,84,18,15],[29,85,16,14],[36,85,11,11],[39,85,6,6],[40,85,.1,.1]];y(o,If(_));for(let w of[-1,1])S(a,_.map(([F,I,T])=>[F,T*w,I]),.39,24),S(a,_.slice(1,-1).map(([F,I,T])=>[F,(T-.18)*w,I-1.7]),.22,16);M(e,[20,0,97],[20,0,100],4.5,24);let L=[[-83,78,0,0],[-81,78,10,4],[-76,78,15,6],[-58,78,16,7],[-47,77,16,7],[-38,75,16,6],[-28,74,16,6],[-16,75,13,6],[-7,77,10,5],[0,78,0,0]];y(l,If(L));for(let w of[-1,1])S(n,L.map(([F,I,T])=>[F,w*T,I]),.5,26);if(m)for(let w=0;w<11;w++){let F=-75+w*5.9,I=F<-46?84.7:80.3;S(l,[[F,-13,I-3],[F,-6,I-.44],[F,0,I],[F,6,I-.44],[F,13,I-3]],.56,8)}f(s,[-3,0,46],[43,25,34],5);for(let w=0;w<(m?10:4);w++)f(t,[9,0,50+w*(m?2.1:5)],[21,32,1.17],.48);M(e,[-4,-18,41],[-4,18,41],11,28),M(s,[-4,-18.4,41],[-4,18.4,41],7.5,28),M(e,[-4,-19,41],[-4,19,41],5.6,28),S(e,[[16,12,60],[25,16,52],[25,18,34],[14,18,26],[-12,18,26],[-37,18,28]],2.7),M(e,[-22,18,26],[-87,18,36],3,24,5.5),M(r,[-86.8,18,36],[-88,18,36.25],4.32,24),M(e,[44,0,93],[57,0,93],11.3,C),M(d,[57,0,93],[58,0,93],10,C),M(s,[36,0,101],[36,0,109],6,20),M(e,[36,0,109],[36,0,110],6,20),f(s,[-93,0,55],[3,22,14],1.2,[0,-.24,0]),f(c,[-91,0,65],[7,16,6],2),f(t,[-95,0,55],[1,20,11],.5,[0,-.24,0]);for(let w=0;w<6;w++)f(r,[-95.7,-7.2+w*2.9,55],[.5,1.22,5],0,[0,-.24,0]);let P=E();P.add(b,x),u.addLevel(P,m?0:1390,.12)}i.add(u);let g,v;return m=>{let f=m[19],M=-m[20],S=-m[93];u.visible=!m[79]&&Math.hypot(m[0]-f,-m[1]-M)<12500,u.rotation.order="ZXY",u.rotation.set(m[10]&&m[97]<0?m[95]*.25:0,0,S,"ZXY"),u.position.set(f,M,0);let y=((f-g)*Math.cos(S)+(M-v)*Math.sin(S))/31.6;if(Math.abs(y)<6)for(let E of p)E.rotation.y+=y;g=f,v=M}}var Er=["Saloon","Varuna GT","Agni R","Tara S","Cove hatch","Range SUV","Auto-rickshaw","Kite scooter","Parcel truck","Fishing launch"],Tv=[0,27081,15940884,14804452],Av=[0,596271,2104866,1062705],Lf=i=>Ie(i,.19,.42,{side:ot,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.42}),pt=Ie(1317150,.38,.38,{side:ot}),Ki=Ie(329740,.55,.07,{side:ot}),ti=Ie(11846599,.19,.86,{side:ot}),Nh=Ie(13142347,.25,.67),Df=Ie(1381913,.82),Ev=Ie(5527127,.47,.71),Uf=Ie(2432801,.76),Nf=Ie(15203071,.14,.21,{emissive:11134719,emissiveIntensity:2.4}),Ff=Ie(1582386,.13,.25,{side:ot,transparent:!0,opacity:.69,depthWrite:!1,envMapIntensity:1.75});function wn(i){let e=[],t=[],n=[],r=i[0].length;i.forEach((o,a)=>o.forEach((l,c)=>{e.push(...l),t.push(a/(i.length-1),c/(r-1));let h=a*r+c;a&&c&&n.push(h-r-1,h-r,h,h-r-1,h,h-1)}));let s=new je;return s.setIndex(n),s.setAttribute("position",new ze(e,3)),s.setAttribute("uv",new ze(t,2)),s.computeVertexNormals(),s}function Cv(i,e){let t=Math.min(i.length-2,Math.floor(e)),n=e-t;return i[t].map((r,s)=>{let o=i[Math.max(0,t-1)][s],a=i[t+1][s],l=i[Math.min(i.length-1,t+2)][s];return r+.5*n*(a-o+n*(2*o-5*r+4*a-l+n*(3*(r-a)+l-o)))})}function Bf(i,e){return Array.from({length:(i.length-1)*e+1},(t,n)=>Cv(i,n/e))}function Of(i,e,t){let{add:n,box:r,cable:s,pipe:o,group:a}=qt(),l=i===1,c=i===2,h=i===3,d=Lf(Tv[i]),u=Lf(Av[i]),p=h?Nh:l?ti:d,g=l?128:c?121:119,v=[[-216,73,67,69],[-213,85,70,71],[-201,93,73,73],[-174,97,79,75],[-141,98,83,78],[-105,95,80,79],[-73,91,76,77],[-32,88,71,75],[11,87,69,73],[60,90,69,72],[102,95,76,71],[134,96,78,66],[163,94,72,60],[190,89,60,54],[207,80,52,48],[215,64,45,45]];if(c)for(let b of v)b[1]+=b[0]<0?1:0,b[3]-=b[0]>70?5:2;let m=Bf(v,e?6:3),f=b=>{let x=m.findIndex(w=>w[0]>=b);if(x<=0)return m[0];let _=m[x-1],L=m[x],P=(b-_[0])/(L[0]-_[0]);return _.map((w,F)=>w+(L[F]-w)*P)},M=m.map(b=>b[0]);for(let b of[-134,132])for(let x=0;x<=20;x++)M.push(b-38*Math.cos(Math.PI*x/20));M.sort((b,x)=>b-x);let S=[],y=[];for(let b of M){let[,x,_,L]=f(b),P=Math.min(Math.abs(b+134),Math.abs(b-132)),w=P>38.01?12:34+Math.sqrt(Math.max(0,1444-P*P)),F=Math.max(w+3,_),I=Math.max(0,1-Math.abs(b)/98),U=[[x-7,w],[x-3,w+.11*(F-w)],[x-1-5*I,w+.44*(F-w)],[x+.2,F-7],[x,F-3],[x-1,F],[x-4,F+1.3],[x-12,F+1.8]].map(([z,V])=>[b,z,V]);S.push(U);let A=[[x-12,F+1.8],[x-20,F*.57+L*.43],[x-28,L+1],[x-38,L],[0,L+.65]];y.push(A.map(([z,V])=>[b,z,V]))}for(let b of[1,-1]){let x=T=>T.map(U=>U.map(([A,z,V])=>[A,z*b,V])),_=x(S),L=x(y);if(l){let T=M.findIndex(U=>U>=-91);n(u,wn(_.slice(0,T+1))),n(d,wn(_.slice(T)))}else n(d,wn(_));let P=M.findIndex(T=>T>=-69),w=M.findIndex(T=>T>=87);n(l?u:d,wn(L.slice(0,P+1))),n(d,wn(L.slice(w))),n(d,wn(L.slice(P,w+1).map(T=>T.slice(0,2))));let F=(T,U,A,z=14)=>s(T,U.map(([V,Y,J])=>[V,Y*b,J]),A,e?z:Math.max(5,z>>1));for(let T of[-134,132]){let U=Array.from({length:19},(A,z)=>{let V=T-38*Math.cos(z*Math.PI/18);return[V,f(V)[1]-3,34+38*Math.sin(z*Math.PI/18)]});F(T<0&&l?u:d,U,1.65,24),o(Ki,[T,b*61,34],[T,b*71,34],36.3,24)}F(pt,[[-99,90,13],[-67,91,12],[6,87,11],[70,89,12],[94,90,14]],3.2),F(p,[[-95,93,14],[-55,91,13],[56,88,13],[92,91,14]],.95);let I=l?[[[-94,96,68],[-89,96,24]],[[-73,94,76],[-66,93,19]],[[-50,92,72],[-37,90,33]],[[-33,90,67],[-30,89,60]]]:[[[-94,98,66],[-92,96,22]],[[-72,96,61],[-70,94,17]],[[-37,92,55],[-39,89,35]],[[14,89,56],[12,88,53]]];if(n(Ki,wn(x(I))),F(u,I.map(T=>T[0]),2),l?F(ti,[[-85,92,90],[-101,97,80],[-96,98,48],[-82,97,25],[-57,93,17],[-12,90,15],[69,89,16]],1.7,30):F(d,[[-97,96,19],[-69,96,22],[-33,92,38],[23,89,57]],2.3),e){F(pt,[[68,91,70],[77,92,62],[73,89,29],[60,88,18],[7,87,17],[-41,89,18]],.47),r(ti,[-29,b*88,66],[12,1.5,2],.6);for(let T=0;T<4;T++)F(pt,[[-82+T*5,95-T*.6,59],[-78+T*5,94-T*.56,34+T]],.65,4)}F(pt,[[57,81,77],[53,94,84],[53,99,85]],2),r(u,[53,b*99,86],[15,15,7],3.2,[0,.1,b*-.16]),r(ti,[46,b*99,86],[1,12,4],.45)}r(Ki,[0,0,22],[400,133,21],6);let E=c?[[-104,75,81,-52,59,g-5],[-38,78,76,-28,63,g],[20,78,74,15,62,g],[96,71,72,40,57,g-6]]:[[-87,75,80,-53,57,g-8],[-52,79,76,-39,62,g-2],[-3,79,74,-9,63,g],[52,78,73,22,62,g-1],[95,69,73,42,57,g-8]],C=Bf(E,e?5:2);h||n(l?u:d,wn(C.map(([b,x,_,L,P,w])=>[[L,P,w],[L,P-6,w+2.2],[L,0,w+3.8],[L,6-P,w+2.2],[L,-P,w]])));for(let b of[1,-1]){let x=C.map(([P,w,F,I,T,U])=>[[P,b*w,F],[I,b*T,U]]),_=C.map(([P,w,F])=>{let[,I,T]=f(P);return[[P,b*w,F],[P,b*(I-13),T+1.6],[P,b*(I-4),T]]});n(d,wn(_)),s(pt,x.map(P=>P[0]),1.7),h?(o(pt,...x[x.length-1],3.1),s(u,[[-64,37*b,77],[-62,37*b,104],[-50,37*b,108],[-27,37*b,93]],9,16),s(ti,[[-31,b*20,78],[-30,b*23,108],[-30,b*38,113],[-30,b*53,108],[-31,b*56,78]],2.8,14)):(n(Ff,wn(x)),s(l?ti:u,x.map(P=>P[1]),2.1,18),o(pt,...x[0],3),o(pt,...x[x.length-1],2.8),n(l?u:d,wn([[x[0][1],x[0][0]],[[-110,b*48,87],[-120,b*80,82]],[[-158,b*50,78],[-163,b*74,80]]])));let L=h?Nh:Uf;r(L,[-6,b*36,67],[13,43,63],6,[0,-.2,0]),r(L,[-12,b*36,91],[12,24,23],5),r(pt,[6,b*71,52],[149,6,44],2)}let R=(b,x)=>{let[_,L,P,w,F,I]=b,T=Array.from({length:13},(U,A)=>{let z=(A-6)/6,V=1-z*z;return[[_+V*(x?-12:9),z*L,P-V],[w+V*(x?-9:7),z*F,I+2*V]]});n(Ff,wn(T)),s(pt,T.map(U=>U[0]),1.6),s(h?ti:u,T.map(U=>U[1]),2.1),h||n(u,wn(T.map((U,A)=>[U[1],[w,U[1][1],I+3*(1-Math.abs(A-6)/6)]])))};R(E.at(-1),!1),h||R(E[0],!0),r(pt,[65,0,71],[45,137,13],6),r(Uf,[-60,0,57],[20,138,43],4),n(pt,new Rt(15,1.9,6,26).rotateY(1.25),49,-36,74),r(Ki,[48,-36,74],[6,19,6],2),r(pt,[-147,0,77],[90,93,4],2,[0,.064,0]);for(let b=0;b<8;b++)r(b%2?pt:u,[-108-b*10,0,82-b*.64],[7,81,2.3],1,[0,-.23,0]);for(let b of[-1,1])o(p,[-102,43*b,82],[-188,43*b,76],1);if(c){for(let b of[-1,1])r(pt,[-187,b*47,88],[8,3,35],1,[0,-.47,0]),r(d,[-193,b*91,104],[32,3,13],1,[0,.15,0]);r(pt,[-193,0,104],[30,184,4],1.6,[0,-.1,0]),r(d,[-206,0,105],[4,183,3],1)}else s(u,[[-198,-83,73],[-211,-52,75],[-212,0,74],[-211,52,75],[-198,83,73]],2.2,28);r(l?u:d,[-203,0,48],[24,169,46],8),r(pt,[-211,0,56],[10,163,26],4),r(Ki,[-213,0,31],[9,162,24],3),r(pt,[-200,0,16],[40,168,8],3),l&&s(t,[[-197,-86,63],[-215,-76,64],[-217,0,64],[-215,76,64],[-197,86,63]],1.7,38);for(let b=-4;b<=4;b++)r(pt,[-202,17*b,16],[34,2.4,18],1,[0,.27,0]);for(let b of[-1,1]){if(h)for(let x of[54,70])n(t,new Rt(5.8,1.65,7,26).rotateY(Math.PI/2),-217,x*b,57);if(c)for(let x of[0,6])s(t,[[-217,b*24,57+x],[-218,b*61,50+x],[-214,b*80,58+x]],1.35,9);for(let x=0;x<2;x++){let _=b*((l?33:58)+x*12);o(ti,[-220,_,31],[-208,_,31],5.4,18),o(Ki,[-221,_,31],[-219,_,31],4.5,18)}if(e)for(let x=0;x<4;x++)r(pt,[-216.5,b*54,42+x*3],[1,52,1])}r(d,[202,0,31],[24,154,29],7),r(pt,[207,0,22],[15,167,18],4),r(Ki,[215,0,31],[4,l?52:81,30],2),r(pt,[201,0,11],[35,171,5],2);for(let b of[-1,1]){let x=(_,L,P)=>s(_,L.map(([w,F,I])=>[w,F*b,I]),P,15);if(r(Ki,[208,60*b,28],[15,42,24],6),x(pt,[[215,36,42],[208,59,47],[195,81,52],[181,89,60]],5.8),x(Nf,[[218,36,44],[213,58,50],[200,82,55],[182,92,63]],1.38),h||x(Nf,[[217,45,39],[212,64,43],[201,80,47]],.9),l&&x(ti,[[218,22,16],[218,27,37],[216,18,48],[216,0,49]],1.55),c&&x(d,[[219,45,11],[215,56,26],[209,80,39]],2.5),e)for(let _=0;_<5;_++)r(pt,[217,b*(45+_*7),28],[1,1.25,17]);x(u,[[104,54,71],[137,51,65],[168,45,58],[197,34,52]],1.2)}return a()}function zf(i,e){let{group:t,box:n,pipe:r,add:s}=qt(),o=i===1?8:i===2?5:10,a=i===3?Nh:ti;r(Df,[0,-12,0],[0,12,0],34,e?48:22);for(let l of[-1,1]){let c=l*13.3;r(pt,[0,l*11,0],[0,l*12.3,0],26.7,36),r(Ev,[0,l*12.4,0],[0,l*12.7,0],20,28),e&&(s(a,new Rt(25,1.1,7,48).rotateX(Math.PI/2),0,c,0),s(Df,new Rt(29,3.1,8,42).rotateX(Math.PI/2),0,l*10.2,0));for(let h=0;h<o;h++){let d=2*Math.PI*h/o;for(let u of i===3?[0]:[-1,1]){let p=Math.cos(d)*13,g=Math.sin(d)*13;n(a,[p-u*1.5*Math.sin(d),c,g+u*1.5*Math.cos(d)],[25,1.65,i===2?2.5:1.6],.65,[0,-d-u*.13,0])}}r(pt,[0,l*13.5,0],[0,l*15,0],5.9,18),r(a,[0,l*15,0],[0,l*15.4,0],3.4,16)}return t()}var tn=i=>document.getElementById(i),Ao=["Fists","Pistol","Carbine","SMG","Shotgun","Lathi"],Rv=[[-33400,33320,5],[6500,23100,3],[-15500,-22400,4]],Iv=[1800,8400,9600,7200,1300,3300,900,620,2600],ds=[["Radio Works \xB7 Garage",-480,-40500],["Inlet Motors",2410,-40500],["Harbour Arms",-2100,-40500],["Marigold Tailors",3740,-40500],["Kaveri Meals",-3400,-40500]];function kf(i,e,t,n,r){let s=new Uint32Array(i.memory.buffer,i.wallet(),32);document.body.insertAdjacentHTML("beforeend",'<aside id="pocket" hidden></aside>'),tn("hud").insertAdjacentHTML("beforeend",'<div id="localTip" hidden></div>');let o=tn("pocket"),a=tn("localTip"),l,c,h=-1,d=[],u="",p=0,g=z=>{u=z,p=z?performance.now()+3800:0},v=!1,m=0;function f(){v=!1,o.classList.remove("wheel"),o.hidden=!0,r()}function M(z,V,Y=""){r(),o.hidden=!1,d=V.map(J=>J[1]),o.innerHTML="<small>NEERAM\u3000 /\u3000 \u20B9 "+s[0].toLocaleString("en-IN")+"</small><h2>"+z+"</h2><p>"+Y+"</p>"+V.map(([J],ce)=>"<button><b>"+(ce+1)+"</b>"+J+"</button>").join("")+'<button class="back">Esc\u3000 Close</button>',o.querySelectorAll("button").forEach((J,ce)=>J.onclick=d[ce]||f)}function S(){i.order(6,0),v=!0,m=l[0],o.classList.add("wheel"),M("Equipment",Ao.map((z,V)=>[z+"<small>"+(s[2]&1<<V?V&&V<5?"\u3000"+(V===l[0]?l[1]:s[V+2])+" / "+s[6+V]:"":"\u3000Locked")+"</small>",()=>{m=V,E()}]),"Point or press 1\u20136 \xB7 Release Tab"),o.querySelectorAll("button").forEach((z,V)=>{V<6&&(z.style.setProperty("--i",V),z.onpointerenter=()=>y(V))}),y(m)}function y(z){m=z,o.querySelectorAll("button").forEach((V,Y)=>V.classList.toggle("picked",Y===z))}function E(){v&&(f(),i.order(2,m)||g("Locked \xB7 Visit Harbour Arms"))}addEventListener("keyup",z=>{z.code==="Tab"&&E()},!0),addEventListener("blur",()=>{v&&f()});function C(){let z=Ao.slice(1).map((V,Y)=>{let J=Y+1,ce=s[2]&1<<J,j=ce?J===5?0:100:[450,1700,950,1200,180][Y];return[V+(ce?J===5?" \xB7 Owned":" \xB7 Reserve":"")+"\u3000\u20B9 "+j,()=>{if(f(),s[0]<j)return g("Insufficient cash");s[0]-=j,s[2]|=1<<J,J!==5&&(s[6+J]+=[18,48,48,12][Y]),g(V+" \xB7 Equipment updated")}]});z.push(["Armour \xB7 100\u3000\u20B9 450",()=>R(1)]),M(ds[2][0],z,"Licensed sporting goods \xB7 Neeram district")}function R(z){f(),g(i.order(5,z)?"Purchase complete":"Insufficient cash")}function b(){if(h===2)return C();if(h===3)return M(ds[3][0],["Ochre","Indigo","Pine","Rose"].map((z,V)=>[z+"\u3000\u20B9 200",()=>R(V+2)]));if(h===4)return M(ds[4][0],[["Fish curry and rice\u3000\u20B9 60",()=>R(0)]],"Restores 50 health");w()}let x=wf({book:s,a:e,w:i,menu:M,close:f,pane:o,notice:g}),_=Sf({menu:M,close:f,book:s,work:x,notice:g}),L=n.group.getObjectByName("Jacket"),P=-1;function w(){let z=h===1,V=Iv.flatMap((Y,J)=>{let ce=s[1]&1<<J;return!z&&!ce?[]:[[Er[J]+(z?ce?"\u3000Owned":"\u3000\u20B9 "+Y:c[8+34*12+11]===J&&Math.hypot(c[416]-e[12],c[417]-e[13])<780?"\u3000Store":"\u3000Retrieve"),()=>{if(f(),z){if(ce||s[0]<Y)return g(ce?"Already in garage":"Insufficient cash");s[1]|=1<<J,s[0]-=Y,g("Keys received \xB7 Collect at Radio Works")}else g(i.order(1,J)?"Garage updated \xB7 "+Er[J]:"Parking space blocked")}]]});M(ds[h][0],V,z?"Collect at the Radio Works garage.":"One vehicle out at a time. Buy at Inlet Motors, 29 m north.")}let F,I=0,T=0,U=["Off","Palm Court","Jetty FM","Night Freight"];setInterval(()=>{if(tn("soundSwitch").getAttribute("aria-pressed")==="true"||!I||e[97]<0||e[25]||o.hidden===!1)return;let z=[[0,4,7,11,12,7,4,2],[0,7,10,12,14,10,7,3],[0,0,5,3,7,8,5,3]][I-1],V=F.createOscillator(),Y=F.createGain(),J=F.currentTime;V.type=I===2?"sine":"triangle",V.frequency.value=(I===3?82.41:164.81)*2**((z[T++%8]+[0,5,3,-2][(T>>3)%4])/12),Y.gain.setValueAtTime(0,J),Y.gain.linearRampToValueAtTime(.034,J+.021),Y.gain.exponentialRampToValueAtTime(1e-4,J+.48),V.connect(Y).connect(F.destination),V.start(),V.stop(J+.5)},228),addEventListener("keydown",z=>{if(z.ctrlKey||z.metaKey||z.altKey)return;let V=z.code;function Y(){z.stopImmediatePropagation(),z.preventDefault()}if(!o.hidden){if(Y(),z.repeat)return;V==="Escape"?f():v?+z.key>0&&+z.key<=6&&y(+z.key-1):d[+z.key-1]?.();return}if(!(!l||e[16]||e[25]||e[79]||l[10]>=0||l[6]||!tn("quality").hidden||!tn("saves").hidden||tn("photo")?.hidden===!1||tn("titleScreen")?.offsetWidth||tn("help")?.open||z.target.matches("input"))){if(V==="ArrowUp"){Y(),z.repeat||_.open(l);return}if(V==="KeyF"&&!z.repeat&&x.interact()){Y();return}if(V==="Tab"&&!e[10]&&!e[40]&&!e[41]){Y(),z.repeat||S();return}if(V==="KeyN"&&e[97]>=0){Y(),z.repeat||(F??=new AudioContext,F.resume(),I=(I+1)%4,g("Radio\u3000"+U[I]));return}V==="KeyF"&&h>=0&&!e[29]&&!e[10]&&(Y(),z.repeat||b())}},!0);function A(z,V){l=z,c=V,Rv.forEach(([ee,H,O],K)=>{!e[10]&&!(s[16]&1<<K)&&Math.hypot(e[12]-ee,e[13]-H)<210&&(s[16]|=1<<K,s[2]|=1<<O,g("Recovered \xB7 "+Ao[O]))}),h=ds.findIndex(([,ee,H])=>Math.hypot(ee-e[12],H-e[13])<320),L&&P!==s[12]&&(P=s[12],L.material.color.setHex([16777215,6719215,5814132,16413555][P]??16777215));let Y=_.target(),J=tn("navRoute");if(J.hidden=!Y||!!e[25]||!!e[16]||!!e[79],Y){let[ee,H,O]=Y,K=H-e[12],Q=O-e[13];J.firstChild.style.transform="rotate("+(Math.atan2(Q,K)-e[9])+"rad)",J.lastChild.textContent=ee+" \xB7 "+Math.round(Math.hypot(K,Q)/100)+" m",Math.hypot(K,Q)<210&&(s[22]=0,g("Arrived \xB7 "+ee))}tn("balance").textContent="\u20B9 "+s[0].toLocaleString("en-IN"),tn("townClock").textContent=Uh(z[880]),tn("vest").value=s[11],tn("protection").textContent=s[11],tn("stance").textContent=z[885]?"In cover":z[886]?"Crouched":"\u2191 Phone";let ce=x.tick(),j=s[18]===3&&s[19]===1;tn("hud").classList.toggle("sprint",j),j&&s[21]>=3e3&&(ce=_f(e[12],c)+" / 3\u3000\xB7\u3000"+ce);let Z=performance.now()<p?u:ce||(h>=0&&!e[10]&&!e[29]?"F\u3000"+ds[h][0]:e[97]===33?"Return to the Fish landing mooring to exit":e[97]>=0?"N\u3000Radio \xB7 "+U[I]:"");a.hidden=!Z||e[25]||e[16]||z[10]>=0,a.textContent!==Z&&(a.textContent=Z)}return{tick:A,open:()=>!o.hidden}}var Cr=Ie(1580578),fs=Ie(11842723,.32,.7),Vf=Ie(6523288,.22,.2,{transparent:!0,opacity:.48}),Gf=Ie(10049848),Eo=Ie(14800310);function Wf(i,e,t){let{box:n,pipe:r,group:s}=qt(),o=Ie([14458923,3309177,12142117,1203316][i-6],.34,.22),a=e?7:0;if(i===9){for(let l=0;l<9;l++){let c=l*52-208,h=91-32*Math.pow(c/208,4);n(o,[c,0,1],[56,h*2,68],a),n(Gf,[c,0,35],[54,h*2,5]);for(let d of[-1,1])n(Eo,[c,d*h,51],[56,10,37],4),n(o,[c,d*h,65],[56,12,8])}for(let l of[-151,99])n(Gf,[l,0,71],[34,175,9],a);n(Cr,[-239,0,50],[32,44,86],a);for(let l of[-1,1])r(fs,[68,l*68,52],[49,l*68,182],3);n(Eo,[0,0,184],[129,152,7],a)}else if(i===8){n(Cr,[0,0,49],[438,173,22],a),n(Eo,[-90,0,150],[272,195,189],a),n(o,[131,0,80],[161,192,86],a),n(Vf,[118,0,152],[133,177,64],a),n(o,[117,0,188],[147,192,12],a);for(let l of[-1,1])r(fs,[188,l*90,113],[182,l*90,185],5),n(o,[-90,l*98,135],[263,3,19]),n(fs,[-228,l*21,151],[5,5,174]),n(Eo,[211,l*60,83],[6,40,19]),n(Cr,[218,0,56],[11,179,21],a);if(e)for(let l=0;l<13;l++)n(fs,[-210+l*20,0,200],[4,197,76])}else{let l=i===6;if(n(o,[-34,0,47],[l?201:135,l?135:47,36],a),n(Cr,[-41,0,73],[l?134:95,l?96:48,21],9),n(o,[70,0,78],[25,l?125:50,74],a,[0,-.17,0]),r(fs,[80,0,24],[57,0,119],5),r(Cr,[57,-37,118],[57,37,118],4),r(Eo,[82,0,92],[94,0,92],11,14),l){n(Cr,[-23,0,174],[213,151,20],9),n(Vf,[60,0,140],[6,129,55],2,[0,-.22,0]),n(Cr,[-125,0,121],[12,135,90],5),n(o,[-123,0,87],[21,140,46],5);for(let c of[-1,1])for(let h of[-106,67])r(fs,[h,c*65,60],[h-15,c*65,171],3)}}for(let l of[-1,1])n(t,[-[135,102,230,236][i-6],l*[46,14,72,45][i-6],66],[9,15,10],2);return s()}var Hf=Ie(2235675),Pv=Ie(15759644,.6,0,{emissive:16728582,emissiveIntensity:3});function Xf(i,e,t){let n=Math.floor(e/25);if(n!==i.stage){i.stage=n;for(let r of i.layers)for(let s of r.model.children){if(!n&&!s.userData.original)continue;let o=s.userData.original??=s.geometry;s.geometry!==o&&s.geometry.dispose(),s.geometry=n?o.clone():o;let a=s.geometry.attributes.position;if(n)for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l),d=a.getZ(l),u=Math.max(0,c-76)*Math.max(0,1-Math.hypot(h-48,d-65)/106)*n;a.setXYZ(l,c-u*.12,h,d+u*.055)}}}n>=2&&!i.plume&&(i.plume=Array.from({length:9},()=>{let r=new Ke(new eo(1,1),Hf);return i.body.add(r),r})),i.plume?.forEach((r,s)=>{r.visible=n>=2;let o=(t*.77+s/9)%1;r.material=n===4&&o<.52?Pv:Hf,r.position.set(i.kind===7?53:119+Math.sin(8*o)*12,28+14*Math.cos(s),87+o*157),r.scale.setScalar(8+20*Math.sin(o*Math.PI))})}var Lv=window.neeram.cast,qf=new Map,Fh=new WeakMap;function Dv(i,e){return["Iris","Brow","Lash"].includes(e)?null:(Fh.has(i)||Fh.set(i,Uv(i,e==="Jacket"?4.4:2.35)),Fh.get(i))}function ni(i,e,t=-1,n=t+1,r=!1){let s=t<0?-1:[0,1,2,3,4,5,0,3,4,5,0,3,0,5,4,1][t],o=Lv[s+1],a=new DataView(o.buffer),l=0;function c(){let L=a.getUint32(l,!0);return l+=4,L}if(c()!==309)throw Error("Wrong player mesh");let h=c(),d=new St;e.add(d),d.scale.set(1,-1,1);let u=Array.from({length:17},()=>new Qr),p=new Zs(u,u.map(()=>new Re)),g=[],v=[],m=new TextDecoder,f={Skin:9794660,Braid:11638408,Iris:16775156,Brow:9396556,Lash:2955538,Boots:9791831,Gold:16761185,Vermilion:10423315,Hide:9389608,Copper:14853970,Strap:4269596,Radio:2306871,Thread:16435072};t>=0&&(f.Skin=[10122341,8279624,9529433,9992039,11765361,11174513][s],f.Braid=t===3?16777215:5981248,d.scale.multiplyScalar([.986,1.03,1.071,1.016,.977,1.04,.94,1.06,1,1.08,1.013,1,.97,1.05,.98,1.04][t]));for(let L=0;L<h;L++){let P=m.decode(o.subarray(l,l+16)).split("\0")[0];l+=16;let w=c(),F=c(),I=s+":"+L+":"+(n>=12&&!r),T=qf.get(I);if(T)l+=w*64+F*2;else{T=new je;let ee=new jr(new Float32Array(o.buffer.slice(l,l+w*64)),16);l+=w*64;for(let[H,O,K]of[["position",3,0],["normal",3,3],["uv",2,6],["skinIndex",4,8],["skinWeight",4,12]])T.setAttribute(H,new Jr(ee,O,K));if(T.setIndex(new yt(new Uint16Array(o.buffer,l,F).slice(),1)),l+=F*2,P==="Skin"||P==="Lash"){let H=new Float32Array(w*3);for(let O=0;O<w;O++){let[K,Q,ie]=ee.array.subarray(O*16,O*16+3),ue=Math.abs(Q)-2.97;if(K<9.9||Math.abs(ue)>1.52||ie<155.01||ie>156.6)continue;let pe=Math.max(0,1-ue*ue*.47)*Math.min(1,(156.6-ie)/1.04);H[3*O]=.34*pe,H[3*O+2]=-.92*pe}if(T.morphAttributes.position=[new yt(H,3)],n>=12&&P==="Skin"&&!r){let O=new Float32Array(w*3);for(let K=0;K<w;K++){let Q=ee.array[K*16],ie=ee.array[K*16+1],ue=ee.array[K*16+2],pe=Xt.smoothstep(Q,6,12)*(1-Xt.smoothstep(Math.abs(ie),2,7))*Xt.smoothstep(ue,140,146)*(1-Xt.smoothstep(ue,147.1,148.8));O[3*K]=-.23*pe,O[3*K+2]=-.67*pe}T.morphAttributes.position.push(new yt(O,3))}if(t<0&&P==="Skin"){let O=new Float32Array(w*3);for(let K=0;K<w;K++){let Q=K*16,ie=ee.array[Q+1]>0?1:-1,ue=ee.array[Q]-14.79,pe=ie*ee.array[Q+1]-43.83,G=ee.array[Q+2]-101.38;if(Math.abs(pe)>16||Math.abs(ue)>17||Math.abs(G)>16)continue;let it=.663*ue+.398*pe-.635*G;if(it<=8.5)continue;let Ue=(it-8.5)*.34,Ge=Math.sin(Ue)/.34-(it-8.5),Me=(1-Math.cos(Ue))/.34;O[K*3]=Ge*.663+Me*.29,O[K*3+1]=ie*(Ge*.398-Me*.916),O[K*3+2]=-Ge*.635-Me*.276}T.morphAttributes.position.push(new yt(O,3))}T.morphTargetsRelative=!0}qf.set(I,T)}let U=document.getElementById("part"+(s+1)+P),A=Nv(U),z=["Braid","Lash","Brow"].includes(P),V=P==="Jacket",Y=P==="Skin",J=P==="Braid",ce=V?mn("weave",.46,.55):["Hide","Strap","Boots"].includes(P)?mn("hide",.48,.43):{},j=new Sn({...ce,map:A,color:f[P]||16777215,side:ot,metalness:["Copper","Gold"].includes(P)?.55:0,roughness:P==="Iris"?.28:P==="Braid"?.56:.83,alphaTest:z?.18:0,transparent:P==="Lash"||P==="Brow"});(Y||J||V)&&(j.sheen=Y?.24:J?.25:.21,j.sheenRoughness=Y?.8:.56,j.sheenColor.setHex(Y?11822411:J?8809050:6907732)),J&&(j.anisotropy=.84,j.anisotropyRotation=Math.PI*.5,j.roughness=.54),Y&&(j.roughness=.62),j.customProgramCacheKey=()=>P+(t>=0&&V?t:"")+(r?"uniform":""),j.onBeforeCompile=ee=>{ql(ee),V&&(ee.uniforms.denim={value:mn("denim").normalMap},ee.vertexShader=ee.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vNormalMapUv*=5.;vRoughnessMapUv*=5.;vAoMapUv*=5.;vMetalnessMapUv*=5.;
       `),ee.fragmentShader=`uniform sampler2D denim;
`+ee.fragmentShader.replace("#include <normal_fragment_maps>",`
         vec3 knit=texture2D(normalMap,vNormalMapUv).xyz;
         vec3 twill=texture2D(denim,vNormalMapUv*.57).xyz;
         vec3 fiberN=mix(knit,twill,smoothstep(.0,.09,diffuseColor.b-diffuseColor.r))*2.-1.;
         fiberN.xy*=normalScale;
         normal=normalize(tbn*normalize(fiberN));
       `)),P==="Jacket"&&r?ee.fragmentShader=ee.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       float l=dot(diffuseColor.rgb,vec3(.21,.72,.07));
       diffuseColor.rgb=vec3(.63,.48,.26)*(.11+1.42*sqrt(l));
    `):P==="Jacket"&&t>=0?ee.fragmentShader=ee.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       vec3 rgb=diffuseColor.rgb;
       float grey=dot(rgb,vec3(.32,.55,.13));
       vec3 tone=vec3(${["1.,.33,.15",".18,.91,.95",".88,.72,.48",".9,.65,.37",".61,.95,.85","1.,.21,.08","1.,.74,.34",".18,.37,.89",".97,.32,.25",".38,.72,.39",".74,.32,.8",".95,.64,.39",".99,.19,.15",".32,.61,.68","1.,.68,.12",".66,.74,.92"][t]});
       diffuseColor.rgb=mix(rgb,grey*tone*${[1.1,1.34,1.55,1.18,4.5,2.07,1.55,2.9,2.35,1.78,1.85,2.76,2.1,1.8,3.2,1.95][t].toFixed(2)},.89);
    `):P==="Jacket"&&(ee.fragmentShader=ee.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       vec3 old=diffuseColor.rgb;
       float l=dot(old,vec3(.21,.72,.07));
       float cloth=smoothstep(-.011,.002,old.g-old.b)*(1.-smoothstep(.006,.026,old.r-old.g));
       diffuseColor.rgb=mix(old*vec3(.5,.58,.66),vec3(.86,.435,.098)*l*5.5,cloth);
    `)),P==="Iris"&&(ee.fragmentShader=ee.fragmentShader.replace("#include <opaque_fragment>",`
       outgoingLight=outgoingLight*.73+.2*diffuseColor.rgb;
       outgoingLight*=1.-.37*smoothstep(.02,.34,normal.y);
       outgoingLight+=vec3(.98,.89,.71)*smoothstep(.995,.9997,dot(normal,normalize(vec3(-.155,.21,1.))));
       #include <opaque_fragment>
    `)),(P==="Jacket"||P==="Braid"||P==="Hide")&&(ee.fragmentShader=ee.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
        float edge=pow(1.-clamp(normal.z,0.,1.),3.);
        float keylight=max(0.,dot(nWorld,normalize(vec3(.55,.72,.48))));
        outgoingLight+=edge*keylight*vec3(.48,.19,.06)+diffuseColor.rgb*.088;
        #include <opaque_fragment>
    `)),P==="Skin"&&(ee.fragmentShader=ee.fragmentShader.replace("#include <opaque_fragment>",`
       outgoingLight+=diffuseColor.rgb*(.136+.155*max(0.,normal.z));
       #include <opaque_fragment>
    `))};let Z=new Ys(T,j);Z.morphTargetInfluences&&v.push(Z),Z.name=P,Z.bindMode=$a,Z.bind(p,new Re),Z.frustumCulled=!1,Z.castShadow=!["Iris","Lash","Brow"].includes(P),Z.receiveShadow=!0,d.add(Z),t>=0&&g.push({mesh:Z,g:T,simple:Dv(T,P)})}let M=new Float32Array(i.memory.buffer,i.joints(),17*16+4);if(t>=0)return{group:d,idle(L,P=0,w=0){let F=P>820;for(let{mesh:T,g:U,simple:A}of g)T.visible=!F||!!A,T.geometry=F&&A?A:U;i.joints(n,L);for(let T=0;T<17;T++)u[T].matrixWorld.fromArray(M,16*T);let I=Math.max(0,1-Math.abs((L+t*2.73)%4.1-2.2)/.125);for(let T of v)T.morphTargetInfluences[0]=I,T.morphTargetInfluences.length>1&&(T.morphTargetInfluences[1]=w)}};let S=!1,y=0,E=55,C=.045,R=new k,b=new k;function x(L){L[16]||L[25]||!d.visible||(S=!S,y=-.28,E=55,C=.045)}function _(L,P,w=0){let F=Math.max(0,1-Math.abs(L[14]%4.7-3.4)/.115);for(let I of v)I.morphTargetInfluences[0]=F,I.morphTargetInfluences.length>1&&(I.morphTargetInfluences[1]=Math.min(1,w*14,(.46-w)*18));i.joints(),d.visible=!!M[272],(!d.visible||L[16]||L[25]||L[7]>2)&&(S=!1),d.position.set(L[12],-L[13],L[11]),d.rotation.z=-L[8];for(let I=0;I<17;I++)u[I].matrixWorld.fromArray(M,16*I);S&&(d.updateMatrixWorld(),R.set(M[273],M[274],M[275]-4).applyMatrix4(d.matrixWorld),b.set(Math.cos(y-L[8])*Math.cos(C),Math.sin(y-L[8])*Math.cos(C),Math.sin(C)),P.position.copy(R).addScaledVector(b,E),P.lookAt(R)),document.getElementById("hud").classList.toggle("portrait",S)}return{group:d,pose:_,toggle:x,active:()=>S,orbit:(L,P)=>{y-=L,C=Xt.clamp(C+P,-.45,.75)},zoom:L=>{E=Xt.clamp(E+L*.067,35,220)}}}function Uv(i,e){let t=new Map,n=[],r=i.getAttribute("position");for(let l=0;l<r.count;l++){let c=Math.round(r.getX(l)/e)+Math.round(r.getY(l)/e)*1024+Math.round(r.getZ(l)/e)*1048576;t.has(c)||t.set(c,l),n.push(t.get(c))}let s=[],o=i.index.array;for(let l=0;l<o.length;l+=3){let c=n[o[l]],h=n[o[l+1]],d=n[o[l+2]];c!==h&&h!==d&&d!==c&&s.push(c,h,d)}let a=new je;return a.attributes=i.attributes,a.morphAttributes=i.morphAttributes,a.morphTargetsRelative=!0,a.setIndex(s),a}var Bh=new WeakMap;function Nv(i){if(!i)return null;if(Bh.has(i))return Bh.get(i);let e=new _t(i);return e.colorSpace=At,e.anisotropy=4,i.complete?e.needsUpdate=!0:i.addEventListener("load",()=>e.needsUpdate=!0,{once:!0}),Bh.set(i,e),e}var Et=Ie(1382684,.38,.13),Yf=Ie(1579292,.87),Yl=Ie(10398380,.26,.78),ii=Ie(11975610,.19,.89),Zf=Ie(3425360,.16,.22,{transparent:!0,opacity:.69,depthWrite:!1,side:ot,envMapIntensity:1.55}),Oh=Ie(3485485,.85),zh=Ie(16773852,.18,.13,{emissive:16768154,emissiveIntensity:1.72}),bi=Ie(10162958,.21,.15,{emissive:15536905,emissiveIntensity:.48}),Yt=Ie(12042193,.22,.47,{side:ot,clearcoat:.91,clearcoatRoughness:.17}),Fv=[2248281,11709088,9514785,3425888,14998220,4340544,7562308,3630451],Bv=Fv.map(i=>{let e=Yt.clone();return e.color.setHex(i),e});function Rr(i){let e=new je,t=[],n=[],r=[],s=i[0].length;return i.forEach((o,a)=>o.forEach((l,c)=>{let h=t.length/3;t.push(...l),r.push(c/(s-1),a/(i.length-1)),a&&c&&n.push(h-s-1,h-s,h,h-s-1,h,h-1)})),e.setIndex(n),e.setAttribute("uv",new ze(r,2)),e.setAttribute("position",new ze(t,3)),e.computeVertexNormals(),e}function Kf(i,e){let{box:t,cable:n,pipe:r,add:s,group:o}=qt(),a=[[-210,68,70,78],[-206,78,73,85],[-191,86,76,89],[-151,89,77,93],[-102,88,78,94],[-43,87,77,94],[42,87,76,92],[97,88,75,90],[147,89,74,85],[188,85,68,78],[205,79,65,73],[211,68,61,68]];function l(v){let m=1;for(;m<a.length-1&&v>a[m][0];)m++;let f=a[m-1],M=a[m],S=(v-f[0])/(M[0]-f[0]);return f.map((y,E)=>y+(M[E]-y)*S)}let c=a.map(([v])=>v);for(let v of[-131,130])for(let m=0;m<=16;m++)c.push(v-38*Math.cos(m*Math.PI/16));c.sort((v,m)=>v-m);let h=v=>{let m=Math.min(Math.abs(v+131),Math.abs(v-130));return m>38.01?19:32+Math.sqrt(Math.max(0,38*38-m*m))},d=c.map(v=>{let[,m,f,M]=l(v),S=h(v);f=Math.max(S+4,f);let y=[[m-6,S],[m-1,S+(f-S)*.19],[m+1,f-2],[m,f+1],[m-3,f+4],[m-9,M-3],[m-24,M-1]];return[...y,[0,M],...y.slice().reverse().map(([E,C])=>[-E,C])].map(([E,C])=>[v,E,C])});s(Yt,Rr(d)),t(Et,[0,0,37],[378,144,41],9);for(let v of[-1,1]){let m=v<0;if(t(Yt,[v*198,0,m?52:45],[26,155,m?62:50],9),t(Et,[v*201,0,25],[19,155,16],6),t(Yt,[v*202,0,38],[22,161,15],6),t(Et,[v*211,0,m?55:51],[3,m?61:98,17],2),t(ii,[v*211,0,m?68:62],[2,120,2],.8),t(Et,[v*212,0,29],[2,130,8],1),e)for(let f=0;f<4;f++)t(Yl,[v*212.6,0,44+f*4],[1,90,1])}let u=i?155:146,p=[i?[-191,69,89,-165,59,u-9]:[-158,70,91,-91,60,u-8],i?[-164,77,89,-149,65,u-3]:[-133,76,89,-78,65,u-3],[-78,79,86,-62,67,u],[-24,80,85,-24,68,u+1],[54,79,84,21,66,u-2],[84,76,85,34,63,u-5],[103,69,86,46,59,u-9]],g=p.map(([v,m,f,M,S,y])=>[[M,S,y],[M,S-4,y+2],[M,0,y+4],[M,4-S,y+2],[M,-S,y]]);s(Yt,Rr(g));for(let v of[-1,1]){let m=p.map(([f,M,S,y,E,C])=>[[f,v*M,S],[y,v*E,C]]);s(Zf,Rr(m.slice(1,-1)));for(let f of[0,1])n(f?Yt:Yl,m.map(M=>M[f]),f?2.6:1.35,19);for(let f of[0,1,3,5,6])r(f===3?Et:Yt,m[f][0],m[f][1],f===3?4.2:f===1?5.2:3.6,10);s(Yt,Rr(m.slice(0,2))),s(Yt,Rr(m.slice(-2))),s(Yt,Rr(p.map(([f,M,S])=>[[f,v*(l(f)[1]-2),l(f)[2]+1],[f,v*M,S+1]]).map(f=>v===1?f:f.reverse()))),i&&r(Et,[-145,v*55,u+4],[25,v*55,u+3],2.3);for(let f of[-131,130]){let M=Array.from({length:21},(S,y)=>{let E=f-38*Math.cos(y*Math.PI/20);return[E,v*(l(E)[1]-1),32+38*Math.sin(y*Math.PI/20)]});n(i?Et:Yt,M,i?3.4:2,25),r(Et,[f,v*61,32],[f,v*76,32],36,22)}t(i?Et:Yt,[0,v*83,20],[181,7,9],2),t(ii,[0,v*87,24],[178,1.5,1.6]);for(let f of[-83,-5])t(ii,[f,v*89,72],[15,3,3],1);if(e){for(let f of[-93,-24,80])n(Et,[[f,v*82,85],[f,v*89,75],[f-1,v*88,50],[f-3,v*84,24]],.49);n(Yt,[[99,v*62,88],[143,v*61,84],[190,v*56,76]],1.4)}r(Et,[60,v*74,88],[63,v*93,96],2.5),t(Yt,[62,v*96,98],[12,18,10],4),t(ii,[56,v*96,98],[1,14,7],.4);for(let f of[-1,1]){let M=f===1?62:70;t(Et,[f*204,v*62,M],[15,41,15],4),t(f===1?zh:bi,[f*210,v*62,M],[6,37,10],2),t(f===1?zh:bi,[f*192,v*82,M+2],[30,5,7],2,[0,0,-f*v*.13]),t(f===1?ii:zh,[f*213,v*64,M-2],[.8,18,1.4])}t(bi,[-211,v*62,30],[2,19,3],1),r(ii,[-211,v*50,18],[-191,v*50,18],4.1,15),r(Et,[-212,v*50,18],[-210,v*50,18],3.3,15),t(Oh,[1,v*38,83],[15,45,48],6,[0,-.15,0]),t(Oh,[-4,v*38,111],[12,25,18],4),t(Oh,[-85,v*36,104],[14,25,18],5)}for(let v of[0,p.length-1]){let[m,f,M,S,y,E]=p[v];s(Zf,Rr([[-f,-y],[0,0],[f,y]].map(([C,R])=>[[m,C,M],[S,R,E]]))),r(Et,[m,-f,M],[m,f,M],1.8),r(Yt,[S,-y,E],[S,y,E],2.4),r(ii,[m,-f,M+2],[m,f,M+2],.82)}return t(Et,[65,0,87],[31,143,9],4),t(Et,[-55,0,72],[80,138,14],3),s(Et,new Rt(16,1.8,6,26).rotateY(1.22),49,-36,93),t(Et,[49,-36,93],[6,21,5]),t(bi,[i?-179:-145,0,96],[4,27,2]),e&&(r(Et,[-60,0,u+3],[-71,0,u+13],1.4),t(Yt,[-63,0,u+4],[11,5,4],1.4),r(ii,[-210,-71,79],[-210,71,79],.8),t(ii,[-212,0,73],[2,11,3],.7)),o()}function jf(i){let{pipe:e,box:t,group:n,add:r}=qt();e(Yf,[0,-10,0],[0,10,0],31.8,i?40:18);for(let s of[-1,1]){e(Yl,[0,10*s,0],[0,10.5*s,0],21,28),e(Et,[0,10.6*s,0],[0,10.9*s,0],19,26),e(ii,[0,11*s,0],[0,12*s,0],5,16),i&&r(Yf,new Rt(26,4.3,8,40).rotateX(Math.PI/2),0,s*7,0);for(let o=0;o<9;o++){let a=o*Math.PI*2/9;t(Yl,[Math.cos(a)*11,s*11.4,Math.sin(a)*11],[17,1.3,3.6],.6,[0,-a,0])}}return n()}function Ov(i){let e=document.createElement("canvas");e.width=384,e.height=88;let t=e.getContext("2d");t.fillStyle="#ebe9df",t.fillRect(0,0,384,88),t.fillStyle="#183461",t.fillRect(0,0,28,88),t.fillStyle="#161b21",t.font="bold 56px Arial",t.textAlign="center",t.fillText("NR  07  "+String(3028+i*173),206,66);let n=new Hi(e);return n.colorSpace=At,new Ke(new an(50,11).rotateX(Math.PI/2).rotateZ(-Math.PI/2),new pn({map:n}))}function Jf(i,e,t){let n=new Float32Array(i.memory.buffer,i.traffic(),580),r=[!1,!0].map(R=>[Kf(R,!1),Kf(R,!0)]),s=[jf(!1),jf(!0)],o=[],a=[],l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),h=c.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"#000b"),h.addColorStop(.62,"#0008"),h.addColorStop(1,"#0000"),c.fillStyle=h,c.fillRect(0,0,128,128);let d=new bn({map:new Hi(l),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),u=bi.clone();u.emissiveIntensity=3.8;let p=[],g=[],v=[];function m(R,b){let x=b>0&&b<=3;x&&!p[b]&&(p[b]=[!1,!0].map(A=>Of(b,A,bi)),g[b]=[!1,!0].map(A=>zf(b,A)));let _=x?g[b]:s,L=new St,P=new St,w=[],F=[];L.add(P),e.add(L);for(let A=0;A<2;A++){let z=b>=6?Wf(b,A,bi):(x?p[b]:r[+(b===4||b===5)])[A].clone();b===4&&z.scale.set(.84,.93,.98),b===5&&z.scale.set(1.06,1.09,1.24),P.add(z);let V=[];for(let Y of z.children)Y.material===Yt&&(Y.material=Bv[R%8]),Y.material===bi&&V.push(Y),Y.material.transparent&&(Y.castShadow=!1);F.push({model:z,lamps:V})}let I=Ov(R);I.position.set(b?-218:-213.5,0,b?45:54),b&&I.scale.setScalar(.79),P.add(I);for(let A of b?[-134,132]:[-131,130])for(let z of b?[-83,83]:[-81,81]){if(b===9||b===7&&z<0||b===6&&A>0&&z<0)continue;let V=new St,Y=_[1].clone();V.add(Y),V.position.set(A,z,b?34:32),b===4&&(V.position.x*=.84),b===5&&V.scale.setScalar(1.13),(b===6||b===7)&&(V.scale.set(.78,.6,.78),V.position.set(A>0?80:-79,A>0||b===7?0:z*.69,25)),L.add(V),w.push({pivot:V,wheel:Y})}let T=new Ke(new an(593,283),d);T.position.z=1.4,L.add(T);let U=[];if(R>=38&&R<=41)for(let A of[-1,1]){let z=new Ke(new sn(23,48,12),new bn({color:A===1?2647290:15282209}));P.add(z),z.position.set(-21,25*A,157),U.push(z)}return{root:L,body:P,layers:F,axles:w,tag:I,kind:b,rims:_,signals:U}}let f=new Map,M=new Uint32Array(i.memory.buffer,i.wallet(),32),S=new fn(new sn,Et,44*3),y=new xt,E=new xt;S.frustumCulled=!1,e.add(S);function C(R,b){S.count=0;for(let _ of f.values())_.group.visible=!1;let x=0;for(let _=0;_<n[5];_++){let L=8+_*12,P=n[L],w=-n[L+1],F=-n[L+2],I=Math.hypot(R[0]-P,-R[1]-w);if(!R[79]&&I>(document.body.dataset.renderer==="cpu"?3850:5350)&&I<14500&&n[L+11]<6&&_<38){o[_]&&(o[_].root.visible=!1),y.position.set(P,w,0),y.rotation.z=F,y.updateMatrix();for(let[H,O,K,Q]of[[25,303,168,44],[64,411,182,61],[113,212,152,50]])E.position.z=H,E.scale.set(O,K,Q),E.updateMatrix(),S.setMatrixAt(S.count++,E.matrix.premultiply(y.matrix));continue}if(R[79]||I>[5600,7800,9100,11200][b]){o[_]&&(o[_].root.visible=!1);continue}let T=n[L+11];if(o[_]?.kind!==T){o[_]&&(o[_].root.visible=!1);let H=v[_]??=[];o[_]=H[T]??=m(_,T)}let{root:U,body:A,layers:z,axles:V,tag:Y,rims:J}=o[_];o[_].signals.forEach((H,O)=>H.visible=Math.floor(R[14]*7)%2===O),U.visible=!0,U.position.set(P,w,0),U.rotation.z=F;let ce=+(I<(document.body.dataset.renderer==="cpu"?900:2500));A.rotation.set(-n[L+6],n[L+7],0),Y.visible=!!ce&&T<6,T===9&&(U.position.z=-28+5*Math.sin(R[14]*2),A.rotation.x+=.035*Math.sin(R[14]*1.8));let j=n[8+12*n[5]+_];Xf(o[_],j,R[14]),z[1-ce].model.visible=!1,z[ce].model.visible=!0,z[ce].lamps.forEach(H=>H.material=j>=25?Et:n[L+8]?u:bi);for(let{pivot:H,wheel:O}of V){H.position.x>0&&(H.rotation.z=-n[L+4]),O.rotation.y=n[L+5];for(let K=0;K<O.children.length;K++)O.children[K].geometry=J[ce].children[K].geometry}let Z=null;if(n[0]===_)Z=t.group;else if((n[L+9]||_>=38)&&I<1760&&x<4){let H=a[x++]??=ni(i,e,[1,4,0,5][_%4],101);Z=H.group,Z.visible=!0,H.idle(R[14],I)}let ee=n[0]===_&&Vl(M,T);if(ee){f.has(ee)||f.set(ee,ni(i,e,ee==="Ajith"?0:3,101));let H=f.get(ee),O=H.group;H.idle(R[14],I),O.visible=!0;let K=T===6?-83:0,Q=T===6?0:35;O.position.set(P+K*Math.cos(F)-Q*Math.sin(F),w+K*Math.sin(F)+Q*Math.cos(F),T===6?24:T===5?16:T>0&&T<4?-19:0),O.rotation.z=F}Z&&(Z.position.set(P+(T===8?120:0)*Math.cos(F)+(T>=6?0:36)*Math.sin(F),w+(T===8?120:0)*Math.sin(F)-(T>=6?0:36)*Math.cos(F),T>=6?[20,23,42,10][T-6]:T?T===1?-17:-23:_%2?5:0),Z.rotation.z=F)}S.instanceMatrix.needsUpdate=!0,S.visible=S.count>0;for(let _=x;_<a.length;_++)a[_].group.visible=!1}return{buffer:n,sync:C}}var kh=[16763278,12446205,16101285,10341293,11643870,12836319,15788740,13209459];function Qf(i,e){let t=new Map,n=new Re,r=new Ce,s=new k;function o(l){let c=new St,h=ni(e,c,l,12);h.idle(0,4e3);let d=[];for(let u of h.group.children){if(!u.visible)continue;let p=new pn({map:u.material.map,color:u.material.color,alphaTest:u.material.alphaTest,side:ot});p.onBeforeCompile=m=>{m.vertexShader=`uniform float gait;
`+m.vertexShader.replace("#include <begin_vertex>",`
         #include <begin_vertex>
         float stride=sin(gait+instanceMatrix[3].x*.036+instanceMatrix[3].y*.026);
         transformed.x+=sign(position.y)*stride*max(0.,80.-position.z)*.27;
       `),m.uniforms.gait=a};let g=u.geometry.clone();g.morphAttributes={},g.scale(1,-1,1);let v=new fn(g,p,68);v.frustumCulled=!1,v.count=0,v.name=u.name,i.add(v),d.push(v)}return t.set(l,d),d}let a={value:0};return{clear(l){a.value=l;for(let c of t.values())for(let h of c)h.count=0},add(l,c,h,d,u){let p=.94+l%7*.018;n.makeRotationZ(u).scale(s.setScalar(p)).setPosition(h,d,0);for(let g of t.get(c)||o(c))g.setMatrixAt(g.count,n),g.name==="Jacket"&&g.setColorAt(g.count,r.setHex(kh[l%8])),g.count++},flush(){for(let l of t.values())for(let c of l)c.visible=!!c.count,c.count&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0))}}}var ji=[["Thomas","Boat carpenter","Meera! Hear that knocking under the pier?","Is it a loose plank?","I\u2019ve nailed it down twice. It knocks three times when the light turns.","Did Arun hear it?","He used to knock back. Made a proper game of it."],["Latha","Florist","Meera, take some jasmine for the shop.","What do I owe you?","One song on that old radio. Something my mother would dance to.","Who ordered the rest?","Someone pays for a string every evening. In the morning it\u2019s still here."],["Ajeesh","Deckhand","Meera! I found another watch in the nets.","What time did it stop?","One minute to midnight. Same as the last one.","Can I see it?","I gave it to the harbour office. Ask for the tin marked \u201Ckeys\u201D."],["Rani","Fish seller","Meera, don\u2019t go out on the rocks alone.","Is the tide coming in?","Fast. Look at the steps. You could see four when I got here.","Have you seen my brother?","I keep thinking I do. Then the man turns round. I\u2019m sorry, mole."],["Saleem","Tea stall owner","Meera! Your tea is getting cold.","Did I order one?","Every night I pour two. Every morning I wash three glasses.","Any news from the boats?","The men are staying in. Something\u2019s answering them on the emergency band."],["Manoj","Night bus conductor","Meera! Your brother\u2019s stop bell rang again.","Was anyone on the bus?","Just me. Three rings at the lighthouse bend. That was how Arun used to say goodnight.","Do you still drive that route?","Last bus leaves at eleven. I keep his seat by the window free."],["Biju","Ice merchant","Meera, the boats came back with their lamps on.","In daylight?","Every one of them. Nobody remembers leaving the harbour.","Is Ravi all right?","He\u2019s by the ice shed. Go gently. He hasn\u2019t slept much."],["Deepa","Coast surveyor","Meera, did the beam skip a turn?","How can you tell?","I time it between the two palms. I had time to finish a cup of tea.","Where\u2019s the keeper?","Try the house beyond the tower. He leaves the porch light on."],["Anil","Clinic driver","Meera, give this road a miss after dark.","Why, what happened?","I took a call here and woke up in the ambulance at the railway halt.","Have you told the doctor?","She wrote down the time. Then she showed me yesterday\u2019s page. Same time."],["Mary","Retired nurse","Meera, I know that radio bag.","Have we met?","You brought us music in the ward the night the generator failed.","What do you miss about this place?","The night shift. We knew each other by the sound of our shoes."],["Vinod","Ticket clerk","Meera! I\u2019ve kept that ticket aside.","Where was it for?","Kochi. Two seats together. Your brother always wanted the window.","When does the train leave?","It\u2019s gone, I\u2019m afraid. I remember the whistle but I never saw it move."],["Ismail","Ferry mechanic","Meera! The loudspeaker\u2019s playing tricks.","What did you hear?","My own voice, calling the last ferry. I was still halfway across.","Should I bring my tools?","Bring your ears first. I\u2019d like someone else to hear it too."],["Nisha","Spice trader","Meera, smell that? The first rain\u2019s coming.","How do you know?","The pepper sacks give it away long before the clouds do.","Still open this late?","I\u2019m waiting for a delivery. The receipt says I signed for it an hour ago."],["Gopal","Coconut grower","Meera, mind the fallen fronds.","Was there a storm?","The trees say yes. Everyone in my house slept through it.","Can you see the sea from here?","Climb the hill on a clear night. The lighthouse shines right through the leaves."]];ji.forEach((i,e)=>i.push("Tell me about your day.",vf[e]));ji.push(...xf);function $f(i,e){let t=x=>document.getElementById(x),n=t("hud"),r=t("encounter"),s=t("callout"),o=-1,a=-1,l=-1,c=0,h=new Map,d=window.speechSynthesis,u=0;function p(x,_){if(u=performance.now()+x.length*62,!d||t("soundSwitch").getAttribute("aria-pressed")==="true")return;let L=d.getVoices().filter(w=>w.localService&&/^en/i.test(w.lang));if(!L.length||!window.SpeechSynthesisUtterance)return;let P=new SpeechSynthesisUtterance(x);P.voice=L.find(w=>w.lang==="en-IN")||L[_%L.length],P.rate=.98,P.pitch=.9+_%4*.07,d.cancel(),d.speak(P)}t("soundSwitch").addEventListener("click",()=>d?.cancel());let g=t("chatField"),v=t("chatChoices"),m=x=>i[608+4*x+1],f=x=>m(x)<0?"Keep your distance. I saw what happened.":i[881]?"Quickly, Meera. This rain is getting through my shirt.":ji[x][2];function M(x,_,L,P=!1){let w=document.createElement("button"),F=document.createElement("b");F.textContent=x,w.append(F,document.createTextNode(_)),w.onclick=L,w.classList.toggle("asked",P),v.append(w)}function S(){let x=ji[o],_=608+4*o;l=-1;let L=["Shaken","Wary","Listening","Friendly","Trusting"][2+m(o)];t("chatWho").textContent=x[0]+"   /   "+x[1]+"   \xB7   "+L+"   \xB7   "+gf[i[_]];let P=m(o)<0?f(o):h.has(o)?m(o)>0?"I was hoping you\u2019d come back, Meera.":"Still thinking about it, Meera? What else?":f(o);t("chatWords").textContent=P,t("chatReply").hidden=!0,t("again").hidden=!0,v.hidden=!1,v.replaceChildren();for(let w=0;w<3;w++)M(w+1,x[3+w*2],()=>y(w),!!(h.get(o)&1<<w));M(4,"Where are you headed?",()=>y(4)),x.length>9&&M(5,x[9],()=>y(3),!!(h.get(o)&8)),t("chatForm").hidden=!1,g.value="",p(P,o)}function y(x,_=""){if(o<0||l!==-1)return;let L=ji[o],P=i[608+o*4];l=x===-1?7:x;let w=h.get(o)||0,F,I;x===4?(F="Where are you headed?",I=["I\u2019m home. I was just getting some air.","I\u2019m on shift. I\u2019ll stop at the market before I go home.","The market. I promised to bring something back for dinner.","Home, at last. I\u2019ve been on my feet all day."][P],i[881]&&(I+=" I should\u2019ve brought an umbrella.")):x===5?(F="I\u2019m sorry. Can I help?",I=m(o)<0?"Give me a little time. I appreciate you asking.":"Just keep an ear on that radio for us.",c|=1024):x===6?(F="You\u2019re hiding something.",I="You can believe what you like. Leave my family out of it.",c|=512):x<0?I="I don\u2019t know about that. Try asking about my work or the missing hour.":(F=L[3+x*2],I=L[4+x*2],w&1<<x&&(I="Like I said, Meera. "+I)),h.set(o,w|1<<l),t("chatReply").textContent="Meera   /   "+(_||F),t("chatReply").hidden=!1,t("chatWords").textContent=I,g.blur(),t("chatForm").hidden=!0,v.replaceChildren(),t("again").hidden=!1,v.hidden=x===5||x===6,v.hidden||(M(1,"Thank you. Can I help?",()=>E(5)),M(2,"I don\u2019t believe you.",()=>E(6))),p(I,o)}function E(x){l=-1,y(x)}function C(){d?.cancel(),c|=32,e()}s.onclick=()=>{c=16,e()},t("again").onclick=S,t("goodbye").onclick=C,t("chatForm").onsubmit=x=>{x.preventDefault();let _=g.value.trim();_&&y(yf(_,ji[o]),_)};function R(x){if(o<0)return!1;if(x.stopImmediatePropagation(),x.target===g&&x.code!=="Escape"||x.code==="Tab"||x.target.tagName==="BUTTON"&&["Enter","Space"].includes(x.code)||(x.preventDefault(),x.repeat))return!0;["Escape","KeyQ","KeyT"].includes(x.code)&&C();let _=Number(x.code.slice(5));return l===-1&&x.code==="Digit5"&&ji[o].length>9&&y(3),x.code.startsWith("Digit")&&_>=1&&_<=4&&(l===-1?y(_===4?4:_-1):!v.hidden&&_<=2&&E(4+_)),x.code==="KeyF"&&l>=0&&S(),!0}function b(x){i[10]!==o&&(o=i[10],e(),r.hidden=o<0,n.classList.toggle("conversing",o>=0),o>=0&&(S(),t("goodbye").blur()));let _=!x[16]&&!x[25]&&!x[79]&&o<0&&!i[6]?i[8]:-1;if(s.hidden=_<0,_>=0){let L=ji[_];t("localName").textContent=L[0]+"  \xB7  "+L[1],t("greet").textContent=i[9]===_?f(_):"Talk to "+L[0],i[9]===_&&a!==_&&p(f(_),_),s.classList.toggle("lifted",!!x[29]||!!x[6])}a>=0&&_<0&&o<0&&d?.cancel(),a=_}return{input:R,show:b,mouth(){let x=performance.now();return x<u?.42+.27*Math.sin(x*.031)+.18*Math.cos(x*.066):0},take(){let x=c;return c=0,x}}}var Vt=i=>document.getElementById(i),ps=new pn({color:4409419,roughness:.27,metalness:.84}),ri=new pn({color:1645345,roughness:.7}),ep=new pn({color:10389083,roughness:.87}),Zl=new pn({color:16435306,metalness:.51,roughness:.32}),zv=new bn({color:new Ce(6,2.7,.75)});function Ct(i,e,t,n,r,s,o,a){let l=new Ke(new Zi(s,o,a,1,Math.min(s,o,a)*.16),e);return l.position.set(t,n,r),i.add(l),l}function tp(i,e,t=0){let n=new St;if(i.add(n),Ct(n,ps,7,0,5,19,3.6,4.4),Ct(n,ri,1,0,-1,5.3,3.5,12).rotation.y=.23,Ct(n,ri,6,0,0,7,1,1),Ct(n,ps,9,0,1,1,1,3),Ct(n,ri,13,0,7.5,1,1,1),e){Ct(n,ri,-8,0,4,17,4.3,6),Ct(n,ri,-16,0,4,2,5,11),Ct(n,ps,12,0,-2,5,3,14).rotation.y=-.18,Ct(n,ri,24,0,4,20,4.8,5),Ct(n,ps,6,0,9,10,3,3);for(let a=0;a<5;a++)Ct(n,ps,22+a*2,0,4,.9,5,5.5)}t===3&&(n.scale.x=.74),t===4&&Ct(n,ep,29,0,2,23,6,5);let r=t===4?64:e?47:18,s=new Ke(new on(1.1,1.1,r-11,12),ps);s.rotation.z=Math.PI/2,s.position.set((r+11)/2,0,5),n.add(s);let o=new Ke(new to(1),zv);return o.position.set(r+5,0,5),o.scale.set(9,3,4),n.add(o),(a,l,c,h,d)=>{n.visible=a,a&&(n.rotation.set(0,-c,l,"ZYX"),n.position.set(e?33:44,11,0).applyQuaternion(n.quaternion),n.position.z+=d?102:135,o.visible=h>0)}}function kv(i){let e=new Ke(new on(10.9,10.4,6.5,20).rotateX(Math.PI/2),ep);e.position.set(0,0,164),i.add(e),Ct(i,ri,10,0,161,10,17,1.4),Ct(i,Zl,11,0,164,1,3,3),Ct(i,ri,1,0,95,24,31,5),Ct(i,Zl,13,0,95,1,6,4);for(let t of[-1,1])Ct(i,ri,2,t*13,138,9,7,2);return Ct(i,Zl,13,-7,124,1.4,5,5),tp(i,!1)}function np(i,e,t,n,r,s,o){let a=new Float32Array(i.memory.buffer,i.walkers(),896),l=Qf(e,i),c=document.body.dataset.renderer==="cpu",h=$f(a,o),d=Vt("hud"),u=[],p=[1,2,3,4].map(O=>tp(t.group,O!==1,O)),g=Ct(t.group,new pn({color:9000236}),29,21,85,4,4,98),v=new Uint32Array(i.memory.buffer,i.wallet(),32),m=Ct(e,new bn({color:8200730}),0,0,0,6,6,7),f=!1,M=null,S=()=>a[0]&&!s[16]&&!s[25]&&!d.inert&&!t.active(),y=Vt("badges");y.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.12 6.53 7.2 1.02-5.2 5.1 1.23 7.15L12 18.43 5.65 21.8l1.23-7.15-5.2-5.1 7.2-1.02z"/></svg>'.repeat(5);let E=0,C=!1,R=!1,b=.5,x=.5,_=0,L=0,P=0,w=0,F=0,I=0,T=()=>{b=x=.5},U=()=>{M=null,f=C=R=!1,E=0,T()},A=O=>{b=O.clientX/innerWidth,x=O.clientY/innerHeight};addEventListener("blur",U),addEventListener("keyup",O=>{O.code==="Enter"&&(R=!1)},!0),addEventListener("keydown",O=>{if(!(O.metaKey||O.altKey||O.ctrlKey)&&!h.input(O)&&!(d.inert||s[16]||s[25]||s[79]||t.active())){if(a[6]){O.stopImmediatePropagation(),O.preventDefault();return}if(O.code==="KeyT"&&a[8]>=0&&s[44]<0){O.preventDefault(),O.stopImmediatePropagation(),O.repeat||(o(),E|=16);return}if(s[97]>=0&&O.code.startsWith("Shift")&&!O.repeat&&ee("horn"),!(s[10]||s[40]||s[41])){if(["KeyQ","KeyC","KeyR","KeyY"].includes(O.code)){O.preventDefault(),O.stopImmediatePropagation(),O.repeat||(O.code==="KeyY"?v[17]^=1:E|=O.code==="KeyC"?2048:O.code==="KeyQ"?4096:8);return}if(O.code==="KeyU"&&(!a[0]||a[0]===5)){O.preventDefault(),O.stopImmediatePropagation(),O.repeat||(E|=64);return}if(O.code==="KeyX"||O.code==="KeyZ"||a[0]&&["Enter","KeyL","Escape"].includes(O.code)){if(O.preventDefault(),O.stopImmediatePropagation(),O.repeat)return;O.code==="Enter"?(T(),R=!0,E|=4):O.code==="KeyL"?E|=8:(U(),E|=O.code==="KeyZ"?2:1)}O.code.startsWith("Arrow")&&T()}}},!0),n.addEventListener("contextmenu",O=>{S()&&O.preventDefault()}),n.addEventListener("pointerdown",O=>{if(!S()){!s[10]&&!s[25]&&!s[16]&&!t.active()&&a[10]<0&&O.button===0&&(M=[O.clientX,O.clientY]);return}O.button===2&&(f=!0),O.button===0?(O.stopImmediatePropagation(),O.preventDefault(),n.setPointerCapture(O.pointerId),f||A(O),C=!0,E|=4):T()},!0),n.addEventListener("pointermove",O=>{S()&&!(O.buttons&6)&&!R&&A(O)},!0),addEventListener("pointerup",O=>{O.button===2&&(f=!1),O.button===0&&M&&(Math.hypot(O.clientX-M[0],O.clientY-M[1])<5&&(E|=64),M=null)});for(let O of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(O,()=>C=!1);function z(O){let K=Math.tan(r.fov*Math.PI/360),Q=E|(f?8192:0)|h.take()|(c?256:0)|(O===1?128:0)|(C||R?4:0);return E=0,[Q,(b*2-1)*r.aspect*K,(x*2-1)*K]}let V=new k,Y=new k,J=new k,ce=Array.from({length:6},()=>{let O=new ts(new je().setFromPoints([Y,J]),new es({color:16764800,transparent:!0,opacity:.6,depthWrite:!1}));return O.frustumCulled=!1,O.visible=!1,e.add(O),O});function j(O,K,Q,ie){let ue=ce[O],pe=ue.geometry.attributes.position;ue.visible=!0,ue.material.opacity=ie,pe.setXYZ(0,K.x,K.y,K.z),pe.setXYZ(1,Q.x,Q.y,Q.z),pe.needsUpdate=!0}function Z(O){for(let ie of ce)ie.visible=!1;t.group.visible=t.group.visible&&a[10]<0,l.clear(s[14]*5);let K=[];for(let ie=0;ie<73;ie++){let ue=24+ie*8;if(u[ie]&&(u[ie].group.visible=!1),!a[ue+3]||s[79]||a[10]>=0&&a[10]!==ie)continue;let pe=Math.hypot(a[ue]-r.position.x,-a[ue+1]-r.position.y);pe<(c?2980:[3100,4500,6600,8200][O])&&K.push([ie,pe])}K.sort((ie,ue)=>ie[1]-ue[1]);let Q=0;for(let[ie,ue]of K){let pe=24+ie*8,G=a[pe],it=-a[pe+1],Ue=ie>=68,Ge=608+ie*4,Me=Ue?0:a[Ge+3],Ze=Ue?2:ie<14?11+[0,1,2,3,4,2,4,1,2,3,4,0,1,0][ie]:[0,3,1,4,2,5][(ie*5+Math.floor(ie/9))%6];if(!Ue&&ie!==a[10]&&ie!==a[8]){if(c&&Q>=6&&ue>700)continue;if(!c&&!Me&&!a[pe+4]&&ue>2150){l.add(ie,Ze,G,it,-a[pe+2]);continue}}if(Q++,!u[ie]){let se=u[ie]=ni(i,e,Ze,12+ie,Ue);if(Ue)se.sidearm=kv(se.group);else{se.group.scale.multiplyScalar(.94+ie%7*.018),se.group.scale.y*=.91+ie*3%8*.025;let le=se.group.getObjectByName("Jacket");le&&le.material.color.setHex(kh[ie%8]),se.phone=new St,se.group.add(se.phone),Ct(se.phone,ri,0,0,0,1.2,7.5,14),Ct(se.phone,Zl,-.7,0,0,.2,6.8,13),se.phone.visible=!1}}let be=u[ie],B=be.group;B.visible=!0,Ue||(be.phone.visible=(Me===3||Me===4)&&!a[pe+4],be.phone.position.set(Me===3?7:37,Me===3?12:0,Me===3?152:144),be.phone.rotation.z=Me===3?1.57:0);let D=a[pe+4]?Math.min(1,((Ue?9:32)-a[pe+4])/.42):0;B.position.set(G,it,1+D*10),B.rotation.set(D*.24,-D*1.575+(a[pe+6]<0?-.19*Math.sin(-a[pe+6]*3.65):0),-a[pe+2],"ZYX"),Me===2&&(B.rotation.y+=.33);let $=ie===a[10]||ie===a[9];be.idle($?performance.now()/1e3:s[14],B.position.distanceTo(r.position),$?h.mouth():0),Ue&&(be.sidearm(!D,0,a[pe+5]*.6,a[pe+5]),!D&&a[pe+5]>.045&&(Y.set(63,11,140).applyQuaternion(B.quaternion).add(B.position),J.set(s[12],-s[13],s[11]+109),j(ie-68+1,Y,J,.42*a[pe+5]/.14)))}if(l.flush(),a[0]&&a[11]>.018){let ie=a[18]+s[8],ue=a[0]===1?62:80;Y.set(s[12]+ue*Math.cos(ie)-11*Math.sin(ie),-s[13]-ue*Math.sin(ie)-11*Math.cos(ie),s[11]+140+ue*Math.sin(a[19])),J.set(a[15],-a[16],a[17]),j(0,Y,J,.58*a[11]/.095)}g.visible=a[0]===5,g.position.set(25+32*Math.sin(a[21]*6),17,85+30*Math.sin(a[21]*6)),g.rotation.y=-.3-1.4*Math.sin(a[21]*6),m.visible=!!v[17]&&!!a[12]&&!!a[11],m.position.set(a[15],-a[16],a[17]),p.forEach((ie,ue)=>ie(a[0]===ue+1,a[18],a[19]+a[11]-a[2]*.37,a[11],a[886]))}function ee(O){Vt("soundSwitch").getAttribute("aria-pressed")==="true"||document.hidden||window.dispatchEvent(new CustomEvent("streetSound",{detail:O}))}function H(){let O=a[0],K=a[3],Q=a[4];if(O||(f=C=R=!1),h.show(s),d.classList.toggle("armed",!!O),a[6]){let pe=Vt("detained");pe.querySelector("strong").textContent=Q?"Detained":"Emergency ward",pe.querySelector("small").textContent=Q?"NEERAM POLICE":"OLD HOSPITAL",pe.querySelector("span").textContent=Q?"Fine \u20B9 "+Math.min(350,v[0])+" \xB7 Returning to Radio Works":"Treatment \xB7 Mission progress retained"}d.classList.toggle("caught",!!a[6]),d.classList.toggle("pursuit",!!K),n.style.cursor=O?"none":"",Vt("reticle").hidden=!O||O===5;let ie=a[893],ue=f&&ie>=0&&O>0&&O<5;if(ue){let pe=24+ie*8;V.set(a[pe],-a[pe+1],108).project(r)}if(Vt("reticle").classList.toggle("following",ue),Vt("reticle").style.left=(ue?(V.x+1)/2:b)*100+"%",Vt("reticle").style.top=(ue?(1-V.y)/2:x)*100+"%",Vt("reticle").classList.toggle("strike",!!a[12]),Vt("injury").style.opacity=a[5]*1.75,Vt("incident").hidden=!!s[79]||!!s[25],Vt("dispatch").hidden=!K,K){let pe=Array.from({length:5},(G,it)=>24+(68+it)*8).filter(G=>a[G+3]&&!a[G+4]).length;Vt("policeState").textContent=a[892]?"Move to avoid arrest":a[7]?"Searching  \xB7  "+Math.ceil(5.5-a[20])+" s":pe?"In pursuit  /  "+pe+" on foot":"Police alerted",y.setAttribute("aria-label",K+" of 5 wanted stars"),Array.from(y.children).forEach((G,it)=>G.classList.toggle("lit",it<K))}Vt("health").value=Q,Vt("strength").textContent=Q,Vt("arsenal").hidden=!1,Vt("ammo").textContent=Ao[O],Vt("rounds").textContent=O?O===5?"Melee":a[2]?"Loading\u2026":a[1]+" / "+a[888]:"Unarmed",a[22]>w&&ee("swing"),a[23]>F&&ee("hit"),s[99]>I&&ee("bump"),I=s[99],w=a[22],F=a[23],a[13]>_&&ee(O===2?"rapid":"shot"),a[14]>L&&ee("patrol"),!P&&K&&ee("alarm"),_=a[13],L=a[14],P=K}return{people:Z,draw:H,args:z,s:a,stop:U}}var wi=Math.PI;function ip(i){let e=Ie(9203801,.93,.54,mn("iron",.65)),t=Ie(5724502,.39,.74),n=Ie(2435112,.58,.18),r=Ie(11699274,.38,.69),s=Ie(1394499,.58,.32),o=Ie(12692618,.81),a=Ie(2371895,.14,.46,{clearcoat:.74}),l=Ie(16179645,.92,0,mn("weave",.28)),c=Ie(8464668,.9,.01,mn("weave",.24)),h=Ie(3155232,.82,.06),d=Ie(6309170,.76,.02),u=Ie(9910310,.71,.07),p=Ie(16772540,.36,0,{emissive:16762493,emissiveIntensity:2.2}),g=Ie(15391418,.9,0,mn("lime",.63)),v=Ie(9578519,.79,0,mn("lime",.56)),m=qt();for(let I=0;I<9;I++){let T=470-I*26,U=I*380;m.pipe(I%2?v:g,[0,0,U],[0,0,U+380],T,64,T-26),m.pipe(I%2?u:o,[0,0,U],[0,0,U+10],T+4,64);for(let A=0;A<4;A++){let z=A*wi*.5+(I%2?wi/4:0),V=Math.cos(z),Y=Math.sin(z);m.box(n,[(T-11)*V,(T-11)*Y,U+199],[13,75,135],4,[0,0,z]);for(let J of[-1,1])m.box(o,[(T-5)*V,(T-5)*Y,U+199+J*65],[27,93,10],1,[0,0,z])}}m.pipe(n,[0,0,3330],[0,0,3438],245,64,397),m.pipe(t,[0,0,3438],[0,0,3475],426,64),m.pipe(a,[0,0,3475],[0,0,3850],230,32),m.pipe(p,[0,0,3570],[0,0,3760],232,32);for(let I=0;I<32;I++){let T=Math.cos(I*wi/16),U=Math.sin(I*wi/16);m.pipe(t,[408*T,408*U,3470],[408*T,408*U,3590],5,7),I%2===0&&(m.pipe(n,[237*T,237*U,3471],[237*T,237*U,3860],9,8),m.pipe(n,[257*T,257*U,3270],[403*T,403*U,3438],10,7))}for(let I of[3520,3590])m.add(t,new Rt(408,5,5,64),0,0,I);for(let I of[3540,3610,3690,3810])m.add(t,new Rt(235,5,6,48),0,0,I);m.pipe(t,[0,0,3850],[0,0,3886],341,42),m.add(e,new Wt(1,44,20).scale(331,331,193),0,0,3880),m.pipe(t,[0,0,4020],[0,0,4350],16,12,6),m.add(r,new Wt(37,18,10),0,0,4100);let f=m.group();f.position.set(15900,45300,0),i.add(f);function M(I,T,U,A,z,V){let Y=2*T/z;for(let J=0;J<z;J++){let ce=new an(Y,1,8,10),j=ce.attributes.position;for(let Z=0;Z<j.count;Z++){let ee=j.getX(Z)/Y,H=.5-j.getY(Z),O=Math.min(1,H/.8),K=1-ee*ee*4;j.setXYZ(Z,j.getX(Z),O*A+Math.sin(4*ee)*O*1.6,U-O*32-Math.sin(O*wi)*5-K*3-Math.max(0,H-.8)*(85+K*45))}ce.computeVertexNormals(),I.add(J%2?l:V,ce,-T+Y*(J+.5),0,0)}}l.side=c.side=ot;function S(I,T,U,A,z){let V=qt(),{pipe:Y,box:J,cable:ce,add:j}=V,Z=T>490,ee=U===11?123:0,H=Math.min(I*1.85,U===11?860:932)*.5;for(let O of[-1,1]){J(n,[ee,62,288+O*43],[H*2+12,13,6],1.6),Y(r,[ee-H,69,288+O*41],[ee+H,69,288+O*41],1.2,6),J(e,[ee+O*(H+3),63,288],[6,13,91],1.5);for(let K=0;K<4;K++)J(t,[O*(I-19),31,61+K*148],[15,14,4]);ce(e,[[O*(I-19),31,7],[O*(I-19),31,T-88],[O*(I-19),60,T-45],[O*(I-19),60,T-17]],5,11,9)}Y(e,[-I-42,61,T-23],[I+42,61,T-23],9,10);for(let O=0;O<(Z?2:1);O++)for(let K=-1;K<=1;K++){let Q=K*I*.59,ie=335*O;if(O===0&&K===0)continue;let ue=O?58:I*.235;for(let pe of[-1,1])if(J(t,[Q+pe*ue*.53,26,ie+151],[4,7,139],.6),J(d,[Q,30,ie+151+pe*33],[ue*2,6,4],.6),z)for(let G=0;G<12;G++)J(s,[Q+pe*(ue+35),34,ie+91+G*11],[41,6,6],0,[.34,0,0])}if(Z){for(let O=-1;O<=1;O++)J(d,[O*I*.84,108,479],[10,11,290],1);Y(e,[-I,107,400],[I,107,400],2,6)}if(z){let O=U===11||A%2===0?s:c;O.side=ot,M(V,I,264,194,20,O),Y(e,[-I,192,231],[I,192,231],3.8);for(let Q of[-1,1]){Y(t,[Q*(I-8),12,326],[Q*(I-8),191,231],1.25),J(n,[Q*I*.82,48,179],[22,24,42],2);for(let ie=0;ie<4;ie++)J(r,[Q*I*.82,61,165+ie*8],[15,3,2])}let K=(A%2?-1:1)*I*.34;J(o,[K,45,T-121],[93,42,57],4),Y(n,[K-12,66,T-121],[K-12,69,T-121],23,22);for(let Q=-4;Q<5;Q++)J(t,[K-12,70,T-121+Q*5],[2*Math.sqrt(530-25*Q*Q),2,1.7]);ce(n,[[K+44,40,T-111],[K+84,40,T-137],[K+108,40,T-121],[K+113,21,T-153]],2,12);for(let Q=0;Q<3;Q++)ce(n,[[-I-80,114,T-52+Q*9],[-I*.58,150,T-90-Q*6],[I*.4,138,T-97-Q*7],[I+45,92,T-65+Q*12]],1.1,17,4);for(let Q=0;Q<3;Q++){let ie=-I*.69+Q*37,ue=77;Y(t,[ie,ue,7],[ie,ue,55],15,14),Y(t,[ie,ue,55],[ie,ue,64],15,14,9),Y(n,[ie,ue,64],[ie,ue,67],10,16),j(r,new Rt(15,1,5,16),ie,ue,12)}for(let Q=0;Q<4;Q++)j(n,new Rt(22,1.56,6,20).rotateX(wi/2),I*.69,46+Q*3,136)}return V.group()}function y(){let I=qt();for(let U of[-1,1]){I.pipe(t,[-141,U*70,214],[141,U*70,214],2,6);for(let A=0;A<12;A++)I.box(d,[-111+20*A,U*56,73],[18,4,40],1);for(let A of[-1,1])I.pipe(t,[A*127,U*64,104],[A*127,U*64,217],2.2),I.add(h,new Rt(27,3,8,32).rotateX(wi/2),A*104,U*53,29)}for(let U=-2;U<=2;U++)I.pipe(n,[U*47,62,214],[U*47,62,184],.65,5),I.pipe(r,[U*47,62,184],[U*47,62,176],4,8,8),I.add(p,new Wt(4.2,10,8),U*47,62,174);I.cable(t,[[-90,0,163],[-110,0,159],[-110,0,135],[-90,0,130]],2,14);let T=I.group();for(let U of[0,wi]){let A=qt();M(A,149,247,95,12,c);let z=A.group();z.rotation.z=U,T.add(z)}return T}let E=qt(),C=14928,R=()=>(C=Math.imul(C,1664525)+1013904223>>>0)/4294967296;for(let I=-37;I<=67;I++){let T=126*I;if(E.box(I%3===1?e:t,[T,40969,5.6],[124,36,4.5],1),E.box(n,[T,41999,36],[2,2,85]),E.box(I%3===1?d:e,[T,42046,86],[124,109,7],2),I%12===0){E.box(n,[T,40927,.35],[76,41,1.8]);for(let U=0;U<14;U++)E.box(t,[T-34+U*5.2,40927,1.6],[2.4,40,2])}for(let U of[-1,1])for(let A=0;A<3;A++){let z=T+R()*126,V=40500+U*(404+R()*37);Math.abs(z+4800)<480||Math.abs(z-6500)<480||E.add(R()<.4?h:d,new Wt(1,5,3).scale(4+R()*6,2.2,.56).rotateZ(R()*6),z,V,.26)}}let b=qt();b.box(d,[0,0,86],[186,65,13],1),b.box(n,[0,0,21],[179,65,5],1);for(let I of[-44,44]){b.box(e,[I,34,78],[85,4,13],.7),b.box(r,[I,38,77],[12,5,2],.7);for(let T of[12,71,86])b.pipe(t,[I*2,36,T],[I*2,37,T],2,6)}for(let I=0;I<3;I++)b.box(h,[0,0,25+9*I],[80-I*3,60,8],1),b.box(o,[0,31,25+9*I],[72-I*3,1.3,6]);b.box(h,[0,27.5,121],[72,4,42],1.8),b.box(a,[0,30,132],[67,2,13],.8);for(let I=0;I<36;I++)b.box(I===13?p:o,[-31+I*1.76,31.1,132],[.48,.3,I%5===0?7:4]);for(let I=0;I<15;I++)b.box(d,[-30+I*2.2,31,113],[1.4,2,19]);for(let I of[12,26])b.pipe(r,[I,29,113],[I,34,113],6.5,24),b.pipe(n,[I,34,113],[I,36,113],5,18);b.cable(h,[[-24,8,143],[-21,8,151],[20,8,151],[24,8,143]],1.6),b.cable(n,[[36,2,111],[61,-36,102],[98,-22,98],[107,-24,33],[92,-23,19]],.95);for(let I=0;I<4;I++)b.add(n,new Rt(15,1.25,6,18),-61,6,100+I*2);let x=b.group();x.position.set(650,39955,0);let _=E.group();i.add(_,x);let L=qt();for(let I=-2;I<=4;I++){let T=2300*I+570,U=890+(I+21)%4*133,A=(I+20)*.69;if(Math.abs(T+4800)<650||Math.abs(T-6500)<650)continue;let z=Math.cos(A)*U*.083,V=-Math.sin(A)*U*.083;for(let Y=0;Y<U/19;Y++){let J=Y*19/U;L.pipe(Y%4===2?d:h,[T+z*J,41670+V*J,J*U],[T+z*J,41670+V*J,J*U+2+R()*4],21+R()*1.9,9,20)}for(let Y=0;Y<16;Y++){let J=R()*6.28;L.add(Y%3===1?h:s,new Wt(1,7,5).scale(11,12,17),T+z+Math.cos(J)*22,41670+V+Math.sin(J)*23,U-12-R()*54)}}let P=L.group();i.add(P);let w=new Map;function F(I,T,U){let A=!!T[79];f.visible=!A,x.visible=!A&&Math.hypot(T[12]-650,T[13]+39955)<4600,P.visible=_.visible=!A&&Math.abs(T[13]+40500)<6800&&Math.abs(T[12])<14200;let z=new Set;if(!A)for(let[V,Y,J,ce,j,Z,ee]of I){if(![3,11,12,22].includes(V))continue;let H=Math.hypot(Y-T[12],J-T[13]);if(H>[3400,5300,7e3,9e3][U])continue;let O=H<Math.min(5390,[2480,3600,4530,5300][U]),K=Y+"/"+J+"/"+O;if(z.add(K),w.has(K))continue;let Q=V===22?y():S(ce,Z,V,ee,O),ie=ee>=8||V===12;Q.position.set(Y,-J+(V===22?0:ie?-j:j),0),Q.rotation.z=ie?wi:0,w.set(K,Q),i.add(Q)}for(let[V,Y]of w)z.has(V)||(i.remove(Y),Y.traverse(J=>J.geometry?.dispose()),w.delete(V))}return F}function rp(){let i=l=>document.getElementById(l),e=Array.from({length:31},(l,c)=>{let h=c*8-120,d=c%5===0;return'<g transform="rotate('+h+')"><path stroke="'+(c>=25?"#fe936a":"#fff3cf")+'" stroke-width="'+(d?1.7:.8)+'" d="M0 -54v'+(d?10:5)+'"/>'+(d?'<text transform="translate(0 -36) rotate('+-h+')" y="3.4">'+c*2+"</text>":"")+"</g>"}).join("");i("dash").insertAdjacentHTML("afterbegin",'<svg viewBox="-60 -60 120 120" aria-hidden="true" font-family="Arial" font-size="10" text-anchor="middle" fill="#fff3cf">'+e+'<path id="pointer" d="M-1.7 10 -.6 -49 .6 -49 1.7 10Z" fill="#ff7142"/><circle r="5" stroke="#b39f76" fill="#27241c" stroke-width="2"/></svg>');let t={openPhoto:["Photo mode  \xB7  O",'<path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="4"/>'],weather:["Weather  \xB7  P",'<path d="M5 15a4.8 4.8 0 0 1 .7-9.5A6.2 6.2 0 0 1 17.5 8a3.6 3.6 0 0 1 .7 7H5zM8 18l-1 2m5-2-1 3m5-3-1 2"/>'],boardKey:["Missions  \xB7  B",'<path d="M5 21V4m0 1c5-5 8 4 15-1v10c-6 5-10-4-15 1"/>'],journal:["Field notes  \xB7  J",'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M3 7h4m-4 5h4m-4 5h4m5-9h5"/>'],saveButton:["Save & load  \xB7  K",'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2.1"/><circle cx="16" cy="11" r="2.1"/><path d="M8 13h8m-11 6 2-3h10l2 3"/>'],soundSwitch:["Mute sound",'<path d="M3 9h4l5-5v16l-5-5H3z"/><path class="waves" d="M16 8q4 4 0 8m3-11q7 7 0 14"/><path class="muted" d="m16 9 6 6m0-6-6 6"/>'],hints:["Controls  \xB7  ?",'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .45-1 2M12 17v-.2"/>']};for(let[l,[c,h]]of Object.entries(t)){let d=i(l);d.setAttribute("aria-label",c),d.innerHTML='<svg viewBox="0 0 24 24" fill="none" width="21" height="21" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+h+"</svg>"}let n=i("hints"),r=i("hud"),s=!0,o=l=>{r.classList.toggle("quiet",!l),n.setAttribute("aria-pressed",String(l))};function a(){n.dataset.manual="yes",s=!1,o(r.classList.contains("quiet"))}n.onclick=a,addEventListener("keydown",l=>{if(!(l.repeat||l.ctrlKey||l.altKey||l.metaKey||r.hidden||r.inert||r.classList.contains("busy"))){if(l.code==="Slash"){a();return}s&&["KeyW","KeyS","KeyD","KeyA","KeyE"].includes(l.code)&&(s=!1,setTimeout(()=>{n.dataset.manual!=="yes"&&o(!1)},4300))}})}function sp(i,e,t,n,r,s){let o=P=>document.getElementById(P),a=o("photo"),l=o("hud"),c=new k,h=new k,d=!1,u=!0,p=0,g=0,v=0,m=!1,f=!1,M,S=()=>a.classList.toggle("clean"),y=["height","length","iris","ev"].map(P=>o("cam-"+P));function E(){for(let P of y)P.nextElementSibling.textContent=P.value+P.dataset.unit;u=!0}function C(){p=M.yaw,g=M.pitch,v=M.distance;for(let P of y)P.value=P.defaultValue;o("cam-height").value=M.aim,E()}for(let P of y)P.oninput=E;function R(){!d&&!n()||(d?(r(),i.fov=57,i.updateProjectionMatrix()):(M=r(),C(),a.classList.remove("clean")),d=!d,m=f=!1,a.hidden=!d,document.body.classList.toggle("shooting",d),l.inert=d,o("openPhoto").blur())}function b(){f=u=!0}function x(){f=!1,e.toBlob(P=>{if(!P){o("photoStatus").textContent="Capture failed";return}let w=URL.createObjectURL(P),F=document.createElement("a");F.href=w,F.download="Neeram-"+new Date().toISOString().replaceAll(":","-")+".png",F.click(),setTimeout(()=>URL.revokeObjectURL(w),1e4),o("photoStatus").textContent="PNG ready",setTimeout(()=>o("photoStatus").textContent="",1600)},"image/png")}function _(){s(),u=!0}o("openPhoto").onclick=o("leavePhoto").onclick=R,o("resetPhoto").onclick=C,o("takePhoto").onclick=b,o("skyPhoto").onclick=_,o("grid").onclick=()=>{a.classList.toggle("thirds"),o("grid").setAttribute("aria-pressed",String(a.classList.contains("thirds")))},addEventListener("keydown",P=>{P.ctrlKey||P.metaKey||P.altKey||!d&&P.code!=="KeyO"||(P.stopImmediatePropagation(),!["Tab","ArrowRight","ArrowLeft","ArrowDown","ArrowUp"].includes(P.code)&&(P.code==="Enter"&&P.target.tagName==="BUTTON"||(P.preventDefault(),!P.repeat&&((P.code==="KeyO"||P.code==="Escape")&&R(),P.code==="KeyH"&&S(),P.code==="KeyP"&&_(),P.code==="KeyR"&&C(),(P.code==="Space"||P.code==="Enter")&&b()))))},!0),e.addEventListener("pointerdown",P=>{d&&(m=!0,e.setPointerCapture(P.pointerId),P.stopImmediatePropagation())},!0),e.addEventListener("pointermove",P=>{d&&(P.stopImmediatePropagation(),m&&(p+=P.movementX*.006,g=Xt.clamp(g+P.movementY*.005,-.53,1.36),u=!0))},!0);for(let P of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(P,()=>m=!1);e.addEventListener("wheel",P=>{d&&(P.stopImmediatePropagation(),P.preventDefault(),v=Xt.clamp(v*Math.exp(.001*P.deltaY),50,1040),u=!0)},{capture:!0,passive:!1}),addEventListener("resize",()=>u=!0);function L(P,w){if(!u)return;u=!1,c.set(P[12],-P[13],P[11]+Number(y[0].value)),h.set(-Math.cos(p)*Math.cos(g),Math.sin(p)*Math.cos(g),Math.sin(g));let F=t(+y[0].value,h.x,-h.y,h.z,v);i.position.copy(c).addScaledVector(h,F),i.lookAt(c),i.fov=2*180/Math.PI*Math.atan(12/+y[1].value),i.updateProjectionMatrix(),i.updateMatrixWorld(),w(F,+y[2].value,Math.pow(2,+y[3].value)),f&&x()}return{active:()=>d,show:L}}var op={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Vv=new gr(-1,1,1,-1,0,1),Gh=class extends je{constructor(){super(),this.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ze([0,2,0,0,2,0],2))}},Gv=new Gh,ms=class{constructor(e){this._mesh=new Ke(Gv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var gs=class extends Ti{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Yi.clone(e.uniforms),this.material=new dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ms(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ro=class extends Ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Kl=class extends Ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var jl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new _e);this._width=n.width,this._height=n.height,t=new Nt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gs(op),this.copyPass.material.blending=Xn,this.clock=new uo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ro!==void 0&&(o instanceof Ro?n=!0:o instanceof Kl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new _e);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Io={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new _e(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Po={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new _e(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},Jl={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new _e(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`};var Ql=class extends Ti{constructor(e,t){super(),this.edgesRT=new Nt(e,t,{depthBuffer:!1,type:kt}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Nt(e,t,{depthBuffer:!1,type:kt}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,r=new Image;r.src=this.getAreaTexture(),r.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new _t,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=r,this.areaTexture.minFilter=bt,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let s=new Image;s.src=this.getSearchTexture(),s.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new _t,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=s,this.searchTexture.magFilter=Ht,this.searchTexture.minFilter=Ht,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=Yi.clone(Io.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new dt({defines:Object.assign({},Io.defines),uniforms:this.uniformsEdges,vertexShader:Io.vertexShader,fragmentShader:Io.fragmentShader}),this.uniformsWeights=Yi.clone(Po.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new dt({defines:Object.assign({},Po.defines),uniforms:this.uniformsWeights,vertexShader:Po.vertexShader,fragmentShader:Po.fragmentShader}),this.uniformsBlend=Yi.clone(Jl.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new dt({uniforms:this.uniformsBlend,vertexShader:Jl.vertexShader,fragmentShader:Jl.fragmentShader}),this.fsQuad=new ms(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAIwCAIAAACOVPcQAACBeklEQVR42u39W4xlWXrnh/3WWvuciIzMrKxrV8/0rWbY0+SQFKcb4owIkSIFCjY9AC1BT/LYBozRi+EX+cV+8IMsYAaCwRcBwjzMiw2jAWtgwC8WR5Q8mDFHZLNHTarZGrLJJllt1W2qKrsumZWZcTvn7L3W54e1vrXX3vuciLPPORFR1XE2EomorB0nVuz//r71re/y/1eMvb4Cb3N11xV/PP/2v4UBAwJG/7H8urx6/25/Gf8O5hypMQ0EEEQwAqLfoN/Z+97f/SW+/NvcgQk4sGBJK6H7N4PFVL+K+e0N11yNfkKvwUdwdlUAXPHHL38oa15f/i/46Ih6SuMSPmLAYAwyRKn7dfMGH97jaMFBYCJUgotIC2YAdu+LyW9vvubxAP8kAL8H/koAuOKP3+q6+xGnd5kdYCeECnGIJViwGJMAkQKfDvB3WZxjLKGh8VSCCzhwEWBpMc5/kBbjawT4HnwJfhr+pPBIu7uu+OOTo9vsmtQcniMBGkKFd4jDWMSCRUpLjJYNJkM+IRzQ+PQvIeAMTrBS2LEiaiR9b/5PuT6Ap/AcfAFO4Y3dA3DFH7/VS+M8k4baEAQfMI4QfbVDDGIRg7GKaIY52qAjTAgTvGBAPGIIghOCYAUrGFNgzA7Q3QhgCwfwAnwe5vDejgG44o/fbm1C5ZlYQvQDARPAIQGxCWBM+wWl37ZQESb4gImexGMDouhGLx1Cst0Saa4b4AqO4Hk4gxo+3DHAV/nx27p3JziPM2pVgoiia5MdEzCGULprIN7gEEeQ5IQxEBBBQnxhsDb5auGmAAYcHMA9eAAz8PBol8/xij9+C4Djlim4gJjWcwZBhCBgMIIYxGAVIkH3ZtcBuLdtRFMWsPGoY9rN+HoBji9VBYdwD2ZQg4cnO7OSq/z4rU5KKdwVbFAjNojCQzTlCLPFSxtamwh2jMUcEgg2Wm/6XgErIBhBckQtGN3CzbVacERgCnfgLswhnvqf7QyAq/z4rRZm1YglYE3affGITaZsdIe2FmMIpnOCap25I6jt2kCwCW0D1uAD9sZctNGXcQIHCkINDQgc78aCr+zjtw3BU/ijdpw3zhCwcaONwBvdeS2YZKkJNJsMPf2JKEvC28RXxxI0ASJyzQCjCEQrO4Q7sFArEzjZhaFc4cdv+/JFdKULM4px0DfUBI2hIsy06BqLhGTQEVdbfAIZXYMPesq6VoCHICzUyjwInO4Y411//LYLs6TDa9wvg2CC2rElgAnpTBziThxaL22MYhzfkghz6GAs2VHbbdM91VZu1MEEpupMMwKyVTb5ij9+u4VJG/5EgEMMmFF01cFai3isRbKbzb+YaU/MQbAm2XSMoUPAmvZzbuKYRIFApbtlrfFuUGd6vq2hXNnH78ZLh/iFhsQG3T4D1ib7k5CC6vY0DCbtrohgLEIClXiGtl10zc0CnEGIhhatLBva7NP58Tvw0qE8yWhARLQ8h4+AhQSP+I4F5xoU+VilGRJs6wnS7ruti/4KvAY/CfdgqjsMy4pf8fodQO8/gnuX3f/3xi3om1/h7THr+co3x93PP9+FBUfbNUjcjEmhcrkT+8K7ml7V10Jo05mpIEFy1NmCJWx9SIKKt+EjAL4Ez8EBVOB6havuT/rByPvHXK+9zUcfcbb254+9fydJknYnRr1oGfdaiAgpxu1Rx/Rek8KISftx3L+DfsLWAANn8Hvw0/AFeAGO9DFV3c6D+CcWbL8Dj9e7f+T1k8AZv/d7+PXWM/Z+VvdCrIvuAKO09RpEEQJM0Ci6+B4xhTWr4cZNOvhktabw0ta0rSJmqz3Yw5/AKXwenod7cAhTmBSPKf6JBdvH8IP17h95pXqw50/+BFnj88fev4NchyaK47OPhhtI8RFSvAfDSNh0Ck0p2gLxGkib5NJj/JWCr90EWQJvwBzO4AHcgztwAFN1evHPUVGwfXON+0debT1YeGON9Yy9/63X+OguiwmhIhQhD7l4sMqlG3D86Suc3qWZ4rWjI1X7u0Ytw6x3rIMeIOPDprfe2XzNgyj6PahhBjO4C3e6puDgXrdg+/5l948vF3bqwZetZ+z9Rx9zdIY5pInPK4Nk0t+l52xdK2B45Qd87nM8fsD5EfUhIcJcERw4RdqqH7Yde5V7m1vhNmtedkz6EDzUMF/2jJYWbC+4fzzA/Y+/8PPH3j9dcBAPIRP8JLXd5BpAu03aziOL3VVHZzz3CXWDPWd+SH2AnxIqQoTZpo9Ckc6HIrFbAbzNmlcg8Ag8NFDDAhbJvTBZXbC94P7t68EXfv6o+21gUtPETU7bbkLxvNKRFG2+KXzvtObonPP4rBvsgmaKj404DlshFole1Glfh02fE7bYR7dZ82oTewIBGn1Md6CG6YUF26X376oevOLzx95vhUmgblI6LBZwTCDY7vMq0op5WVXgsObOXJ+1x3qaBl9j1FeLxbhU9w1F+Wiba6s1X/TBz1LnUfuYDi4r2C69f1f14BWfP+p+W2GFKuC9phcELMYRRLur9DEZTUdEH+iEqWdaM7X4WOoPGI+ZYD2+wcQ+y+ioHUZ9dTDbArzxmi/bJI9BND0Ynd6lBdve/butBw8+f/T9D3ABa3AG8W3VPX4hBin+bj8dMMmSpp5pg7fJ6xrBFE2WQQEWnV8Qg3FbAWzYfM1rREEnmvkN2o1+acG2d/9u68GDzx91v3mAjb1zkpqT21OipPKO0b9TO5W0nTdOmAQm0TObts3aBKgwARtoPDiCT0gHgwnbArzxmtcLc08HgF1asN0C4Ms/fvD5I+7PhfqyXE/b7RbbrGyRQRT9ARZcwAUmgdoz0ehJ9Fn7QAhUjhDAQSw0bV3T3WbNa59jzmiP6GsWbGXDX2ytjy8+f9T97fiBPq9YeLdBmyuizZHaqXITnXiMUEEVcJ7K4j3BFPurtB4bixW8wTpweL8DC95szWMOqucFYGsWbGU7p3TxxxefP+r+oTVktxY0v5hbq3KiOKYnY8ddJVSBxuMMVffNbxwIOERShst73HZ78DZrHpmJmH3K6sGz0fe3UUj0eyRrSCGTTc+rjVNoGzNSv05srAxUBh8IhqChiQgVNIIBH3AVPnrsnXQZbLTm8ammv8eVXn/vWpaTem5IXRlt+U/LA21zhSb9cye6jcOfCnOwhIAYXAMVTUNV0QhVha9xjgA27ODJbLbmitt3tRN80lqG6N/khgot4ZVlOyO4WNg3OIMzhIZQpUEHieg2im6F91hB3I2tubql6BYNN9Hj5S7G0G2tahslBWKDnOiIvuAEDzakDQKDNFQT6gbn8E2y4BBubM230YIpBnDbMa+y3dx0n1S0BtuG62lCCXwcY0F72T1VRR3t2ONcsmDjbmzNt9RFs2LO2hQNyb022JisaI8rAWuw4HI3FuAIhZdOGIcdjLJvvObqlpqvWTJnnQbyi/1M9O8UxWhBs//H42I0q1Yb/XPGONzcmm+ri172mHKvZBpHkJaNJz6v9jxqiklDj3U4CA2ugpAaYMWqNXsdXbmJNd9egCnJEsphXNM+MnK3m0FCJ5S1kmJpa3DgPVbnQnPGWIDspW9ozbcO4K/9LkfaQO2KHuqlfFXSbdNzcEcwoqNEFE9zcIXu9/6n/ym/BC/C3aJLzEKPuYVlbFnfhZ8kcWxV3dbv4bKl28566wD+8C53aw49lTABp9PWbsB+knfc/Li3eVizf5vv/xmvnPKg5ihwKEwlrcHqucuVcVOxEv8aH37E3ZqpZypUulrHEtIWKUr+txHg+ojZDGlwnqmkGlzcVi1dLiNSJiHjfbRNOPwKpx9TVdTn3K05DBx4psIk4Ei8aCkJahRgffk4YnEXe07T4H2RR1u27E6wfQsBDofUgjFUFnwC2AiVtA+05J2zpiDK2Oa0c5fmAecN1iJzmpqFZxqYBCYhFTCsUNEmUnIcZ6aEA5rQVhEywG6w7HSW02XfOoBlQmjwulOFQAg66SvJblrTEX1YtJ3uG15T/BH1OfOQeuR8g/c0gdpT5fx2SKbs9EfHTKdM8A1GaJRHLVIwhcGyydZsbifAFVKl5EMKNU2Hryo+06BeTgqnxzYjThVySDikbtJPieco75lYfKAJOMEZBTjoITuWHXXZVhcUDIS2hpiXHV9Ku4u44bN5OYLDOkJo8w+xJSMbhBRHEdEs9JZUCkQrPMAvaHyLkxgkEHxiNkx/x2YB0mGsQ8EUWj/stW5YLhtS5SMu+/YBbNPDCkGTUybN8krRLBGPlZkVOA0j+a1+rkyQKWGaPHPLZOkJhioQYnVZ2hS3zVxMtgC46KuRwbJNd9nV2PHgb36F194ecf/Yeu2vAFe5nm/bRBFrnY4BauE8ERmZRFUn0k8hbftiVYSKMEme2dJCJSCGYAlNqh87bXOPdUkGy24P6d1ll21MBqqx48Fvv8ZHH8HZFY7j/uAq1xMJUFqCSUlJPmNbIiNsmwuMs/q9CMtsZsFO6SprzCS1Z7QL8xCQClEelpjTduDMsmWD8S1PT152BtvmIGvUeDA/yRn83u/x0/4qxoPHjx+PXY9pqX9bgMvh/Nz9kpP4pOe1/fYf3axUiMdHLlPpZCNjgtNFAhcHEDxTumNONhHrBduW+vOyY++70WWnPXj98eA4kOt/mj/5E05l9+O4o8ePx67HFqyC+qSSnyselqjZGaVK2TadbFLPWAQ4NBhHqDCCV7OTpo34AlSSylPtIdd2AJZlyzYQrDJ5lcWGNceD80CunPLGGzsfD+7wRb95NevJI5docQ3tgCyr5bGnyaPRlmwNsFELViOOx9loebGNq2moDOKpHLVP5al2cymWHbkfzGXL7kfRl44H9wZy33tvt+PB/Xnf93e+nh5ZlU18wCiRUa9m7kib9LYuOk+hudQNbxwm0AQqbfloimaB2lM5fChex+ylMwuTbfmXQtmWlenZljbdXTLuOxjI/fDDHY4Hjx8/Hrse0zXfPFxbUN1kKqSCCSk50m0Ajtx3ub9XHBKHXESb8iO6E+qGytF4nO0OG3SXzbJlhxBnKtKyl0NwybjvYCD30aMdjgePHz8eu56SVTBbgxJMliQ3Oauwg0QHxXE2Ez/EIReLdQj42Gzb4CLS0YJD9xUx7bsi0vJi5mUbW1QzL0h0PFk17rtiIPfJk52MB48fPx67npJJwyrBa2RCCQRTbGZSPCxTPOiND4G2pYyOQ4h4jINIJh5wFU1NFZt+IsZ59LSnDqBjZ2awbOku+yInunLcd8VA7rNnOxkPHj9+PGY9B0MWJJNozOJmlglvDMXDEozdhQWbgs/U6oBanGzLrdSNNnZFjOkmbi5bNt1lX7JLLhn3vXAg9/h4y/Hg8ePHI9dzQMEkWCgdRfYykYKnkP7D4rIujsujaKPBsB54vE2TS00ccvFY/Tth7JXeq1hz+qgVy04sAJawTsvOknHfCwdyT062HA8eP348Zj0vdoXF4pilKa2BROed+9fyw9rWRXeTFXESMOanvDZfJuJaSXouQdMdDJZtekZcLLvEeK04d8m474UDuaenW44Hjx8/Xns9YYqZpszGWB3AN/4VHw+k7WSFtJ3Qicuqb/NlVmgXWsxh570xg2UwxUw3WfO6B5nOuO8aA7lnZxuPB48fPx6znm1i4bsfcbaptF3zNT78eFPtwi1OaCNOqp1x3zUGcs/PN++AGD1+fMXrSVm2baTtPhPahbPhA71wIHd2bXzRa69nG+3CraTtPivahV/55tXWg8fyRY/9AdsY8VbSdp8V7cKrrgdfM//z6ILQFtJ2nxHtwmuoB4/kf74+gLeRtvvMaBdeSz34+vifx0YG20jbfTa0C6+tHrwe//NmOG0L8EbSdp8R7cLrrQe/996O+ai3ujQOskpTNULa7jOjXXj99eCd8lHvoFiwsbTdZ0a78PrrwTvlo966pLuRtB2fFe3Cm6oHP9kNH/W2FryxtN1nTLvwRurBO+Kj3pWXHidtx2dFu/Bm68Fb81HvykuPlrb7LGkX3mw9eGs+6h1Y8MbSdjegXcguQLjmevDpTQLMxtJ2N6NdyBZu9AbrwVvwUW+LbteULUpCdqm0HTelXbhNPe8G68Gb8lFvVfYfSNuxvrTdTWoXbozAzdaDZzfkorOj1oxVxlIMlpSIlpLrt8D4hrQL17z+c3h6hU/wv4Q/utps4+bm+6P/hIcf0JwQ5oQGPBL0eKPTYEXTW+eL/2DKn73J9BTXYANG57hz1cEMviVf/4tf5b/6C5pTQkMIWoAq7hTpOJjtAM4pxKu5vg5vXeUrtI09/Mo/5H+4z+Mp5xULh7cEm2QbRP2tFIKR7WM3fPf/jZ3SWCqLM2l4NxID5zB72HQXv3jj/8mLR5xXNA5v8EbFQEz7PpRfl1+MB/hlAN65qgDn3wTgH13hK7T59bmP+NIx1SHHU84nLOITt3iVz8mNO+lPrjGAnBFqmioNn1mTyk1ta47R6d4MrX7tjrnjYUpdUbv2rVr6YpVfsGG58AG8Ah9eyUN8CX4WfgV+G8LVWPDGb+Zd4cU584CtqSbMKxauxTg+dyn/LkVgA+IR8KHtejeFKRtTmLLpxN6mYVLjYxwXf5x2VofiZcp/lwKk4wGOpYDnoIZPdg/AAbwMfx0+ge9dgZvYjuqKe4HnGnykYo5TvJbG0Vj12JagRhwKa44H95ShkZa5RyLGGdfYvG7aw1TsF6iapPAS29mNS3NmsTQZCmgTzFwgL3upCTgtBTRwvGMAKrgLn4evwin8+afJRcff+8izUGUM63GOOuAs3tJkw7J4kyoNreqrpO6cYLQeFUd7TTpr5YOTLc9RUUogUOVJQ1GYJaFLAW0oTmKyYS46ZooP4S4EON3xQ5zC8/CX4CnM4c1PE8ApexpoYuzqlP3d4S3OJP8ZDK7cKWNaTlqmgDiiHwl1YsE41w1zT4iRTm3DBqxvOUsbMKKDa/EHxagtnta072ejc3DOIh5ojvh8l3tk1JF/AV6FU6jh3U8HwEazLgdCLYSQ+MYiAI2ltomkzttUb0gGHdSUUgsIYjTzLG3mObX4FBRaYtpDVNZrih9TgTeYOBxsEnN1gOCTM8Bsw/ieMc75w9kuAT6A+/AiHGvN/+Gn4KRkiuzpNNDYhDGFndWRpE6SVfm8U5bxnSgVV2jrg6JCKmneqey8VMFgq2+AM/i4L4RUbfSi27lNXZ7R7W9RTcq/q9fk4Xw3AMQd4I5ifAZz8FcVtm9SAom/dyN4lczJQW/kC42ZrHgcCoIf1oVMKkVItmMBi9cOeNHGLqOZk+QqQmrbc5YmYgxELUUN35z2iohstgfLIFmcMV7s4CFmI74L9+EFmGsi+tGnAOD4Yk9gIpo01Y4cA43BWGygMdr4YZekG3OBIUXXNukvJS8tqa06e+lSDCtnqqMFu6hWHXCF+WaYt64m9QBmNxi7Ioy7D+fa1yHw+FMAcPt7SysFLtoG4PXAk7JOA3aAxBRqUiAdU9Yp5lK3HLSRFtOim0sa8euEt08xvKjYjzeJ2GU7YawexrnKI9tmobInjFXCewpwriY9+RR4aaezFhMhGCppKwom0ChrgFlKzyPKkGlTW1YQrE9HJqu8hKGgMc6hVi5QRq0PZxNfrYNgE64utmRv6KKHRpxf6VDUaOvNP5jCEx5q185My/7RKz69UQu2im5k4/eownpxZxNLwiZ1AZTO2ZjWjkU9uaB2HFn6Q3u0JcsSx/qV9hTEApRzeBLDJQXxYmTnq7bdLa3+uqFrxLJ5w1TehnNHx5ECvCh2g2c3hHH5YsfdaSKddztfjQ6imKFGSyFwlLzxEGPp6r5IevVjk1AMx3wMqi1NxDVjLBiPs9tbsCkIY5we5/ML22zrCScFxnNtzsr9Wcc3CnD+pYO+4VXXiDE0oc/vQQ/fDK3oPESJMYXNmJa/DuloJZkcTpcYE8lIH8Dz8DJMiynNC86Mb2lNaaqP/+L7f2fcE/yP7/Lde8xfgSOdMxvOixZf/9p3+M4hT1+F+zApxg9XfUvYjc8qX2lfOOpK2gNRtB4flpFu9FTKCp2XJRgXnX6olp1zyYjTKJSkGmLE2NjUr1bxFM4AeAAHBUFIeSLqXR+NvH/M9fOnfHzOD2vCSyQJKzfgsCh+yi/Mmc35F2fUrw7miW33W9hBD1vpuUojFphIyvg7aTeoymDkIkeW3XLHmguMzbIAJejN6B5MDrhipE2y6SoFRO/AK/AcHHZHNIfiWrEe/C6cr3f/yOvrQKB+zMM55/GQdLDsR+ifr5Fiuu+/y+M78LzOE5dsNuXC3PYvYWd8NXvphLSkJIasrlD2/HOqQ+RjcRdjKTGWYhhVUm4yxlyiGPuMsZR7sMCHUBeTuNWA7if+ifXgc/hovftHXs/DV+Fvwe+f8shzMiMcweFgBly3//vwJfg5AN4450fn1Hd1Rm1aBLu22Dy3y3H2+OqMemkbGZ4jozcDjJf6596xOLpC0eMTHbKnxLxH27uZ/bMTGs2jOaMOY4m87CfQwF0dw53oa1k80JRuz/XgS+8fX3N9Af4qPIMfzKgCp4H5TDGe9GGeFPzSsZz80SlPTxXjgwJmC45njzgt2vbQ4b4OAdUK4/vWhO8d8v6EE8fMUsfakXbPpFJeLs2ubM/qdm/la3WP91uWhxXHjoWhyRUq2iJ/+5mA73zwIIo+LoZ/SgvIRjAd1IMvvn98PfgOvAJfhhm8scAKVWDuaRaK8aQ9f7vuPDH6Bj47ZXau7rqYJ66mTDwEDU6lLbCjCK0qTXyl5mnDoeNRxanj3FJbaksTk0faXxHxLrssgPkWB9LnA/MFleXcJozzjwsUvUG0X/QCve51qkMDXp9mtcyOy3rwBfdvVJK7D6/ACSzg3RoruIq5UDeESfEmVclDxnniU82vxMLtceD0hGZWzBNPMM/jSPne2OVatiTKUpY5vY7gc0LdUAWeWM5tH+O2I66AOWw9xT2BuyRVLGdoDHUsVRXOo/c+ZdRXvFfnxWyIV4upFLCl9eAL7h8Zv0QH8Ry8pA2cHzQpGesctVA37ZtklBTgHjyvdSeKY/RZw/kJMk0Y25cSNRWSigQtlULPTw+kzuJPeYEkXjQRpoGZobYsLF79pyd1dMRHInbgFTZqNLhDqiIsTNpoex2WLcy0/X6rHcdMMQvFSd5dWA++4P7xv89deACnmr36uGlL69bRCL6BSZsS6c0TU2TKK5gtWCzgAOOwQcurqk9j8whvziZSMLcq5hbuwBEsYjopUBkqw1yYBGpLA97SRElEmx5MCInBY5vgLk94iKqSWmhIGmkJ4Bi9m4L645J68LyY4wsFYBfUg5feP/6gWWm58IEmKQM89hq7KsZNaKtP5TxxrUZZVkNmMJtjbKrGxLNEbHPJxhqy7lAmbC32ZqeF6lTaknRWcYaFpfLUBh/rwaQycCCJmW15Kstv6jRHyJFry2C1ahkkIW0LO75s61+owxK1y3XqweX9m5YLM2DPFeOjn/iiqCKJ+yKXF8t5Yl/kNsqaSCryxPq5xWTFIaP8KSW0RYxqupaUf0RcTNSSdJZGcKYdYA6kdtrtmyBckfKXwqk0pHpUHlwWaffjNRBYFPUDWa8e3Lt/o0R0CdisKDM89cX0pvRHEfM8ca4t0s2Xx4kgo91MPQJ/0c9MQYq0co8MBh7bz1fio0UUHLR4aAIOvOmoYO6kwlEVODSSTliWtOtH6sPkrtctF9ZtJ9GIerBskvhdVS5cFNv9s1BU0AbdUgdK4FG+dRnjFmDTzniRMdZO1QhzMK355vigbdkpz9P6qjUGE5J2qAcXmwJ20cZUiAD0z+pGMx6xkzJkmEf40Hr4qZfVg2XzF9YOyoV5BjzVkUJngKf8lgNYwKECEHrCNDrWZzMlflS3yBhr/InyoUgBc/lKT4pxVrrC6g1YwcceK3BmNxZcAtz3j5EIpqguh9H6wc011YN75cKDLpFDxuwkrPQmUwW4KTbj9mZTwBwLq4aQMUZbHm1rylJ46dzR0dua2n3RYCWZsiHROeywyJGR7mXKlpryyCiouY56sFkBWEnkEB/raeh/Sw4162KeuAxMQpEkzy5alMY5wamMsWKKrtW2WpEWNnReZWONKWjrdsKZarpFjqCslq773PLmEhM448Pc3+FKr1+94vv/rfw4tEcu+lKTBe4kZSdijBrykwv9vbCMPcLQTygBjzVckSLPRVGslqdunwJ4oegtFOYb4SwxNgWLCmD7T9kVjTv5YDgpo0XBmN34Z/rEHp0sgyz7lngsrm4lvMm2Mr1zNOJYJ5cuxuQxwMGJq/TP5emlb8fsQBZviK4t8hFL+zbhtlpwaRSxQRWfeETjuauPsdGxsBVdO7nmP4xvzSoT29pRl7kGqz+k26B3Oy0YNV+SXbbQas1ctC/GarskRdFpKczVAF1ZXnLcpaMuzVe6lZ2g/1ndcvOVgRG3sdUAY1bKD6achijMPdMxV4muKVorSpiDHituH7rSTs7n/4y5DhRXo4FVBN4vO/zbAcxhENzGbHCzU/98Mcx5e7a31kWjw9FCe/zNeYyQjZsWb1uc7U33pN4Mji6hCLhivqfa9Ss6xLg031AgfesA/l99m9fgvnaF9JoE6bYKmkGNK3aPbHB96w3+DnxFm4hs0drLsk7U8kf/N/CvwQNtllna0rjq61sH8L80HAuvwH1tvBy2ChqWSCaYTaGN19sTvlfzFD6n+iKTbvtayfrfe9ueWh6GJFoxLdr7V72a5ZpvHcCPDzma0wTO4EgbLyedxstO81n57LYBOBzyfsOhUKsW1J1BB5vr/tz8RyqOFylQP9Tvst2JALsC5lsH8PyQ40DV4ANzYa4dedNiKNR1s+x2wwbR7q4/4cTxqEk4LWDebfisuo36JXLiWFjOtLrlNWh3K1rRS4xvHcDNlFnNmWBBAl5SWaL3oPOfnvbr5pdjVnEaeBJSYjuLEkyLLsWhKccadmOphZkOPgVdalj2QpSmfOsADhMWE2ZBu4+EEJI4wKTAuCoC4xwQbWXBltpxbjkXJtKxxabo9e7tyhlgb6gNlSbUpMh+l/FaqzVwewGu8BW1Zx7pTpQDJUjb8tsUTW6+GDXbMn3mLbXlXJiGdggxFAoUrtPS3wE4Nk02UZG2OOzlk7fRs7i95QCLo3E0jtrjnM7SR3uS1p4qtS2nJ5OwtQVHgOvArLBFijZUV9QtSl8dAY5d0E0hM0w3HS2DpIeB6m/A1+HfhJcGUq4sOxH+x3f5+VO+Ds9rYNI7zPXOYWPrtf8bYMx6fuOAX5jzNR0PdsuON+X1f7EERxMJJoU6GkTEWBvVolVlb5lh3tKCg6Wx1IbaMDdJ+9sUCc5KC46hKGCk3IVOS4TCqdBNfUs7Kd4iXf2RjnT/LLysJy3XDcHLh/vde3x8DoGvwgsa67vBk91G5Pe/HbOe7xwym0NXbtiuuDkGO2IJDh9oQvJ4cY4vdoqLDuoH9Zl2F/ofsekn8lkuhIlhQcffUtSjytFyp++p6NiE7Rqx/lodgKVoceEp/CP4FfjrquZaTtj2AvH5K/ywpn7M34K/SsoYDAdIN448I1/0/wveW289T1/lX5xBzc8N5IaHr0XMOQdHsIkDuJFifj20pBm5jzwUv9e2FhwRsvhAbalCIuIw3bhJihY3p6nTFFIZgiSYjfTf3aXuOjmeGn4bPoGvwl+CFzTRczBIuHBEeImHc37/lGfwZR0cXzVDOvaKfNHvwe+suZ771K/y/XcBlsoN996JpBhoE2toYxOznNEOS5TJc6Id5GEXLjrWo+LEWGNpPDU4WAwsIRROu+1vM+0oW37z/MBN9kqHnSArwPfgFJ7Cq/Ai3Ie7g7ncmI09v8sjzw9mzOAEXoIHxURueaAce5V80f/DOuuZwHM8vsMb5wBzOFWM7wymTXPAEvm4vcFpZ2ut0VZRjkiP2MlmLd6DIpbGSiHOjdnUHN90hRYmhTnmvhzp1iKDNj+b7t5hi79lWGwQ+HN9RsfFMy0FXbEwhfuczKgCbyxYwBmcFhhvo/7a44v+i3XWcwDP86PzpGQYdWh7csP5dBvZ1jNzdxC8pBGuxqSW5vw40nBpj5JhMwvOzN0RWqERHMr4Lv1kWX84xLR830G3j6yqZ1a8UstTlW+qJPOZ+sZ7xZPKTJLhiNOAFd6tk+jrTH31ncLOxid8+nzRb128HhUcru/y0Wn6iT254YPC6FtVSIMoW2sk727AhvTtrWKZTvgsmckfXYZWeNRXx/3YQ2OUxLDrbHtN11IwrgXT6c8dATDwLniYwxzO4RzuQqTKSC5gAofMZ1QBK3zQ4JWobFbcvJm87FK+6JXrKahLn54m3p+McXzzYtP8VF/QpJuh1OwieElEoI1pRxPS09FBrkq2tWCU59+HdhNtTIqKm8EBrw2RTOEDpG3IKo2Y7mFdLm3ZeVjYwVw11o/oznceMve4CgMfNym/utA/d/ILMR7gpXzRy9eDsgLcgbs8O2Va1L0zzIdwGGemTBuwROHeoMShkUc7P+ISY3KH5ZZeWqO8mFTxQYeXTNuzvvK5FGPdQfuu00DwYFY9dyhctEt+OJDdnucfpmyhzUJzfsJjr29l8S0bXBfwRS9ZT26tmMIdZucch5ZboMz3Nio3nIOsYHCGoDT4kUA9MiXEp9Xsui1S8th/kbWIrMBxDGLodWUQIWcvnXy+9M23xPiSMOiRPqM+YMXkUN3gXFrZJwXGzUaMpJfyRS9ZT0lPe8TpScuRlbMHeUmlaKDoNuy62iWNTWNFYjoxFzuJs8oR+RhRx7O4SVNSXpa0ZJQ0K1LAHDQ+D9IepkMXpcsq5EVCvClBUIzDhDoyKwDw1Lc59GbTeORivugw1IcuaEOaGWdNm+Ps5fQ7/tm0DjMegq3yM3vb5j12qUId5UZD2oxDSEWOZMSqFl/W+5oynWDa/aI04tJRQ2eTXusg86SQVu/nwSYwpW6wLjlqIzwLuxGIvoAvul0PS+ZNz0/akp/pniO/8JDnGyaCkzbhl6YcqmK/69prxPqtpx2+Km9al9sjL+rwMgHw4jE/C8/HQ3m1vBuL1fldbzd8mOueVJ92syqdEY4KJjSCde3mcRw2TA6szxedn+zwhZMps0XrqEsiUjnC1hw0TELC2Ek7uAAdzcheXv1BYLagspxpzSAoZZUsIzIq35MnFQ9DOrlNB30jq3L4pkhccKUAA8/ocvN1Rzx9QyOtERs4CVsJRK/DF71kPYrxYsGsm6RMh4cps5g1DOmM54Ly1ii0Hd3Y/BMk8VWFgBVmhqrkJCPBHAolwZaWzLR9Vb7bcWdX9NyUYE+uB2BKfuaeBUcjDljbYVY4DdtsVWvzRZdWnyUzDpjNl1Du3aloAjVJTNDpcIOVVhrHFF66lLfJL1zJr9PQ2nFJSBaKoDe+sAvLufZVHVzYh7W0h/c6AAZ+7Tvj6q9j68G/cTCS/3n1vLKHZwNi+P+pS0WkZNMBMUl+LDLuiE4omZy71r3UFMwNJV+VJ/GC5ixVUkBStsT4gGKh0Gm4Oy3qvq7Lbmq24nPdDuDR9deR11XzP4vFu3TYzfnIyiSVmgizUYGqkIXNdKTY9pgb9D2Ix5t0+NHkVzCdU03suWkkVZAoCONCn0T35gAeW38de43mf97sMOpSvj4aa1KYUm58USI7Wxxes03bAZdRzk6UtbzMaCQ6IxO0dy7X+XsjoD16hpsBeGz9dfzHj+R/Hp8nCxZRqkEDTaCKCSywjiaoMJ1TITE9eg7Jqnq8HL6gDwiZb0u0V0Rr/rmvqjxKuaLCX7ZWXTvAY+uvm3z8CP7nzVpngqrJpZKwWnCUjIviYVlirlGOzPLI3SMVyp/elvBUjjDkNhrtufFFErQ8pmdSlbK16toBHlt/HV8uHMX/vEGALkV3RJREiSlopxwdMXOZPLZ+ix+kAHpMKIk8UtE1ygtquttwxNhphrIZ1IBzjGF3IIGxGcBj6q8bHJBG8T9vdsoWrTFEuebEZuVxhhClH6P5Zo89OG9fwHNjtNQTpD0TG9PJLEYqvEY6Rlxy+ZZGfL0Aj62/bnQCXp//eeM4KzfQVJbgMQbUjlMFIm6TpcfWlZje7NBSV6IsEVmumWIbjiloUzQX9OzYdo8L1wjw2PrrpimONfmfNyzKklrgnEkSzT5QWYQW40YShyzqsRmMXbvVxKtGuYyMKaU1ugenLDm5Ily4iT14fP11Mx+xJv+zZ3MvnfdFqxU3a1W/FTB4m3Qfsyc1XUcdVhDeUDZXSFHHLQj/Y5jtC7ZqM0CXGwB4bP11i3LhOvzPGygYtiUBiwQV/4wFO0majijGsafHyRLu0yG6q35cL1rOpVxr2s5cM2jJYMCdc10Aj6q/blRpWJ//+dmm5psMl0KA2+AFRx9jMe2WbC4jQxnikd4DU8TwUjRVacgdlhmr3bpddzuJ9zXqr2xnxJfzP29RexdtjDVZqzkqa6PyvcojGrfkXiJ8SEtml/nYskicv0ivlxbqjemwUjMw5evdg8fUX9nOiC/lf94Q2i7MURk9nW1MSj5j8eAyV6y5CN2S6qbnw3vdA1Iwq+XOSCl663udN3IzLnrt+us25cI1+Z83SXQUldqQq0b5XOT17bGpLd6ssN1VMPf8c+jG8L3NeCnMdF+Ra3fRa9dft39/LuZ/3vwHoHrqGmQFafmiQw6eyzMxS05K4bL9uA+SKUQzCnSDkqOGokXyJvbgJ/BHI+qvY69//4rl20NsmK2ou2dTsyIALv/91/8n3P2Aao71WFGi8KKv1fRC5+J67Q/507/E/SOshqN5TsmYIjVt+kcjAx98iz/4SaojbIV1rexE7/C29HcYD/DX4a0rBOF5VTu7omsb11L/AWcVlcVZHSsqGuXLLp9ha8I//w3Mv+T4Ew7nTBsmgapoCrNFObIcN4pf/Ob/mrvHTGqqgAupL8qWjWPS9m/31jAe4DjA+4+uCoQoT/zOzlrNd3qd4SdphFxsUvYwGWbTWtISc3wNOWH+kHBMfc6kpmpwPgHWwqaSUG2ZWWheYOGQGaHB+eQ/kn6b3pOgLV+ODSn94wDvr8Bvb70/LLuiPPEr8OGVWfDmr45PZyccEmsVXZGe1pRNX9SU5+AVQkNTIVPCHF/jGmyDC9j4R9LfWcQvfiETmgMMUCMN1uNCakkweZsowdYobiMSlnKA93u7NzTXlSfe+SVbfnPQXmg9LpYAQxpwEtONyEyaueWM4FPjjyjG3uOaFmBTWDNgBXGEiQpsaWhnAqIijB07Dlsy3fUGeP989xbWkyf+FF2SNEtT1E0f4DYYVlxFlbaSMPIRMk/3iMU5pME2SIWJvjckciebkQuIRRyhUvkHg/iUljG5kzVog5hV7vIlCuBrmlhvgPfNHQM8lCf+FEGsYbMIBC0qC9a0uuy2wLXVbLBaP5kjHokCRxapkQyzI4QEcwgYHRZBp+XEFTqXFuNVzMtjXLJgX4gAid24Hjwc4N3dtVSe+NNiwTrzH4WVUOlDobUqr1FuAgYllc8pmzoVrELRHSIW8ViPxNy4xwjBpyR55I6J220qQTZYR4guvUICJiSpr9gFFle4RcF/OMB7BRiX8sSfhpNSO3lvEZCQfLUVTKT78Ek1LRLhWN+yLyTnp8qWUZ46b6vxdRGXfHVqx3eI75YaLa4iNNiK4NOW7wPW6lhbSOF9/M9qw8e/aoB3d156qTzxp8pXx5BKAsYSTOIIiPkp68GmTq7sZtvyzBQaRLNxIZ+paozHWoLFeExIhRBrWitHCAHrCF7/thhD8JhYz84wg93QRV88wLuLY8zF8sQ36qF1J455bOlgnELfshKVxYOXKVuKx0jaj22sczTQqPqtV/XDgpswmGTWWMSDw3ssyUunLLrVPGjYRsH5ggHeHSWiV8kT33ycFSfMgkoOK8apCye0J6VW6GOYvffgU9RWsukEi2kUV2nl4dOYUzRik9p7bcA4ggdJ53LxKcEe17B1R8eqAd7dOepV8sTXf5lhejoL85hUdhDdknPtKHFhljOT+bdq0hxbm35p2nc8+Ja1Iw+tJykgp0EWuAAZYwMVwac5KzYMslhvgHdHRrxKnvhTYcfKsxTxtTETkjHO7rr3zjoV25lAQHrqpV7bTiy2aXMmUhTBnKS91jhtR3GEoF0oLnWhWNnYgtcc4N0FxlcgT7yz3TgNIKkscx9jtV1ZKpWW+Ub1tc1eOv5ucdgpx+FJy9pgbLE7xDyXb/f+hLHVGeitHOi6A7ybo3sF8sS7w7cgdk0nJaOn3hLj3uyD0Zp5pazFIUXUpuTTU18d1EPkDoX8SkmWTnVIozEdbTcZjoqxhNHf1JrSS/AcvHjZ/SMHhL/7i5z+POsTUh/8BvNfYMTA8n+yU/MlTZxSJDRStqvEuLQKWwDctMTQogUDyQRoTQG5Kc6oQRE1yV1jCA7ri7jdZyK0sYTRjCR0Hnnd+y7nHxNgTULqw+8wj0mQKxpYvhjm9uSUxg+TTy7s2GtLUGcywhXSKZN275GsqlclX90J6bRI1aouxmgL7Q0Nen5ziM80SqMIo8cSOo+8XplT/5DHNWsSUr/6lLN/QQ3rDyzLruEW5enpf7KqZoShEduuSFOV7DLX7Ye+GmXb6/hnNNqKsVXuMDFpb9Y9eH3C6NGEzuOuI3gpMH/I6e+zDiH1fXi15t3vA1czsLws0TGEtmPEJdiiFPwlwKbgLHAFk4P6ZyPdymYYHGE0dutsChQBl2JcBFlrEkY/N5bQeXQ18gjunuMfMfsBlxJSx3niO485fwO4fGD5T/+3fPQqkneWVdwnw/3bMPkW9Wbqg+iC765Zk+xcT98ibKZc2EdgHcLoF8cSOo/Oc8fS+OyEULF4g4sJqXVcmfMfsc7A8v1/yfGXmL9I6Fn5pRwZhsPv0TxFNlAfZCvG+Oohi82UC5f/2IsJo0cTOm9YrDoKhFPEUr/LBYTUNht9zelHXDqwfPCIw4owp3mOcIQcLttWXFe3VZ/j5H3cIc0G6oPbCR+6Y2xF2EC5cGUm6wKC5tGEzhsWqw5hNidUiKX5gFWE1GXh4/Qplw4sVzOmx9QxU78g3EF6wnZlEN4FzJ1QPSLEZz1KfXC7vd8ssGdIbNUYpVx4UapyFUHzJoTOo1McSkeNn1M5MDQfs4qQuhhX5vQZFw8suwWTcyYTgioISk2YdmkhehG4PkE7w51inyAGGaU+uCXADabGzJR1fn3lwkty0asIo8cROm9Vy1g0yDxxtPvHDAmpu+PKnM8Ix1wwsGw91YJqhteaWgjYBmmQiebmSpwKKzE19hx7jkzSWOm66oPbzZ8Yj6kxVSpYjVAuvLzYMCRo3oTQecOOjjgi3NQ4l9K5/hOGhNTdcWVOTrlgYNkEXINbpCkBRyqhp+LdRB3g0OU6rMfW2HPCFFMV9nSp+uB2woepdbLBuJQyaw/ZFysXrlXwHxI0b0LovEkiOpXGA1Ijagf+KUNC6rKNa9bQnLFqYNkEnMc1uJrg2u64ELPBHpkgWbmwKpJoDhMwNbbGzAp7Yg31wS2T5rGtzit59PrKhesWG550CZpHEzpv2NGRaxlNjbMqpmEIzygJqQfjypycs2pg2cS2RY9r8HUqkqdEgKTWtWTKoRvOBPDYBltja2SO0RGjy9UHtxwRjA11ujbKF+ti5cIR9eCnxUg6owidtyoU5tK4NLji5Q3HCtiyF2IqLGYsHViOXTXOYxucDqG0HyttqYAKqYo3KTY1ekyDXRAm2AWh9JmsVh/ccg9WJ2E8YjG201sPq5ULxxX8n3XLXuMInbft2mk80rRGjCGctJ8/GFdmEQ9Ug4FlE1ll1Y7jtiraqm5Fe04VV8lvSVBL8hiPrfFVd8+7QH3Qbu2ipTVi8cvSGivc9cj8yvH11YMHdNSERtuOslM97feYFOPKzGcsI4zW0YGAbTAOaxCnxdfiYUmVWslxiIblCeAYr9VYR1gM7GmoPrilunSxxeT3DN/2eBQ9H11+nk1adn6VK71+5+Jfct4/el10/7KBZfNryUunWSCPxPECk1rdOv1WVSrQmpC+Tl46YD3ikQYcpunSQgzVB2VHFhxHVGKDgMEY5GLlQnP7FMDzw7IacAWnO6sBr12u+XanW2AO0wQ8pknnFhsL7KYIqhkEPmEXFkwaN5KQphbkUmG72wgw7WSm9RiL9QT925hkjiVIIhphFS9HKI6/8QAjlpXqg9W2C0apyaVDwKQwrwLY3j6ADR13ZyUNByQXHQu6RY09Hu6zMqXRaNZGS/KEJs0cJEe9VH1QdvBSJv9h09eiRmy0V2uJcqHcShcdvbSNg5fxkenkVprXM9rDVnX24/y9MVtncvbKY706anNl3ASll9a43UiacVquXGhvq4s2FP62NGKfQLIQYu9q1WmdMfmUrDGt8eDS0cXozH/fjmUH6Jruvm50hBDSaEU/2Ru2LEN/dl006TSc/g7tfJERxGMsgDUEr104pfWH9lQaN+M4KWQjwZbVc2rZVNHsyHal23wZtIs2JJqtIc/WLXXRFCpJkfE9jvWlfFbsNQ9pP5ZBS0zKh4R0aMFj1IjTcTnvi0Zz2rt7NdvQb2mgbju1plsH8MmbnEk7KbK0b+wC2iy3aX3szW8xeZvDwET6hWZYwqTXSSG+wMETKum0Dq/q+x62gt2ua2ppAo309TRk9TPazfV3qL9H8z7uhGqGqxNVg/FKx0HBl9OVUORn8Q8Jx9gFttGQUDr3tzcXX9xGgN0EpzN9mdZ3GATtPhL+CjxFDmkeEU6x56kqZRusLzALXVqkCN7zMEcqwjmywDQ6OhyUe0Xao1Qpyncrg6wKp9XfWDsaZplElvQ/b3sdweeghorwBDlHzgk1JmMc/wiERICVy2VJFdMjFuLQSp3S0W3+sngt2njwNgLssFGVQdJ0tu0KH4ky1LW4yrbkuaA6Iy9oz/qEMMXMMDWyIHhsAyFZc2peV9hc7kiKvfULxCl9iddfRK1f8kk9qvbdOoBtOg7ZkOZ5MsGrSHsokgLXUp9y88smniwWyuFSIRVmjplga3yD8Uij5QS1ZiM4U3Qw5QlSm2bXjFe6jzzBFtpg+/YBbLAWG7OPynNjlCw65fukGNdkJRf7yM1fOxVzbxOJVocFoYIaGwH22mIQkrvu1E2nGuebxIgW9U9TSiukPGU+Lt++c3DJPKhyhEEbXCQLUpae2exiKy6tMPe9mDRBFCEMTWrtwxN8qvuGnt6MoihKWS5NSyBhbH8StXoAz8PLOrRgLtOT/+4vcu+7vDLnqNvztOq7fmd8sMmY9Xzn1zj8Dq8+XVdu2Nv0IIySgEdQo3xVHps3Q5i3fLFsV4aiqzAiBhbgMDEd1uh8qZZ+lwhjkgokkOIv4xNJmyncdfUUzgB4oFMBtiu71Xumpz/P+cfUP+SlwFExwWW62r7b+LSPxqxn/gvMZ5z9C16t15UbNlq+jbGJtco7p8wbYlL4alSyfWdeuu0j7JA3JFNuVAwtst7F7FhWBbPFNKIUORndWtLraFLmMu7KFVDDOzqkeaiN33YAW/r76wR4XDN/yN1z7hejPau06EddkS/6XThfcz1fI/4K736fO48vlxt2PXJYFaeUkFS8U15XE3428xdtn2kc8GQlf1vkIaNRRnOMvLTWrZbElEHeLWi1o0dlKPAh1MVgbbVquPJ5+Cr8LU5/H/+I2QlHIU2ClXM9G8v7Rr7oc/hozfUUgsPnb3D+I+7WF8kNO92GY0SNvuxiE+2Bt8prVJTkzE64sfOstxuwfxUUoyk8VjcTlsqe2qITSFoSj6Epd4KsT6BZOWmtgE3hBfir8IzZDwgV4ZTZvD8VvPHERo8v+vL1DASHTz/i9OlKueHDjK5Rnx/JB1Vb1ioXdBra16dmt7dgik10yA/FwJSVY6XjA3oy4SqM2frqDPPSRMex9qs3XQtoWxMj7/Er8GWYsXgjaVz4OYumP2+9kbxvny/6kvWsEBw+fcb5bInc8APdhpOSs01tEqIkoiZjbAqKMruLbJYddHuHFRIyJcbdEdbl2sVLaySygunutBg96Y2/JjKRCdyHV+AEFtTvIpbKIXOamknYSiB6KV/0JetZITgcjjk5ZdaskBtWO86UF0ap6ozGXJk2WNiRUlCPFir66lzdm/SLSuK7EUdPz8f1z29Skq6F1fXg8+5UVR6bszncP4Tn4KUkkdJ8UFCY1zR1i8RmL/qQL3rlei4THG7OODlnKko4oI01kd3CaM08Ia18kC3GNoVaO9iDh+hWxSyTXFABXoau7Q6q9OxYg/OVEMw6jdbtSrJ9cBcewGmaZmg+bvkUnUUaGr+ZfnMH45Ivevl61hMcXsxYLFTu1hTm2zViCp7u0o5l+2PSUh9bDj6FgYypufBDhqK2+oXkiuHFHR3zfj+9PtA8oR0xnqX8qn+sx3bFODSbbF0X8EUvWQ8jBIcjo5bRmLOljDNtcqNtOe756h3l0VhKa9hDd2l1eqmsnh0MNMT/Cqnx6BInumhLT8luljzQ53RiJeA/0dxe5NK0o2fA1+GLXr6eNQWHNUOJssQaTRlGpLHKL9fD+IrQzTOMZS9fNQD4AnRNVxvTdjC+fJdcDDWQcyB00B0t9BDwTxXgaAfzDZ/DBXzRnfWMFRwuNqocOmX6OKNkY63h5n/fFcB28McVHqnXZVI27K0i4rDLNE9lDKV/rT+udVbD8dFFu2GGZ8mOt0kAXcoX3ZkIWVtw+MNf5NjR2FbivROHmhV1/pj2egv/fMGIOWTIWrV3Av8N9imV9IWml36H6cUjqEWNv9aNc+veb2sH46PRaHSuMBxvtW+twxctq0z+QsHhux8Q7rCY4Ct8lqsx7c6Sy0dl5T89rIeEuZKoVctIk1hNpfavER6yyH1Vvm3MbsUHy4ab4hWr/OZPcsRBphnaV65/ZcdYPNNwsjN/djlf9NqCw9U5ExCPcdhKxUgLSmfROpLp4WSUr8ojdwbncbvCf+a/YzRaEc6QOvXcGO256TXc5Lab9POvB+AWY7PigWYjzhifbovuunzRawsO24ZqQQAqguBtmpmPB7ysXJfyDDaV/aPGillgz1MdQg4u5MYaEtBNNHFjkRlSpd65lp4hd2AVPTfbV7FGpyIOfmNc/XVsPfg7vzaS/3nkvLL593ANLvMuRMGpQIhiF7kUEW9QDpAUbTWYBcbp4WpacHHY1aacqQyjGZS9HI3yCBT9kUZJhVOD+zUDvEH9ddR11fzPcTDQ5TlgB0KwqdXSavk9BC0pKp0WmcuowSw07VXmXC5guzSa4p0UvRw2lbDiYUx0ExJJRzWzi6Gm8cnEkfXXsdcG/M/jAJa0+bmCgdmQ9CYlNlSYZOKixmRsgiFxkrmW4l3KdFKv1DM8tk6WxPYJZhUUzcd8Kdtgrw/gkfXXDT7+avmfVak32qhtkg6NVdUS5wgkru1YzIkSduTW1FDwVWV3JQVJVuieTc0y4iDpFwc7/BvSalvKdQM8sv662cevz/+8sQVnjVAT0W2wLllw1JiMhJRxgDjCjLQsOzSFSgZqx7lAW1JW0e03yAD3asC+GD3NbQhbe+mN5GXH1F83KDOM4n/e5JIuH4NpdQARrFPBVptUNcjj4cVMcFSRTE2NpR1LEYbYMmfWpXgP9KejaPsLUhuvLCsVXznAG9dfx9SR1ud/3hZdCLHb1GMdPqRJgqDmm76mHbvOXDtiO2QPUcKo/TWkQ0i2JFXpBoo7vij1i1Lp3ADAo+qvG3V0rM//vFnnTE4hxd5Ka/Cor5YEdsLVJyKtDgVoHgtW11pWSjolPNMnrlrVj9Fv2Qn60twMwKPqr+N/wvr8z5tZcDsDrv06tkqyzESM85Ycv6XBWA2birlNCXrI6VbD2lx2L0vQO0QVTVVLH4SE67fgsfVXv8n7sz7/85Z7cMtbE6f088wSaR4kCkCm10s6pKbJhfqiUNGLq+0gLWC6eUAZFPnLjwqtKd8EwGvWX59t7iPW4X/eAN1svgRVSY990YZg06BD1ohLMtyFTI4pKTJsS9xREq9EOaPWiO2gpms7397x6nQJkbh+Fz2q/rqRROX6/M8bJrqlVW4l6JEptKeUFuMYUbtCQ7CIttpGc6MY93x1r1vgAnRXvY5cvwWPqb9uWQm+lP95QxdNMeWhOq1x0Db55C7GcUv2ZUuN6n8iKzsvOxibC//Yfs9Na8r2Rlz02vXXDT57FP/zJi66/EJSmsJKa8QxnoqW3VLQ+jZVUtJwJ8PNX1NQCwfNgdhhHD9on7PdRdrdGPF28rJr1F+3LBdeyv+8yYfLoMYet1vX4upNAjVvwOUWnlNXJXlkzk5Il6kqeoiL0C07qno+/CYBXq/+utlnsz7/Mzvy0tmI4zm4ag23PRN3t/CWryoUVJGm+5+K8RJ0V8Hc88/XHUX/HfiAq7t+BH+x6v8t438enWmdJwFA6ZINriLGKv/95f8lT9/FnyA1NMVEvQyaXuu+gz36f/DD73E4pwqpLcvm/o0Vle78n//+L/NPvoefp1pTJye6e4A/D082FERa5/opeH9zpvh13cNm19/4v/LDe5xMWTi8I0Ta0qKlK27AS/v3/r+/x/2GO9K2c7kVMonDpq7//jc5PKCxeNPpFVzaRr01wF8C4Pu76hXuX18H4LduTr79guuFD3n5BHfI+ZRFhY8w29TYhbbLi/bvBdqKE4fUgg1pBKnV3FEaCWOWyA+m3WpORZr/j+9TKJtW8yBTF2/ZEODI9/QavHkVdGFp/Pjn4Q+u5hXapsP5sOH+OXXA1LiKuqJxiMNbhTkbdJTCy4llEt6NnqRT4dhg1V3nbdrm6dYMecA1yTOL4PWTE9L5VzPFlLBCvlG58AhehnN4uHsAYinyJ+AZ/NkVvELbfOBUuOO5syBIEtiqHU1k9XeISX5bsimrkUUhnGDxourN8SgUsCZVtKyGbyGzHXdjOhsAvOAswSRyIBddRdEZWP6GZhNK/yjwew9ehBo+3jEADu7Ay2n8mDc+TS7awUHg0OMzR0LABhqLD4hJEh/BEGyBdGlSJoXYXtr+3HS4ijzVpgi0paWXtdruGTknXBz+11qT1Q2inxaTzQCO46P3lfLpyS4fou2PH/PupwZgCxNhGlj4IvUuWEsTkqMWm6i4xCSMc9N1RDQoCVcuGItJ/MRWefais+3synowi/dESgJjkilnWnBTGvRWmaw8oR15257t7CHmCf8HOn7cwI8+NQBXMBEmAa8PMRemrNCEhLGEhDQKcGZWS319BX9PFBEwGTbRBhLbDcaV3drFcDqk5kCTd2JF1Wp0HraqBx8U0wwBTnbpCadwBA/gTH/CDrcCs93LV8E0YlmmcyQRQnjBa8JESmGUfIjK/7fkaDJpmD2QptFNVJU1bbtIAjjWQizepOKptRjbzR9Kag6xZmMLLjHOtcLT3Tx9o/0EcTT1XN3E45u24AiwEypDJXihKjQxjLprEwcmRKclaDNZCVqr/V8mYWyFADbusiY5hvgFoU2vio49RgJLn5OsReRFN6tabeetiiy0V7KFHT3HyZLx491u95sn4K1QQSPKM9hNT0wMVvAWbzDSVdrKw4zRjZMyJIHkfq1VAVCDl/bUhNKlGq0zGr05+YAceXVPCttVk0oqjVwMPt+BBefx4yPtGVkUsqY3CHDPiCM5ngupUwCdbkpd8kbPrCWHhkmtIKLEetF2499eS1jZlIPGYnlcPXeM2KD9vLS0bW3ktYNqUllpKLn5ZrsxlIzxvDu5eHxzGLctkZLEY4PgSOg2IUVVcUONzUDBEpRaMoXNmUc0tFZrTZquiLyKxrSm3DvIW9Fil+AkhXu5PhEPx9mUNwqypDvZWdKlhIJQY7vn2OsnmBeOWnYZ0m1iwbbw1U60by5om47iHRV6fOgzjMf/DAZrlP40Z7syxpLK0lJ0gqaAK1c2KQKu7tabTXkLFz0sCftuwX++MyNeNn68k5Buq23YQhUh0SNTJa1ioQ0p4nUG2y0XilF1JqODqdImloPS4Bp111DEWT0jJjVv95uX9BBV7eB3bUWcu0acSVM23YZdd8R8UbQUxJ9wdu3oMuhdt929ME+mh6JXJ8di2RxbTi6TbrDquqV4aUKR2iwT6aZbyOwEXN3DUsWr8Hn4EhwNyHuXHh7/pdaUjtR7vnDh/d8c9xD/s5f501eQ1+CuDiCvGhk1AN/4Tf74RfxPwD3toLarR0zNtsnPzmS64KIRk861dMWCU8ArasG9T9H0ZBpsDGnjtAOM2+/LuIb2iIUGXNgl5ZmKD/Tw8TlaAuihaFP5yrw18v4x1898zIdP+DDAX1bM3GAMvPgRP/cJn3zCW013nrhHkrITyvYuwOUkcHuKlRSW5C6rzIdY4ppnF7J8aAJbQepgbJYBjCY9usGXDKQxq7RZfh9eg5d1UHMVATRaD/4BHK93/1iAgYZ/+jqPn8Dn4UExmWrpa3+ZOK6MvM3bjwfzxNWA2dhs8+51XHSPJiaAhGSpWevEs5xHLXcEGFXYiCONySH3fPWq93JIsBiSWvWyc3CAN+EcXoT7rCSANloPPoa31rt/5PUA/gp8Q/jDD3hyrjzlR8VkanfOvB1XPubt17vzxAfdSVbD1pzAnfgyF3ycadOTOTXhpEUoLC1HZyNGW3dtmjeXgr2r56JNmRwdNNWaQVBddd6rh4MhviEB9EFRD/7RGvePvCbwAL4Mx/D6M541hHO4D3e7g6PafdcZVw689z7NGTwo5om7A8sPhccT6qKcl9NJl9aM/9kX+e59Hh1yPqGuCCZxuITcsmNaJ5F7d0q6J3H48TO1/+M57085q2icdu2U+W36Ldllz9Agiv4YGljoEN908EzvDOrBF98/vtJwCC/BF2AG75xxEmjmMIcjxbjoaxqOK3/4hPOZzhMPBpYPG44CM0dTVm1LjLtUWWVz1Bcf8tEx0zs8O2A2YVHRxKYOiy/aOVoAaMu0i7ubu43njjmd4ibMHU1sIDHaQNKrZND/FZYdk54oCXetjq7E7IVl9eAL7t+oHnwXXtLx44czzoRFHBztYVwtH1d+NOMkupZ5MTM+gUmq90X+Bh9zjRlmaQ+m7YMqUL/veemcecAtOJ0yq1JnVlN27di2E0+Klp1tAJ4KRw1eMI7aJjsO3R8kPSI3fUFXnIOfdQe86sIIVtWDL7h//Ok6vj8vwDk08NEcI8zz7OhBy+WwalzZeZ4+0XniRfst9pAJqQHDGLzVQ2pheZnnv1OWhwO43/AgcvAEXEVVpa4db9sGvNK8wjaENHkfFQ4Ci5i7dqnQlPoLQrHXZDvO3BIXZbJOBrOaEbML6sFL798I4FhKihjHMsPjBUZYCMFr6nvaArxqXPn4lCa+cHfSa2cP27g3Z3ziYTRrcbQNGLQmGF3F3cBdzzzX7AILx0IB9rbwn9kx2G1FW3Inic+ZLIsVvKR8Zwfj0l1fkqo8LWY1M3IX14OX3r9RKTIO+d9XzAI8qRPGPn/4NC2n6o4rN8XJ82TOIvuVA8zLKUHRFgBCetlDZlqR1gLKjS39xoE7Bt8UvA6BxuEDjU3tFsEijgA+615tmZkXKqiEENrh41iLDDZNq4pKTWR3LZfnos81LOuNa15cD956vLMsJd1rqYp51gDUQqMYm2XsxnUhD2jg1DM7SeuJxxgrmpfISSXVIJIS5qJJSvJPEQ49DQTVIbYWJ9QWa/E2+c/oPK1drmC7WSfJRNKBO5Yjvcp7Gc3dmmI/Xh1kDTEuiSnWqQf37h+fTMhGnDf6dsS8SQfQWlqqwXXGlc/PEZ/SC5mtzIV0nAshlQdM/LvUtYutrEZ/Y+EAFtq1k28zQhOwLr1AIeANzhF8t9qzTdZf2qRKO6MWE9ohBYwibbOmrFtNmg3mcS+tB28xv2uKd/agYCvOP+GkSc+0lr7RXzyufL7QbkUpjLjEWFLqOIkAGu2B0tNlO9Eau2W1qcOUvVRgKzypKIQZ5KI3q0MLzqTNRYqiZOqmtqloIRlmkBHVpHmRYV6/HixbO6UC47KOFJnoMrVyr7wYz+SlW6GUaghYbY1I6kkxA2W1fSJokUdSh2LQ1GAimRGm0MT+uu57H5l7QgOWxERpO9moLRPgTtquWCfFlGlIjQaRly9odmzMOWY+IBO5tB4sW/0+VWGUh32qYk79EidWKrjWuiLpiVNGFWFRJVktyeXWmbgBBzVl8anPuXyNJlBJOlKLTgAbi/EYHVHxWiDaVR06GnHQNpJcWcK2jJtiCfG2sEHLzuI66sGrMK47nPIInPnu799935aOK2cvmvubrE38ZzZjrELCmXM2hM7UcpXD2oC3+ECVp7xtIuxptJ0jUr3sBmBS47TVxlvJ1Sqb/E0uLdvLj0lLr29ypdd/eMX3f6lrxGlKwKQxEGvw0qHbkbwrF3uHKwVENbIV2wZ13kNEF6zD+x24aLNMfDTCbDPnEikZFyTNttxWBXDaBuM8KtI2rmaMdUY7cXcUPstqTGvBGSrFWIpNMfbdea990bvAOC1YX0qbc6smDS1mPxSJoW4fwEXvjMmhlijDRq6qale6aJEuFGoppYDoBELQzLBuh/mZNx7jkinv0EtnUp50lO9hbNK57lZaMAWuWR5Yo9/kYwcYI0t4gWM47Umnl3YmpeBPqSyNp3K7s2DSAS/39KRuEN2bS4xvowV3dFRMx/VFcp2Yp8w2nTO9hCXtHG1kF1L4KlrJr2wKfyq77R7MKpFKzWlY9UkhYxyHWW6nBWPaudvEAl3CGcNpSXPZ6R9BbBtIl6cHL3gIBi+42CYXqCx1gfGWe7Ap0h3luyXdt1MKy4YUT9xSF01G16YEdWsouW9mgDHd3veyA97H+Ya47ZmEbqMY72oPztCGvK0onL44AvgC49saZKkWRz4veWljE1FHjbRJaWv6ZKKtl875h4CziFCZhG5rx7tefsl0aRT1bMHZjm8dwL/6u7wCRysaQblQoG5yAQN5zpatMNY/+yf8z+GLcH/Qn0iX2W2oEfXP4GvwQHuIL9AYGnaO3zqAX6946nkgqZNnUhx43DIdQtMFeOPrgy/y3Yd85HlJWwjLFkU3kFwq28xPnuPhMWeS+tDLV9Otllq7pQCf3uXJDN9wFDiUTgefHaiYbdfi3b3u8+iY6TnzhgehI1LTe8lcd7s1wJSzKbahCRxKKztTLXstGAiu3a6rPuQs5pk9TWAan5f0BZmGf7Ylxzzk/A7PAs4QPPPAHeFQ2hbFHszlgZuKZsJcUmbDC40sEU403cEjczstOEypa+YxevL4QBC8oRYqWdK6b7sK25tfE+oDZgtOQ2Jg8T41HGcBE6fTWHn4JtHcu9S7uYgU5KSCkl/mcnq+5/YBXOEr6lCUCwOTOM1taOI8mSxx1NsCXBEmLKbMAg5MkwbLmpBaFOPrNSlO2HnLiEqW3tHEwd8AeiQLmn+2gxjC3k6AxREqvKcJbTEzlpLiw4rNZK6oJdidbMMGX9FULKr0AkW+2qDEPBNNm5QAt2Ik2nftNWHetubosHLo2nG4vQA7GkcVCgVCgaDixHqo9UUn1A6OshapaNR/LPRYFV8siT1cCtJE0k/3WtaNSuUZYKPnsVIW0xXWnMUxq5+En4Kvw/MqQmVXnAXj9Z+9zM98zM/Agy7F/qqj2Nh67b8HjFnPP3iBn/tkpdzwEJX/whIcQUXOaikeliCRGUk7tiwF0rItwMEhjkZ309hikFoRAmLTpEXWuHS6y+am/KB/fM50aLEhGnSMwkpxzOov4H0AvgovwJ1iGzDLtJn/9BU+fAINfwUe6FHSLhu83viV/+/HrOePX+STT2B9uWGbrMHHLldRBlhS/CJQmcRxJFqZica01XixAZsYiH1uolZxLrR/SgxVIJjkpQP4PE9sE59LKLr7kltSBogS5tyszzH8Fvw8/AS8rNOg0xUS9fIaHwb+6et8Q/gyvKRjf5OusOzGx8evA/BP4IP11uN/grca5O0lcsPLJ5YjwI4QkJBOHa0WdMZYGxPbh2W2nR9v3WxEWqgp/G3+6VZbRLSAAZ3BhdhAaUL33VUSw9yjEsvbaQ9u4A/gGXwZXoEHOuU1GSj2chf+Mo+f8IcfcAxfIKVmyunRbYQVnoevwgfw3TXXcw++xNuP4fhyueEUNttEduRVaDttddoP0eSxLe2LENk6itYxlrxBNBYrNNKSQmeaLcm9c8UsaB5WyO6675yyQIAWSDpBVoA/gxmcwEvwoDv0m58UE7gHn+fJOa8/Ywan8EKRfjsopF83eCglX/Sfr7OeaRoQfvt1CGvIDccH5BCvw1sWIzRGC/66t0VTcLZQZtm6PlAasbOJ9iwWtUo7biktTSIPxnR24jxP1ZKaqq+2RcXM9OrBAm/AAs7hDJ5bNmGb+KIfwCs8a3jnjBrOFeMjHSCdbKr+2uOLfnOd9eiA8Hvvwwq54VbP2OqwkB48Ytc4YEOiH2vTXqodabfWEOzso4qxdbqD5L6tbtNPECqbhnA708DZH4QOJUXqScmUlks7Ot6FBuZw3n2mEbaUX7kDzxHOOQk8nKWMzAzu6ZZ8sOFw4RK+6PcuXo9tB4SbMz58ApfKDXf3szjNIIbGpD5TKTRxGkEMLjLl+K3wlWXBsCUxIDU+jbOiysESqAy1MGUJpXgwbTWzNOVEziIXZrJ+VIztl1PUBxTSo0dwn2bOmfDRPD3TRTGlfbCJvO9KvuhL1hMHhB9wPuPRLGHcdOWG2xc0U+5bQtAJT0nRTewXL1pgk2+rZAdeWmz3jxAqfNQQdzTlbF8uJ5ecEIWvTkevAHpwz7w78QujlD/Lr491bD8/1vhM2yrUQRrWXNQY4fGilfctMWYjL72UL/qS9eiA8EmN88nbNdour+PBbbAjOjIa4iBhfFg6rxeKdEGcL6p3EWR1Qq2Qkhs2DrnkRnmN9tG2EAqmgPw6hoL7Oza7B+3SCrR9tRftko+Lsf2F/mkTndN2LmzuMcKTuj/mX2+4Va3ki16+nnJY+S7MefpkidxwnV+4wkXH8TKnX0tsYzYp29DOOoSW1nf7nTh2akYiWmcJOuTidSaqESrTYpwjJJNVGQr+rLI7WsqerHW6Kp/oM2pKuV7T1QY9gjqlZp41/WfKpl56FV/0kvXQFRyeQ83xaTu5E8p5dNP3dUF34ihyI3GSpeCsywSh22ZJdWto9winhqifb7VRvgktxp13vyjrS0EjvrRfZ62uyqddSWaWYlwTPAtJZ2oZ3j/Sgi/mi+6vpzesfAcWNA0n8xVyw90GVFGuZjTXEQy+6GfLGLMLL523f5E0OmxVjDoOuRiH91RKU+vtoCtH7TgmvBLvtFXWLW15H9GTdVw8ow4IlRLeHECN9ym1e9K0I+Cbnhgv4Yu+aD2HaQJ80XDqOzSGAV4+4yCqBxrsJAX6ZTIoX36QnvzhhzzMfFW2dZVLOJfo0zbce5OvwXMFaZ81mOnlTVXpDZsQNuoYWveketKb5+6JOOsgX+NTm7H49fUTlx+WLuWL7qxnOFh4BxpmJx0p2gDzA/BUARuS6phR+pUsY7MMboAHx5xNsSVfVZcYSwqCKrqon7zM+8ecCkeS4nm3rINuaWvVNnMRI1IRpxTqx8PZUZ0Br/UEduo3B3hNvmgZfs9gQPj8vIOxd2kndir3awvJ6BLvoUuOfFWNYB0LR1OQJoUySKb9IlOBx74q1+ADC2G6rOdmFdJcD8BkfualA+BdjOOzP9uUhGUEX/TwhZsUduwRr8wNuXKurCixLBgpQI0mDbJr9dIqUuV+92ngkJZ7xduCk2yZKbfWrH1VBiTg9VdzsgRjW3CVXCvAwDd+c1z9dWw9+B+8MJL/eY15ZQ/HqvTwVdsZn5WQsgRRnMaWaecu3jFvMBEmgg+FJFZsnSl0zjB9OqPYaBD7qmoVyImFvzi41usesV0julaAR9dfR15Xzv9sEruRDyk1nb+QaLU67T885GTls6YgcY+UiMa25M/pwGrbCfzkvR3e0jjtuaFtnwuagHTSb5y7boBH119HXhvwP487jJLsLJ4XnUkHX5sLbS61dpiAXRoZSCrFJ+EjpeU3puVfitngYNo6PJrAigKktmwjyQdZpfq30mmtulaAx9Zfx15Xzv+cyeuiBFUs9zq8Kq+XB9a4PVvph3GV4E3y8HENJrN55H1X2p8VyqSKwVusJDKzXOZzplWdzBUFK9e+B4+uv468xvI/b5xtSAkBHQaPvtqWzllVvEOxPbuiE6+j2pvjcKsbvI7txnRErgfH7LdXqjq0IokKzga14GzQ23SSbCQvO6r+Or7SMIr/efOkkqSdMnj9mBx2DRsiY29Uj6+qK9ZrssCKaptR6HKURdwUYeUWA2kPzVKQO8ku2nU3Anhs/XWkBx3F/7wJtCTTTIKftthue1ty9xvNYLY/zo5KSbIuKbXpbEdSyeRyYdAIwKY2neyoc3+k1XUaufYga3T9daMUx/r8z1s10ITknIO0kuoMt+TB8jK0lpayqqjsJ2qtXAYwBU932zinimgmd6mTRDnQfr88q36NAI+tv24E8Pr8zxtasBqx0+xHH9HhlrwsxxNUfKOHQaZBITNf0uccj8GXiVmXAuPEAKSdN/4GLHhs/XWj92dN/uetNuBMnVR+XWDc25JLjo5Mg5IZIq226tmCsip2zZliL213YrTlL2hcFjpCduyim3M7/eB16q/blQsv5X/esDRbtJeabLIosWy3ycavwLhtxdWzbMmHiBTiVjJo6lCLjXZsi7p9PEPnsq6X6wd4bP11i0rD5fzPm/0A6brrIsllenZs0lCJlU4abakR59enZKrKe3BZihbTxlyZ2zl1+g0wvgmA166/bhwDrcn/7Ddz0eWZuJvfSESug6NzZsox3Z04FIxz0mUjMwVOOVTq1CQ0AhdbBGVdjG/CgsfUX7esJl3K/7ytWHRv683praW/8iDOCqWLLhpljDY1ZpzK75QiaZoOTpLKl60auHS/97oBXrv+umU9+FL+5+NtLFgjqVLCdbmj7pY5zPCPLOHNCwXGOcLquOhi8CmCWvbcuO73XmMUPab+ug3A6/A/78Bwe0bcS2+tgHn4J5pyS2WbOck0F51Vq3LcjhLvZ67p1ABbaL2H67bg78BfjKi/jr3+T/ABV3ilLmNXTI2SpvxWBtt6/Z//D0z/FXaGbSBgylzlsEGp+5//xrd4/ae4d8DUUjlslfIYS3t06HZpvfQtvv0N7AHWqtjP2pW08QD/FLy//da38vo8PNlKHf5y37Dxdfe/oj4kVIgFq3koLReSR76W/bx//n9k8jonZxzWTANVwEniDsg87sOSd/z7//PvMp3jQiptGVWFX2caezzAXwfgtzYUvbr0iozs32c3Uge7varH+CNE6cvEYmzbPZ9hMaYDdjK4V2iecf6EcEbdUDVUARda2KzO/JtCuDbNQB/iTeL0EG1JSO1jbXS+nLxtPMDPw1fh5+EPrgSEKE/8Gry5A73ui87AmxwdatyMEBCPNOCSKUeRZ2P6Myb5MRvgCHmA9ywsMifU+AYXcB6Xa5GibUC5TSyerxyh0j6QgLVpdyhfArRTTLqQjwe4HOD9s92D4Ap54odXAPBWLAwB02igG5Kkc+piN4lvODIFGAZgT+EO4Si1s7fjSR7vcQETUkRm9O+MXyo9OYhfe4xt9STQ2pcZRLayCV90b4D3jR0DYAfyxJ+eywg2IL7NTMXna7S/RpQ63JhWEM8U41ZyQGjwsVS0QBrEKLu8xwZsbi4wLcCT+OGidPIOCe1PiSc9Qt+go+vYqB7cG+B9d8cAD+WJPz0Am2gxXgU9IneOqDpAAXOsOltVuMzpdakJXrdPCzXiNVUpCeOos5cxnpQT39G+XVLhs1osQVvJKPZyNq8HDwd4d7pNDuWJPxVX7MSzqUDU6gfadKiNlUFTzLeFHHDlzO4kpa7aiKhBPGKwOqxsBAmYkOIpipyXcQSPlRTf+Tii0U3EJGaZsDER2qoB3h2hu0qe+NNwUooYU8y5mILbJe6OuX+2FTKy7bieTDAemaQyQ0CPthljSWO+xmFDIYiESjM5xKd6Ik5lvLq5GrQ3aCMLvmCA9wowLuWJb9xF59hVVP6O0CrBi3ZjZSNOvRy+I6klNVRJYRBaEzdN+imiUXQ8iVF8fsp+W4JXw7WISW7fDh7lptWkCwZ4d7QTXyBPfJMYK7SijjFppGnlIVJBJBYj7eUwtiP1IBXGI1XCsjNpbjENVpSAJ2hq2LTywEly3hUYazt31J8w2+aiLx3g3fohXixPfOMYm6zCGs9LVo9MoW3MCJE7R5u/WsOIjrqBoHUO0bJE9vxBpbhsd3+Nb4/vtPCZ4oZYCitNeYuC/8UDvDvy0qvkiW/cgqNqRyzqSZa/s0mqNGjtKOoTm14zZpUauiQgVfqtQiZjq7Q27JNaSK5ExRcrGCXO1FJYh6jR6CFqK7bZdQZ4t8g0rSlPfP1RdBtqaa9diqtzJkQ9duSryi2brQXbxDwbRUpFMBHjRj8+Nt7GDKgvph9okW7LX47gu0SpGnnFQ1S1lYldOsC7hYteR574ZuKs7Ei1lBsfdz7IZoxzzCVmmVqaSySzQbBVAWDek+N4jh9E/4VqZrJjPwiv9BC1XcvOWgO8275CVyBPvAtTVlDJfZkaZGU7NpqBogAj/xEHkeAuJihWYCxGN6e8+9JtSegFXF1TrhhLGP1fak3pebgPz192/8gB4d/6WT7+GdYnpH7hH/DJzzFiYPn/vjW0SgNpTNuPIZoAEZv8tlGw4+RLxy+ZjnKa5NdFoC7UaW0aduoYse6+bXg1DLg6UfRYwmhGEjqPvF75U558SANrElK/+MdpXvmqBpaXOa/MTZaa1DOcSiLaw9j0NNNst3c+63c7EKTpkvKHzu6bPbP0RkuHAVcbRY8ijP46MIbQeeT1mhA+5PV/inyDdQipf8LTvMXbwvoDy7IruDNVZKTfV4CTSRUYdybUCnGU7KUTDxLgCknqUm5aAW6/1p6eMsOYsphLzsHrE0Y/P5bQedx1F/4yPHnMB3/IOoTU9+BL8PhtjuFKBpZXnYNJxTuv+2XqolKR2UQgHhS5novuxVySJhBNRF3SoKK1XZbbXjVwWNyOjlqWJjrWJIy+P5bQedyldNScP+HZ61xKSK3jyrz+NiHG1hcOLL/+P+PDF2gOkekKGiNWKgJ+8Z/x8Iv4DdQHzcpZyF4v19I27w9/yPGDFQvmEpKtqv/TLiWMfn4sofMm9eAH8Ao0zzh7h4sJqYtxZd5/D7hkYPneDzl5idlzNHcIB0jVlQ+8ULzw/nc5/ojzl2juE0apD7LRnJxe04dMz2iOCFNtGFpTuXA5AhcTRo8mdN4kz30nVjEC4YTZQy4gpC7GlTlrePKhGsKKgeXpCYeO0MAd/GH7yKQUlXPLOasOH3FnSphjHuDvEu4gB8g66oNbtr6eMbFIA4fIBJkgayoXriw2XEDQPJrQeROAlY6aeYOcMf+IVYTU3XFlZufMHinGywaW3YLpObVBAsbjF4QJMsVUSayjk4voPsHJOQfPWDhCgDnmDl6XIRerD24HsGtw86RMHOLvVSHrKBdeVE26gKB5NKHzaIwLOmrqBWJYZDLhASG16c0Tn+CdRhWDgWXnqRZUTnPIHuMJTfLVpkoYy5CzylHVTGZMTwkGAo2HBlkQplrJX6U+uF1wZz2uwS1SQ12IqWaPuO4baZaEFBdukksJmkcTOm+YJSvoqPFzxFA/YUhIvWxcmSdPWTWwbAKVp6rxTtPFUZfKIwpzm4IoMfaYQLWgmlG5FME2gdBgm+J7J+rtS/XBbaVLsR7bpPQnpMFlo2doWaVceHk9+MkyguZNCJ1He+kuHTWyQAzNM5YSUg/GlTk9ZunAsg1qELVOhUSAK0LABIJHLKbqaEbHZLL1VA3VgqoiOKXYiS+HRyaEKgsfIqX64HYWbLRXy/qWoylIV9gudL1OWBNgBgTNmxA6b4txDT4gi3Ri7xFSLxtXpmmYnzAcWDZgY8d503LFogz5sbonDgkKcxGsWsE1OI+rcQtlgBBCSOKD1mtqYpIU8cTvBmAT0yZe+zUzeY92fYjTtGipXLhuR0ePoHk0ofNWBX+lo8Z7pAZDk8mEw5L7dVyZZoE/pTewbI6SNbiAL5xeygW4xPRuLCGbhcO4RIeTMFYHEJkYyEO9HmJfXMDEj/LaH781wHHZEtqSQ/69UnGpzH7LKIAZEDSPJnTesJTUa+rwTepI9dLJEawYV+ZkRn9g+QirD8vF8Mq0jFQ29js6kCS3E1+jZIhgPNanHdHFqFvPJLHqFwQqbIA4jhDxcNsOCCQLDomaL/dr5lyJaJU6FxPFjO3JOh3kVMcROo8u+C+jo05GjMF3P3/FuDLn5x2M04xXULPwaS6hBYki+MrMdZJSgPHlcB7nCR5bJ9Kr5ACUn9jk5kivdd8tk95SOGrtqu9lr2IhK65ZtEl7ZKrp7DrqwZfRUSN1el7+7NJxZbywOC8neNKTch5vsTEMNsoCCqHBCqIPRjIPkm0BjvFODGtto99rCl+d3wmHkW0FPdpZtC7MMcVtGFQjJLX5bdQ2+x9ypdc313uj8xlsrfuLgWXz1cRhZvJYX0iNVBRcVcmCXZs6aEf3RQF2WI/TcCbKmGU3IOoDJGDdDub0+hYckt6PlGu2BcxmhbTdj/klhccLGJMcqRjMJP1jW2ETqLSWJ/29MAoORluJ+6LPffBZbi5gqi5h6catQpmOT7/OFf5UorRpLzCqcMltBLhwd1are3kztrSzXO0LUbXRQcdLh/RdSZ+swRm819REDrtqzC4es6Gw4JCKlSnjYVpo0xeq33PrADbFLL3RuCmObVmPN+24kfa+AojDuM4umKe2QwCf6EN906HwjujaitDs5o0s1y+k3lgbT2W2i7FJdnwbLXhJUBq/9liTctSmFC/0OqUinb0QddTWamtjbHRFuWJJ6NpqZ8vO3fZJ37Db+2GkaPYLGHs7XTTdiFQJ68SkVJFVmY6McR5UycflNCsccHFaV9FNbR4NttLxw4pQ7wJd066Z0ohVbzihaxHVExd/ay04oxUKWt+AsdiQ9OUyZ2krzN19IZIwafSTFgIBnMV73ADj7V/K8u1MaY2sJp2HWm0f41tqwajEvdHWOJs510MaAqN4aoSiPCXtN2KSi46dUxHdaMquar82O1x5jqhDGvqmoE9LfxcY3zqA7/x3HA67r9ZG4O6Cuxu12/+TP+eLP+I+HErqDDCDVmBDO4larujNe7x8om2rMug0MX0rL1+IWwdwfR+p1TNTyNmVJ85ljWzbWuGv8/C7HD/izjkHNZNYlhZcUOKVzKFUxsxxN/kax+8zPWPSFKw80rJr9Tizyj3o1gEsdwgWGoxPezDdZ1TSENE1dLdNvuKL+I84nxKesZgxXVA1VA1OcL49dFlpFV5yJMhzyCmNQ+a4BqusPJ2bB+xo8V9u3x48VVIEPS/mc3DvAbXyoYr6VgDfh5do5hhHOCXMqBZUPhWYbWZECwVJljLgMUWOCB4MUuMaxGNUQDVI50TQ+S3kFgIcu2qKkNSHVoM0SHsgoZxP2d5HH8B9woOk4x5bPkKtAHucZsdykjxuIpbUrSILgrT8G7G5oCW+K0990o7E3T6AdW4TilH5kDjds+H64kS0mz24grtwlzDHBJqI8YJQExotPvoC4JBq0lEjjQkyBZ8oH2LnRsQ4Hu1QsgDTJbO8fQDnllitkxuVskoiKbRF9VwzMDvxHAdwB7mD9yCplhHFEyUWHx3WtwCbSMMTCUCcEmSGlg4gTXkHpZXWQ7kpznK3EmCHiXInqndkQjunG5kxTKEeGye7jWz9cyMR2mGiFQ15ENRBTbCp+Gh86vAyASdgmJq2MC6hoADQ3GosP0QHbnMHjyBQvQqfhy/BUbeHd5WY/G/9LK/8Ka8Jd7UFeNWEZvzPb458Dn8DGLOe3/wGL/4xP+HXlRt+M1PE2iLhR8t+lfgxsuh7AfO2AOf+owWhSZRYQbd622hbpKWKuU+XuvNzP0OseRDa+mObgDHJUSc/pKx31QdKffQ5OIJpt8GWjlgTwMc/w5MPCR/yl1XC2a2Yut54SvOtMev55Of45BOat9aWG27p2ZVORRvnEk1hqWMVUmqa7S2YtvlIpspuF1pt0syuZS2NV14mUidCSfzQzg+KqvIYCMljIx2YK2AO34fX4GWdu5xcIAb8MzTw+j/lyWM+Dw/gjs4GD6ehNgA48kX/AI7XXM/XAN4WHr+9ntywqoCakCqmKP0rmQrJJEErG2Upg1JObr01lKQy4jskWalKYfJ/EDLMpjNSHFEUAde2fltaDgmrNaWQ9+AAb8I5vKjz3L1n1LriB/BXkG/wwR9y/oRX4LlioHA4LzP2inzRx/DWmutRweFjeP3tNeSGlaE1Fde0OS11yOpmbIp2u/jF1n2RRZviJM0yBT3IZl2HWImKjQOxIyeU325b/qWyU9Moj1o07tS0G7qJDoGHg5m8yeCxMoEH8GU45tnrNM84D2l297DQ9t1YP7jki/7RmutRweEA77/HWXOh3HCxkRgldDQkAjNTMl2Iloc1qN5JfJeeTlyTRzxURTdn1Ixv2uKjs12AbdEWlBtmVdk2k7FFwj07PCZ9XAwW3dG+8xKzNFr4EnwBZpy9Qzhh3jDXebBpYcpuo4fQ44u+fD1dweEnHzI7v0xuuOALRUV8rXpFyfSTQYkhd7IHm07jpyhlkCmI0ALYqPTpUxXS+z4jgDj1Pflvmz5ecuItpIBxyTHpSTGWd9g1ApfD/bvwUhL4nT1EzqgX7cxfCcNmb3mPL/qi9SwTHJ49oj5ZLjccbTG3pRmlYi6JCG0mQrAt1+i2UXTZ2dv9IlQpN5naMYtviaXlTrFpoMsl3bOAFEa8sqPj2WCMrx3Yjx99qFwO59Aw/wgx+HlqNz8oZvA3exRDvuhL1jMQHPaOJ0+XyA3fp1OfM3qObEVdhxjvynxNMXQV4+GJyvOEFqeQBaIbbO7i63rpxCltdZShPFxkjM2FPVkn3TG+Rp9pO3l2RzFegGfxGDHIAh8SteR0C4HopXzRF61nheDw6TFN05Ebvq8M3VKKpGjjO6r7nhudTEGMtYM92HTDaR1FDMXJ1eThsbKfywyoWwrzRSXkc51flG3vIid62h29bIcFbTGhfV+faaB+ohj7dPN0C2e2lC96+XouFByen9AsunLDJZ9z7NExiUc0OuoYW6UZkIyx2YUR2z6/TiRjyKMx5GbbjLHvHuf7YmtKghf34LJfx63Yg8vrvN2zC7lY0x0tvKezo4HmGYDU+Gab6dFL+KI761lDcNifcjLrrr9LWZJctG1FfU1uwhoQE22ObjdfkSzY63CbU5hzs21WeTddH2BaL11Gi7lVdlxP1nkxqhnKhVY6knS3EPgVGg1JpN5cP/hivujOelhXcPj8HC/LyI6MkteVjlolBdMmF3a3DbsuAYhL44dxzthWSN065xxUd55Lmf0wRbOYOqH09/o9WbO2VtFdaMb4qBgtFJoT1SqoN8wPXMoXLb3p1PUEhxfnnLzGzBI0Ku7FxrKsNJj/8bn/H8fPIVOd3rfrklUB/DOeO+nkghgSPzrlPxluCMtOnDL4Yml6dK1r3vsgMxgtPOrMFUZbEUbTdIzii5beq72G4PD0DKnwjmBULUVFmy8t+k7fZ3pKc0Q4UC6jpVRqS9Umv8bxw35flZVOU1X7qkjnhZlsMbk24qQ6Hz7QcuL6sDC0iHHki96Uh2UdvmgZnjIvExy2TeJdMDZNSbdZyAHe/Yd1xsQhHiKzjh7GxQ4yqMPaywPkjMamvqrYpmO7Knad+ZQC5msCuAPWUoxrxVhrGv7a+KLXFhyONdTMrZ7ke23qiO40ZJUyzgYyX5XyL0mV7NiUzEs9mjtbMN0dERqwyAJpigad0B3/zRV7s4PIfXSu6YV/MK7+OrYe/JvfGMn/PHJe2fyUdtnFrKRNpXV0Y2559aWPt/G4BlvjTMtXlVIWCnNyA3YQBDmYIodFz41PvXPSa6rq9lWZawZ4dP115HXV/M/tnFkkrBOdzg6aP4pID+MZnTJ1SuuB6iZlyiox4HT2y3YBtkUKWooacBQUDTpjwaDt5poBHl1/HXltwP887lKKXxNUEyPqpGTyA699UqY/lt9yGdlUKra0fFWS+36iylVWrAyd7Uw0CZM0z7xKTOduznLIjG2Hx8cDPLb+OvK6Bv7n1DYci4CxUuRxrjBc0bb4vD3rN5Zz36ntLb83eVJIB8LiIzCmn6SMPjlX+yNlTjvIGjs+QzHPf60Aj62/jrzG8j9vYMFtm1VoRWCJdmw7z9N0t+c8cxZpPeK4aTRicS25QhrVtUp7U578chk4q04Wx4YoQSjFryUlpcQ1AbxZ/XVMknIU//OGl7Q6z9Zpxi0+3yFhSkjUDpnCIUhLWVX23KQ+L9vKvFKI0ZWFQgkDLvBoylrHNVmaw10zwCPrr5tlodfnf94EWnQ0lFRWy8pW9LbkLsyUVDc2NSTHGDtnD1uMtchjbCeb1mpxFP0YbcClhzdLu6lfO8Bj6q+bdT2sz/+8SZCV7VIxtt0DUn9L7r4cLYWDSXnseEpOGFuty0qbOVlS7NNzs5FOGJUqQpl2Q64/yBpZf90sxbE+//PGdZ02HSipCbmD6NItmQ4Lk5XUrGpDMkhbMm2ZVheNYV+VbUWTcv99+2NyX1VoafSuC+AN6q9bFIMv5X/eagNWXZxEa9JjlMwNWb00akGUkSoepp1/yRuuqHGbUn3UdBSTxBU6SEVklzWRUkPndVvw2PrrpjvxOvzPmwHc0hpmq82npi7GRro8dXp0KXnUQmhZbRL7NEVp1uuZmO45vuzKsHrktS3GLWXODVjw+vXXLYx4Hf7njRPd0i3aoAGX6W29GnaV5YdyDj9TFkakje7GHYzDoObfddHtOSpoi2SmzJHrB3hM/XUDDEbxP2/oosszcRlehWXUvzHv4TpBVktHqwenFo8uLVmy4DKLa5d3RtLrmrM3aMFr1183E4sewf+85VWeg1c5ag276NZrM9IJVNcmLEvDNaV62aq+14IAOGFsBt973Ra8Xv11YzXwNfmft7Jg2oS+XOyoC8/cwzi66Dhmgk38kUmP1CUiYWOX1bpD2zWXt2FCp7uq8703APAa9dfNdscR/M/bZLIyouVxqJfeWvG9Je+JVckHQ9+CI9NWxz+blX/KYYvO5n2tAP/vrlZ7+8/h9y+9qeB/Hnt967e5mevX10rALDWK//FaAT5MXdBXdP0C/BAes792c40H+AiAp1e1oH8HgH94g/Lttx1gp63op1eyoM/Bvw5/G/7xFbqJPcCXnmBiwDPb/YKO4FX4OjyCb289db2/Noqicw4i7N6TVtoz8tNwDH+8x/i6Ae7lmaQVENzJFb3Di/BFeAwz+Is9SjeQySpPqbLFlNmyz47z5a/AF+AYFvDmHqibSXTEzoT4Gc3OALaqAP4KPFUJ6n+1x+rGAM6Zd78bgJ0a8QN4GU614vxwD9e1Amy6CcskNrczLx1JIp6HE5UZD/DBHrFr2oNlgG4Odv226BodoryjGJ9q2T/AR3vQrsOCS0ctXZi3ruLlhpFDJYl4HmYtjQCP9rhdn4suySLKDt6wLcC52h8xPlcjju1fn+yhuw4LZsAGUuo2b4Fx2UwQu77uqRHXGtg92aN3tQCbFexc0uk93vhTXbct6y7MulLycoUljx8ngDMBg1tvJjAazpEmOtxlzclvj1vQf1Tx7QlPDpGpqgtdSKz/d9/hdy1vTfFHSmC9dGDZbLiezz7Ac801HirGZsWjydfZyPvHXL/Y8Mjzg8BxTZiuwKz4Eb8sBE9zznszmjvFwHKPIWUnwhqfVRcd4Ck0K6ate48m1oOfrX3/yOtvAsJ8zsPAM89sjnddmuLuDPjX9Bu/L7x7xpMzFk6nWtyQfPg278Gn4Aekz2ZgOmU9eJ37R14vwE/BL8G3aibCiWMWWDQ0ZtkPMnlcGeAu/Ag+8ZyecU5BPuy2ILD+sQqyZhAKmn7XZd+jIMTN9eBL7x95xVLSX4On8EcNlXDqmBlqS13jG4LpmGbkF/0CnOi3H8ETOIXzmnmtb0a16Tzxj1sUvQCBiXZGDtmB3KAefPH94xcUa/6vwRn80GOFyjEXFpba4A1e8KQfFF+259tx5XS4egYn8fQsLGrqGrHbztr+uByTahWuL1NUGbDpsnrwBfePPwHHIf9X4RnM4Z2ABWdxUBlqQ2PwhuDxoS0vvqB1JzS0P4h2nA/QgTrsJFn+Y3AOjs9JFC07CGWX1oNX3T/yHOzgDjwPn1PM3g9Jk9lZrMEpxnlPmBbjyo2+KFXRU52TJM/2ALcY57RUzjObbjqxVw++4P6RAOf58pcVsw9Daje3htriYrpDOonre3CudSe6bfkTEgHBHuDiyu5MCsc7BHhYDx7ePxLjqigXZsw+ijMHFhuwBmtoTPtOxOrTvYJDnC75dnUbhfwu/ZW9AgYd+peL68HD+0emKquiXHhWjJg/UrkJYzuiaL3E9aI/ytrCvAd4GcYZMCkSQxfUg3v3j8c4e90j5ZTPdvmJJGHnOCI2nHS8081X013pHuBlV1gB2MX1YNmWLHqqGN/TWmG0y6clJWthxNUl48q38Bi8vtMKyzzpFdSDhxZ5WBA5ZLt8Jv3895DduBlgbPYAj8C4B8hO68FDkoh5lydC4FiWvBOVqjYdqjiLv92t8yPDjrDaiHdUD15qkSURSGmXJwOMSxWAXYwr3zaAufJ66l+94vv3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/wHuD9tQd4f+0B3l97gPfXHuD9tQd4f+0B3l97gG8LwP8G/AL8O/A5OCq0Ys2KIdv/qOIXG/4mvFAMF16gZD+2Xvu/B8as5+8bfllWyg0zaNO5bfXj6vfhhwD86/Aq3NfRS9t9WPnhfnvCIw/CT8GLcFTMnpntdF/z9V+PWc/vWoIH+FL3Znv57PitcdGP4R/C34avw5fgRVUInCwbsn1yyA8C8zm/BH8NXoXnVE6wVPjdeCI38kX/3+Ct9dbz1pTmHFRu+Hm4O9Ch3clr99negxfwj+ER/DR8EV6B5+DuQOnTgUw5rnkY+FbNU3gNXh0o/JYTuWOvyBf9FvzX663HH/HejO8LwAl8Hl5YLTd8q7sqA3wbjuExfAFegQdwfyDoSkWY8swzEf6o4Qyewefg+cHNbqMQruSL/u/WWc+E5g7vnnEXgDmcDeSGb/F4cBcCgT+GGRzDU3hZYburAt9TEtHgbM6JoxJ+6NMzzTcf6c2bycv2+KK/f+l6LBzw5IwfqZJhA3M472pWT/ajKxnjv4AFnMEpnBTPND6s2J7qHbPAqcMK74T2mZ4VGB9uJA465It+/eL1WKhYOD7xHOkr1ajK7d0C4+ke4Hy9qXZwpgLr+Znm/uNFw8xQOSy8H9IzjUrd9+BIfenYaylf9FsXr8fBAadnPIEDna8IBcwlxnuA0/Wv6GAWPd7dDIKjMdSWueAsBj4M7TOd06qBbwDwKr7oleuxMOEcTuEZTHWvDYUO7aHqAe0Bbq+HEFRzOz7WVoTDQkVds7A4sIIxfCQdCefFRoIOF/NFL1mPab/nvOakSL/Q1aFtNpUb/nFOVX6gzyg/1nISyDfUhsokIzaBR9Kxm80s5mK+6P56il1jXic7nhQxsxSm3OwBHl4fFdLqi64nDQZvqE2at7cWAp/IVvrN6/BFL1mPhYrGMBfOi4PyjuSGf6wBBh7p/FZTghCNWGgMzlBbrNJoPJX2mW5mwZfyRffXo7OFi5pZcS4qZUrlViptrXtw+GQoyhDPS+ANjcGBNRiLCQDPZPMHuiZfdFpPSTcQwwKYdRNqpkjm7AFeeT0pJzALgo7g8YYGrMHS0iocy+YTm2vyRUvvpXCIpQ5pe666TJrcygnScUf/p0NDs/iAI/nqDHC8TmQT8x3NF91l76oDdQGwu61Z6E0ABv7uO1dbf/37Zlv+Zw/Pbh8f1s4Avur6657/+YYBvur6657/+YYBvur6657/+YYBvur6657/+aYBvuL6657/+VMA8FXWX/f8zzcN8BXXX/f8zzcNMFdbf93zP38KLPiK6697/uebtuArrr/u+Z9vGmCusP6653/+1FjwVdZf9/zPN7oHX339dc//fNMu+irrr3v+50+Bi+Zq6697/uebA/jz8Pudf9ht/fWv517J/XUzAP8C/BAeX9WCDrUpZ3/dEMBxgPcfbtTVvsYV5Yn32u03B3Ac4P3b8I+vxNBKeeL9dRMAlwO83959qGO78sT769oB7g3w/vGVYFzKE++v6wV4OMD7F7tckFkmT7y/rhHgpQO8b+4Y46XyxPvrugBeNcB7BRiX8sT767oAvmCA9woAHsoT76+rBJjLBnh3txOvkifeX1dswZcO8G6N7sXyxPvr6i340gHe3TnqVfLE++uKAb50gHcXLnrX8sR7gNdPRqwzwLu7Y/FO5Yn3AK9jXCMGeHdgxDuVJ75VAI8ljP7PAb3/RfjcZfePHBB+79dpfpH1CanN30d+mT1h9GqAxxJGM5LQeeQ1+Tb+EQJrElLb38VHQ94TRq900aMIo8cSOo+8Dp8QfsB8zpqE1NO3OI9Zrj1h9EV78PqE0WMJnUdeU6E+Jjyk/hbrEFIfeWbvId8H9oTRFwdZaxJGvziW0Hn0gqYB/wyZ0PwRlxJST+BOw9m77Amj14ii1yGM/txYQudN0qDzGe4EqfA/5GJCagsHcPaEPWH0esekSwmjRxM6b5JEcZ4ww50ilvAOFxBSx4yLW+A/YU8YvfY5+ALC6NGEzhtmyZoFZoarwBLeZxUhtY4rc3bKnjB6TKJjFUHzJoTOozF2YBpsjcyxDgzhQ1YRUse8+J4wenwmaylB82hC5w0zoRXUNXaRBmSMQUqiWSWkLsaVqc/ZE0aPTFUuJWgeTei8SfLZQeMxNaZSIzbII4aE1Nmr13P2hNHjc9E9guYNCZ032YlNwESMLcZiLQHkE4aE1BFg0yAR4z1h9AiAGRA0jyZ03tyIxWMajMPWBIsxYJCnlITU5ShiHYdZ94TR4wCmSxg9jtB5KyPGYzymAYexWEMwAPIsAdYdV6aObmNPGD0aYLoEzaMJnTc0Ygs+YDw0GAtqxBjkuP38bMRWCHn73xNGjz75P73WenCEJnhwyVe3AEe8TtKdJcYhBl97wuhNAObK66lvD/9J9NS75v17wuitAN5fe4D31x7g/bUHeH/tAd5fe4D3AO+vPcD7aw/w/toDvL/2AO+vPcD7aw/w/toDvAd4f/24ABzZ8o+KLsSLS+Pv/TqTb3P4hKlQrTGh+fbIBT0Axqznnb+L/V2mb3HkN5Mb/nEHeK7d4IcDld6lmDW/iH9E+AH1MdOw/Jlu2T1xNmY98sv4wHnD7D3uNHu54WUuOsBTbQuvBsPT/UfzNxGYzwkP8c+Yz3C+r/i6DcyRL/rZ+utRwWH5PmfvcvYEt9jLDS/bg0/B64DWKrQM8AL8FPwS9beQCe6EMKNZYJol37jBMy35otdaz0Bw2H/C2Smc7+WGB0HWDELBmOByA3r5QONo4V+DpzR/hFS4U8wMW1PXNB4TOqYz9urxRV++ntWCw/U59Ty9ebdWbrgfRS9AYKKN63ZokZVygr8GZ/gfIhZXIXPsAlNjPOLBby5c1eOLvmQ9lwkOy5x6QV1j5TYqpS05JtUgUHUp5toHGsVfn4NX4RnMCe+AxTpwmApTYxqMxwfCeJGjpXzRF61nbcHhUBPqWze9svwcHJ+S6NPscKrEjug78Dx8Lj3T8D4YxGIdxmJcwhi34fzZUr7olevZCw5vkOhoClq5zBPZAnygD/Tl9EzDh6kl3VhsHYcDEb+hCtJSvuiV69kLDm+WycrOTArHmB5/VYyP6jOVjwgGawk2zQOaTcc1L+aLXrKeveDwZqlKrw8U9Y1p66uK8dEzdYwBeUQAY7DbyYNezBfdWQ97weEtAKYQg2xJIkuveAT3dYeLGH+ShrWNwZgN0b2YL7qznr3g8JYAo5bQBziPjx7BPZ0d9RCQp4UZbnFdzBddor4XHN4KYMrB2qHFRIzzcLAHQZ5the5ovui94PCWAPefaYnxIdzRwdHCbuR4B+tbiy96Lzi8E4D7z7S0mEPd+eqO3cT53Z0Y8SV80XvB4Z0ADJi/f7X113f+7p7/+UYBvur6657/+YYBvur6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+aYBvuL6657/+VMA8FXWX/f8z58OgK+y/rrnf75RgLna+uue//lTA/CV1V/3/M837aKvvv6653++UQvmauuve/7nTwfAV1N/3fM/fzr24Cuuv+75nz8FFnxl9dc9//MOr/8/glixwRuUfM4AAAAASUVORK5CYII="}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};function Hv(){let e=new Uint8Array(55296),t=0;for(let r=0;r<24;r++)for(let s=0;s<24;s++)for(let o=0;o<24;o++){let a=new Ce(o/23,s/23,r/23),l=a.r*.24+a.g*.66+a.b*.1;a.lerp(new Ce(l,l,l),.106);let c=.005*(1-l),h=[a.r*(.955+.085*l)+c*.43,a.g+c,a.b*(1.044-.102*l)+c*1.46];for(let d of h)e[t++]=Math.round(255*Xt.clamp(d,0,1));e[t++]=255}let n=new Kr(e,24,24,24);return n.magFilter=n.minFilter=bt,n.needsUpdate=!0,n}function ap(i,e,t,n){let s=i.extensions.has("EXT_color_buffer_float")?kt:Ln,o=new Nt(1,1,{type:s,depthTexture:new dr(1,1,$n)}),a=new Nt(1,1,{type:s}),l=new Lt,c=new k,h=new k,d=new _e,u={stock:{value:Hv()},wet:n.uniforms.rain,clockTime:n.uniforms.time,camWorld:{value:t.matrixWorld},clip:{value:new Re},invProj:{value:t.projectionMatrixInverse},origin:{value:t.position},toneMappingExposure:{value:1},film:{value:o.texture},zbuf:{value:o.depthTexture},tap:{value:new _e},custom:{value:new k(0,0,1)},sun:{value:h},focus:{value:0},quality:{value:1}},p=new dt({uniforms:u,toneMapped:!1,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
   #include <tonemapping_pars_fragment>
   uniform highp sampler3D stock;
   uniform mat4 camWorld,clip,invProj;
   uniform vec3 origin;
   uniform float wet,clockTime;
   uniform sampler2D film,zbuf;
   uniform vec2 tap;
   uniform float quality,focus;
   uniform vec3 sun,custom;
   varying vec2 st;
   float depth(vec2 p){return 7./(1.-texture2D(zbuf,p).x*(1.-7./155000.));}
   float filmLuma(vec3 c){return dot(c,vec3(.213,.715,.072));}
   vec2 glassDrop(vec2 p, float layer){
     vec2 uv=p*vec2(25.,15.)*layer;
     vec2 index=floor(uv);
     float seed=fract(sin(dot(index,vec2(73.85,152.2))+layer)*5478.38);
     float age=fract(clockTime*(.078+seed*.14)+seed*13.);
     vec2 q=fract(uv)-vec2(.3+.39*seed,.78-.54*age*age);
     q.y*=.76;
     float mask=smoothstep(.78,.86,seed)*smoothstep(.03,.23,age)*(1.-smoothstep(.63,1.,age));
     return q*(1.-smoothstep(.053,.094,length(q)))*mask;
   }
   // Trace the horizontal puddle plane against the perspective depth buffer.
   // Keep the underlying planar view where the ray exits the frame or misses.
   vec3 puddle(vec2 uv,float d,vec3 original,float jitter){
      if(quality<1.5||d>4350.||uv.y>.64||origin.z<0.)return original;
      vec4 eye=invProj*vec4(uv*2.-1.,1.,1.);
      vec3 dir=mat3(camWorld)*(eye.xyz/max(-eye.z,1.e-6));
      vec3 p=origin+dir*d;
      if(abs(p.z+2.5)>3.1)return original;
      vec3 ray=normalize(dir*vec3(1.,1.,-1.));
      float stepSize=6.+jitter*4.;
      for(int i=0;i<22;i++){
        if(i==14&&quality<2.5)break;
        vec4 samplePos=clip*vec4(p+ray*stepSize,1.);
        vec2 at=samplePos.xy/samplePos.w*.5+.5;
        if(any(lessThan(at,vec2(.002)))||any(greaterThan(at,vec2(.998))))break;
        float gap=samplePos.w-depth(at);
        if(gap>0.&&gap<max(5.,stepSize*.21)){
          float edge=smoothstep(.01,.12,min(min(at.x,at.y),min(1.-at.x,1.-at.y)));
          float w=(.08+.19*wet)*edge*pow(1.-ray.z,2.);
          return mix(original,texture2D(film,at).rgb,w);
        }
        stepSize*=quality>2.5?1.32:1.56;
      }
      return original;
   }
   void main(){
     vec2 center=st;
     if(wet>.1&&quality>.5)center-=.115*(glassDrop(st,1.)+glassDrop(st,1.81));
     float z=depth(center);
     vec3 mainColor=texture2D(film,center).rgb;
     float channel=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     vec2 v=vec2(cos(channel*6.283),sin(channel*6.283));
     mat2 spiral=mat2(-.7374,.6755,-.6755,-.7374);
     vec3 outColor=puddle(center,z,mainColor,channel);
     float focal=custom.x>0.?custom.x:focus>0.?depth(vec2(.5,.56)):420.;
     float coc=clamp(abs(focal-z)/max(z,1.)-.16,0.,1.);
     float blur=(custom.x>0.?custom.y:focus>0.?8.:.0)*coc;
     float ao=0.,samples=0.,weight=1.;
     vec3 glow=vec3(0.);
     int count=custom.x>0.?18:quality<.5?5:focus>.5?18:quality>2.5?14:quality>1.5?9:7;
     float range=clamp(z*.066,4.,52.);
     for(int i=0;i<18;i++){
       if(i>=count)break;
       float t=(float(i)+.5)/float(count);
       v=spiral*v;
       vec2 off=tap*v;
       vec2 q=center+off*(1.+t*clamp(.55*range/(z*tap.y),2.,46.));
       float dz=z-depth(q);
       // Paired depth comparisons suppress self shading on sloped ground.
       float dz2=z-depth(2.*center-q);
       float bias=max(.12,range*.028);
       ao+=smoothstep(bias,bias*3.,dz+dz2)*(1.-smoothstep(.24*range,range*1.8,max(abs(dz),abs(dz2))));
       if(blur>.1){vec2 uv=center+off*(.55+blur*sqrt(t))*max(1.,.0009/tap.y);
       vec3 rgb=texture2D(film,uv).rgb;
       float w=(focus>.5||custom.x>0.)?smoothstep(.65,.95,depth(uv)/z):.16;
       outColor+=rgb*w;weight+=w;}
       vec3 light=texture2D(film,center+off*(t*t*max(12.,.024/tap.y)+1.)).rgb;
       // Only bright warm light, or pixels close to the solar disc.
       float warm=smoothstep(1.18,1.86,light.r)*smoothstep(.09,.49,light.r-light.b);
       glow+=clamp(light-.88,0.,3.)*max(warm,sun.z*(1.-smoothstep(.012,.042,distance(center,sun.xy))))*(1.-t);
       samples++;
     }
     outColor/=weight;
     outColor*=1.-.69*ao/samples;
     outColor+=.32*glow/samples;
     if(sun.z>0.){
        vec2 dist=sun.xy-st;
        float flare=0.;
        for(int i=0;i<9;i++){
          vec2 pos=st+dist*((float(i)+channel)/9.);
          flare+=smoothstep(.99985,1.,texture2D(zbuf,pos).x);
        }
        outColor+=sun.z*vec3(1.,.48,.165)*flare*.023*exp(-length(dist*vec2(1.43,1.))*4.6);
     }
     vec2 corners=st*2.-1.;
     outColor*=1.-.142*dot(corners,corners);
     outColor=ACESFilmicToneMapping(max(vec3(0.),outColor*custom.z*.85));
     vec3 graded=texture(stock,clamp(outColor,0.,1.)*(23./24.)+.5/24.).rgb;
     outColor=mix(outColor,graded,.83-.44*wet);
     gl_FragColor=sRGBTransferOETF(vec4(outColor,1.));
     gl_FragColor.rgb+=(fract(channel+floor(clockTime*24.)*.617)-.5)*.016;
   }`}),g=new jl(i,new Nt(1,1,{depthBuffer:!1}));g.setPixelRatio(1);let v=new gs(p),m=new Ql(1,1);g.addPass(v),g.addPass(m),i.info.autoReset=!1;let f="",M=(S,y,E,C=0,R=0,b=1)=>{u.custom.value.set(C,R,b),i.info.reset(),i.getDrawingBufferSize(d),o.setSize(d.x,d.y),u.tap.value.set(1/d.x,1/d.y),u.focus.value=+y,u.quality.value=S;let x=n.uniforms;if(h.set(1,.406,.083).multiplyScalar(8e4).add(t.position).project(t),h.set(h.x*.5+.5,h.y*.5+.5,h.z<1&&!E&&!y?(1-x.night.value)*(1-x.rain.value):0),x.mirrorTex.value=null,x.mirrorOn.value=0,S>0&&!y&&!E&&t.position.z<850){let P=[0,.28,.385,.5][S];a.setSize(Math.floor(d.x*P),Math.floor(d.y*P)),l.copy(t),l.position.z*=-1,t.getWorldDirection(c),c.z*=-1,l.up.set(0,0,-1),l.lookAt(c.add(l.position)),l.updateMatrixWorld(),x.reflectionVP.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),i.setRenderTarget(a),i.render(e,l),x.mirrorTex.value=a.texture,x.mirrorOn.value=1,i.shadowMap.autoUpdate=!1}i.setRenderTarget(o),i.render(e,t),i.shadowMap.autoUpdate=!0,i.setRenderTarget(null),u.clip.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),m.enabled=S>0&&m.areaTexture.image.complete&&m.searchTexture.image.complete;let L=d.x+"x"+d.y;L!==f&&(f=L,g.setSize(d.x,d.y)),g.render(0)};return M.ready=Promise.all([m.areaTexture.image.decode(),m.searchTexture.image.decode()]),M}var{sin:xs,cos:$l,PI:lp}=Math;function Wv(i){let e=[],t=[],n=new Ce;function r(c,h){e.push(...c),t.push(h.r,h.g,h.b)}function s(c,h,d,u){r(c,u),r(h,u),r(d,u)}let o=48333;function a(){return o=1664525*o+1013904223>>>0,o/4294967296}for(let c=0;c<(i?21:14);c++){let h=2.39996*c,d=c/(i?20:13),u=160-456*d,p=257+115*xs(lp*d)+a()*55,g=(f,M=0,S=0)=>{let y=p*f,E=u*f+(520-160*d)*f*(1-f);return[y*$l(h)-M*xs(h),y*xs(h)+M*$l(h),E+S]},v=i?26:6,m=new Ce(c%4===0?5141547:c%4===1?1857334:c%4===2?4355131:3366947);d>.93&&m.setHex(8152108);for(let f=0;f<v;f++){let M=f/v,S=(f+1)/v,y=4*(1-M)+1;i&&(n.setHex(8292669),s(g(M,-y),g(M,y),g(S,y),n),s(g(M,-y),g(S,y),g(S,-y),n));for(let E of[-1,1]){let C=R=>E*(6+58*Math.pow(Math.max(0,xs(lp*R)),.6));if(n.copy(m).multiplyScalar(.53+a()*.72),!i)s(g(M),g(S),g(S,C(S),-39),n),s(g(M),g(S,C(S),-39),g(M,C(M),-39),n);else{let R=C(M)*(.7+.33*a()),b=g(M+.13,R,-48-27*d-a()*27),x=g(M+.065,R*.72,-17),_=g(S+.042,R*.68,-19);s(g(M),g(S+.008),x,n),s(g(S+.008),_,x,n),s(x,_,b,n)}}}}let l=new je;return l.setAttribute("position",new ze(e,3)),l.setAttribute("color",new ze(t,3)),l.computeVertexNormals(),l}function cp(i,e){let t=new Sn({roughness:.86,side:ot,vertexColors:!0});t.onBeforeCompile=M=>{Object.assign(M.uniforms,e),M.vertexShader=`uniform float time,rain;
`+M.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float wind=time*1.74+instanceMatrix[3].x*.002+dot(position.xy,vec2(.009,.007));
     float amp=smoothstep(44.,398.,length(position.xy));
     transformed+=vec3(17.,9.,12.)*amp*(.64+rain*1.28)*(sin(wind)+.34*sin(2.62*wind));
   `)};let n=[!1,!0].map(M=>{let S=new fn(Wv(M),t,M?82:360);return S.frustumCulled=!1,S.count=0,S.castShadow=M,i.add(S),S}),r=new Re;function s(M,S,y){for(let E of n)E.count=0;for(let[E,C,R,b,x,_,L]of M){if(E!==2)continue;let P=Math.hypot(C-S[3],R-S[4]);if(P>13900)continue;let w=P<[2400,4150,5700,7900][y],F=n[+w];F.count>=F.instanceMatrix.count||(r.makeRotationZ(L*.57),r.scale(new k().setScalar(.9+_*14e-5)),r.setPosition(C+$l(L*.69)*_*.083,-R-xs(L*.69)*_*.083,_-14),F.setMatrixAt(F.count++,r))}for(let E of n)E.instanceMatrix.needsUpdate=!0}let o=new je,a=[],l=6142;function c(){return l=1664525*l+1013904223>>>0,l/4294967296}for(let M=0;M<8500;M++){let S=c(),y=c(),E=c();a.push(S,y,E,S,y,E+2)}o.setAttribute("position",new ze(a,3));let h=new Ks(o,new dt({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`uniform float time;varying float alpha; varying float glint;
    void main(){
       vec3 seed=fract(position);
       float end=step(1.5,position.z);
       float speed=1.1+seed.x*.37;
       float height=fract(seed.z-speed*time*.79);
       vec2 p=mod(seed.xy*3400.+vec2(187.,47.)*time-cameraPosition.xy+1700.,3400.)-1700.;
       vec3 w=vec3(p+cameraPosition.xy,6.+height*1130.)+end*vec3(-4.,-1.,29.);
       float dist=distance(cameraPosition,w);
       glint=pow(max(0.,dot(normalize(w-cameraPosition),normalize(vec3(1.,.406,.24)))),8.);
       glint+=.7*exp(-abs(w.y-39985.)*.007)*(1.-smoothstep(200.,560.,w.z));
       alpha=smoothstep(25.,200.,dist)*(1.-smoothstep(800.,1700.,dist))*(1.-end)*(.09+.46*seed.y);
       if(cameraPosition.z<0.||w.z>1135.)alpha=0.;
       // Shelter under the row of market awnings.
       if(w.y<40045.&&w.y>39800.&&abs(w.x-650.)<4650.&&w.z<240.)alpha=0.;
       gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
    }`,fragmentShader:"varying float alpha;varying float glint;void main(){gl_FragColor=vec4(mix(vec3(.46,.63,.76),vec3(1.45,1.11,.77),glint),alpha*(.66+glint*.63));}"}));h.frustumCulled=!1,h.renderOrder=3,i.add(h);let d=new je,u=[];for(let M=0;M<1200;M++)u.push(c(),c(),c());d.setAttribute("position",new ze(u,3));let p=new js(d,new dt({uniforms:e,transparent:!0,depthWrite:!1,blending:qi,vertexShader:`uniform float time; varying float alpha;
    void main(){
      float t=fract(position.z*43.+time*2.8);
      vec2 tile=mod(position.xy*1440.-cameraPosition.xy+720.,1440.)-720.;
      vec3 w=vec3(tile+cameraPosition.xy+t*vec2(cos(position.z*33.),sin(position.z*33.))*7.,1.+28.*t*(1.-t));
      vec4 vp=viewMatrix*vec4(w,1.);
      alpha=(1.-t)*.49*(1.-smoothstep(420.,730.,length(tile)))*step(0.,cameraPosition.z);
      if(w.y>39800.&&w.y<40052.)alpha=0.;
      gl_Position=projectionMatrix*vp;gl_PointSize=clamp(684./max(1.,-vp.z),1.,6.);
    }`,fragmentShader:"varying float alpha;void main(){gl_FragColor=vec4(.61,.71,.77,alpha*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));}"}));p.frustumCulled=!1,i.add(p);let g=new on(2090,65,27200,26,1,!0).translate(0,13600,0),v=new Ke(g,new dt({uniforms:e,side:Ft,transparent:!0,depthWrite:!1,blending:qi,vertexShader:`varying float x;varying float edge;void main(){
      vec4 view=modelViewMatrix*vec4(position,1.);
      x=uv.y;edge=abs(dot(normalize(view.xyz),normalize(normalMatrix*normal)));
      gl_Position=projectionMatrix*view;
    }`,fragmentShader:`uniform float night,rain;varying float x;varying float edge;
      void main(){
       float power=(.21+night+rain*.43)*pow(1.-x,2.4)*smoothstep(.0,.72,edge);
       gl_FragColor=vec4(1.,.82,.48,power*.34);
      }`}));v.position.set(15900,45300,3660),i.add(v);let m=new co(16767893,0,2310,.37,.62,2);i.add(m,m.target);function f(M,S,y){n.forEach(P=>P.visible=!y),v.visible=!y,h.visible=!y&&e.rain.value>.1,p.visible=h.visible&&S>0,o.setDrawRange(0,[4800,11300,15400,17e3][S]);let E=2.27+e.time.value*.419;v.rotation.order="ZXY",v.rotation.z=E,v.rotation.x=-.093;let C=M[97]>=0,R=C?M[12]:M[19],b=C?M[13]:M[20],x=C?M[8]:M[93],_=$l(x),L=-xs(x);m.position.set(R+(C?217:72)*_,-b+(C?217:72)*L,C?69:96),m.target.position.set(R+940*_,-b+940*L,-46),m.intensity=M[10]&&!y?C?254e4:145e4:0}return{plant:s,update:f}}function hp(i){let e=new je,t=new yt(new Float32Array(9*10*9),3);t.setUsage(_o),e.setAttribute("position",t);let n=new Ke(e,new bn({color:3680563,side:ot}));return n.frustumCulled=!1,i.add(n),(r,s)=>{if(!(n.visible=s))return;let o=0;for(let a=0;a<9;a++){let g=function(v,m,f){t.setXYZ(o++,c+v*Math.cos(l)+m*Math.sin(l),h+m*Math.cos(l)-v*Math.sin(l),d+f+m*u)},l=.092*r+.23*a,c=4940+Math.sin(l)*2260+a*220,h=44070+Math.cos(l)*1920-a*53,d=1190+Math.sin(a*13.1+r*.37)*305+a*22,u=-.16+.14*Math.sin(r*.92+a),p=.19+.53*Math.sin(9.2*r+4.6*a)*Math.max(0,Math.sin(r*2.24+a));for(let v of[-1,1])g(25,0,1),g(-25,v*7,1),g(0,0,-6),g(11,0,0),g(-14,0,0),g(9,v*34,p*37),g(-14,0,0),g(-6,v*31,p*34),g(9,v*34,p*37),g(-6,v*31,p*34),g(9,v*34,p*37),g(-19,v*69,p*61-13),g(8,0,0),g(14,v*5,1),g(27,0,2)}t.needsUpdate=!0}}function Xv(){let i=5643;function e(){return i=Math.imul(1664525,i)+1013904223>>>0,(i>>>8)/16777216}let t=256,n=new Uint8Array(t*t*4);for(let s=0;s<n.length;s+=4)n[s]=e()*256,n[s+1]=e()*256,n[s+2]=e()*256,n[s+3]=255;let r=new Vi(n,t,t,ln);return r.wrapT=r.wrapS=xi,r.magFilter=bt,r.minFilter=qn,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Hh=`
uniform sampler2D field;
uniform float time,night,rain;
float noise2(vec2 p){return texture2D(field,(p+.5)/256.).r;}
float mist(vec2 p){
 return .54*noise2(p)+.27*noise2(p*2.12)+.13*noise2(p*4.31)+.06*noise2(p*9.2);
}
vec3 lightDir(){return normalize(vec3(1.,.406,.083+night*.21));}
`;function up(i){let e=hp(i),t={rain:{value:0},axle:{value:new _e},reflectionVP:{value:new Re},mirrorTex:{value:null},mirrorOn:{value:0},field:{value:Xv()},night:{value:0},time:{value:0},foot:{value:new k},wheel:{value:new k},low:{value:0}},n=cp(i,t);for(let M of["sunset"]){let S=document.getElementById(M),y=new _t(S);y.wrapS=y.wrapT=xi,y.anisotropy=4,S.complete?y.needsUpdate=!0:S.addEventListener("load",()=>y.needsUpdate=!0,{once:!0}),t[M+"Scan"]={value:y}}let r=new Ke(new Wt(125e3,36,24),new dt({side:Ft,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Hh+`
   uniform sampler2D sunsetScan;
   varying vec3 ray;
   void main(){
    vec3 v=normalize(ray);
    float h=max(v.z,0.),r=length(v-lightDir());
    vec3 horizon=vec3(1.,.49,.212);
    vec3 day=mix(horizon,vec3(.68,.22,.18),smoothstep(.01,.24,h));
    day=mix(day,vec3(.076,.153,.285),smoothstep(.12,.55,h));
    vec3 sky=mix(day,vec3(.035,.092,.161)*exp(-4.*h)+vec3(.005,.011,.034),night);
    vec2 p=v.xy/(h+.055)*vec2(1.45,3.6)+time*vec2(.008,-.004);
    float n=mist(p),bank=smoothstep(.45,.66,n)*smoothstep(.02,.11,h);
    vec3 tint=mix(vec3(.97,.55,.37),vec3(.21,.153,.244),smoothstep(.46,.78,n));
    tint=mix(tint,vec3(.018,.038,.084),night);
    sky=mix(sky,tint,bank*.4);
    vec2 sphere=vec2(.602+(atan(v.y,v.x)-.386)/6.283185,.5+asin(v.z)*.31831);
    vec3 photo=pow(texture2D(sunsetScan,sphere).rgb,vec3(2.2));
    vec3 gold=mix(vec3(1.78,.84,.41),vec3(.51,.65,.88),smoothstep(.02,.56,h));
    sky=mix(sky,photo*gold,(1.-night)*.92);
    float stars=step(.997,texture2D(field,floor(v.xy/(.15+h)*180.)/256.).g);
    sky+=stars*night*.6*smoothstep(.1,.36,h);
    vec3 beam=mix(vec3(1.,.61,.22),vec3(.19,.36,.63),night);
    sky+=beam*(.41*exp(-5.*r)+1.98*exp(-25.*r))*(1.-.5*bank);
    vec2 drift=vec2(time*.011,0.);
    float gust=mist(p*.53+drift);
    vec3 storm=mix(vec3(.041,.071,.113),vec3(.33,.48,.55),smoothstep(.32,.79,gust));
    storm*=vec3(.77,.88,1.)*mix(1.45,.46,smoothstep(.02,.29,h));
    storm+=vec3(.43,.27,.18)*exp(-5.*r);
    sky=mix(sky,storm*mix(vec3(.76,.83,.83),photo*2.6,.47)+vec3(.035,.04,.052),rain);
    // Layers of distant coastal rock in the sea haze.
    for(int i=0;i<2;i++){
       float f=float(i);
       float peaks=mist(v.xy*vec2(9.,6.)+f*31.);
       float crags=mist(v.xy*vec2(49.,24.)+f*13.);
       float ridge=(.013+peaks*.068+crags*.019-f*.029)*smoothstep(-.08,.73,v.y);
       vec3 land=mix(vec3(.35,.258,.242),vec3(.009,.024,.064),night);
       sky=mix(sky,land,(.38+.32*f)*(1.-smoothstep(ridge-.0015,ridge+.0015,v.z))*smoothstep(-.01,.024,ridge));
    }
    float radius=mix(.011,.016,night);
    sky=mix(sky,mix(vec3(8.,6.,3.6),vec3(.79,.92,1.),night),(1.-rain)*(1.-smoothstep(radius,radius+.002,r)));
    gl_FragColor=vec4(sky,1.);
    #include <colorspace_fragment>
   }`}));i.add(r);let s=new Ke(new an(26e4,26e4),new dt({uniforms:t,vertexShader:`varying vec3 wp;
    void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Hh+`
    uniform sampler2D sunsetScan; varying vec3 wp;
    void main(){
       vec3 v=normalize(wp-cameraPosition);
       float t=time*(.27+.25*rain);
       vec2 p=wp.xy*.0035;
       float chop=mist(vec2(p.x*1.7+t,p.y*.68-t))-.5;
       float ripples=mist(vec2(2.4*p.y+t+chop,6.*p.x-t))-.5;
       float cap=mist(p*vec2(8.,21.)+t*vec2(-2.,.44))-.5;
       float cap2=mist(p*vec2(23.,32.)+t*.75)-.5;
       vec3 n=normalize(vec3(chop*.15+ripples*.18+cap2*.084,ripples*.34+cap*.19+cap2*.12,1.));
       vec3 reflected=reflect(v,n);
       float rim=pow(1.-clamp(-v.z,0.,1.),5.);
       float shine=pow(max(0.,dot(lightDir(),reflected)),260.);
       vec3 c=mix(vec3(.008,.17,.186),vec3(.082,.392,.377),.5+.84*chop+.5*ripples);
       vec2 skyUV=vec2(.602+(atan(reflected.y,reflected.x)-.386)/6.283185,.5+asin(clamp(reflected.z,0.,1.))*.31831);
       vec3 horizon=pow(texture2D(sunsetScan,skyUV).rgb,vec3(2.2))*vec3(1.06,.92,.84);
       float fresnel=.022+.978*pow(1.-clamp(dot(-v,n),0.,1.),5.);
       c=mix(c*.28,horizon*(1.-rain*.38),.27+.69*fresnel);
       c=mix(c,c*vec3(.06,.185,.34),night);
       c+=mix(vec3(2.4,1.25,.52),vec3(.22,.47,.89),night)*shine;
       float surf=1.-smoothstep(65.,280.,abs(wp.y-42000.-chop*320.-80.*sin(time*1.5+wp.x*.01)));
       float swell=sin(.026*wp.y+wp.x*.004+time*1.7+chop*2.);
       c+=vec3(.18,.22,.25)*smoothstep(.72,1.,swell+.42*ripples)*(.17+rain*.51)*(1.-night*.76);
       c+=vec3(.48,.52,.45)*surf*smoothstep(-.18,.28,cap+cap2+ripples)*(1.-night*.76);
       gl_FragColor=vec4(mix(c,mix(vec3(1.,.55,.36),vec3(.034,.085,.165),night),.7*smoothstep(17000.,70000.,distance(wp,cameraPosition))),1.);
       #include <colorspace_fragment>
    }`}));s.position.set(0,50600,-144),i.add(s);function o(M,S,y){let E=new Sn({...mn(M,y),roughness:.94,metalness:M==="iron"?.68:0});return E.customProgramCacheKey=()=>M,E.onBeforeCompile=C=>{Object.assign(C.uniforms,t),ql(C),C.vertexShader=`varying vec3 groundPos;varying float lamp;varying float surfaceType;
`+C.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    groundPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
    vec3 an=abs(normalize(mat3(instanceMatrix)*normal));
    vec2 plane=an.z>.66?groundPos.xy:vec2(an.y>an.x?groundPos.x:groundPos.y,groundPos.z);
    surfaceType=${{road:"1.",stone:"2.",lime:"4.",paint:"5.",iron:"6."}[M]||"0."};
    vMapUv=plane/${S.toFixed(2)};
    vNormalMapUv=vMapUv;vRoughnessMapUv=vMapUv;vMetalnessMapUv=vMapUv;vAoMapUv=vMapUv;
    lamp=distance(instanceColor,vec3(1.,.73791,.26225))<.003?1.:
      distance(instanceColor,vec3(.76815,.45641,.17465))<.004?.36:0.;
  `),C.fragmentShader=Hh+`
varying vec3 groundPos; varying float lamp;varying float surfaceType;uniform vec3 foot,wheel;uniform vec2 axle; uniform float low,mirrorOn;uniform mat4 reflectionVP;uniform sampler2D mirrorTex,sunsetScan;
`+C.fragmentShader.replace("#include <color_fragment>",`
     vec3 paintBase=vColor.rgb;
     float tint=dot(paintBase,vec3(.22,.7,.08));
     paintBase=mix(paintBase,vec3(tint),.33);
     vec3 stoneSample=diffuseColor.rgb;
     float luma=dot(stoneSample,vec3(.3,.5,.2));
     float coat=clamp(.4+luma*2.8,.34,1.8);
     vec2 grainUV=groundPos.xy*.00019;
     float poolNoise=mist(grainUV*12.3);
     float pools=smoothstep(.49,.63,poolNoise+rain*.095);
     if(surfaceType<1.5){
        diffuseColor.rgb=stoneSample*vec3(.51,.54,.58)*mix(.93,.5,pools);
     }else if(surfaceType<2.5){
        diffuseColor.rgb=stoneSample*vec3(.79,.85,.86);
     }else{
        vec2 wallUV=vec2(groundPos.x+groundPos.y,groundPos.z);
        float stain=mist(wallUV*vec2(.041,.017));
        float fungus=(1.-smoothstep(5.,78.,groundPos.z+stain*44.-24.))*smoothstep(.31,.63,stain);
        vec3 body=paintBase*coat;
        if(surfaceType>4.5&&surfaceType<5.5){
           float chips=smoothstep(.53,.62,texture2D(roughnessMap,vRoughnessMapUv).g)*smoothstep(.38,.65,stain);
           body=mix(paintBase*(.66+.34*coat),stoneSample*.7, chips*.8);
        }
        if(surfaceType>5.5)body=paintBase*.68+stoneSample*vec3(.39,.21,.1);
        body*=.91+.24*(stain-.5);
        diffuseColor.rgb=mix(body,vec3(.06,.076,.032)*coat,fungus*.85);
        diffuseColor.rgb+=.048*vec3(.86,.81,.66)*smoothstep(.64,.78,stain);
     }
     diffuseColor.rgb*=1.-rain*.28;
     if(lamp>.2)diffuseColor.rgb=paintBase;
  `).replace("#include <roughnessmap_fragment>",`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor,.39,.96);
     if(surfaceType<1.5)roughnessFactor=mix(.78,.26,pools);
     else roughnessFactor*=1.-rain*.34;
  `).replace("#include <opaque_fragment>",`
     if(cameraPosition.z<0.&&groundPos.z<15.)discard;
     vec3 worldNormal=inverseTransformDirection(normal,viewMatrix);
     vec3 toEye=normalize(cameraPosition-groundPos);
     vec2 uv=groundPos.xy+groundPos.z*vec2(.63,-.54);
     float grit=texture2D(field,uv*.0019).g;
     vec3 grain=texture2D(field,uv*.000034).rgb;
     outgoingLight*=.88+.14*grit+.09*grain;
     float asphaltWear=1.;
     float finish=floor(surfaceType+.5);
     float glass=1.-smoothstep(.005,.02,length(vColor.rgb-vec3(.0194,.0648,.0999)));
     vec3 skyRay=reflect(-toEye,worldNormal);
     vec3 skyTint=mix(vec3(.52,.31,.17),vec3(.09,.2,.34),smoothstep(.0,.68,skyRay.z));
     outgoingLight=mix(outgoingLight,skyTint,(1.-night*.84)*(.09+.3*max(skyRay.z,0.))*glass);
     outgoingLight+=lamp*vec3(3.5,1.69,.44)*(.36+night*1.1);
     float rim=pow(max(0.,1.-max(0.,dot(worldNormal,toEye))),3.);
     // Pools of sodium light from the awnings, bollards and tea carts.
     if(groundPos.y>38600.&&groundPos.y<42400.&&groundPos.z<730.){
        float x=groundPos.x;
        vec2 delta=vec2(mod(x+170.,340.)-170.,groundPos.y-39990.);
        float pool=exp(-dot(delta,delta)*.000017)*(1.-smoothstep(200.,620.,groundPos.z))*(1.-smoothstep(3500.,4800.,abs(x-950.)));
        vec2 walk=vec2(mod(x+670.,1340.)-670.,groundPos.y-41875.);
        pool+=.93*exp(-dot(walk,walk)*.000016);
        outgoingLight+=vec3(.74,.24,.047)*pool*(.08+night*.34+rain*.11);
     }
     if(glass>.5){
       float blinds=smoothstep(.03,.09,fract(groundPos.z*.083));
       float indoors=step(.46,fract(sin(floor(groundPos.x/240.)*48.36)*1874.));
       outgoingLight+=vec3(1.,.46,.12)*indoors*(.18+.48*blinds)*night;
     }
     if(finish==4.&&abs(worldNormal.z)<.2){
       float stains=mist(groundPos.xy*.046+groundPos.z*.003);
       outgoingLight*=1.-.46*smoothstep(.49,.86,stains);
     }
     outgoingLight+=mix(vec3(.064,.032,.01),vec3(.08,.13,.24),night)*rim*max(0.,dot(worldNormal,lightDir()));
     if(worldNormal.z>.83&&groundPos.z<2.&&groundPos.z> -20.){
        float dist=length(cameraPosition-groundPos);
        vec3 reflected=reflect(-toEye,worldNormal);
        float streak=texture2D(field,uv*vec2(.00024,.000077)).b;
        float wet=pools*(.55+.36*rain);
        vec2 rings=vec2(0.);
        if(rain>.1){
            vec2 cell=uv/37.;
            vec2 random=texture2D(field,(floor(cell)+.5)/256.).gb;
            vec2 shift=fract(cell)-.5-(random-.5)*.54;
            float drop=fract(random.y*59.+time*1.88);
            float ridge=length(shift)-drop*.44;
            float energy=exp(-abs(ridge)*43.)*(1.-drop);
            rings=shift*energy;
            wet=mix(wet,.95,.67);
            outgoingLight+=energy*.18;
        }
        float horizon=pow(max(0.,1.-toEye.z),2.);
        float sparkle=pow(max(0.,dot(lightDir(),reflected)),18.);
        vec3 ref=mix(vec3(.66,.33,.22),vec3(.027,.087,.187),night);
        ref+=mix(vec3(1.45,.74,.19),vec3(.08,.14,.24),night)*sparkle;
        if(mirrorOn>.5){
           vec4 proj=reflectionVP*vec4(groundPos.xy,0.,1.);
           vec2 at=proj.xy/proj.w*.5+.5;
           vec2 offset=(grain.rg-.5)*vec2(.008,.019)+(grit-.5)*vec2(.004,.008);
           vec3 reflectedTown=texture2D(mirrorTex,at+offset+rings*.13).rgb;
           ref=reflectedTown*.93+ref*.062;
        }
        outgoingLight*=1.-wet*.27;
        outgoingLight=mix(outgoingLight,ref,(.074+.78*wet)*horizon*min(1.,asphaltWear));
        outgoingLight*=.93+.14*grit;
        
        outgoingLight+=vec3(.07,.041,.016)*wet*(grit-.28);
     }
     if(worldNormal.z>.7){
        vec3 base=groundPos-foot;
        vec3 offset=groundPos-wheel;
        float contact=exp(-dot(base.xy,base.xy)*.00062)*exp(-abs(base.z)*.065);
        float along=dot(offset.xy,axle);
        float side=dot(offset.xy,vec2(-axle.y,axle.x));
        float tyre=(.6*exp(-.00022*along*along-.00082*side*side)+.89*exp(-.003*pow(abs(abs(along)-66.),2.)-.006*side*side))*exp(-abs(offset.z)*.085);
        outgoingLight*=1.-.72*max(contact,tyre);
     }
     outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.30,.58,.12))),.115);
     #include <opaque_fragment>
  `)},E}let a=[o("lime",360,.32),o("road",507,.32),o("stone",342,.54),o("paint",258,.48),o("iron",240,.3)],l=a[0],c=new fn(new an(1,1),new dt({uniforms:t,transparent:!0,blending:qi,depthWrite:!1,vertexShader:`varying vec2 st;varying float strength;void main(){
   vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   v.xy+=position.xy*instanceMatrix[0][0];v.z+=8.;
   st=uv-.5;strength=smoothstep(0.,120.,-v.z);
   gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform float night;varying vec2 st;varying float strength;
   void main(){float r=length(st);float a=(exp(-r*10.)*.47+exp(-r*38.))*strength;
    gl_FragColor=vec4(1.,.54,.185,a*(.56+night*.92));}`}),256);c.count=0,c.frustumCulled=!1,i.add(c);let h=new Re;function d(M,S){c.count=0;for(let y=0;y<17*S&&c.count<256;y+=17){if(M[y+1]!==16768908)continue;let E=M[y+5]>20?192:110;h.makeScale(E,E,E),h.setPosition(M[y+2],-M[y+3],M[y+4]),c.setMatrixAt(c.count++,h)}c.instanceMatrix.needsUpdate=!0}let u=new ao(16774633,15118497,1.75);u.position.set(0,0,1),i.add(u);let p=new is(16752711,118e3,860,2);i.add(p);let g=new is(16766096,44e4,1500,2);g.position.set(15900,44150,281),i.add(g);let v=new ho(16769177,2.16);v.castShadow=!0,v.shadow.mapSize.set(1536,1536),Object.assign(v.shadow.camera,{left:-1830,right:1830,top:1830,bottom:-1830,near:5,far:8400}),v.shadow.normalBias=.7,v.shadow.bias=-85e-6,i.add(v,v.target);let m=new Ce(2506080);i.fog=new Ws(16367e3,47e-6);function f(M,S,y,E=0,C=1e3){let R=M[79]&&M[92]<0,b=M[92]<0&&M[24]>=8&&(M[24]<15||M[78]===2),x=Math.cos((C-720)*Math.PI/720),_=1-Xt.smoothstep(x,-.21,.14),L=R||E===2||b?1:_,P=L>.68,w=!R&&E===1;t.rain.value=+w,t.axle.value.set(Math.cos(M[93]),-Math.sin(M[93])),e(M[14],!R&&!P),t.time.value=M[14],t.night.value=Math.max(L,w?.61:0),n.update(M,y,R),i.environmentIntensity=R?.085:Xt.lerp(w?.29:.49,.11,L),i.fog.density=w?89e-6:P?56e-6:43e-6,t.foot.value.set(M[12],-M[13],M[11]),t.wheel.value.set(M[19],-M[20],R?-999:0),s.visible=r.visible=!R,r.position.copy(S.position);let F=Math.round(M[3]/12)*12,I=-Math.round(M[4]/12)*12,U=M[25]===5||M[25]===8?660:y===0?1170:1720,A=v.shadow.camera;A.right!==U&&(Object.assign(A,{left:-U,right:U,bottom:-U,top:U}),A.updateProjectionMatrix()),v.target.position.set(F,I,0),v.position.set(F+3330,I+1352,585+2100*Math.max(0,x-.32)),v.color.setHex(P?12046335:w?13691647:16764560),v.intensity=R?0:Xt.lerp(w?.72:5.4,.94,L),i.fog.color.setHex(w?8689821:14792857).lerp(m,L),u.color.setHex(P?10470632:w?11852778:12703984),u.groundColor.setHex(P?7889536:w?10063252:16430479),u.intensity=R?1.63:P?1.21:w?1.3:1.19,g.intensity=R?433e3:0;let z=M[24]===9?[-16150,44580]:M[24]===10||M[24]===11?[16750,43840]:[655,40105];p.position.set(z[0],z[1],211),p.intensity=R?0:P?241e3:w?193e3:68e3}return{material:l,surfaces:a,lamps:d,update:f,sun:v,uniforms:t,plant:n.plant}}function dp(i){let e=2166136261;for(let t of i.subarray(0,212))e=Math.imul(e^t,16777619);return e>>>0}function fp(i,e){let t=new Uint8Array(216),n=new DataView(t.buffer);return t.set(i),t.set([78,83,48,49],80),e.forEach((r,s)=>n.setUint32(84+s*4,r,!0)),n.setUint32(212,dp(t),!0),t}function pp(i){let e=new DataView(i.buffer,i.byteOffset,i.byteLength);return Array.from({length:32},(t,n)=>e.getUint32(84+n*4,!0))}function mp(i){if(i.length===80)return!0;if(i.length!==216)return!1;let e=new DataView(i.buffer,i.byteOffset,i.length);return e.getUint32(80)===1314074673&&e.getUint32(212,!0)===dp(i)}var gn=i=>document.getElementById(i);function gp(i,e,t){let n=new Uint8Array(i.memory.buffer),r=new Uint8Array(i.memory.buffer,i.tapeData(),i.tapeSize()),s=new TextDecoder,o=U=>{let A=i.message(U);return s.decode(n.subarray(A,n.indexOf(0,A)))},a=gn("saves"),l=gn("slots"),c=gn("saveNote"),h=gn("writeSlot"),d=gn("readSlot"),u=gn("pickFile"),p=0,g=[],v="",m=null,f,M=0,S=(U,A)=>"last-signal.v1."+(U+1)+"."+A;function y(U){if(!U||!mp(U)||(r.set(U.subarray(0,80)),i.inspect(0)<0))return null;let z=new DataView(U.buffer,U.byteOffset,U.byteLength),V=z.getUint32(8,!0),Y=new Date(z.getUint32(12,!0)*1e3),J=o(100+i.inspect(1)),ce=i.inspect(2),j=o(140);return{bytes:U,revision:V,title:j,where:J,clues:ce,ride:i.inspect(3),date:Y.toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}}function E(U){try{return!U||U.length>320?null:y(Uint8Array.from(atob(U),A=>A.charCodeAt(0)))}catch{return null}}function C(U){try{let A=[0,1].map(J=>localStorage.getItem(S(U,J))),z=A.map(E),V=(z[1]?.revision||0)>(z[0]?.revision||0)?1:0,Y=A.some((J,ce)=>J!==null&&!z[ce]);return{raw:A,active:V,damaged:Y,best:z[V]}}catch{return{blocked:!0}}}function R(U){return U.where+"  \xB7  "+U.clues+(U.clues===1?" clue":" clues")+(U.ride?"  \xB7  On bike":"")}function b(U=""){g=[0,1,2].map(C),l.replaceChildren(),g.forEach((z,V)=>{let Y=document.createElement("button"),J=z.best;Y.setAttribute("aria-pressed",String(V===p)),Y.innerHTML="<b>0"+(V+1)+"</b><span><strong></strong><span></span></span><time></time>",Y.querySelector("strong").textContent=J?J.title:z.blocked?"Storage unavailable":z.damaged?"Unreadable save":"Empty slot",Y.querySelector("span span").textContent=J?R(J):z.blocked?"Use a backup file below":z.damaged?"Both copies unavailable":"Ready to record",Y.querySelector("time").textContent=J?(z.damaged?"Recovered \xB7 ":"")+J.date:"",Y.onclick=()=>x(V),l.append(Y)});let A=g[p];h.disabled=!!A.blocked,d.disabled=!A.best&&!m,h.textContent=v==="write"?"S   Confirm overwrite":"S   Save game",d.textContent=m?"L   Load backup":v==="read"?"L   Confirm load":"L   Load game",c.textContent=U||(A.blocked?"Browser storage unavailable. Download a backup to keep playing later.":A.damaged&&A.best?"A damaged copy was skipped. The last good save is available.":"Choose a slot with 1\u20133. Loading replaces your current progress.")}function x(U){p=U,v="",m=null,M++,b()}function _(U){let A=gn("saveToast");A.textContent=U,A.hidden=!1,clearTimeout(f),f=setTimeout(()=>A.hidden=!0,3100)}function L(){a.hidden=!0,t(),M++,v="",m=null,gn("hud").inert=!1}function P(){if(!a.hidden){L();return}if(!(e[16]||e[25])){if(e[40]||e[41]){_("Wait until you land to save or load.");return}t(),gn("hud").inert=!0,gn("saveToast").hidden=!0,a.hidden=!1,x(p)}}function w(U){return U>4294967295||!i.record(U,Math.floor(Date.now()/1e3))?null:fp(r,new Uint32Array(i.memory.buffer,i.wallet(),32))}function F(){let U=C(p);if(U.blocked){b();return}if((U.best||U.damaged)&&(v!=="write"||JSON.stringify(g[p].raw)!==JSON.stringify(U.raw))){m=null,v="write",b("Replace slot "+(p+1)+"? Press S again to confirm.");return}v="",m=null;let A=w((U.best?.revision||0)+1);if(!A){b("Could not save here. Move to open ground and try again.");return}let z=S(p,U.best?1-U.active:0),V=btoa(String.fromCharCode(...A));try{if(localStorage.setItem(z,V),localStorage.getItem(z)!==V||!E(V))throw Error();b("Saved in slot "+(p+1)+". Press K to return to Neeram.")}catch{b("Write failed. Download a backup to keep this progress.")}}function I(){if(!m){let z=C(p);if(!z.best){v="",b("No valid save in this slot.");return}if(v!=="read"||JSON.stringify(g[p].raw)!==JSON.stringify(z.raw)){v="read",b("Load slot "+(p+1)+"? Unsaved progress will be lost. Press L to confirm.");return}}let U=m||g[p].best;if(r.set(U.bytes.subarray(0,80)),!i.restore()){x(p),c.textContent="Cannot read this save.";return}U.bytes.length>80&&new Uint32Array(i.memory.buffer,i.wallet(),32).set(pp(U.bytes)),i.order(0,0);let A=m?"backup":"slot "+(p+1);L(),_("Loaded "+A+" \xB7 "+U.title)}function T(){v="",m=null;let U=w(1);if(!U){b("Move to open ground and try again.");return}let A=document.createElement("a");A.href=URL.createObjectURL(new Blob([U],{type:"application/octet-stream"})),A.download="Last-Signal-"+new Date().toISOString().slice(0,19).replace(/:/g,"-")+".tls",A.click(),setTimeout(()=>URL.revokeObjectURL(A.href),15e3),b("Backup requested. Check Downloads for your .tls file.")}return u.onchange=async()=>{let U=u.files[0];if(u.value="",!U)return;let A=++M;v="",m=null;let z=null;try{(U.size===80||U.size===216)&&(z=y(new Uint8Array(await U.arrayBuffer())))}catch{}if(!(A!==M||a.hidden)){if(!z){b("Invalid backup. Your game is unchanged.");return}m=z,b(z.title+" \xB7 "+R(z)+" \xB7 Press L to replace your current game.")}},gn("saveButton").onclick=P,gn("exitSave").onclick=L,h.onclick=F,d.onclick=I,gn("exportSave").onclick=T,gn("importSave").onclick=()=>{x(p),u.click()},addEventListener("keydown",U=>{U.metaKey||U.ctrlKey||U.altKey||a.hidden&&U.code!=="KeyK"||(U.stopImmediatePropagation(),!(U.code==="Tab"||U.code==="Enter"||U.code==="Space")&&(U.preventDefault(),!U.repeat&&(U.code==="KeyK"||U.code==="Escape"?P():/^Digit[123]$/.test(U.code)?x(+U.code.slice(-1)-1):U.code==="KeyS"?F():U.code==="KeyL"&&I())))},!0),()=>!a.hidden}function xp(i){let e=i.createGain(),t=i.createGain(),n=i.createGain();e.gain.value=t.gain.value=0,e.connect(n),t.connect(n),n.connect(i.destination);let r=1439;function s(){return r=Math.imul(r,1664525)+1013904223>>>0,r/2147483648-1}let o=i.createBuffer(2,24e3*14,24e3);for(let f=0;f<2;f++){let M=o.getChannelData(f),S=0,y=0;for(let E=0;E<M.length;E++){let C=E*2*Math.PI/M.length,R=Math.pow(.5+.5*Math.sin(C*2+.22*f+.61*Math.cos(C)),2),b=s();S+=.024*(b-S),y+=(.12+.19*R)*(b-y),M[E]=(.48+R)*(.68*S+.095*y)*Math.min(1,E/80,(M.length-E)/80)}}let a=i.createBufferSource();a.buffer=o,a.loop=!0,a.connect(e),a.start();let l=i.createGain(),c=i.createBiquadFilter();l.gain.value=0,c.type="highpass",c.frequency.value=1850,a.connect(c),c.connect(l),l.connect(n);let h=i.createOscillator();h.setPeriodicWave(i.createPeriodicWave(new Float32Array(10),Float32Array.from([0,.5,.9,.64,.29,.11,.32,.13,.22,.12])));let d=i.createBiquadFilter();d.frequency.value=310,h.connect(d),d.connect(t),h.start(),window.addEventListener("streetSound",({detail:f})=>{let M=f==="alarm",S=i.currentTime,y=i.createOscillator(),E=i.createGain();if(y.connect(E),E.connect(n),["hit","swing","horn","bump"].includes(f)){let C=f==="horn",R=f==="swing",b=C?382:f==="bump"?98:157;if(y.type=C?"triangle":"sine",y.frequency.setValueAtTime(b,S),y.frequency.exponentialRampToValueAtTime(C?378:41,S+.11),!C){let x=i.createBufferSource(),_=i.createGain();_.gain.value=R?5:1.5,x.buffer=o,x.playbackRate.value=R?1.75:.67,x.connect(_),_.connect(E),x.start(S,.55,.5)}E.gain.setValueAtTime(1e-4,S),E.gain.linearRampToValueAtTime(R?.044:C?.1:.23,S+.014),C&&E.gain.setValueAtTime(.1,S+.24),E.gain.exponentialRampToValueAtTime(1e-4,S+(C?.32:.19)),y.start(S),y.stop(S+.36);return}if(M){y.frequency.setValueAtTime(476,S);for(let C=1;C<=6;C++)y.frequency.linearRampToValueAtTime(C%2?840:476,S+.3*C);E.gain.setValueAtTime(.001,S),E.gain.linearRampToValueAtTime(.045,S+.3),E.gain.exponentialRampToValueAtTime(1e-4,S+1.94)}else{let C=f==="patrol"?.12:f==="rapid"?.21:.29,R=i.createBufferSource();R.buffer=o,R.playbackRate.value=3.7;let b=i.createGain();b.gain.value=4.5,R.connect(b),b.connect(E),R.start(S,1,.5),y.frequency.setValueAtTime(182,S),y.frequency.exponentialRampToValueAtTime(38,S+.115),E.gain.setValueAtTime(C,S),E.gain.exponentialRampToValueAtTime(1e-4,S+.31)}y.start(S),y.stop(S+(M?2:.36))});let u=i.createOscillator(),p=i.createGain(),g=i.createBiquadFilter();u.type="sawtooth",g.frequency.value=870,g.Q.value=.55,p.gain.value=0,u.connect(g),g.connect(p),p.connect(n),u.start();let v=()=>n.gain.setTargetAtTime(document.hidden||m?0:1,i.currentTime,.04),m=!1;return document.addEventListener("visibilitychange",v),{mute(f){m=f,v()},mix(f){let M=i.currentTime,S=Math.min(1,f[7]/1440),y=Math.exp(-Math.abs(f[13]+42e3)*26e-5);l.gain.setTargetAtTime(f[96]?.81:0,M,.32),e.gain.setTargetAtTime(f[79]?.006:(f[25]?.11:.28)*y,M,.48);let E=f[97]>=0,C=Math.min(3,Math.floor(f[7]/575)),R=f[100],b=f[7]/Math.max(1,f[102]),x=Math.min(5,Math.floor(b*6)),_=.19+Math.min(.8,(b*6-x)*.36+Math.min(.44,x*.22));p.gain.setTargetAtTime(R&&!f[25]?.009+_*.025:0,M,.065),u.frequency.setTargetAtTime([1,205,364,265,195,155,310,340,122,168][R]*_,M,.045),g.frequency.setTargetAtTime(420+_*[0,580,1260,890,470,410,810,960,275,320][R],M,.085),h.frequency.setTargetAtTime(R?[0,69,111,93,63,52,84,99,38,47][R]*_+13:E?29+f[7]/(1+C*.58)*.062:22+S*41+2*Math.sin(M*9),M,.13),t.gain.setTargetAtTime(f[10]&&!f[25]?.038+S*.056:0,M,.13)}}}var Fe=i=>document.getElementById(i);function vp(i,e){let t=new TextDecoder,n=new Uint8Array(i.memory.buffer),r=w=>{let F=i.message(w);return t.decode(n.subarray(F,n.indexOf(0,F)))},s=Fe("speaker"),o=Fe("line"),a=Fe("panelTitle"),l=Fe("actionsRow"),c=Fe("readback"),h=Fe("receiver"),d=Fe("target"),u=new k,p="",g=0,v,m,f,M=!1;function S(){window.AudioContext&&(v||(v=new AudioContext,f=xp(v),f.mute(M)),v.state==="suspended"&&v.resume().catch(()=>{}))}window.addEventListener("keydown",S,!0),window.addEventListener("pointerdown",S,!0),Fe("soundSwitch").onclick=()=>{M=!M,f?.mute(M),M&&m&&m.stop(),Fe("soundSwitch").setAttribute("aria-pressed",String(M)),Fe("soundSwitch").setAttribute("aria-label",M?"Turn sound on":"Mute sound")};function y(){if(M||!v)return;let w=i.soundCount();if(!w){m&&m.stop();return}let F=new Int16Array(i.memory.buffer,i.audioData(),w),I=v.createBuffer(1,w,24e3),T=I.getChannelData(0);for(let U=0;U<w;U++)T[U]=F[U]/32768;m&&m.stop(),m=v.createBufferSource(),m.buffer=I,m.connect(v.destination),m.start()}for(let w=0;w<11;w++){let F=document.createElement("em");F.textContent=88+w*2,F.style.left=w*10+"%",Fe("ruler").append(F)}let E=(w,F)=>"<span><b>"+w+"</b>"+F+"</span>",C=Fe("responses"),R=Fe("notebook"),b=Fe("talkPrompt");Fe("boardKey").onclick=()=>e(536870912),Fe("journal").onclick=()=>e(268435456),b.onclick=()=>e(134217728);for(let w of[R,C,l])w.onclick=F=>{let I=F.target.closest("button");I&&e(Number(I.dataset.bit))};let x=(w,F,I)=>'<button data-bit="'+w+'"><b>'+F+"</b>"+I+"</button>";function _(w){let F="";for(let I=0;I<5;I++){let T=50+5*I,U=[I<4?r(41+I):"",r(45+I),r(50+I)].filter(Boolean);F+='<button data-bit="'+(32768<<I)+'"><b>'+(I+1)+"</b><span><strong>"+r(60+I)+"</strong> &nbsp; "+r(80+I)+" \xB7 "+r(70+I)+"<br>"+(U.join(" ")||"No clues yet.")+"</span><em>"+(w[48]===I?"Tracking":w[T+3]?"Revisit":w[T+4]?"New lead":"Ask")+"</em></button>"}R.innerHTML="<small>Meera Radio Works &nbsp; / &nbsp; Field notes</small><h2>People of Neeram</h2>"+(r(40)?"<p>Arun &nbsp; / &nbsp; "+r(40)+"</p>":"")+F+"<nav>Choose a name to track \xB7 M then Enter to travel nearby"+x(16384,"C","Clear")+x(268435456,"J","Close")+"</nav>"}function L(w){let I=[w[24]<6?"Dead Frequency":w[24]<12?"The Missing Hour":"The Last Signal","Letters Never Sent","The Empty Ward"].map((T,U)=>{let A=w[75]===U,z=r(18+U),V=U===0||w[88+U],Y=A?"Tracking":V?"Track":z.startsWith("Complete")?"Done":w[24]<6||w[24]===6&&U===2?"Locked":"Closed";return"<button "+(V?"":"disabled ")+'class="'+(A?"active":"")+'" data-bit="'+(32768<<U)+'"><b>'+(U+1)+"</b><span><strong>"+T+"</strong><br>"+z+"</span><em>"+Y+"</em></button>"});R.innerHTML="<small>Neeram &nbsp; / &nbsp; "+r(13)+"</small><h2>Mission log</h2>"+I.join("")+"<nav>"+(w[24]<8?"Finish side missions before starting the recorder.":"The lost hour has begun. Side missions are closed.")+x(536870912,"B","Close")+"</nav>"}function P(w,F){f?.mix(w);let[I,T,U,A,z,V,Y,J,ce,j,Z,ee,H,O,K,Q]=w.subarray(24,40),ie=w[48],ue=ie>=0,pe=50+ie*5;ue&&(U=w[pe],A=w[pe+1],z=0,Q=0),b.hidden=!!T||w[44]<0,Fe("hud").classList.toggle("indoors",!!w[79]),b.hidden||(b.style.bottom=V||w[6]===6?"21%":"12%",b.dataset.person!=w[44]&&(b.dataset.person=w[44],b.innerHTML="<b>T</b> Talk to "+r(60+w[44])));let G=U-w[12],it=A-w[13],Ue=Math.hypot(G,it)/100,Ge=[I,T,Y,Q,w[45],w[46],w[47],ie,...w.subarray(75,82),w[84],w[85]].join();if(O!==g&&(g=O,y()),p!==Ge){p=Ge,Fe("hud").classList.toggle("busy",!!T),h.hidden=!T,h.classList.toggle("instrument",[2,3,9,10].includes(T)),h.classList.toggle("finale",T===4&&I===17),Fe("boardKey").setAttribute("aria-label",I===17?"Revisit switch  \xB7  B":"Missions  \xB7  B"),document.querySelector("header h1").textContent=r(12),Fe("objective").textContent=r(Q?18:0),Fe("tip").textContent=Q?"B to revisit the switch \xB7 N to restart":r(1),Fe("missionLabel").textContent=r(13),Fe("recorder").hidden=T!==9,Fe("dial").hidden=T!==2&&T!==10,Fe("pattern").hidden=T!==3,c.hidden=![2,3,9,10].includes(T),a.hidden=T===1||T===8,o.hidden=[2,3,9,10].includes(T),Fe("panel").hidden=T===6||T===7,R.hidden=T!==6&&T!==7,C.hidden=T!==5||!!w[46],h.classList.toggle("reading",T===6||T===7),h.classList.toggle("talking",T===5||T===8),C.classList.toggle("selector",T===8&&!!w[87]),Fe("journal").hidden=!!T,ue&&(Fe("objective").textContent="Find "+r(60+ie),Fe("tip").textContent=r(70+ie)+" \xB7 M then "+(w[pe+2]+1)+" to select stop",Fe("missionLabel").textContent="FIELD NOTES  /  J TO CHANGE");let Ze=E("Q","Back");if(T===7)L(w);else if(T===8){s.textContent=r(14),o.textContent=r(15);let be=r(16);C.hidden=!be&&!w[87],w[87]?C.innerHTML=Array.from({length:6},(B,D)=>x(32768<<D,D+1,"")).join(""):be&&(C.innerHTML=x(32768,1,be)+x(65536,2,r(17))),l.innerHTML=(w[86]?"":x(33554432,"Q","Back"))+(C.hidden?x(16777216,"F","Continue"):'<span id="sceneHint"></span>')}else T===9?(s.textContent=r(13)+"   /   Splice "+(I-7)+" of 3",a.textContent=w[85]?"Hold through three knocks":w[84]?"You drifted off. Try again.":"Keep the tape moving",l.innerHTML=Ze+E("Space","Hold to wind")):T===6?_(w):T===5?(a.hidden=!0,s.textContent=r(6)+"  /  "+r(10),o.textContent=r(7),w[46]?l.innerHTML='<span class="clue">'+(w[47]?"Earlier":"Noted")+" &nbsp; / &nbsp; "+r(11)+"</span>"+x(16777216,"F","Continue"):(C.innerHTML=x(32768,1,r(8))+x(65536,2,r(9)),l.innerHTML=x(33554432,"Q","Leave")+"<span>Choose Meera\u2019s reply</span>")):T===1?(s.textContent=r(3),o.textContent=r(4),l.innerHTML=Ze+E("F",Y===4?"Bridge contact":Y===31?"Tune":Y===39?"Keep reel":"Continue")):T===2||T===10?(s.textContent=T===10?r(13)+"  /  Recording":I===0?"Meera Radio Works  /  Receiver":"Lighthouse  /  Receiver",a.textContent="Find the carrier",l.innerHTML=Ze+E("A / D","Turn dial")+E("F","Lock signal"),Fe("notch").style.left=(ce-88)*5+"%"):T===3?(s.textContent="Ice shed  /  Return signal",a.textContent="Answer the knock",l.innerHTML=Ze+E("1","Short")+E("2","Long")+E("F","Tap or hold")):T===4&&(I===17?(s.textContent="The Last Signal   /   "+(w[78]===1?"Ending A":"Ending B"),a.textContent=r(18),o.textContent=w[78]===1?"The hours return. Arun is gone. At three, the town remembers.":"Arun lives. The lost hours are gone. Tonight, the town will remember.",l.innerHTML=E("N","New game")+E("B","Revisit switch")+E("F","Explore Neeram")):(s.textContent="Mission 01  /  Complete",a.textContent="Dead Frequency",o.textContent="The reel is in your handwriting. Take it to Dr. Nila or press B in town to help Ravi first.",l.innerHTML=E("F","Continue to The Missing Hour")))}if(T===8&&Fe("sceneHint")&&(Fe("sceneHint").textContent=H?w[87]?"Try the bed with the violin case.":"Wrong command. Try again.":w[87]?"Choose bed 1\u20136":"Choose 1 or 2"),T===9){Fe("track").firstElementChild.style.width=w[82]*100+"%";for(let Ze of Fe("recorder").querySelectorAll("i"))Ze.style.transform="rotate("+w[82]*800+"deg)";Fe("winding").innerHTML="<span>"+(w[85]?Math.floor(3*w[82])+" / 3 knocks":Math.round(100*w[82])+"% wound")+"</span><span>"+Math.ceil(w[83])+" s awake</span>",c.textContent=w[85]?"Keep holding Space through all three knocks.":"Hold Space to fill the stripe. Then tune the dial."}if(T===2||T===10){Fe("frequency").textContent=J.toFixed(1)+" MHz",Fe("needle").style.left=(J-88)*5+"%";for(let Ze of Fe("dialrow").querySelectorAll("u"))Ze.style.transform="rotate("+(J-98)*13+"deg)";c.textContent=j?"Signal clear. Press F to lock.":H?"Only static. Align the needle with the three marks.":"Move the red needle to the three marks."}if(T===10&&(c.textContent=Math.ceil(w[83])+" s awake \xB7 "+c.textContent),T===3&&(Array.from(Fe("rhythm").children).forEach((Ze,be)=>Ze.classList.toggle("matched",be<Z)),Fe("held").firstElementChild.style.width=Math.min(100,ee/.7*100)+"%",c.textContent=w[42]?ee>=.35?"Long \u2022 release F":"Short \u2022 release or keep holding":H?"Try again. One short, two long.":"Tap F once, then hold past the line twice."),T)return;let Me=Math.atan2(it,G)-w[9];Fe("bearing").style.transform="rotate("+Me+"rad)",Fe("bearing").hidden=!!Q,Fe("range").textContent=Q?"FREE ROAM":(ue?r(80+ie):w[79]?"Relay room":r(5))+" \xB7 "+Math.round(Ue)+" m",u.set(U,-A,ue?211:z+w[88]).project(F),d.hidden=!!Q||(ue?w[44]===ie:!!V)||u.z>1||u.z<0||Math.abs(u.x)>.92||Math.abs(u.y)>.82||u.x>.53&&u.y>.24,Fe("tracker").classList.toggle("onscreen",!d.hidden),d.hidden||(d.style.left=(u.x+1)*50+"%",d.style.top=(1-u.y)*50+"%",d.firstElementChild.textContent=Math.round(Ue)+" m"),V&&(Fe("prompt").innerHTML="<b>F</b> "+r(2),Fe("prompt").style.display="flex")}return P}var cn=i=>document.getElementById(i),Wh=["Meera Radio Works","Fish landing","Lighthouse","Dr. Nila\u2019s clinic","Old hospital","Railway halt","Ferry pier","Spice market","Coconut grove"],qv=["Market Lane","Fish Landing","Lighthouse Point","Clinic Road","Old Hospital","Railway Halt","Ferry Pier","Spice Market","Coconut Grove"],Xh="#ffca63",Un="#183637",Ai="#fff5d6",yp="#507b80";function _p(i,e){let t=new Uint32Array(i.memory.buffer,i.wallet(),32),n=new Float32Array(i.memory.buffer,i.atlas(),2e4*17).slice(),r=0,s=Wh.map(()=>[n[r++],n[r++]]),o=n.slice(r,r+=8),a=n.slice(r,r+=8),l=Array.from({length:3},()=>[n[r++],n[r++],n[r++]]),c=n[r++],h=[];for(let y=0;y<c;y++)h.push(n.slice(r,r+=7));let d=document.createElement("canvas");d.width=1500,d.height=1800;let u=d.getContext("2d");u.scale(.015,.015),u.translate(5e4,7e4),u.fillStyle=yp,u.fillRect(-5e4,-7e4,1e5,12e4);for(let y=0;y<5;y++){u.strokeStyle="#e3f1dd52",u.lineWidth=y%2?42:75,u.beginPath();for(let E=-7e4;E<=5e4;E+=225)u.lineTo(-42300-1380*y+Math.sin(E/3300+y*.9)*318+Math.cos(E/827)*112,E);u.stroke()}u.fillStyle="#cec39e",u.fillRect(-42e3,-7e4,92e3,12e4);for(let[y,E,C]of l)u.fillRect(-42e3-C,-y-E,C+10,2*E);u.fillStyle="#e7d5ac",u.fillRect(-42e3,-7e4,2760,12e4);for(let[y,E,C,R,b]of h)(y===2||y===10)&&(u.fillStyle=y===2?"#8e9972":"#849370",u.beginPath(),u.arc(C,-E,y===2?360:570,0,7),u.fill());u.fillStyle="#9f9679";for(let y of o)u.fillRect(-41e3,-y-725,91e3,1450);for(let y of a)u.fillRect(y-732,-7e4,1464,12e4);u.fillStyle="#fff6d8";for(let y of o)u.fillRect(-40500,-y-399,90500,798);for(let y of a)u.fillRect(y-412,-7e4,824,12e4);for(let[y,E,C]of l)u.fillRect(-42e3-C,-y-360,C+1500,720);u.fillRect(-41225,-7e4,1450,2e4),u.fillRect(-40700,-60070,90700,1340),u.fillStyle="#594d44",u.fillRect(22624,-5e4,152,1e5);for(let y=-5e4;y<5e4;y+=520)u.fillRect(22414,y,572,95);for(let[y,E,C,R,b,x]of h)y!==2&&y!==10&&y!==0&&(u.fillStyle=x>300?y===1?"#988567":"#7c6952":"#898169",u.fillRect(C-b,-E-R,b*2,R*2));for(let y=1;y<=3;y++){let E=-5e4+y*25e3,C=u.createLinearGradient(E-1200,0,E+1300,0);C.addColorStop(0,"#43311800"),C.addColorStop(.47,"#4331182b"),C.addColorStop(.5,"#fff9e441"),C.addColorStop(1,"#fff9e400"),u.fillStyle=C,u.fillRect(E-1200,-5e4,2500,1e5)}let p=Wh.map((y,E)=>{let C=document.createElement("button");return C.innerHTML="<span><i>0"+(E+1)+"</i>"+y+"</span><em></em>",C.onclick=()=>e(32768<<E),cn("places").append(C),C}),g=cn("map"),v=cn("atlas"),m=cn("mini");cn("radar").onclick=cn("exit").onclick=()=>e(4096),cn("mark").onclick=()=>e(32),cn("go").onclick=()=>e(8192),cn("clear").onclick=()=>e(16384);let f=[];v.onclick=y=>{let E=v.getBoundingClientRect(),C=7e4-(y.clientY-E.top)/E.height*12e4,R=(y.clientX-E.left)/E.width*12e4-6e4,b=-1,x=4200;f.forEach(([_,L],P)=>{let w=Math.hypot(_-C,L-R);w<x&&(b=P,x=w)}),b>=0&&e(32768<<b)};let M="";function S(y,E,C){let R=!!y[16],b=y[17],x=y[18],_=y[12],L=y[13],P=y[21],w=H=>Math.round(Math.hypot(s[H][0]-_,s[H][1]-L)/100);if(R){let H=cn("go"),O=!!E[895];H.disabled!==O&&(H.disabled=O,H.innerHTML=O?E[3]?"Lose police first":"Finish the trip":"<b>Enter</b> Travel")}if(g.hidden=!R,cn("hud").hidden=R,cn("area").textContent=_>5e4?L<-39600?"Cape Road":_>60400?"Coir Mills":"North Neeram":w(P)<62?qv[P]:L<-38600?"Coast Road":Math.abs(L-22700)<1300?"Railway Line":"Neeram",cn("pin").hidden=x<0,x>=0){let H=Math.atan2(s[x][1]-L,s[x][0]-_)-y[9];cn("pin").children[0].style.transform="rotate("+H+"rad)",cn("pin").children[1].textContent=Wh[x]+"  \xB7  "+(w(x)<6?"Here":w(x)+" m")}let I=[R,b,x,_,L,y[9],y[10],y[24],y[26],y[27]].join()+(R?"":Math.floor(y[14]*10)+"-"+E[3]);if(y[79]||I===M)return;M=I,R&&p.forEach((H,O)=>{H.className=(O===b?"active ":"")+(O===y[38]&&!y[39]?"current":""),H.lastChild.textContent=(O===x?"\u25C6 ":"")+w(O)+" m"});let T=R?v:m,U=T.width,A=T.getContext("2d"),z=U/(R?12e4:17500),V=([H,O])=>[U/2+(O-(R?0:L))*z,U/2-(H-(R?1e4:_))*z],[Y,J]=V([7e4,-5e4]);if(A.fillStyle=yp,A.fillRect(0,0,U,U),A.drawImage(d,Y,J,1e5*z,12e4*z),A.textAlign="center",A.textBaseline="middle",R){A.strokeStyle="#33372927",A.lineWidth=1;for(let H=0;H<U;H+=U/10)A.beginPath(),A.moveTo(H,0),A.lineTo(H,U),A.moveTo(0,H),A.lineTo(U,H),A.stroke();A.save(),A.translate(40,U*.54),A.rotate(-Math.PI/2),A.fillStyle="#f9f1d8cf",A.font="italic 28px Georgia",A.fillText("A r a b i a n   S e a",0,0),A.restore(),A.fillStyle=Un,A.fillRect(U-225,U-54,195,40),A.fillStyle=Ai,A.fillRect(U-215,U-36,130,5),A.font="bold 18px monospace",A.fillText("100m",U-57,U-32)}function ce(H,O,K,Q,ie){A.fillStyle=Q,A.strokeStyle=ie,A.lineWidth=4,A.beginPath(),A.arc(H,O,K,0,7),A.fill(),A.stroke()}if(s.forEach((H,O)=>{let[K,Q]=V(H),ie=R?b===O:O===x;!R&&w(O)<7||(R&&w(O)<42&&(A.strokeStyle=Un,A.lineWidth=4,A.beginPath(),A.moveTo(K,Q),Q-=65,A.lineTo(K,Q),A.stroke()),R&&(f[O]=[7e4-Q/z,K/z-6e4]),R&&O===b&&ce(K,Q,45,"#ffbe4f70",Ai),(ie||x===O)&&ce(K,Q,R?35:28,Xh,Un),ce(K,Q,R?25:19,ie?Xh:Un,Ai),A.font="bold "+(R?30:24)+"px monospace",A.fillStyle=ie?Un:Ai,A.fillText(O+1,K,Q+1))}),(!y[10]||y[97]>=0)&&Math.hypot(y[19]-_,y[20]-L)>(R?2200:840)){let[H,O]=V([y[19],y[20]]);A.save(),A.translate(H,O),A.rotate(Math.PI/4),A.fillStyle="#982c24",A.strokeStyle=Ai,A.lineWidth=4,A.fillRect(-11,-11,22,22),A.strokeRect(-11,-11,22,22),A.restore()}if(!y[39]){let[H,O]=V([y[26],y[27]]);A.save(),A.translate(H,O),A.rotate(Math.PI/4),A.fillStyle=Xh,A.strokeStyle=Un,A.lineWidth=4,A.fillRect(-14,-14,28,28),A.strokeRect(-14,-14,28,28),A.restore()}if(E[3]){let[H,O]=V([E[889],E[890]]);A.beginPath(),A.arc(H,O,E[891]*z,0,2*Math.PI),A.fillStyle="#bd311e30",A.fill(),A.strokeStyle="#b73826",A.lineWidth=3,A.stroke()}if(!R)for(let H=0;H<C[5];H++){let O=8+H*12;if(H===C[0])continue;let[K,Q]=V([C[O],C[O+1]]);A.save(),A.translate(K,Q),A.rotate(C[O+2]),A.fillStyle=H>=42?"#bf53e5":H>=38?"#af231c":H===34?"#66ffbf":C[O+11]>=1&&C[O+11]<=3?"#e6a334":C[O+9]?"#28454d":"#226d76",A.strokeStyle=C[O+11]?"#443222":"#fff1cd",A.lineWidth=3,A.beginPath(),A.roundRect(-11,-18,22,36,5),A.fill(),A.stroke(),A.fillStyle="#fff1cd",A.fillRect(-7,-10,14,6),A.restore()}if(!R)for(let H=0;H<73;H++){let O=24+8*H;if(!E[O+3]||E[O+4])continue;let[K,Q]=V([E[O],E[O+1]]);H>=68?ce(K,Q,19,"#d53926","#ffefcb"):ce(K,Q,10,"#fdf3d5","#274948")}Ar.forEach(([,H,O],K)=>{let[Q,ie]=V([H,O]);R&&K<5&&t[22]!==K+1&&K!==1||(ce(Q,ie,R?23:16,t[22]===K+1?"#fac432":"#107063","#fff8da"),A.font="bold "+(R?26:22)+"px monospace",A.fillStyle="#fffbe0",A.fillText("GDAOFBPM"[K],Q,ie+1))}),R&&(A.fillStyle=Un,A.font="bold 23px system-ui",A.fillText("CAPE ROAD",352,82),A.fillText("COIR MILLS",475,130));let j=So(t);if(j){let[H,O]=V([j.x,j.y]),K=R?1:Math.min(1,U*.435/Math.max(.01,Math.hypot(H-U/2,O-U/2)));ce(U/2+(H-U/2)*K,U/2+(O-U/2)*K,R?25:17,"#c34097","#fff6dd")}let[Z,ee]=V([_,L]);if(A.save(),A.translate(Z,ee),A.rotate(y[9]),A.beginPath(),A.moveTo(0,-31),A.lineTo(21,23),A.lineTo(0,14),A.lineTo(-21,23),A.closePath(),A.fillStyle="#d44321",A.fill(),A.strokeStyle=Un,A.lineWidth=8,A.stroke(),A.strokeStyle=Ai,A.lineWidth=4,A.stroke(),A.restore(),R){A.save(),A.translate(U-85,92),ce(0,0,51,"#fff6d9c9",Un);for(let H=0;H<8;H++){A.rotate(Math.PI/4);let O=H%2?58:35;A.beginPath(),A.moveTo(-8,0),A.lineTo(0,-O),A.lineTo(8,0),A.closePath(),A.fillStyle=H===7?"#aa4124":Un,A.fill(),A.beginPath(),A.moveTo(0,0),A.lineTo(0,-O+4),A.lineTo(6,0),A.fillStyle=Ai,A.fill()}A.font="bold 23px Georgia",A.fillStyle=Un,A.fillText("N",0,-73),A.restore()}else ce(U/2,27,24,Un,Ai),A.fillStyle=Ai,A.font="bold 29px monospace",A.fillText("N",U/2,28)}return{show:S,lots:h}}var Ve=i=>document.getElementById(i),Ut=new WebAssembly.Instance(new WebAssembly.Module(window.neeram.core),{env:{cosf:Math.cos,sinf:Math.sin,atan2f:Math.atan2,memset:(i,e,t)=>(new Uint8Array(Ut.memory.buffer).fill(e,i,i+t),i),memcpy:(i,e,t)=>(new Uint8Array(Ut.memory.buffer).copyWithin(i,e,e+t),i)}}).exports,xn=new Xs,Dt=new Lt(57,1,7,155e3);Dt.up.set(0,0,1);var Kh=document.createElement("canvas"),tu;try{window.neeram.compat||(tu=Kh.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"}))}catch{}var An=!tu,hn=An?await mf(Kh):new zl({canvas:Kh,context:tu,antialias:!1,alpha:!1,powerPreference:"high-performance"});document.body.dataset.renderer=An?"cpu":"webgl2";An&&(document.getElementById("quality").querySelector("h2").textContent="Compatibility mode",document.querySelectorAll("#quality button[data-level] span").forEach((i,e)=>{i.textContent=["Low","Medium","High","Maximum"][e];let t=document.createElement("em");t.textContent="CPU rendering \xB7 up to "+["0.2","0.3","0.5","0.85"][e]+" megapixels",i.append(t)}));hn.shadowMap.enabled=!0;hn.shadowMap.type=rs;hn.toneMapping=Qa;hn.outputColorSpace=At;document.body.append(hn.domElement);var ut=0,Lo=!1,ec=0;try{let i=localStorage.getItem("signal.graphics");["0","1","2","3"].includes(i)&&(ut=+i)}catch{}An?(ut=0,await Xl(0)):await Rf(hn,xn,ut);var Ci=1,Uo=0,No=0,Lr=!0;try{Lr=localStorage.getItem("signal.adaptive")!=="off"}catch{}function Yv(i){if(!Lr||document.hidden||i<=1||i>160||(Uo+=i,++No<75))return;let e=Uo/No,t=[16.7,16.7,16.7,34][ut];No=Uo=0;let n=e>t*1.17?Math.max(.62,Ci-.075):e<t*.86?Math.min(1,Ci+.04):Ci;n!==Ci&&(Ci=n,rc())}function rc(){let i=innerWidth,e=innerHeight;An?hn.setSize(i,e,ut,Ci):(hn.setPixelRatio(Ci*Math.min(devicePixelRatio,[1,1.25,2,1/0][ut],3840/i,2160/e,Math.sqrt([65e4,135e4,37e5,8294400][ut]/(i*e)))),hn.setSize(i,e)),Dt.aspect=i/e,Dt.updateProjectionMatrix()}rc();addEventListener("resize",rc);var Zt=ni(Ut,xn),Ri=up(xn),Zv=Ri.material,jh=An?()=>hn.render(xn,Dt,Ri):ap(hn,xn,Dt,Ri);await jh.ready;var Jh=[new Zi(1,1,1,1,.044),new Wt(.5,14,10),new on(.5,.5,1,24).rotateX(Math.PI/2)],Ip=[new sn,new Wt(.5,7,5),new on(.5,.5,1,8).rotateX(Math.PI/2)],Kv=[Ip[0],new Wt(.5,5,3),new on(.5,.5,1,6).rotateX(Math.PI/2)],ic=new Re,jv=new Ce,at=new Float32Array(Ut.memory.buffer,Ut.parts(),2e4*17);function Pp(i,e){let t=at;ic.set(t[e+8]*t[e+5],-t[e+11]*t[e+6],t[e+14]*t[e+7],t[e+2],-t[e+9]*t[e+5],t[e+12]*t[e+6],-t[e+15]*t[e+7],-t[e+3],t[e+10]*t[e+5],-t[e+13]*t[e+6],t[e+16]*t[e+7],t[e+4],0,0,0,1),i.setMatrixAt(i.count,ic),i.setColorAt(i.count++,jv.setHex(t[e+1]))}var qh=[Jh[0],Jh[1],new on(.5,.5,1,12).rotateX(Math.PI/2)].map(i=>{let e=new fn(i,Zv,320);return e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0,e.instanceMatrix.setUsage(_o),xn.add(e),e}),Jv=Pf(xn);function Qv(i){for(let e of qh)e.count=0;for(let e=(i-4)*17;e<i*17;e+=17)Pp(qh[at[e]],e);for(let e of qh)e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}var tc=new St;xn.add(tc);var Qh=[];function $v(i){for(let o of Qh)o&&(o.present=!1);let e=Ut.yardParts();for(let o of tc.children)o.dispose();tc.clear();let t=new Map,n=!1,r=i[3],s=i[4];for(let o=0;o<e*17;o+=17){let a=at[o+1];if(a>=65792&&a<65803){let C=a-65792,R=Qh[C]??=ni(Ut,xn,C);R.present=!0,R.group.position.set(at[o+2],-at[o+3],at[o+4]),ic.set(at[o+8],-at[o+11],at[o+14],0,-at[o+9],at[o+12],-at[o+15],0,at[o+10],-at[o+13],at[o+16],0,0,0,0,1),R.group.quaternion.setFromRotationMatrix(ic);continue}if(a===2649975)continue;let l=at[o+2],c=at[o+3],h=at[o+4],d=at[o];if(l===15900&&c===-45300&&d===2&&at[o+5]===960&&(n=!0),n&&l===16373&&c===-45300&&h===146&&(n=!1),n||c<-39820&&c>-40090&&l>-3e3&&l<5340&&d===0&&Math.abs(l-r)<1700&&(at[o+6]===183&&h===241||at[o+6]===8&&h===218)||d===0&&at[o+6]===94&&h===227&&c<-41600&&c>-41860&&Math.hypot(r-l,s-c)<3200)continue;let u=Math.hypot(r-l,s-c),p=Math.max(at[o+5],at[o+6],at[o+7]),g=Math.min(at[o+5],at[o+6],at[o+7]);if(u>3e3&&p/u<[.014,.007,.003,.0016][ut]||(An||ut===0)&&u>14500&&p<530)continue;let v=p>6400,m=d===1&&(a===3309655||a===1529924),f=a===5593440||a===6316388?1:a===13608058||a===13018234?2:(a===2307912||a===4543579||a===11714748)&&u<4200?4:(a===1273966||a===7947832||a===12010793||a===13255463)&&u<5100?3:0,M=An||v||m?0:d?u<850&&p<215&&ut>0?2:u>[1900,3450,6200,9700][ut]?0:1:u<[480,850,1260,1720][ut]&&g>3&&p<400?2:0,S=!v&&u<[2250,3750,5550,7600][ut]&&p>9&&h>1&&g>2,y=u<4300||v?0:1+(l>r?1:0)+(c>s?2:0),E=f*256+y*32+d*8+M*2+(S?1:0);t.has(E)||t.set(E,{layer:f,type:d,detail:M,shadow:S,ids:[]}),t.get(E).ids.push(o)}for(let{layer:o,type:a,detail:l,shadow:c,ids:h}of t.values()){let d=(l===2?Jh:l===1?Ip:Kv)[a],u=new fn(d,Ri.surfaces[o],h.length);u.count=0,u.castShadow=c,u.receiveShadow=!0;for(let p of h)Pp(u,p);u.computeBoundingSphere(),tc.add(u)}Ri.lamps(at,e)}var $h=-1,Mp=1e8,bp=1e8,Sp=["KADAL STORES","COIR & CO.","MALABAR TEA","CASHEW HOUSE","SAGAR LODGE","CAFE MONSOON","SILK & SPICE","KUMAR STORES"],nu=new St;xn.add(nu);var Yh=new Map;function wp(i,e,t,n,r,s,o){let a=i+o;if(!Yh.has(a)){let u=function(){return(d=Math.imul(1664525,d)+1013904223>>>0)/4294967296},c=document.createElement("canvas");c.width=2048,c.height=256;let h=c.getContext("2d");h.scale(2,2),h.fillStyle=o,h.fillRect(0,0,1024,128),h.strokeStyle="#ffcf78",h.lineWidth=4,h.strokeRect(6,6,1012,116),h.fillStyle="#fff5df",h.textAlign="center",h.font="bold 73px Georgia",h.fillText(i,512,90,975);let d=874;for(let g=0;g<8200;g++)h.fillStyle=u()>.44?"#ead0aaa1":"#03130e80",h.globalAlpha=u()*.64,h.fillRect(u()*1024,u()*128,u()*2,u()*3);let p=new Hi(c);p.colorSpace=At,p.anisotropy=4,Yh.set(a,new Sn({map:p,roughness:.8,color:14205861,emissiveMap:p,emissive:4732450}))}let l=new Ke(ey,Yh.get(a));l.position.set(e,-t,n),l.scale.set(r,82,1),l.rotation.order="ZXY",l.rotation.x=Math.PI/2,l.rotation.z=s?0:Math.PI,nu.add(l)}var ey=new an;function ty(i){let e=i[12],t=i[13],n=i[91]+(i[25]===5?1e6+1e5*i[49]:0);if(!($h===n&&(Mp-e)**2+(bp-t)**2<1450**2)&&(Mp=e,bp=t,$h=n,$v(i),ny(nc.lots,i,ut),Ri.plant(nc.lots,i,ut),nu.clear(),!i[79])){e>49e3&&t<-3e4&&wp("NEERAM COIR MILL",64200,-38510,546,1100,!1,"#914324");for(let[r,s,o,a,l,c,h]of nc.lots)if(!(Math.abs(s-e)>8500||Math.abs(o-t)>8500)&&(r===3||r===11||r===12)){let d=o===-39310&&r===3?{[-2220]:"HARBOUR ARMS",[-860]:"KAVERI MEALS",1860:"INLET MOTORS",3220:"MARIGOLD TAILORS"}[s]||Sp[h%8]:s===55600?"CAPE ROAD FUELS":s===-16450&&o===-45200?"NEERAM ICE WORKS":r===11?"MEERA RADIO WORKS":r===12?"NEERAM FERRY":Sp[h%8];wp(d,s+(r===11?123:0),o+(h<8?-1:1)*(l+63),288,Math.min(a*1.85,r===11?860:932),h>=8,r===11?"#105653":h%2?"#933f27":"#192f38")}}}var ys={KeyB:536870912,KeyT:134217728,KeyJ:268435456,KeyF:16777216,KeyQ:33554432,KeyN:67108864,KeyM:4096,Enter:8192,KeyC:16384,KeyW:1,KeyS:2,KeyA:4,KeyD:8,ShiftLeft:16,ShiftRight:16,Space:32,KeyE:64,KeyR:128,ArrowLeft:256,ArrowRight:512,ArrowUp:1024,ArrowDown:2048};for(let i=0;i<9;i++)ys["Digit"+(i+1)]=32768<<i;var Ji=0,Li=0,Fn=0,Ii=0,Pi=0,oi=!1,ny=ip(xn),nc=_p(Ut,i=>{Fn|=i});addEventListener("keydown",i=>{i.key==="Escape"&&!Ve("map").hidden&&(Fn|=4096),ys[i.code]&&!i.metaKey&&!i.ctrlKey&&(i.preventDefault(),Li|=ys[i.code],i.repeat||(Fn|=ys[i.code]))});addEventListener("keyup",i=>{Li&=~ys[i.code]});addEventListener("blur",()=>{oi=!1,Li=Fn=Ii=Pi=0});var Qi=hn.domElement;Qi.onwheel=i=>{Zt.active()&&(i.preventDefault(),Zt.zoom(i.deltaY))};Qi.onpointerdown=i=>{Qi.setPointerCapture(i.pointerId),oi=!0};Qi.onpointerup=Qi.onpointercancel=()=>oi=!1;Qi.onpointermove=i=>{oi&&Zt.active()?Zt.orbit(i.movementX*.009,i.movementY*.006):oi&&(Ii+=i.movementX*.006,Pi+=i.movementY*.005)};Ve("expand").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.fullscreenEnabled||(Ve("expand").hidden=!0);var sc=[[["WASD","Move"],["Shift","Run"],["Space","Climb"],["E","Ride"],["T","Talk"],["U","Punch"],["X","Draw"],["Tab","Gear"],["\u2191","Phone"]],[["W / S","Throttle / reverse"],["A / D","Steer"],["Space","Brake"],["E","Get off"],["Tab","Gear"],["\u2191","Phone"]]];sc.push([["WASD","Move"],["Shift","Run"],["R","Back to stairs"]]);sc.push([["Click","Fire"],["Right drag","Look"],["R","Reload"],["Z","Switch"],["X","Holster"]]);sc.push([["W / S","Drive / reverse"],["A / D","Steer"],["Space","Brake"],["Shift","Horn"],["E","Exit"]]);var Zh=["","<b>Space</b> Climb ledge","<b>E</b> Get off","","Climbing\u2026","Brake or find more space","<b>E</b> Ride motorbike","<b>E</b> Drive car","<b>E</b> Exit car","Stop and find a clear door","<b>E</b> Hail car","Car stopping \xB7 approach a door","<b>U</b> Punch"],mt=new Float32Array(Ut.memory.buffer,Ut.statusData(),103),Tp=kf(Ut,mt,xn,Zt,()=>{Li=Fn=Ii=Pi=0,oi=!1}),Ir=np(Ut,xn,Zt,Qi,Dt,mt,()=>{Li=Fn=Ii=Pi=0,oi=!1}),Nn=Ir.s,_s=document.createElement("div");_s.id="marque";_s.hidden=!0;Ve("hud").append(_s);var Ap=-1,Ep=-1,vs=Jf(Ut,xn,Zt);function Fo(i){i!==ut&&(ut=i,Ci=1,No=Uo=0,An||Xl(i).catch(()=>{Ve("err").textContent="Unable to load higher resolution materials."})),hn.shadowMap.type=i>=2?rs:Wa,$h=-1,rc();let e=Ri.sun.shadow,t=[768,1536,2560,4096][ut];e.mapSize.x!==t&&(e.mapSize.set(t,t),e.map&&(e.map.dispose(),e.map=null)),document.querySelectorAll("#quality button[data-level]").forEach((r,s)=>r.setAttribute("aria-pressed",String(s===i)));let n=hn.domElement;Ve("renderSize").textContent="3D view  \xB7  "+n.width+" \xD7 "+n.height+" px";try{An||localStorage.setItem("signal.graphics",String(i))}catch{}}var si=Ve("quality");function Lp(){si.hidden&&(mt[16]||mt[25]||!Ve("saves").hidden)||(oi=!1,Li=Fn=Ii=Pi=0,si.hidden=!si.hidden,Ve("hud").inert=!si.hidden,si.hidden||Fo(ut))}Ve("openQuality").onclick=Ve("backQuality").onclick=Lp;Ve("monitor").onclick=()=>{Lo=!Lo,Ve("monitor").setAttribute("aria-pressed",String(Lo)),Ve("perf").hidden=!Lo};for(let i of document.querySelectorAll("#quality button[data-level]"))i.onclick=()=>Fo(+i.dataset.level);var Cp=sp(Dt,Qi,Ut.lensRange,()=>!mt[16]&&!mt[25]&&!mt[79]&&si.hidden&&Ve("saves").hidden,()=>(oi=!1,Li=Fn=Ii=Pi=0,Zt.active()&&Zt.toggle(mt),{yaw:mt[9],pitch:mt[15],aim:mt[97]>=0?129:mt[10]?120:112,distance:mt[97]>=0?710:mt[10]?464:310}),iu);addEventListener("keydown",i=>{if(!(i.ctrlKey||i.metaKey||i.altKey)){if(si.hidden&&Ve("saves").hidden){if((mt[97]>=0||Nn[0]||Nn[3])&&i.code==="KeyV")return;if(i.code==="KeyV"||Zt.active()&&i.code==="Escape"){i.repeat||Zt.toggle(mt);return}Zt.active()&&ys[i.code]&&Zt.toggle(mt)}if(i.code==="KeyG"||!si.hidden){if(i.stopImmediatePropagation(),i.repeat)return;(i.code==="KeyG"||i.code==="Escape")&&Lp(),/^Digit[1234]$/.test(i.code)&&Fo(Number(i.code.slice(-1))-1)}else i.code==="KeyH"&&!i.repeat&&!mt[25]&&!mt[16]&&Ve("saves").hidden&&Ve("hud").classList.toggle("clearView")}},!0);var eu=Ve("adaptive");eu.setAttribute("aria-pressed",String(Lr));eu.onclick=()=>{Lr=!Lr,eu.setAttribute("aria-pressed",String(Lr));try{localStorage.setItem("signal.adaptive",Lr?"on":"off")}catch{}Ci=1,Uo=No=0,Fo(ut)};Fo(ut);rp();var Rp=["Local time","Monsoon","Moonlight"];function iu(){mt[16]||mt[25]||!si.hidden||!Ve("saves").hidden||mt[79]||(Ji=(Ji+1)%3,Ve("weather").setAttribute("aria-label",Rp[Ji]+"  \xB7  P"),Ve("forecast").textContent=Rp[Ji],Ve("forecast").getAnimations().forEach(i=>i.cancel()),Ve("forecast").animate([{opacity:1},{opacity:0}],{duration:200,delay:1050,fill:"backwards"}))}Ve("weather").onclick=iu;addEventListener("keydown",i=>{i.code==="KeyP"&&!i.repeat&&!i.ctrlKey&&!i.metaKey&&iu()});var iy=vp(Ut,i=>{Fn|=i}),Pr=performance.now(),Ei=-1,Tn=-1,ry=gp(Ut,mt,()=>{Li=Fn=Ii=Pi=0,oi=!1,Ei=-1,Pr=performance.now()});function Do(i){if(Tp.open()||!si.hidden||ry()){Ir.stop(),Pr=i,requestAnimationFrame(Do);return}if(Cp.active()){Ir.stop(),Pr=i,Cp.show(mt,(l,c,h)=>{Ri.update(mt,Dt,An?0:ut,Ji,Nn[880]),jh(ut,!1,!1,l,c,h)}),requestAnimationFrame(Do);return}let e=i-Pr;Yv(e),e>0&&e<300&&(ec=ec?.92*ec+.08*1e3/e:1e3/e);let t=Ut.update(Math.max((i-Pr)*.001,0),Li|Fn,Ii,Pi,...Ir.args(Ji));Pr=i,Ii=Pi=Fn=0,Qv(t),Ut.statusData(),Ut.walkers();let n=mt;if(Jv(n),Ut.traffic(),Tp.tick(Nn,vs.buffer),nc.show(n,Nn,vs.buffer),n[16]){Ir.stop(),requestAnimationFrame(Do);return}ty(n),Ve("radar").style.visibility=n[79]?"hidden":"",Ve("journal").style.display=n[79]?"none":"",Ve("area").textContent=n[79]?"Relay room":Ve("area").textContent,Dt.position.set(n[0],-n[1],n[2]),Dt.lookAt(n[3],-n[4],n[5]),Zt.pose(n,Dt,Nn[21]);let r=n[100]?51+Math.min(13,n[7]*.0024):n[97]>=0?55+Math.min(7,n[7]*.0032):Nn[10]>=0?39:Nn[0]?Nn[894]?39:46:Zt.active()?47:n[25]?57:50.6+Math.min(1,n[7]/1260)*7;Dt.fov!==r&&(Dt.fov=r,Dt.updateProjectionMatrix()),n[10]&&!n[25]&&!Zt.active()&&Dt.rotateZ(n[95]*-.036),Ri.update(n,Dt,An?0:ut,Ji,Nn[880]),Ir.people(ut),vs.sync(n,ut);for(let l of Qh)l&&(l.group.visible=l.present&&l.group.position.distanceTo(Dt.position)<[2750,4450,6400,8200][ut],l.group.visible&&l.idle(i*.001,l.group.position.distanceTo(Dt.position)));let s=n[100],o=n[101];(s!==Ap||o!==Ep)&&(Ei=-1,Ap=s,Ep=o,_s.hidden=!s,_s.textContent=Er[s],_s.dataset.car=s),(Ei!==n[6]||Ei===-1||n[29])&&(Ei=n[29]?-1:n[79]?0:n[6],Ve("prompt").innerHTML=Zh[Ei]||"",Ve("prompt").style.display=Zh[Ei]?"flex":"none",Ei===7&&o&&(Ve("prompt").innerHTML="<b>E</b> Drive "+Er[o]),Ei===10&&o&&(Ve("prompt").innerHTML="<b>E</b> Hail "+Er[o])),n[6]===7&&vs.buffer[1]>=0&&vs.buffer[8+12*vs.buffer[1]+9]&&(Ve("prompt").innerHTML="<b>E</b> Board\u3000<b>Shift E</b> Pull driver out"),s===9&&n[6]===8&&(Ve("prompt").innerHTML="<b>E</b> Disembark at Fish landing"),s&&s<4&&n[97]!==34&&n[6]===8&&(Ve("prompt").innerHTML=n[7]<2?"<b>E</b> Exit &nbsp; <b>C</b> Change supercar":Zh[8]),Tn!==(n[79]?2:n[97]>=0?4:Nn[0]?3:n[10])&&(Tn=n[79]?2:n[97]>=0?4:Nn[0]?3:n[10],Ve("keys").innerHTML=sc[Tn].map(([l,c])=>"<span><b>"+l+"</b>"+c+"</span>").join("")+(Tn===3?"":'<span id="view"><b>\u2194</b> Look</span>')),Ve("dash").hidden=Tn!==1&&Tn!==4;let a=Ve("dash").querySelector("svg");if(a.dataset.kind!==String(s?5:Tn)&&(a.dataset.kind=s?5:Tn,a.querySelectorAll("text").forEach((l,c)=>l.textContent=c*(s&&s<4?40:Tn===4?20:10))),Tn===1||Tn===4){let l=n[7]*.036;Ve("speed").textContent=(Tn===4?n[98]<-2?"R  ":n[7]<2?"P  ":"D  ":"")+Math.round(l)+" km/h",Ve("pointer").setAttribute("transform","rotate("+(Math.min(240,l*(s&&s<4?1:Tn===4?2:4))-120)+")")}Dt.updateMatrixWorld(),n[96]=+(!n[79]&&Ji===1),iy(n,Dt),Ir.draw(),jh(ut,Zt.active()||!!n[25],n[79]&&n[92]<0),Lo&&(Ve("perf").textContent=(An?"CPU \xB7 ":"")+["Low","Medium","High","Ultra"][ut]+" \xB7 "+Math.round(ec)+" FPS \xB7 "+Math.round(hn.info.render.triangles/1e3)+"k tris"),Ve("err").textContent="",requestAnimationFrame(Do)}Do(Pr);window.neeram.load&&Ve("saveButton").click();delete window.neeram;
