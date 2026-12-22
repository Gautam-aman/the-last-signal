var wl="171";var $d=0,Fh=1,ef=2;var bs=1,Tl=2,di=3,zn=0,Pt=1,$e=2,ti=0,_r=1,fi=2,Bh=3,Oh=4,tf=5,er=100,nf=101,rf=102,sf=103,of=104,af=200,lf=201,cf=202,hf=203,ja=204,Ja=205,uf=206,df=207,ff=208,pf=209,mf=210,gf=211,xf=212,vf=213,yf=214,Al=0,El=1,Cl=2,br=3,Rl=4,Il=5,Pl=6,Ll=7,zh=0,Mf=1,_f=2,Fi=0,bf=1,Sf=2,wf=3,Dl=4,Tf=5,Af=6,Ef=7,Sh="attached",Ho="detached",kh=300,Lr=301,Dr=302,Ul=303,Nl=304,Wo=306,$n=1e3,li=1001,Qa=1002,$t=1003,Cf=1004;var Xo=1005;var Mt=1006,Fl=1007;var Ln=1008;var Vn=1009,Vh=1010,Gh=1011,Ss=1012,Bl=1013,pi=1014,hn=1015,Zt=1016,Ol=1017,zl=1018,Ur=1020,Hh=35902,Wh=1021,Xh=1022,nn=1023,qh=1024,Yh=1025,Mr=1026,Sr=1027,kl=1028,Vl=1029,Zh=1030,Gl=1031;var Hl=1033,qo=33776,Yo=33777,Zo=33778,Ko=33779,Wl=35840,Xl=35841,ql=35842,Yl=35843,Zl=36196,Kl=37492,jl=37496,Jl=37808,Ql=37809,$l=37810,ec=37811,tc=37812,nc=37813,ic=37814,rc=37815,sc=37816,oc=37817,ac=37818,lc=37819,cc=37820,hc=37821,jo=36492,uc=36494,dc=36495,Kh=36283,fc=36284,pc=36285,mc=36286;var to=2300,$a=2301,Ka=2302,wh=2400,Th=2401,Ah=2402;var Rf=3200,gc=3201;var jh=0,If=1,Bi="",It="srgb",Di="srgb-linear",no="linear",mt="srgb";var yr=7680;var Eh=519,Pf=512,Lf=513,Df=514,Jh=515,Uf=516,Nf=517,Ff=518,Bf=519,el=35044,mi=35048;var Qh="300 es",ci=2e3,io=2001,Ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,Js=Math.PI/180,wr=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function $h(i,e){return(i%e+e)%e}function x0(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function v0(i,e,t){return i!==e?(t-i)/(e-i):0}function Qs(i,e,t){return(1-t)*i+t*e}function y0(i,e,t,n){return Qs(i,e,1-Math.exp(-t*n))}function M0(i,e=1){return e-Math.abs($h(i,e*2)-e)}function _0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function b0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function S0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function w0(i,e){return i+Math.random()*(e-i)}function T0(i){return i*(.5-Math.random())}function A0(i){i!==void 0&&(dd=i);let e=dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function E0(i){return i*Js}function C0(i){return i*wr}function R0(i){return(i&i-1)===0&&i!==0}function I0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function P0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function L0(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Jn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var xt={DEG2RAD:Js,RAD2DEG:wr,generateUUID:Qn,clamp:et,euclideanModulo:$h,mapLinear:x0,inverseLerp:v0,lerp:Qs,damp:y0,pingpong:M0,smoothstep:_0,smootherstep:b0,randInt:S0,randFloat:w0,randFloatSpread:T0,seededRandom:A0,degToRad:E0,radToDeg:C0,isPowerOfTwo:R0,ceilPowerOfTwo:I0,floorPowerOfTwo:P0,setQuaternionFromProperEuler:L0,normalize:pt,denormalize:Jn},ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=r[0],m=r[3],p=r[6],_=r[1],S=r[4],M=r[7],w=r[2],A=r[5],C=r[8];return s[0]=o*x+a*_+l*w,s[3]=o*m+a*S+l*A,s[6]=o*p+a*M+l*C,s[1]=c*x+h*_+u*w,s[4]=c*m+h*S+u*A,s[7]=c*p+h*M+u*C,s[2]=d*x+f*_+g*w,s[5]=d*m+f*S+g*A,s[8]=d*p+f*M+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,f=c*s-o*l,g=t*u+n*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=d*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Kc.makeScale(e,t)),this}rotate(e){return this.premultiply(Kc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kc=new Je;function eu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function cs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){let i=cs("canvas");return i.style.display="block",i}var fd={};function Nr(i){i in fd||(fd[i]=!0,console.warn(i))}function zf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function kf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var pd=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){let i={enabled:!0,workingColorSpace:Di,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(r.r=Li(r.r),r.g=Li(r.g),r.b=Li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(r.r=as(r.r),r.g=as(r.g),r.b=as(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?no:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Di]:{primaries:e,whitePoint:n,transfer:no,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:pd,fromXYZ:md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}var st=D0();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yr,tl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yr===void 0&&(Yr=cs("canvas")),Yr.width=e.width,Yr.height=e.height;let n=Yr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Yr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=cs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Li(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Li(t[n]/255)*255):t[n]=Li(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U0=0,ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(jc(r[o].image)):s.push(jc(r[o]))}else s=jc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var N0=0,St=class i extends Ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=li,r=li,s=Mt,o=Ln,a=nn,l=Vn,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Qn(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=kh;St.DEFAULT_ANISOTROPY=1;var tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(f+1)/2,w=(p+1)/2,A=(h+d)/4,C=(u+x)/4,b=(g+m)/4;return S>M&&S>w?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=A/n,s=C/n):M>w?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=A/r,s=b/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=C/s,r=b/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends Ui{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new St(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ro(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},so=class extends St{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hs=class extends St{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=$t,this.minFilter=$t,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-a,p=l*d+c*f+h*g+u*x,_=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let w=Math.sqrt(S),A=Math.atan2(w,p*_);m=Math.sin(m*A)/w,a=Math.sin(a*A)/w}let M=a*_;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+x*M,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),d=l(n/2),f=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jc.copy(this).projectOnVector(e),this.sub(Jc)}reflect(e){return this.sub(Jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jc=new k,gd=new Rn,ei=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(s,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),ba.subVectors(this.max,Hs),Zr.subVectors(e.a,Hs),Kr.subVectors(e.b,Hs),jr.subVectors(e.c,Hs),Yi.subVectors(Kr,Zr),Zi.subVectors(jr,Kr),mr.subVectors(Zr,jr);let t=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-mr.z,mr.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,mr.z,0,-mr.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-mr.y,mr.x,0];return!Qc(t,Zr,Kr,jr,ba)||(t=[1,0,0,0,1,0,0,0,1],!Qc(t,Zr,Kr,jr,ba))?!1:(Sa.crossVectors(Yi,Zi),t=[Sa.x,Sa.y,Sa.z],Qc(t,Zr,Kr,jr,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ti=[new k,new k,new k,new k,new k,new k,new k,new k],Zn=new k,_a=new ei,Zr=new k,Kr=new k,jr=new k,Yi=new k,Zi=new k,mr=new k,Hs=new k,ba=new k,Sa=new k,gr=new k;function Qc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){gr.fromArray(i,s);let a=r.x*Math.abs(gr.x)+r.y*Math.abs(gr.y)+r.z*Math.abs(gr.z),l=e.dot(gr),c=t.dot(gr),h=n.dot(gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var F0=new ei,Ws=new k,$c=new k,Mn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):F0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ws.subVectors(e,this.center);let t=Ws.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ws,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ws.copy(e.center).add($c)),this.expandByPoint(Ws.copy(e.center).sub($c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ai=new k,eh=new k,wa=new k,Ki=new k,th=new k,Ta=new k,nh=new k,Tr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,t),Ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){eh.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),Ki.copy(this.origin).sub(eh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=Ki.dot(this.direction),l=-Ki.dot(wa),c=Ki.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(eh).addScaledVector(wa,d),f}intersectSphere(e,t){Ai.subVectors(e.center,this.origin);let n=Ai.dot(this.direction),r=Ai.dot(Ai)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,t,n,r,s){th.subVectors(t,e),Ta.subVectors(n,e),nh.crossVectors(th,Ta);let o=this.direction.dot(nh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,e);let l=a*this.direction.dot(Ta.crossVectors(Ki,Ta));if(l<0)return null;let c=a*this.direction.dot(th.cross(Ki));if(c<0||l+c>o)return null;let h=-a*Ki.dot(nh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,d,f,g,x,m)}set(e,t,n,r,s,o,a,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Jr.setFromMatrixColumn(e,0).length(),s=1/Jr.setFromMatrixColumn(e,1).length(),o=1/Jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B0,e,O0)}lookAt(e,t,n){let r=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ji.crossVectors(n,En),ji.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ji.crossVectors(n,En)),ji.normalize(),Aa.crossVectors(En,ji),r[0]=ji.x,r[4]=Aa.x,r[8]=En.x,r[1]=ji.y,r[5]=Aa.y,r[9]=En.y,r[2]=ji.z,r[6]=Aa.z,r[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],_=n[3],S=n[7],M=n[11],w=n[15],A=r[0],C=r[4],b=r[8],y=r[12],v=r[1],T=r[5],I=r[9],R=r[13],D=r[2],P=r[6],E=r[10],N=r[14],B=r[3],L=r[7],H=r[11],X=r[15];return s[0]=o*A+a*v+l*D+c*B,s[4]=o*C+a*T+l*P+c*L,s[8]=o*b+a*I+l*E+c*H,s[12]=o*y+a*R+l*N+c*X,s[1]=h*A+u*v+d*D+f*B,s[5]=h*C+u*T+d*P+f*L,s[9]=h*b+u*I+d*E+f*H,s[13]=h*y+u*R+d*N+f*X,s[2]=g*A+x*v+m*D+p*B,s[6]=g*C+x*T+m*P+p*L,s[10]=g*b+x*I+m*E+p*H,s[14]=g*y+x*R+m*N+p*X,s[3]=_*A+S*v+M*D+w*B,s[7]=_*C+S*T+M*P+w*L,s[11]=_*b+S*I+M*E+w*H,s[15]=_*y+S*R+M*N+w*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*a*d+n*c*d+r*a*f-n*l*f)+x*(+t*l*f-t*c*d+s*o*d-r*o*f+r*c*h-s*l*h)+m*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*h-n*c*h)+p*(-r*a*h-t*l*u+t*a*d+r*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=u*m*c-x*d*c+x*l*f-a*m*f-u*l*p+a*d*p,S=g*d*c-h*m*c-g*l*f+o*m*f+h*l*p-o*d*p,M=h*x*c-g*u*c+g*a*f-o*x*f-h*a*p+o*u*p,w=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,A=t*_+n*S+r*M+s*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/A;return e[0]=_*C,e[1]=(x*d*s-u*m*s-x*r*f+n*m*f+u*r*p-n*d*p)*C,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*p+n*l*p)*C,e[3]=(u*l*s-a*d*s-u*r*c+n*d*c+a*r*f-n*l*f)*C,e[4]=S*C,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*C,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*C,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*f+t*l*f)*C,e[8]=M*C,e[9]=(g*u*s-h*x*s-g*n*f+t*x*f+h*n*p-t*u*p)*C,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*p+t*a*p)*C,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*f-t*a*f)*C,e[12]=w*C,e[13]=(h*x*r-g*u*r+g*n*d-t*x*d-h*n*m+t*u*m)*C,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*C,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,f=s*h,g=s*u,x=o*h,m=o*u,p=a*u,_=l*c,S=l*h,M=l*u,w=n.x,A=n.y,C=n.z;return r[0]=(1-(x+p))*w,r[1]=(f+M)*w,r[2]=(g-S)*w,r[3]=0,r[4]=(f-M)*A,r[5]=(1-(d+p))*A,r[6]=(m+_)*A,r[7]=0,r[8]=(g+S)*C,r[9]=(m-_)*C,r[10]=(1-(d+x))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Jr.set(r[0],r[1],r[2]).length(),o=Jr.set(r[4],r[5],r[6]).length(),a=Jr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Kn.copy(this);let c=1/s,h=1/o,u=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ci){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,g;if(a===ci)f=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===io)f=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ci){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(o-s),d=(t+e)*c,f=(n+r)*h,g,x;if(a===ci)g=(o+s)*u,x=-2*u;else if(a===io)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Jr=new k,Kn=new De,B0=new k(0,0,0),O0=new k(1,1,1),ji=new k,Aa=new k,En=new k,xd=new De,vd=new Rn,In=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z0=0,yd=new k,Qr=new Rn,Ei=new De,Ea=new k,Xs=new k,k0=new k,V0=new Rn,Md=new k(1,0,0),_d=new k(0,1,0),bd=new k(0,0,1),Sd={type:"added"},G0={type:"removed"},$r={type:"childadded",child:null},ih={type:"childremoved",child:null},_t=class i extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new In,n=new Rn,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new Je}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(Md,e)}rotateY(e){return this.rotateOnAxis(_d,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return yd.copy(e).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Md,e)}translateY(e){return this.translateOnAxis(_d,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Xs,Ea,this.up):Ei.lookAt(Ea,Xs,this.up),this.quaternion.setFromRotationMatrix(Ei),r&&(Ei.extractRotation(r.matrixWorld),Qr.setFromRotationMatrix(Ei),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),$r.child=e,this.dispatchEvent($r),$r.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(G0),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,k0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};_t.DEFAULT_UP=new k(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new k,Ci=new k,rh=new k,Ri=new k,es=new k,ts=new k,wd=new k,sh=new k,oh=new k,ah=new k,lh=new tt,ch=new tt,hh=new tt,$i=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),jn.subVectors(e,t),r.cross(jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){jn.subVectors(r,t),Ci.subVectors(n,t),rh.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(Ci),l=jn.dot(rh),c=Ci.dot(Ci),h=Ci.dot(rh),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return lh.setScalar(0),ch.setScalar(0),hh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),hh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(lh,s.x),o.addScaledVector(ch,s.y),o.addScaledVector(hh,s.z),o}static isFrontFacing(e,t,n,r){return jn.subVectors(n,t),Ci.subVectors(e,t),jn.cross(Ci).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),jn.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;es.subVectors(r,n),ts.subVectors(s,n),sh.subVectors(e,n);let l=es.dot(sh),c=ts.dot(sh);if(l<=0&&c<=0)return t.copy(n);oh.subVectors(e,r);let h=es.dot(oh),u=ts.dot(oh);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(es,o);ah.subVectors(e,s);let f=es.dot(ah),g=ts.dot(ah);if(g>=0&&f<=g)return t.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ts,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return wd.subVectors(s,r),a=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(wd,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(es,o).addScaledVector(ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function uh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Le=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=st.workingColorSpace){if(e=$h(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=uh(o,s,e+1/3),this.g=uh(o,s,e),this.b=uh(o,s,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,t=It){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=Gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Li(e.r),this.g=Li(e.g),this.b=Li(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return st.fromWorkingColorSpace(ln.copy(this),e),Math.round(et(ln.r*255,0,255))*65536+Math.round(et(ln.g*255,0,255))*256+Math.round(et(ln.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(ln.copy(this),t);let n=ln.r,r=ln.g,s=ln.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=It){st.fromWorkingColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,r=ln.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Ca);let n=Qs(Ji.h,Ca.h,t),r=Qs(Ji.s,Ca.s,t),s=Qs(Ji.l,Ca.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new Le;Le.NAMES=Gf;var H0=0,hi=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Qn(),this.name="",this.type="Material",this.blending=_r,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Ja,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_r&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Ja&&(n.blendDst=this.blendDst),this.blendEquation!==er&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},en=class extends hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pi=W0();function W0(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function X0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=et(i,-65504,65504),Pi.floatView[0]=i;let e=Pi.uint32View[0],t=e>>23&511;return Pi.baseTable[t]+((e&8388607)>>Pi.shiftTable[t])}function q0(i){let e=i>>10;return Pi.uint32View[0]=Pi.mantissaTable[Pi.offsetTable[e]+(i&1023)]+Pi.exponentTable[e],Pi.floatView[0]}var ws={toHalfFloat:X0,fromHalfFloat:q0},Bt=new k,Ra=new ye,ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=el,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==el&&(e.usage=this.usage),e}};var ao=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lo=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Be=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Y0=0,On=new De,dh=new _t,ns=new k,Cn=new ei,qs=new ei,Yt=new k,je=class i extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eu(e)?lo:ao)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];qs.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Cn.min,qs.min),Cn.expandByPoint(Yt),Yt.addVectors(Cn.max,qs.max),Cn.expandByPoint(Yt)):(Cn.expandByPoint(qs.min),Cn.expandByPoint(qs.max))}Cn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yt.fromBufferAttribute(a,c),l&&(ns.fromBufferAttribute(e,c),Yt.add(ns)),r=Math.max(r,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<n.count;b++)a[b]=new k,l[b]=new k;let c=new k,h=new k,u=new k,d=new ye,f=new ye,g=new ye,x=new k,m=new k;function p(b,y,v){c.fromBufferAttribute(n,b),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),d.fromBufferAttribute(s,b),f.fromBufferAttribute(s,y),g.fromBufferAttribute(s,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),a[b].add(x),a[y].add(x),a[v].add(x),l[b].add(m),l[y].add(m),l[v].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let b=0,y=_.length;b<y;++b){let v=_[b],T=v.start,I=v.count;for(let R=T,D=T+I;R<D;R+=3)p(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let S=new k,M=new k,w=new k,A=new k;function C(b){w.fromBufferAttribute(r,b),A.copy(w);let y=a[b];S.copy(y),S.sub(w.multiplyScalar(w.dot(y))).normalize(),M.crossVectors(A,y);let T=M.dot(l[b])<0?-1:1;o.setXYZW(b,S.x,S.y,S.z,T)}for(let b=0,y=_.length;b<y;++b){let v=_[b],T=v.start,I=v.count;for(let R=T,D=T+I;R<D;R+=3)C(e.getX(R+0)),C(e.getX(R+1)),C(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new ot(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Td=new De,xr=new Tr,Ia=new Mn,Ad=new k,Pa=new k,La=new k,Da=new k,fh=new k,Ua=new k,Ed=new k,Na=new k,Ve=class extends _t{constructor(e=new je,t=new en){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ua.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(fh.fromBufferAttribute(u,e),o?Ua.addScaledVector(fh,h):Ua.addScaledVector(fh.sub(t),h))}t.add(Ua)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),xr.copy(e.ray).recast(e.near),!(Ia.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Ia,Ad)===null||xr.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(Td.copy(s).invert(),xr.copy(e.ray).applyMatrix4(Td),!(n.boundingBox!==null&&xr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,w=S;M<w;M+=3){let A=a.getX(M),C=a.getX(M+1),b=a.getX(M+2);r=Fa(this,p,e,n,c,h,u,A,C,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);r=Fa(this,o,e,n,c,h,u,_,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,w=S;M<w;M+=3){let A=M,C=M+1,b=M+2;r=Fa(this,p,e,n,c,h,u,A,C,b),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let _=m,S=m+1,M=m+2;r=Fa(this,o,e,n,c,h,u,_,S,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Z0(i,e,t,n,r,s,o,a){let l;if(e.side===Pt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===zn,a),l===null)return null;Na.copy(a),Na.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Na);return c<t.near||c>t.far?null:{distance:c,point:Na.clone(),object:i}}function Fa(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Pa),i.getVertexPosition(l,La),i.getVertexPosition(c,Da);let h=Z0(i,e,t,n,Pa,La,Da,Ed);if(h){let u=new k;$i.getBarycoord(Ed,Pa,La,Da,u),r&&(h.uv=$i.getInterpolatedAttribute(r,a,l,c,u,new ye)),s&&(h.uv1=$i.getInterpolatedAttribute(s,a,l,c,u,new ye)),o&&(h.normal=$i.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new k,materialIndex:0};$i.getNormal(Pa,La,Da,d.normal),h.face=d,h.barycoord=u}return h}var mn=class i extends je{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function g(x,m,p,_,S,M,w,A,C,b,y){let v=M/C,T=w/b,I=M/2,R=w/2,D=A/2,P=C+1,E=b+1,N=0,B=0,L=new k;for(let H=0;H<E;H++){let X=H*T-R;for(let Z=0;Z<P;Z++){let W=Z*v-I;L[x]=W*_,L[m]=X*S,L[p]=D,c.push(L.x,L.y,L.z),L[x]=0,L[m]=0,L[p]=A>0?1:-1,h.push(L.x,L.y,L.z),u.push(Z/C),u.push(1-H/b),N+=1}}for(let H=0;H<b;H++)for(let X=0;X<C;X++){let Z=d+X+P*H,W=d+X+P*(H+1),G=d+(X+1)+P*(H+1),V=d+(X+1)+P*H;l.push(Z,W,V),l.push(W,G,V),B+=6}a.addGroup(f,B,y),f+=B,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=Fr(i[t]);for(let r in n)e[r]=n[r]}return e}function K0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var sr={clone:Fr,merge:un},j0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nt=class extends hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fr(e.uniforms),this.uniformsGroups=K0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},co=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ci}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qi=new k,Cd=new ye,Rd=new ye,Ot=class extends co{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Rd),t.subVectors(Rd,Cd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Js*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=-90,rs=1,il=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ot(is,rs,e,t);r.layers=this.layers,this.add(r);let s=new Ot(is,rs,e,t);s.layers=this.layers,this.add(s);let o=new Ot(is,rs,e,t);o.layers=this.layers,this.add(o);let a=new Ot(is,rs,e,t);a.layers=this.layers,this.add(a);let l=new Ot(is,rs,e,t);l.layers=this.layers,this.add(l);let c=new Ot(is,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ho=class extends St{constructor(e,t,n,r,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Lr,super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rl=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ho(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mn(5,5,5),s=new nt({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pt,blending:ti});s.uniforms.tEquirect.value=t;let o=new Ve(r,s),a=t.minFilter;return t.minFilter===Ln&&(t.minFilter=Mt),new il(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},uo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Le(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fo=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=el,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},pn=new k,ds=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=pt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Jn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=pt(t,this.array),n=pt(n,this.array),r=pt(r,this.array),s=pt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Ba=new k,Id=new k,po=class extends _t{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,r=t.length;n<r;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,s;for(s=0;s<r.length&&!(t<r[s].distance);s++);return r.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let r=t.splice(n,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Ba.setFromMatrixPosition(this.matrixWorld);let r=e.ray.origin.distanceTo(Ba);this.getObjectForDistance(r).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Ba.setFromMatrixPosition(e.matrixWorld),Id.setFromMatrixPosition(this.matrixWorld);let n=Ba.distanceTo(Id)/e.zoom;t[0].object.visible=!0;let r,s;for(r=1,s=t.length;r<s;r++){let o=t[r].distance;if(t[r].object.visible&&(o-=o*t[r].hysteresis),n>=o)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<s;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let r=0,s=n.length;r<s;r++){let o=n[r];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},Pd=new k,Ld=new tt,Dd=new tt,Q0=new k,Ud=new De,Oa=new k,ph=new Mn,Nd=new De,mh=new Tr,fs=class extends Ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Sh,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingBox.expandByPoint(Oa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Oa),this.boundingSphere.expandByPoint(Oa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ph.copy(this.boundingSphere),ph.applyMatrix4(r),e.ray.intersectsSphere(ph)!==!1&&(Nd.copy(r).invert(),mh.copy(e.ray).applyMatrix4(Nd),!(this.boundingBox!==null&&mh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Sh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ho?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ld.fromBufferAttribute(r.attributes.skinIndex,e),Dd.fromBufferAttribute(r.attributes.skinWeight,e),Pd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Dd.getComponent(s);if(o!==0){let a=Ld.getComponent(s);Ud.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Q0.copy(Pd).applyMatrix4(Ud),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ps=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},ui=class extends St{constructor(e=null,t=1,n=1,r,s,o,a,l,c=$t,h=$t,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fd=new De,$0=new De,mo=class i{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:$0;Fd.multiplyMatrices(a,t[s]),Fd.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ui(t,e,e,nn,hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ps),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ni=class extends ot{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new De,Bd=new De,za=[],Od=new ei,eg=new De,Ys=new Ve,Zs=new Mn,_n=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,eg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Od.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(Od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Zs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Zs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zs.copy(this.boundingSphere),Zs.applyMatrix4(n),e.ray.intersectsSphere(Zs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ss),Bd.multiplyMatrices(n,ss),Ys.matrixWorld=Bd,Ys.raycast(e,za);for(let o=0,a=za.length;o<a;o++){let l=za[o];l.instanceId=s,l.object=this,t.push(l)}za.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ui(new Float32Array(r*this.count),r,this.count,kl,hn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},gh=new k,tg=new k,ng=new Je,ai=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gh.subVectors(n,t).cross(tg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(gh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ng.getNormalMatrix(e),r=this.coplanarPoint(gh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vr=new Mn,ka=new k,tr=class{constructor(e=new ai,t=new ai,n=new ai,r=new ai,s=new ai,o=new ai){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],f=r[8],g=r[9],x=r[10],m=r[11],p=r[12],_=r[13],S=r[14],M=r[15];if(n[0].setComponents(l-s,d-c,m-f,M-p).normalize(),n[1].setComponents(l+s,d+c,m+f,M+p).normalize(),n[2].setComponents(l+o,d+h,m+g,M+_).normalize(),n[3].setComponents(l-o,d-h,m-g,M-_).normalize(),n[4].setComponents(l-a,d-u,m-x,M-S).normalize(),t===ci)n[5].setComponents(l+a,d+u,m+x,M+S).normalize();else if(t===io)n[5].setComponents(a,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(e){return vr.center.set(0,0,0),vr.radius=.7071067811865476,vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ka.x=r.normal.x>0?e.max.x:e.min.x,ka.y=r.normal.y>0?e.max.y:e.min.y,ka.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ms=class extends hi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sl=new k,ol=new k,zd=new De,Ks=new Tr,Va=new Mn,xh=new k,kd=new k,gs=class extends _t{constructor(e=new je,t=new ms){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)sl.fromBufferAttribute(t,r-1),ol.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=sl.distanceTo(ol);e.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),Va.radius+=s,e.ray.intersectsSphere(Va)===!1)return;zd.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(zd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),_=h.getX(x+1),S=Ga(this,e,Ks,l,p,_);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=Ga(this,e,Ks,l,x,m);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=c){let p=Ga(this,e,Ks,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Ga(this,e,Ks,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ga(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(sl.fromBufferAttribute(o,r),ol.fromBufferAttribute(o,s),t.distanceSqToSegment(sl,ol,xh,kd)>n)return;xh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xh);if(!(l<e.near||l>e.far))return{distance:l,point:kd.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Vd=new k,Gd=new k,go=class extends gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Vd.fromBufferAttribute(t,r),Gd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Vd.distanceTo(Gd);e.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var al=class extends hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hd=new De,Ch=new Tr,Ha=new Mn,Wa=new k,xo=class extends _t{constructor(e=new je,t=new al){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),Ha.radius+=s,e.ray.intersectsSphere(Ha)===!1)return;Hd.copy(r).invert(),Ch.copy(e.ray).applyMatrix4(Hd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Wa.fromBufferAttribute(u,m),Wd(Wa,m,l,r,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Wa.fromBufferAttribute(u,g),Wd(Wa,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Wd(i,e,t,n,r,s,o){let a=Ch.distanceSqToPoint(i);if(a<t){let l=new k;Ch.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ut=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}};var nr=class extends St{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ar=class extends St{constructor(e,t,n,r,s,o,a,l,c,h=Mr){if(h!==Mr&&h!==Sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Mr&&(n=pi),n===void 0&&h===Sr&&(n=Ur),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:$t,this.minFilter=l!==void 0?l:$t,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],d=n[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ye:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new k,r=[],s=[],o=[],a=new k,l=new De;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(et(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(et(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xs=class extends Pn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ll=class extends xs{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nu(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Xa=new k,vh=new nu,yh=new nu,Mh=new nu,vs=class extends Pn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Xa.subVectors(r[0],r[1]).add(r[0]),c=Xa);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Xa.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),vh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),yh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Mh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),yh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Mh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(vh.calc(l),yh.calc(l),Mh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xd(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function ig(i,e){let t=1-i;return t*t*e}function rg(i,e){return 2*(1-i)*i*e}function sg(i,e){return i*i*e}function $s(i,e,t,n){return ig(i,e)+rg(i,t)+sg(i,n)}function og(i,e){let t=1-i;return t*t*t*e}function ag(i,e){let t=1-i;return 3*t*t*i*e}function lg(i,e){return 3*(1-i)*i*i*e}function cg(i,e){return i*i*i*e}function eo(i,e,t,n,r){return og(i,e)+ag(i,t)+lg(i,n)+cg(i,r)}var vo=class extends Pn{constructor(e=new ye,t=new ye,n=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,r.x,s.x,o.x,a.x),eo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends Pn{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(eo(e,r.x,s.x,o.x,a.x),eo(e,r.y,s.y,o.y,a.y),eo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yo=class extends Pn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Pn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mo=class extends Pn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set($s(e,r.x,s.x,o.x),$s(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Pn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set($s(e,r.x,s.x,o.x),$s(e,r.y,s.y,o.y),$s(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Xd(a,l.x,c.x,h.x,u.x),Xd(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},ul=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:vs,CubicBezierCurve:vo,CubicBezierCurve3:cl,EllipseCurve:xs,LineCurve:yo,LineCurve3:hl,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:_o,SplineCurve:bo}),dl=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ul[r.type]().fromJSON(r))}return this}},So=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new yo(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Mo(this.currentPoint.clone(),new ye(e,t),new ye(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new vo(this.currentPoint.clone(),new ye(e,t),new ye(n,r),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new xs(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var zt=class i extends je{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;_(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function _(){let M=new k,w=new k,A=0,C=(t-e)/n;for(let b=0;b<=s;b++){let y=[],v=b/s,T=v*(t-e)+e;for(let I=0;I<=r;I++){let R=I/r,D=R*l+a,P=Math.sin(D),E=Math.cos(D);w.x=T*P,w.y=-v*n+m,w.z=T*E,u.push(w.x,w.y,w.z),M.set(P,C,E).normalize(),d.push(M.x,M.y,M.z),f.push(R,1-v),y.push(g++)}x.push(y)}for(let b=0;b<r;b++)for(let y=0;y<s;y++){let v=x[y][b],T=x[y+1][b],I=x[y+1][b+1],R=x[y][b+1];(e>0||y!==0)&&(h.push(v,T,R),A+=3),(t>0||y!==s-1)&&(h.push(T,I,R),A+=3)}c.addGroup(p,A,0),p+=A}function S(M){let w=g,A=new ye,C=new k,b=0,y=M===!0?e:t,v=M===!0?1:-1;for(let I=1;I<=r;I++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let T=g;for(let I=0;I<=r;I++){let D=I/r*l+a,P=Math.cos(D),E=Math.sin(D);C.x=y*E,C.y=m*v,C.z=y*P,u.push(C.x,C.y,C.z),d.push(0,v,0),A.x=P*.5+.5,A.y=E*.5*v+.5,f.push(A.x,A.y),g++}for(let I=0;I<r;I++){let R=w+I,D=T+I;M===!0?h.push(D,D+1,R):h.push(D+1,D,R),b+=3}c.addGroup(p,b,M===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var wo=class i extends je{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new Be(s,3)),this.setAttribute("normal",new Be(s.slice(),3)),this.setAttribute("uv",new Be(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new k,M=new k,w=new k;for(let A=0;A<t.length;A+=3)f(t[A+0],S),f(t[A+1],M),f(t[A+2],w),l(S,M,w,_)}function l(_,S,M,w){let A=w+1,C=[];for(let b=0;b<=A;b++){C[b]=[];let y=_.clone().lerp(M,b/A),v=S.clone().lerp(M,b/A),T=A-b;for(let I=0;I<=T;I++)I===0&&b===A?C[b][I]=y:C[b][I]=y.clone().lerp(v,I/T)}for(let b=0;b<A;b++)for(let y=0;y<2*(A-b)-1;y++){let v=Math.floor(y/2);y%2===0?(d(C[b][v+1]),d(C[b+1][v]),d(C[b][v])):(d(C[b][v+1]),d(C[b+1][v+1]),d(C[b+1][v]))}}function c(_){let S=new k;for(let M=0;M<s.length;M+=3)S.x=s[M+0],S.y=s[M+1],S.z=s[M+2],S.normalize().multiplyScalar(_),s[M+0]=S.x,s[M+1]=S.y,s[M+2]=S.z}function h(){let _=new k;for(let S=0;S<s.length;S+=3){_.x=s[S+0],_.y=s[S+1],_.z=s[S+2];let M=m(_)/2/Math.PI+.5,w=p(_)/Math.PI+.5;o.push(M,1-w)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let S=o[_+0],M=o[_+2],w=o[_+4],A=Math.max(S,M,w),C=Math.min(S,M,w);A>.9&&C<.1&&(S<.2&&(o[_+0]+=1),M<.2&&(o[_+2]+=1),w<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,S){let M=_*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){let _=new k,S=new k,M=new k,w=new k,A=new ye,C=new ye,b=new ye;for(let y=0,v=0;y<s.length;y+=9,v+=6){_.set(s[y+0],s[y+1],s[y+2]),S.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),A.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),b.set(o[v+4],o[v+5]),w.copy(_).add(S).add(M).divideScalar(3);let T=m(w);x(A,v+0,_,T),x(C,v+2,S,T),x(b,v+4,M,T)}}function x(_,S,M,w){w<0&&_.x===1&&(o[S]=_.x-1),M.x===0&&M.z===0&&(o[S]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ys=class extends So{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new So().fromJSON(r))}return this}},hg={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Hf(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,f;if(n&&(s=mg(i,e,s,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<r;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return To(s,o,t,a,l,f,0),o}};function Hf(i,e,t,n,r){let s,o;if(r===Ag(i,e,t,n)>0)for(s=e;s<t;s+=n)o=qd(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=qd(s,i[s],i[s+1],o);return o&&xc(o,o.next)&&(Eo(o),o=o.next),o}function Er(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(xc(t,t.next)||Et(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function To(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Mg(i,n,r,s);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?dg(i,n,r,s):ug(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Eo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=fg(Er(i),e,t),To(i,e,t,n,r,s,2)):o===2&&pg(i,e,t,n,r,s):To(Er(i),e,t,n,r,s,1);break}}}function ug(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=r<s?r<o?r:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&os(r,a,s,l,o,c,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dg(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Et(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=Rh(f,g,e,t,n),_=Rh(x,m,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=p&&M&&M.z<=_;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&os(a,h,l,u,c,d,S.x,S.y)&&Et(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&os(a,h,l,u,c,d,M.x,M.y)&&Et(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==r&&S!==o&&os(a,h,l,u,c,d,S.x,S.y)&&Et(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&os(a,h,l,u,c,d,M.x,M.y)&&Et(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function fg(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!xc(r,s)&&Wf(r,n,n.next,s)&&Ao(r,s)&&Ao(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Eo(n),Eo(n.next),n=i=s),n=n.next}while(n!==i);return Er(n)}function pg(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sg(o,a)){let l=Xf(o,a);o=Er(o,o.next),l=Er(l,l.next),To(o,e,t,n,r,s,0),To(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function mg(i,e,t,n){let r=[],s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Hf(i,a,l,n,!1),c===c.next&&(c.steiner=!0),r.push(bg(c));for(r.sort(gg),s=0;s<r.length;s++)t=xg(r[s],t);return t}function gg(i,e){return i.x-e.x}function xg(i,e){let t=vg(i,e);if(!t)return e;let n=Xf(t,i);return Er(n,n.next),Er(t,t.next)}function vg(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,r=t.x<t.next.x?t:t.next,d===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0,u;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&os(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(s-t.x),Ao(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&yg(r,t)))&&(r=t,h=u)),t=t.next;while(t!==a);return r}function yg(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function Mg(i,e,t,n){let r=i;do r.z===0&&(r.z=Rh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,_g(r)}function _g(i){let e,t,n,r,s,o,a,l,c=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(o>1);return i}function Rh(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function bg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function os(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Sg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!wg(i,e)&&(Ao(i,e)&&Ao(e,i)&&Tg(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||xc(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function xc(i,e){return i.x===e.x&&i.y===e.y}function Wf(i,e,t,n){let r=Ya(Et(i,e,t)),s=Ya(Et(i,e,n)),o=Ya(Et(t,n,i)),a=Ya(Et(t,n,e));return!!(r!==s&&o!==a||r===0&&qa(i,t,e)||s===0&&qa(i,n,e)||o===0&&qa(t,i,n)||a===0&&qa(t,e,n))}function qa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ya(i){return i>0?1:i<0?-1:0}function wg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ao(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function Tg(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xf(i,e){let t=new Ih(i.i,i.x,i.y),n=new Ih(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function qd(i,e,t,n){let r=new Ih(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ih(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ag(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var ls=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Yd(e),Zd(n,e);let o=e.length;t.forEach(Yd);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Zd(n,t[l]);let a=hg.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Yd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Co=class i extends je{constructor(e=new ys([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Be(r,3)),this.setAttribute("uv",new Be(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Eg,S,M=!1,w,A,C,b;p&&(S=p.getSpacedPoints(h),M=!0,d=!1,w=p.computeFrenetFrames(h,!1),A=new k,C=new k,b=new k),d||(m=0,f=0,g=0,x=0);let y=a.extractPoints(c),v=y.shape,T=y.holes;if(!ls.isClockWise(v)){v=v.reverse();for(let ie=0,re=T.length;ie<re;ie++){let F=T[ie];ls.isClockWise(F)&&(T[ie]=F.reverse())}}let R=ls.triangulateShape(v,T),D=v;for(let ie=0,re=T.length;ie<re;ie++){let F=T[ie];v=v.concat(F)}function P(ie,re,F){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(re,F)}let E=v.length,N=R.length;function B(ie,re,F){let xe,se,me,ae=ie.x-re.x,Me=ie.y-re.y,ve=F.x-ie.x,z=F.y-ie.y,U=ae*ae+Me*Me,te=ae*z-Me*ve;if(Math.abs(te)>Number.EPSILON){let he=Math.sqrt(U),fe=Math.sqrt(ve*ve+z*z),oe=re.x-Me/he,we=re.y+ae/he,pe=F.x-z/fe,be=F.y+ve/fe,He=((pe-oe)*z-(be-we)*ve)/(ae*z-Me*ve);xe=oe+ae*He-ie.x,se=we+Me*He-ie.y;let de=xe*xe+se*se;if(de<=2)return new ye(xe,se);me=Math.sqrt(de/2)}else{let he=!1;ae>Number.EPSILON?ve>Number.EPSILON&&(he=!0):ae<-Number.EPSILON?ve<-Number.EPSILON&&(he=!0):Math.sign(Me)===Math.sign(z)&&(he=!0),he?(xe=-Me,se=ae,me=Math.sqrt(U)):(xe=ae,se=Me,me=Math.sqrt(U/2))}return new ye(xe/me,se/me)}let L=[];for(let ie=0,re=D.length,F=re-1,xe=ie+1;ie<re;ie++,F++,xe++)F===re&&(F=0),xe===re&&(xe=0),L[ie]=B(D[ie],D[F],D[xe]);let H=[],X,Z=L.concat();for(let ie=0,re=T.length;ie<re;ie++){let F=T[ie];X=[];for(let xe=0,se=F.length,me=se-1,ae=xe+1;xe<se;xe++,me++,ae++)me===se&&(me=0),ae===se&&(ae=0),X[xe]=B(F[xe],F[me],F[ae]);H.push(X),Z=Z.concat(X)}for(let ie=0;ie<m;ie++){let re=ie/m,F=f*Math.cos(re*Math.PI/2),xe=g*Math.sin(re*Math.PI/2)+x;for(let se=0,me=D.length;se<me;se++){let ae=P(D[se],L[se],xe);$(ae.x,ae.y,-F)}for(let se=0,me=T.length;se<me;se++){let ae=T[se];X=H[se];for(let Me=0,ve=ae.length;Me<ve;Me++){let z=P(ae[Me],X[Me],xe);$(z.x,z.y,-F)}}}let W=g+x;for(let ie=0;ie<E;ie++){let re=d?P(v[ie],Z[ie],W):v[ie];M?(C.copy(w.normals[0]).multiplyScalar(re.x),A.copy(w.binormals[0]).multiplyScalar(re.y),b.copy(S[0]).add(C).add(A),$(b.x,b.y,b.z)):$(re.x,re.y,0)}for(let ie=1;ie<=h;ie++)for(let re=0;re<E;re++){let F=d?P(v[re],Z[re],W):v[re];M?(C.copy(w.normals[ie]).multiplyScalar(F.x),A.copy(w.binormals[ie]).multiplyScalar(F.y),b.copy(S[ie]).add(C).add(A),$(b.x,b.y,b.z)):$(F.x,F.y,u/h*ie)}for(let ie=m-1;ie>=0;ie--){let re=ie/m,F=f*Math.cos(re*Math.PI/2),xe=g*Math.sin(re*Math.PI/2)+x;for(let se=0,me=D.length;se<me;se++){let ae=P(D[se],L[se],xe);$(ae.x,ae.y,u+F)}for(let se=0,me=T.length;se<me;se++){let ae=T[se];X=H[se];for(let Me=0,ve=ae.length;Me<ve;Me++){let z=P(ae[Me],X[Me],xe);M?$(z.x,z.y+S[h-1].y,S[h-1].x+F):$(z.x,z.y,u+F)}}}G(),V();function G(){let ie=r.length/3;if(d){let re=0,F=E*re;for(let xe=0;xe<N;xe++){let se=R[xe];q(se[2]+F,se[1]+F,se[0]+F)}re=h+m*2,F=E*re;for(let xe=0;xe<N;xe++){let se=R[xe];q(se[0]+F,se[1]+F,se[2]+F)}}else{for(let re=0;re<N;re++){let F=R[re];q(F[2],F[1],F[0])}for(let re=0;re<N;re++){let F=R[re];q(F[0]+E*h,F[1]+E*h,F[2]+E*h)}}n.addGroup(ie,r.length/3-ie,0)}function V(){let ie=r.length/3,re=0;Q(D,re),re+=D.length;for(let F=0,xe=T.length;F<xe;F++){let se=T[F];Q(se,re),re+=se.length}n.addGroup(ie,r.length/3-ie,1)}function Q(ie,re){let F=ie.length;for(;--F>=0;){let xe=F,se=F-1;se<0&&(se=ie.length-1);for(let me=0,ae=h+m*2;me<ae;me++){let Me=E*me,ve=E*(me+1),z=re+xe+Me,U=re+se+Me,te=re+se+ve,he=re+xe+ve;K(z,U,te,he)}}}function $(ie,re,F){l.push(ie),l.push(re),l.push(F)}function q(ie,re,F){J(ie),J(re),J(F);let xe=r.length/3,se=_.generateTopUV(n,r,xe-3,xe-2,xe-1);Y(se[0]),Y(se[1]),Y(se[2])}function K(ie,re,F,xe){J(ie),J(re),J(xe),J(re),J(F),J(xe);let se=r.length/3,me=_.generateSideWallUV(n,r,se-6,se-3,se-2,se-1);Y(me[0]),Y(me[1]),Y(me[3]),Y(me[1]),Y(me[2]),Y(me[3])}function J(ie){r.push(l[ie*3+0]),r.push(l[ie*3+1]),r.push(l[ie*3+2])}function Y(ie){s.push(ie.x),s.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Cg(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ul[r.type]().fromJSON(r)),new i(n,e.options)}},Eg={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new ye(s,o),new ye(a,l),new ye(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[r*3],f=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-u),new ye(d,1-g),new ye(x,1-p)]:[new ye(a,1-l),new ye(h,1-u),new ye(f,1-g),new ye(m,1-p)]}};function Cg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ro=class i extends wo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Io=class i extends wo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},kt=class i extends je{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let S=0;S<c;S++){let M=S*u-s;g.push(M,-_,0),x.push(0,0,1),m.push(S/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let S=_+c*p,M=_+c*(p+1),w=_+1+c*(p+1),A=_+1+c*p;f.push(S,M,A),f.push(M,w,A)}this.setIndex(f),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Po=class i extends je{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/r,f=new k,g=new ye;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let p=s+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<r;x++){let m=x*(n+1);for(let p=0;p<n;p++){let _=p+m,S=_,M=_+n+1,w=_+n+2,A=_+1;a.push(S,M,A),a.push(M,w,A)}}this.setIndex(a),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var tn=class i extends je{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new k,d=new k,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let _=[],S=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let w=0;w<=t;w++){let A=w/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+S*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+M,1-S),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let S=h[p][_+1],M=h[p][_],w=h[p+1][_],A=h[p+1][_+1];(p!==0||o>0)&&f.push(S,M,A),(p!==n-1||l<Math.PI)&&f.push(M,w,A)}this.setIndex(f),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(x,3)),this.setAttribute("uv",new Be(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var wt=class i extends je{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new k,u=new k,d=new k;for(let f=0;f<=n;f++)for(let g=0;g<=r;g++){let x=g/r*s,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){let x=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,_=(r+1)*f+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(l,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Lo=class i extends je{constructor(e=new _o(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new ye,h=new k,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function x(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),_(),p()}function m(S){h=e.getPointAt(S/t,h);let M=o.normals[S],w=o.binormals[S];for(let A=0;A<=r;A++){let C=A/r*Math.PI*2,b=Math.sin(C),y=-Math.cos(C);l.x=y*M.x+b*w.x,l.y=y*M.y+b*w.y,l.z=y*M.z+b*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=t;S++)for(let M=1;M<=r;M++){let w=(r+1)*(S-1)+(M-1),A=(r+1)*S+(M-1),C=(r+1)*S+M,b=(r+1)*(S-1)+M;g.push(w,A,b),g.push(A,C,b)}}function _(){for(let S=0;S<=t;S++)for(let M=0;M<=r;M++)c.x=S/t,c.y=M/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var cn=class extends hi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bn=class extends cn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ms=class extends hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Za(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Cr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pl=class extends Cr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wh,endingEnd:wh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Th:s=e,a=2*t-n;break;case Ah:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Th:o=e,l=2*n-t;break;case Ah:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let w=0;w!==a;++w)s[w]=p*o[h+w]+_*o[c+w]+S*o[l+w]+M*o[u+w];return s}},ml=class extends Cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},gl=class extends Cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Za(t,this.TimeBufferType),this.values=Za(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Za(e.times,Array),values:Za(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case to:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case Ka:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Rg(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ka,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=$a;var ir=class extends kn{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=to;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends kn{};xl.prototype.ValueTypeName="color";var vl=class extends kn{};vl.prototype.ValueTypeName="number";var yl=class extends Cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Rn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Do=class extends kn{InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var rr=class extends kn{constructor(e,t,n){super(e,t,n)}};rr.prototype.ValueTypeName="string";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=to;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends kn{};Ml.prototype.ValueTypeName="vector";var Uo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},_l=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},qf=new _l,Rr=class{constructor(e){this.manager=e!==void 0?e:qf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Rr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ii={},Ph=class extends Error{constructor(e,t){super(e),this.response=t}},bl=class extends Rr{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Uo.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Ii[e]!==void 0){Ii[e].push({onLoad:t,onProgress:n,onError:r});return}Ii[e]=[],Ii[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Ii[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){_();function _(){u.read().then(({done:S,value:M})=>{if(S)p.close();else{x+=M.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let A=0,C=h.length;A<C;A++){let b=h[A];b.onProgress&&b.onProgress(w)}p.enqueue(M),_()}},S=>{p.error(S)})}}});return new Response(m)}else throw new Ph(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Uo.add(e,c);let h=Ii[e];delete Ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Ii[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ii[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var No=class extends Rr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Uo.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=cs("img");function l(){h(),Uo.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Fo=class extends Rr{constructor(e){super(e)}load(e,t,n,r){let s=this,o=new ui,a=new bl(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:li,o.wrapT=c.wrapT!==void 0?c.wrapT:li,o.magFilter=c.magFilter!==void 0?c.magFilter:Mt,o.minFilter=c.minFilter!==void 0?c.minFilter:Mt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=Ln),c.mipmapCount===1&&(o.minFilter=Mt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,r),o}};var Ir=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bo=class extends Ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_h=new De,Kd=new k,jd=new k,Oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kd),jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jd),t.updateMatrixWorld(),_h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_h),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lh=class extends Oo{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=wr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},zo=class extends Ir{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Lh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jd=new De,js=new k,bh=new k,Dh=class extends Oo{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),js.setFromMatrixPosition(e.matrixWorld),n.position.copy(js),bh.copy(n.position),bh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bh),n.updateMatrixWorld(),r.makeTranslation(-js.x,-js.y,-js.z),Jd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jd)}},_s=class extends Ir{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pr=class extends co{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=class extends Oo{constructor(){super(new Pr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ko=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vo=class extends je{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Sl=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Go=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Qd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Qd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Qd(){return performance.now()}var iu="\\[\\]\\.:\\/",Ig=new RegExp("["+iu+"]","g"),ru="[^"+iu+"]",Pg="[^"+iu.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",ru),Dg=/(WCOD+)?/.source.replace("WCOD",Pg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),Fg=new RegExp("^"+Lg+Dg+Ug+Ng+"$"),Bg=["material","materials","bones","map"],Nh=class{constructor(e,t,n){let r=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(e){let t=Fg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Bg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Nh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);function su(i,e,t,n){let r=Og(n);switch(t){case Wh:return i*e;case qh:return i*e;case Yh:return i*e*2;case kl:return i*e/r.components*r.byteLength;case Vl:return i*e/r.components*r.byteLength;case Zh:return i*e*2/r.components*r.byteLength;case Gl:return i*e*2/r.components*r.byteLength;case Xh:return i*e*3/r.components*r.byteLength;case nn:return i*e*4/r.components*r.byteLength;case Hl:return i*e*4/r.components*r.byteLength;case qo:case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zo:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:case Yl:return Math.max(i,16)*Math.max(e,8)/4;case Wl:case ql:return Math.max(i,8)*Math.max(e,8)/2;case Zl:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jo:case uc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Kh:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Og(i){switch(i){case Vn:case Vh:return{byteLength:1,components:1};case Ss:case Gh:case Zt:return{byteLength:2,components:1};case Ol:case zl:return{byteLength:2,components:4};case pi:case Bl:case hn:return{byteLength:4,components:1};case Hh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);function gp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Gg(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wg=`#ifdef USE_ALPHAHASH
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
#endif`,Xg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kg=`#ifdef USE_AOMAP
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
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Qg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$g=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,e1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n1=`#ifdef USE_IRIDESCENCE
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
#endif`,i1=`#ifdef USE_BUMPMAP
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
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d1=`#define PI 3.141592653589793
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
} // validated`,f1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p1=`vec3 transformedNormal = objectNormal;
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
#endif`,m1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",M1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,S1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I1=`#ifdef USE_GRADIENTMAP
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
}`,P1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,L1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,U1=`uniform bool receiveShadow;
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
#endif`,N1=`#ifdef USE_ENVMAP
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
#endif`,F1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k1=`PhysicalMaterial material;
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
#endif`,V1=`struct PhysicalMaterial {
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
}`,G1=`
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
#endif`,H1=`#if defined( RE_IndirectDiffuse )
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
#endif`,W1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q1=`#if defined( USE_POINTS_UV )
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
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ex=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ox=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ax=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ux=`#ifdef USE_NORMALMAP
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
#endif`,dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ax=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ex=`float getShadowMask() {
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
}`,Cx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Ix=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Lx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fx=`#ifdef USE_TRANSMISSION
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
#endif`,Bx=`#ifdef USE_TRANSMISSION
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hx=`uniform sampler2D t2D;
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
}`,Wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`#include <common>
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
}`,Kx=`#if DEPTH_PACKING == 3200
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
}`,jx=`#define DISTANCE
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
}`,Jx=`#define DISTANCE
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`uniform float scale;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 diffuse;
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
}`,rv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,ov=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,lv=`#define NORMAL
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
}`,cv=`#define NORMAL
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
}`,hv=`#define PHONG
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
}`,uv=`#define PHONG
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
}`,dv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
}`,pv=`#define TOON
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
}`,mv=`#define TOON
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
}`,gv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,yv=`uniform vec3 color;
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
}`,Mv=`uniform float rotation;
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
}`,_v=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Hg,alphahash_pars_fragment:Wg,alphamap_fragment:Xg,alphamap_pars_fragment:qg,alphatest_fragment:Yg,alphatest_pars_fragment:Zg,aomap_fragment:Kg,aomap_pars_fragment:jg,batching_pars_vertex:Jg,batching_vertex:Qg,begin_vertex:$g,beginnormal_vertex:e1,bsdfs:t1,iridescence_fragment:n1,bumpmap_pars_fragment:i1,clipping_planes_fragment:r1,clipping_planes_pars_fragment:s1,clipping_planes_pars_vertex:o1,clipping_planes_vertex:a1,color_fragment:l1,color_pars_fragment:c1,color_pars_vertex:h1,color_vertex:u1,common:d1,cube_uv_reflection_fragment:f1,defaultnormal_vertex:p1,displacementmap_pars_vertex:m1,displacementmap_vertex:g1,emissivemap_fragment:x1,emissivemap_pars_fragment:v1,colorspace_fragment:y1,colorspace_pars_fragment:M1,envmap_fragment:_1,envmap_common_pars_fragment:b1,envmap_pars_fragment:S1,envmap_pars_vertex:w1,envmap_physical_pars_fragment:N1,envmap_vertex:T1,fog_vertex:A1,fog_pars_vertex:E1,fog_fragment:C1,fog_pars_fragment:R1,gradientmap_pars_fragment:I1,lightmap_pars_fragment:P1,lights_lambert_fragment:L1,lights_lambert_pars_fragment:D1,lights_pars_begin:U1,lights_toon_fragment:F1,lights_toon_pars_fragment:B1,lights_phong_fragment:O1,lights_phong_pars_fragment:z1,lights_physical_fragment:k1,lights_physical_pars_fragment:V1,lights_fragment_begin:G1,lights_fragment_maps:H1,lights_fragment_end:W1,logdepthbuf_fragment:X1,logdepthbuf_pars_fragment:q1,logdepthbuf_pars_vertex:Y1,logdepthbuf_vertex:Z1,map_fragment:K1,map_pars_fragment:j1,map_particle_fragment:J1,map_particle_pars_fragment:Q1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:ex,morphinstance_vertex:tx,morphcolor_vertex:nx,morphnormal_vertex:ix,morphtarget_pars_vertex:rx,morphtarget_vertex:sx,normal_fragment_begin:ox,normal_fragment_maps:ax,normal_pars_fragment:lx,normal_pars_vertex:cx,normal_vertex:hx,normalmap_pars_fragment:ux,clearcoat_normal_fragment_begin:dx,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:px,iridescence_pars_fragment:mx,opaque_fragment:gx,packing:xx,premultiplied_alpha_fragment:vx,project_vertex:yx,dithering_fragment:Mx,dithering_pars_fragment:_x,roughnessmap_fragment:bx,roughnessmap_pars_fragment:Sx,shadowmap_pars_fragment:wx,shadowmap_pars_vertex:Tx,shadowmap_vertex:Ax,shadowmask_pars_fragment:Ex,skinbase_vertex:Cx,skinning_pars_vertex:Rx,skinning_vertex:Ix,skinnormal_vertex:Px,specularmap_fragment:Lx,specularmap_pars_fragment:Dx,tonemapping_fragment:Ux,tonemapping_pars_fragment:Nx,transmission_fragment:Fx,transmission_pars_fragment:Bx,uv_pars_fragment:Ox,uv_pars_vertex:zx,uv_vertex:kx,worldpos_vertex:Vx,background_vert:Gx,background_frag:Hx,backgroundCube_vert:Wx,backgroundCube_frag:Xx,cube_vert:qx,cube_frag:Yx,depth_vert:Zx,depth_frag:Kx,distanceRGBA_vert:jx,distanceRGBA_frag:Jx,equirect_vert:Qx,equirect_frag:$x,linedashed_vert:ev,linedashed_frag:tv,meshbasic_vert:nv,meshbasic_frag:iv,meshlambert_vert:rv,meshlambert_frag:sv,meshmatcap_vert:ov,meshmatcap_frag:av,meshnormal_vert:lv,meshnormal_frag:cv,meshphong_vert:hv,meshphong_frag:uv,meshphysical_vert:dv,meshphysical_frag:fv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:xv,shadow_vert:vv,shadow_frag:yv,sprite_vert:Mv,sprite_frag:_v},Ae={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},gi={basic:{uniforms:un([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:un([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Le(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:un([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:un([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:un([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Le(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:un([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:un([Ae.points,Ae.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:un([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:un([Ae.common,Ae.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:un([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:un([Ae.sprite,Ae.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:un([Ae.common,Ae.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:un([Ae.lights,Ae.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};gi.physical={uniforms:un([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var vc={r:0,b:0,g:0},Br=new In,bv=new De;function Sv(i,e,t,n,r,s,o){let a=new Le(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(S){let M=S.isScene===!0?S.background:null;return M&&M.isTexture&&(M=(S.backgroundBlurriness>0?t:e).get(M)),M}function x(S){let M=!1,w=g(S);w===null?p(a,l):w&&w.isColor&&(p(w,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,M){let w=g(M);w&&(w.isCubeTexture||w.mapping===Wo)?(h===void 0&&(h=new Ve(new mn(1,1,1),new nt({name:"BackgroundCubeMaterial",uniforms:Fr(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Br.copy(M.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bv.makeRotationFromEuler(Br)),h.material.toneMapped=st.getTransfer(w.colorSpace)!==mt,(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ve(new kt(2,2),new nt({name:"BackgroundMaterial",uniforms:Fr(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=st.getTransfer(w.colorSpace)!==mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,M){S.getRGB(vc,tu(i)),n.buffers.color.setClear(vc.r,vc.g,vc.b,M,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:x,addToRenderList:m,dispose:_}}function wv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(v,T,I,R,D){let P=!1,E=u(R,I,T);s!==E&&(s=E,c(s.object)),P=f(v,R,I,D),P&&g(v,R,I,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,M(v,T,I,R),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,T,I){let R=I.wireframe===!0,D=n[v.id];D===void 0&&(D={},n[v.id]=D);let P=D[T.id];P===void 0&&(P={},D[T.id]=P);let E=P[R];return E===void 0&&(E=d(l()),P[R]=E),E}function d(v){let T=[],I=[],R=[];for(let D=0;D<t;D++)T[D]=0,I[D]=0,R[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:R,object:v,attributes:{},index:null}}function f(v,T,I,R){let D=s.attributes,P=T.attributes,E=0,N=I.getAttributes();for(let B in N)if(N[B].location>=0){let H=D[B],X=P[B];if(X===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(X=v.instanceColor)),H===void 0||H.attribute!==X||X&&H.data!==X.data)return!0;E++}return s.attributesNum!==E||s.index!==R}function g(v,T,I,R){let D={},P=T.attributes,E=0,N=I.getAttributes();for(let B in N)if(N[B].location>=0){let H=P[B];H===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(H=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(H=v.instanceColor));let X={};X.attribute=H,H&&H.data&&(X.data=H.data),D[B]=X,E++}s.attributes=D,s.attributesNum=E,s.index=R}function x(){let v=s.newAttributes;for(let T=0,I=v.length;T<I;T++)v[T]=0}function m(v){p(v,0)}function p(v,T){let I=s.newAttributes,R=s.enabledAttributes,D=s.attributeDivisors;I[v]=1,R[v]===0&&(i.enableVertexAttribArray(v),R[v]=1),D[v]!==T&&(i.vertexAttribDivisor(v,T),D[v]=T)}function _(){let v=s.newAttributes,T=s.enabledAttributes;for(let I=0,R=T.length;I<R;I++)T[I]!==v[I]&&(i.disableVertexAttribArray(I),T[I]=0)}function S(v,T,I,R,D,P,E){E===!0?i.vertexAttribIPointer(v,T,I,D,P):i.vertexAttribPointer(v,T,I,R,D,P)}function M(v,T,I,R){x();let D=R.attributes,P=I.getAttributes(),E=T.defaultAttributeValues;for(let N in P){let B=P[N];if(B.location>=0){let L=D[N];if(L===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(L=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(L=v.instanceColor)),L!==void 0){let H=L.normalized,X=L.itemSize,Z=e.get(L);if(Z===void 0)continue;let W=Z.buffer,G=Z.type,V=Z.bytesPerElement,Q=G===i.INT||G===i.UNSIGNED_INT||L.gpuType===Bl;if(L.isInterleavedBufferAttribute){let $=L.data,q=$.stride,K=L.offset;if($.isInstancedInterleavedBuffer){for(let J=0;J<B.locationSize;J++)p(B.location+J,$.meshPerAttribute);v.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let J=0;J<B.locationSize;J++)m(B.location+J);i.bindBuffer(i.ARRAY_BUFFER,W);for(let J=0;J<B.locationSize;J++)S(B.location+J,X/B.locationSize,G,H,q*V,(K+X/B.locationSize*J)*V,Q)}else{if(L.isInstancedBufferAttribute){for(let $=0;$<B.locationSize;$++)p(B.location+$,L.meshPerAttribute);v.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let $=0;$<B.locationSize;$++)m(B.location+$);i.bindBuffer(i.ARRAY_BUFFER,W);for(let $=0;$<B.locationSize;$++)S(B.location+$,X/B.locationSize,G,H,X*V,X/B.locationSize*$*V,Q)}}else if(E!==void 0){let H=E[N];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(B.location,H);break;case 3:i.vertexAttrib3fv(B.location,H);break;case 4:i.vertexAttrib4fv(B.location,H);break;default:i.vertexAttrib1fv(B.location,H)}}}}_()}function w(){b();for(let v in n){let T=n[v];for(let I in T){let R=T[I];for(let D in R)h(R[D].object),delete R[D];delete T[I]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let T=n[v.id];for(let I in T){let R=T[I];for(let D in R)h(R[D].object),delete R[D];delete T[I]}delete n[v.id]}function C(v){for(let T in n){let I=n[T];if(I[v.id]===void 0)continue;let R=I[v.id];for(let D in R)h(R[D].object),delete R[D];delete I[v.id]}}function b(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:b,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Tv(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Av(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==nn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let b=C===Zt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Vn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==hn&&!b)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:w,maxSamples:A}}function Ev(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ai,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||r;return r=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let _=s?0:n,S=_*4,M=p.clippingState||null;l.value=M,M=h(g,d,S,f);for(let w=0;w!==S;++w)M[w]=t[w];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==x;++S,M+=4)o.copy(u[S]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Cv(i){let e=new WeakMap;function t(o,a){return a===Ul?o.mapping=Lr:a===Nl&&(o.mapping=Dr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ul||a===Nl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new rl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var As=4,Yf=[.125,.215,.35,.446,.526,.582],kr=20,ou=new Pr,Zf=new Le,au=null,lu=0,cu=0,hu=!1,zr=(1+Math.sqrt(5))/2,Ts=1/zr,Kf=[new k(-zr,Ts,0),new k(zr,Ts,0),new k(-Ts,0,zr),new k(Ts,0,zr),new k(0,zr,-Ts),new k(0,zr,Ts),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Cs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){au=this._renderer.getRenderTarget(),lu=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(au,lu,cu),this._renderer.xr.enabled=hu,e.scissorTest=!1,yc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),au=this._renderer.getRenderTarget(),lu=this._renderer.getActiveCubeFace(),cu=this._renderer.getActiveMipmapLevel(),hu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:Zt,format:nn,colorSpace:Di,depthBuffer:!1},r=jf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rv(s)),this._blurMaterial=Iv(s,e,t)}return r}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,ou)}_sceneToCubeUV(e,t,n,r){let a=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Zf),h.toneMapping=Fi,h.autoClear=!1;let f=new en({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1}),g=new Ve(new mn,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Zf),x=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):_===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let S=this._cubeSize;yc(r,_*S,p>2?S:0,S,S),h.setRenderTarget(r),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Lr||e.mapping===Dr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ve(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;yc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ou)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kf[(r-s-1)%Kf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ve(this._lodPlanes[r],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*kr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):kr;m>kr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${kr}`);let p=[],_=0;for(let C=0;C<kr;++C){let b=C/x,y=Math.exp(-b*b/2);p.push(y),C===0?_+=y:C<m&&(_+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let M=this._sizeLods[r],w=3*M*(r>S-As?r-S+As:0),A=4*(this._cubeSize-M);yc(t,w,A,3*M,2*M),l.setRenderTarget(t),l.render(u,ou)}};function Rv(i){let e=[],t=[],n=[],r=i,s=i-As+1+Yf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-As?l=Yf[o-i+As-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let A=0;A<f;A++){let C=A%3*2/3-1,b=A>2?0:-1,y=[C,b,0,C+2/3,b,0,C+2/3,b+1,0,C,b,0,C+2/3,b+1,0,C,b+1,0];_.set(y,x*g*A),S.set(d,m*g*A);let v=[A,A,A,A,A,A];M.set(v,p*g*A)}let w=new je;w.setAttribute("position",new ot(_,x)),w.setAttribute("uv",new ot(S,m)),w.setAttribute("faceIndex",new ot(M,p)),e.push(w),r>As&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jf(i,e,t){let n=new Vt(i,e,t);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Iv(i,e,t){let n=new Float32Array(kr),r=new k(0,1,0);return new nt({name:"SphericalGaussianBlur",defines:{n:kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Jf(){return new nt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mu(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Qf(){return new nt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Mu(){return`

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
	`}function Pv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ul||l===Nl,h=l===Lr||l===Dr;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Cs(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new Cs(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Lv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Nr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Dv(i,e,t,n){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let _=f.array;x=f.version;for(let S=0,M=_.length;S<M;S+=3){let w=_[S+0],A=_[S+1],C=_[S+2];d.push(w,A,A,C,C,w)}}else if(g!==void 0){let _=g.array;x=g.version;for(let S=0,M=_.length/3-1;S<M;S+=3){let w=S+0,A=S+1,C=S+2;d.push(w,A,A,C,C,w)}}else return;let m=new(eu(d)?lo:ao)(d,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Uv(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*x[_];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Nv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Fv(i,e,t){let n=new WeakMap,r=new tt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*w*4*u),C=new so(A,M,w,u);C.type=hn,C.needsUpdate=!0;let b=S*4;for(let v=0;v<u;v++){let T=m[v],I=p[v],R=_[v],D=M*w*4*v;for(let P=0;P<T.count;P++){let E=P*b;f===!0&&(r.fromBufferAttribute(T,P),A[D+E+0]=r.x,A[D+E+1]=r.y,A[D+E+2]=r.z,A[D+E+3]=0),g===!0&&(r.fromBufferAttribute(I,P),A[D+E+4]=r.x,A[D+E+5]=r.y,A[D+E+6]=r.z,A[D+E+7]=0),x===!0&&(r.fromBufferAttribute(R,P),A[D+E+8]=r.x,A[D+E+9]=r.y,A[D+E+10]=r.z,A[D+E+11]=R.itemSize===4?r.w:1)}}d={count:u,texture:C,size:new ye(M,w)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Bv(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var xp=new St,$f=new Ar(1,1),vp=new so,yp=new hs,Mp=new ho,ep=[],tp=[],np=new Float32Array(16),ip=new Float32Array(9),rp=new Float32Array(4);function Rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=ep[r];if(s===void 0&&(s=new Float32Array(r),ep[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bc(i,e){let t=tp[e];t===void 0&&(t=new Int32Array(e),tp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ov(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function Gv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;rp.set(n),i.uniformMatrix2fv(this.addr,!1,rp),Ht(t,n)}}function Hv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;ip.set(n),i.uniformMatrix3fv(this.addr,!1,ip),Ht(t,n)}}function Wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;np.set(n),i.uniformMatrix4fv(this.addr,!1,np),Ht(t,n)}}function Xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function $v(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?($f.compareFunction=Jh,s=$f):s=xp,t.setTexture2D(e||s,r)}function ey(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||yp,r)}function ty(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Mp,r)}function ny(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||vp,r)}function iy(i){switch(i){case 5126:return Ov;case 35664:return zv;case 35665:return kv;case 35666:return Vv;case 35674:return Gv;case 35675:return Hv;case 35676:return Wv;case 5124:case 35670:return Xv;case 35667:case 35671:return qv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return Kv;case 36294:return jv;case 36295:return Jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return ey;case 35680:case 36300:case 36308:case 36293:return ty;case 36289:case 36303:case 36311:case 36292:return ny}}function ry(i,e){i.uniform1fv(this.addr,e)}function sy(i,e){let t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function oy(i,e){let t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function ay(i,e){let t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function ly(i,e){let t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function cy(i,e){let t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hy(i,e){let t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function uy(i,e){i.uniform1iv(this.addr,e)}function dy(i,e){i.uniform2iv(this.addr,e)}function fy(i,e){i.uniform3iv(this.addr,e)}function py(i,e){i.uniform4iv(this.addr,e)}function my(i,e){i.uniform1uiv(this.addr,e)}function gy(i,e){i.uniform2uiv(this.addr,e)}function xy(i,e){i.uniform3uiv(this.addr,e)}function vy(i,e){i.uniform4uiv(this.addr,e)}function yy(i,e,t){let n=this.cache,r=e.length,s=bc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||xp,s[o])}function My(i,e,t){let n=this.cache,r=e.length,s=bc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||yp,s[o])}function _y(i,e,t){let n=this.cache,r=e.length,s=bc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Mp,s[o])}function by(i,e,t){let n=this.cache,r=e.length,s=bc(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||vp,s[o])}function Sy(i){switch(i){case 5126:return ry;case 35664:return sy;case 35665:return oy;case 35666:return ay;case 35674:return ly;case 35675:return cy;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return dy;case 35668:case 35672:return fy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return xy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return by}}var du=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=iy(t.type)}},fu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sy(t.type)}},pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},uu=/(\w+)(\])?(\[|\.)?/g;function sp(i,e){i.seq.push(e),i.map[e.id]=e}function wy(i,e,t){let n=i.name,r=n.length;for(uu.lastIndex=0;;){let s=uu.exec(n),o=uu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){sp(t,c===void 0?new du(a,i,e):new fu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new pu(a),sp(t,u)),t=u}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);wy(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function op(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ty=37297,Ay=0;function Ey(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ap=new Je;function Cy(i){st._getMatrix(ap,st.workingColorSpace,i);let e=`mat3( ${ap.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case no:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Ey(i.getShaderSource(e),o)}else return r}function Ry(i,e){let t=Cy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Iy(i,e){let t;switch(e){case bf:t="Linear";break;case Sf:t="Reinhard";break;case wf:t="Cineon";break;case Dl:t="ACESFilmic";break;case Af:t="AgX";break;case Ef:t="Neutral";break;case Tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new k;function Py(){st.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),e=Mc.y.toFixed(4),t=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ly(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function Dy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Uy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Jo(i){return i!==""}function cp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ny=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(i){return i.replace(Ny,By)}var Fy=new Map;function By(i,e){let t=Xe[e];if(t===void 0){let n=Fy.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mu(t)}var Oy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function up(i){return i.replace(Oy,zy)}function zy(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function dp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ky(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bs?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function Vy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Lr:case Dr:e="ENVMAP_TYPE_CUBE";break;case Wo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Gy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Dr:e="ENVMAP_MODE_REFRACTION";break}return e}function Hy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case zh:e="ENVMAP_BLENDING_MULTIPLY";break;case Mf:e="ENVMAP_BLENDING_MIX";break;case _f:e="ENVMAP_BLENDING_ADD";break}return e}function Wy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Xy(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ky(t),c=Vy(t),h=Gy(t),u=Hy(t),d=Wy(t),f=Ly(t),g=Dy(s),x=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Jo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Jo).join(`
`),p.length>0&&(p+=`
`)):(m=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),p=[dp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Fi?Iy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Ry("linearToOutputTexel",t.outputColorSpace),Py(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Jo).join(`
`)),o=mu(o),o=cp(o,t),o=hp(o,t),a=mu(a),a=cp(a,t),a=hp(a,t),o=up(o),a=up(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=_+m+o,M=_+p+a,w=op(r,r.VERTEX_SHADER,S),A=op(r,r.FRAGMENT_SHADER,M);r.attachShader(x,w),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function C(T){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(x).trim(),R=r.getShaderInfoLog(w).trim(),D=r.getShaderInfoLog(A).trim(),P=!0,E=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,w,A);else{let N=lp(r,w,"vertex"),B=lp(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+N+`
`+B)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(R===""||D==="")&&(E=!1);E&&(T.diagnostics={runnable:P,programLog:I,vertexShader:{log:R,prefix:m},fragmentShader:{log:D,prefix:p}})}r.deleteShader(w),r.deleteShader(A),b=new Es(r,x),y=Uy(r,x)}let b;this.getUniforms=function(){return b===void 0&&C(this),b};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,Ty)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ay++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var qy=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xu(e),t.set(e,n)),n}},xu=class{constructor(e){this.id=qy++,this.code=e,this.usedTimes=0}};function Yy(i,e,t,n,r,s,o){let a=new oo,l=new gu,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,T,I,R){let D=I.fog,P=R.geometry,E=y.isMeshStandardMaterial?I.environment:null,N=(y.isMeshStandardMaterial?t:e).get(y.envMap||E),B=N&&N.mapping===Wo?N.image.height:null,L=g[y.type];y.precision!==null&&(f=r.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let H=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,X=H!==void 0?H.length:0,Z=0;P.morphAttributes.position!==void 0&&(Z=1),P.morphAttributes.normal!==void 0&&(Z=2),P.morphAttributes.color!==void 0&&(Z=3);let W,G,V,Q;if(L){let ft=gi[L];W=ft.vertexShader,G=ft.fragmentShader}else W=y.vertexShader,G=y.fragmentShader,l.update(y),V=l.getVertexShaderID(y),Q=l.getFragmentShaderID(y);let $=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),K=R.isInstancedMesh===!0,J=R.isBatchedMesh===!0,Y=!!y.map,ie=!!y.matcap,re=!!N,F=!!y.aoMap,xe=!!y.lightMap,se=!!y.bumpMap,me=!!y.normalMap,ae=!!y.displacementMap,Me=!!y.emissiveMap,ve=!!y.metalnessMap,z=!!y.roughnessMap,U=y.anisotropy>0,te=y.clearcoat>0,he=y.dispersion>0,fe=y.iridescence>0,oe=y.sheen>0,we=y.transmission>0,pe=U&&!!y.anisotropyMap,be=te&&!!y.clearcoatMap,He=te&&!!y.clearcoatNormalMap,de=te&&!!y.clearcoatRoughnessMap,Se=fe&&!!y.iridescenceMap,Ne=fe&&!!y.iridescenceThicknessMap,Oe=oe&&!!y.sheenColorMap,Ee=oe&&!!y.sheenRoughnessMap,Ze=!!y.specularMap,Ke=!!y.specularColorMap,lt=!!y.specularIntensityMap,j=we&&!!y.transmissionMap,Te=we&&!!y.thicknessMap,ue=!!y.gradientMap,ge=!!y.alphaMap,Ie=y.alphaTest>0,Re=!!y.alphaHash,Qe=!!y.extensions,Ct=Fi;y.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ct=i.toneMapping);let on={shaderID:L,shaderType:y.type,shaderName:y.name,vertexShader:W,fragmentShader:G,defines:y.defines,customVertexShaderID:V,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:J,batchingColor:J&&R._colorsTexture!==null,instancing:K,instancingColor:K&&R.instanceColor!==null,instancingMorph:K&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Di,alphaToCoverage:!!y.alphaToCoverage,map:Y,matcap:ie,envMap:re,envMapMode:re&&N.mapping,envMapCubeUVHeight:B,aoMap:F,lightMap:xe,bumpMap:se,normalMap:me,displacementMap:d&&ae,emissiveMap:Me,normalMapObjectSpace:me&&y.normalMapType===If,normalMapTangentSpace:me&&y.normalMapType===jh,metalnessMap:ve,roughnessMap:z,anisotropy:U,anisotropyMap:pe,clearcoat:te,clearcoatMap:be,clearcoatNormalMap:He,clearcoatRoughnessMap:de,dispersion:he,iridescence:fe,iridescenceMap:Se,iridescenceThicknessMap:Ne,sheen:oe,sheenColorMap:Oe,sheenRoughnessMap:Ee,specularMap:Ze,specularColorMap:Ke,specularIntensityMap:lt,transmission:we,transmissionMap:j,thicknessMap:Te,gradientMap:ue,opaque:y.transparent===!1&&y.blending===_r&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ie,alphaHash:Re,combine:y.combine,mapUv:Y&&x(y.map.channel),aoMapUv:F&&x(y.aoMap.channel),lightMapUv:xe&&x(y.lightMap.channel),bumpMapUv:se&&x(y.bumpMap.channel),normalMapUv:me&&x(y.normalMap.channel),displacementMapUv:ae&&x(y.displacementMap.channel),emissiveMapUv:Me&&x(y.emissiveMap.channel),metalnessMapUv:ve&&x(y.metalnessMap.channel),roughnessMapUv:z&&x(y.roughnessMap.channel),anisotropyMapUv:pe&&x(y.anisotropyMap.channel),clearcoatMapUv:be&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:He&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(y.sheenRoughnessMap.channel),specularMapUv:Ze&&x(y.specularMap.channel),specularColorMapUv:Ke&&x(y.specularColorMap.channel),specularIntensityMapUv:lt&&x(y.specularIntensityMap.channel),transmissionMapUv:j&&x(y.transmissionMap.channel),thicknessMapUv:Te&&x(y.thicknessMap.channel),alphaMapUv:ge&&x(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(me||U),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!P.attributes.uv&&(Y||ge),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:q,skinning:R.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Z,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Y&&y.map.isVideoTexture===!0&&st.getTransfer(y.map.colorSpace)===mt,decodeVideoTextureEmissive:Me&&y.emissiveMap.isVideoTexture===!0&&st.getTransfer(y.emissiveMap.colorSpace)===mt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===$e,flipSided:y.side===Pt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&y.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return on.vertexUv1s=c.has(1),on.vertexUv2s=c.has(2),on.vertexUv3s=c.has(3),c.clear(),on}function p(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)v.push(T),v.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(_(v,y),S(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function _(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function S(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){let v=g[y.type],T;if(v){let I=gi[v];T=sr.clone(I.uniforms)}else T=y.uniforms;return T}function w(y,v){let T;for(let I=0,R=h.length;I<R;I++){let D=h[I];if(D.cacheKey===v){T=D,++T.usedTimes;break}}return T===void 0&&(T=new Xy(i,v,y,s),h.push(T)),T}function A(y){if(--y.usedTimes===0){let v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function C(y){l.remove(y)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:w,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:b}}function Zy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ky(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function a(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(u,d,f,g,x,m){let p=o(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Ky),n.length>1&&n.sort(d||fp),r.length>1&&r.sort(d||fp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function jy(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new pp,i.set(n,[o])):r>=s.length?(o=new pp,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Le};break;case"SpotLight":t={position:new k,direction:new k,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Qy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $y=0;function eM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function tM(i){let e=new Jy,t=Qy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let r=new k,s=new De,o=new De;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,_=0,S=0,M=0,w=0,A=0,C=0;c.sort(eM);for(let y=0,v=c.length;y<v;y++){let T=c[y],I=T.color,R=T.intensity,D=T.distance,P=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=I.r*R,u+=I.g*R,d+=I.b*R;else if(T.isLightProbe){for(let E=0;E<9;E++)n.probe[E].addScaledVector(T.sh.coefficients[E],R);C++}else if(T.isDirectionalLight){let E=e.get(T);if(E.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let N=T.shadow,B=t.get(T);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=P,n.directionalShadowMatrix[f]=T.shadow.matrix,_++}n.directional[f]=E,f++}else if(T.isSpotLight){let E=e.get(T);E.position.setFromMatrixPosition(T.matrixWorld),E.color.copy(I).multiplyScalar(R),E.distance=D,E.coneCos=Math.cos(T.angle),E.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),E.decay=T.decay,n.spot[x]=E;let N=T.shadow;if(T.map&&(n.spotLightMap[w]=T.map,w++,N.updateMatrices(T),T.castShadow&&A++),n.spotLightMatrix[x]=N.matrix,T.castShadow){let B=t.get(T);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=P,M++}x++}else if(T.isRectAreaLight){let E=e.get(T);E.color.copy(I).multiplyScalar(R),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=E,m++}else if(T.isPointLight){let E=e.get(T);if(E.color.copy(T.color).multiplyScalar(T.intensity),E.distance=T.distance,E.decay=T.decay,T.castShadow){let N=T.shadow,B=t.get(T);B.shadowIntensity=N.intensity,B.shadowBias=N.bias,B.shadowNormalBias=N.normalBias,B.shadowRadius=N.radius,B.shadowMapSize=N.mapSize,B.shadowCameraNear=N.camera.near,B.shadowCameraFar=N.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=T.shadow.matrix,S++}n.point[g]=E,g++}else if(T.isHemisphereLight){let E=e.get(T);E.skyColor.copy(T.color).multiplyScalar(R),E.groundColor.copy(T.groundColor).multiplyScalar(R),n.hemi[p]=E,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let b=n.hash;(b.directionalLength!==f||b.pointLength!==g||b.spotLength!==x||b.rectAreaLength!==m||b.hemiLength!==p||b.numDirectionalShadows!==_||b.numPointShadows!==S||b.numSpotShadows!==M||b.numSpotMaps!==w||b.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,b.directionalLength=f,b.pointLength=g,b.spotLength=x,b.rectAreaLength=m,b.hemiLength=p,b.numDirectionalShadows=_,b.numPointShadows=S,b.numSpotShadows=M,b.numSpotMaps=w,b.numLightProbes=C,n.version=$y++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let S=c[p];if(S.isDirectionalLight){let M=n.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(S.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(S.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let M=n.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function mp(i){let e=new tM(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function nM(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new mp(i),e.set(r,[a])):s>=o.length?(a=new mp(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var iM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rM=`uniform sampler2D shadow_pass;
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
}`;function sM(i,e,t){let n=new tr,r=new ye,s=new ye,o=new tt,a=new Ms({depthPacking:gc}),l=new fl,c={},h=t.maxTextureSize,u={[zn]:Pt,[Pt]:zn,[$e]:$e},d=new nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:iM,fragmentShader:rM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new je;g.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ve(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let p=this.type;this.render=function(A,C,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let y=i.getRenderTarget(),v=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ti),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let R=p!==di&&this.type===di,D=p===di&&this.type!==di;for(let P=0,E=A.length;P<E;P++){let N=A[P],B=N.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let L=B.getFrameExtents();if(r.multiply(L),s.copy(B.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/L.x),r.x=s.x*L.x,B.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/L.y),r.y=s.y*L.y,B.mapSize.y=s.y)),B.map===null||R===!0||D===!0){let X=this.type!==di?{minFilter:$t,magFilter:$t}:{};B.map!==null&&B.map.dispose(),B.map=new Vt(r.x,r.y,X),B.map.texture.name=N.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let H=B.getViewportCount();for(let X=0;X<H;X++){let Z=B.getViewport(X);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),I.viewport(o),B.updateMatrices(N,X),n=B.getFrustum(),M(C,b,B.camera,N,this.type)}B.isPointLightShadow!==!0&&this.type===di&&_(B,b),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,T)};function _(A,C){let b=e.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Vt(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(C,null,b,d,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(C,null,b,f,x,null)}function S(A,C,b,y){let v=null,T=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)v=T;else if(v=b.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let I=v.uuid,R=C.uuid,D=c[I];D===void 0&&(D={},c[I]=D);let P=D[R];P===void 0&&(P=v.clone(),D[R]=P,C.addEventListener("dispose",w)),v=P}if(v.visible=C.visible,v.wireframe=C.wireframe,y===di?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,b.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let I=i.properties.get(v);I.light=b}return v}function M(A,C,b,y,v){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===di)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let R=e.update(A),D=A.material;if(Array.isArray(D)){let P=R.groups;for(let E=0,N=P.length;E<N;E++){let B=P[E],L=D[B.materialIndex];if(L&&L.visible){let H=S(A,L,y,v);A.onBeforeShadow(i,A,C,b,R,H,B),i.renderBufferDirect(b,null,R,H,A,B),A.onAfterShadow(i,A,C,b,R,H,B)}}}else if(D.visible){let P=S(A,D,y,v);A.onBeforeShadow(i,A,C,b,R,P,null),i.renderBufferDirect(b,null,R,P,A,null),A.onAfterShadow(i,A,C,b,R,P,null)}}let I=A.children;for(let R=0,D=I.length;R<D;R++)M(I[R],C,b,y,v)}function w(A){A.target.removeEventListener("dispose",w);for(let b in c){let y=c[b],v=A.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var oM={[Al]:El,[Cl]:Pl,[Rl]:Ll,[br]:Il,[El]:Al,[Pl]:Cl,[Ll]:Rl,[Il]:br};function aM(i,e){function t(){let j=!1,Te=new tt,ue=null,ge=new tt(0,0,0,0);return{setMask:function(Ie){ue!==Ie&&!j&&(i.colorMask(Ie,Ie,Ie,Ie),ue=Ie)},setLocked:function(Ie){j=Ie},setClear:function(Ie,Re,Qe,Ct,on){on===!0&&(Ie*=Ct,Re*=Ct,Qe*=Ct),Te.set(Ie,Re,Qe,Ct),ge.equals(Te)===!1&&(i.clearColor(Ie,Re,Qe,Ct),ge.copy(Te))},reset:function(){j=!1,ue=null,ge.set(-1,0,0,0)}}}function n(){let j=!1,Te=!1,ue=null,ge=null,Ie=null;return{setReversed:function(Re){if(Te!==Re){let Qe=e.get("EXT_clip_control");Te?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);let Ct=Ie;Ie=null,this.setClear(Ct)}Te=Re},getReversed:function(){return Te},setTest:function(Re){Re?$(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(Re){ue!==Re&&!j&&(i.depthMask(Re),ue=Re)},setFunc:function(Re){if(Te&&(Re=oM[Re]),ge!==Re){switch(Re){case Al:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Cl:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case Rl:i.depthFunc(i.EQUAL);break;case Il:i.depthFunc(i.GEQUAL);break;case Pl:i.depthFunc(i.GREATER);break;case Ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Re}},setLocked:function(Re){j=Re},setClear:function(Re){Ie!==Re&&(Te&&(Re=1-Re),i.clearDepth(Re),Ie=Re)},reset:function(){j=!1,ue=null,ge=null,Ie=null,Te=!1}}}function r(){let j=!1,Te=null,ue=null,ge=null,Ie=null,Re=null,Qe=null,Ct=null,on=null;return{setTest:function(ft){j||(ft?$(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(ft){Te!==ft&&!j&&(i.stencilMask(ft),Te=ft)},setFunc:function(ft,qn,wi){(ue!==ft||ge!==qn||Ie!==wi)&&(i.stencilFunc(ft,qn,wi),ue=ft,ge=qn,Ie=wi)},setOp:function(ft,qn,wi){(Re!==ft||Qe!==qn||Ct!==wi)&&(i.stencilOp(ft,qn,wi),Re=ft,Qe=qn,Ct=wi)},setLocked:function(ft){j=ft},setClear:function(ft){on!==ft&&(i.clearStencil(ft),on=ft)},reset:function(){j=!1,Te=null,ue=null,ge=null,Ie=null,Re=null,Qe=null,Ct=null,on=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,S=null,M=null,w=null,A=null,C=new Le(0,0,0),b=0,y=!1,v=null,T=null,I=null,R=null,D=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,N=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(B)[1]),E=N>=1):B.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),E=N>=2);let L=null,H={},X=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),W=new tt().fromArray(X),G=new tt().fromArray(Z);function V(j,Te,ue,ge){let Ie=new Uint8Array(4),Re=i.createTexture();i.bindTexture(j,Re),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<ue;Qe++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(Te+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Re}let Q={};Q[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(i.DEPTH_TEST),o.setFunc(br),se(!1),me(Fh),$(i.CULL_FACE),F(ti);function $(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function q(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function K(j,Te){return u[j]!==Te?(i.bindFramebuffer(j,Te),u[j]=Te,j===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Te),j===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function J(j,Te){let ue=f,ge=!1;if(j){ue=d.get(Te),ue===void 0&&(ue=[],d.set(Te,ue));let Ie=j.textures;if(ue.length!==Ie.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Qe=Ie.length;Re<Qe;Re++)ue[Re]=i.COLOR_ATTACHMENT0+Re;ue.length=Ie.length,ge=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,ge=!0);ge&&i.drawBuffers(ue)}function Y(j){return g!==j?(i.useProgram(j),g=j,!0):!1}let ie={[er]:i.FUNC_ADD,[nf]:i.FUNC_SUBTRACT,[rf]:i.FUNC_REVERSE_SUBTRACT};ie[sf]=i.MIN,ie[of]=i.MAX;let re={[af]:i.ZERO,[lf]:i.ONE,[cf]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[mf]:i.SRC_ALPHA_SATURATE,[ff]:i.DST_COLOR,[uf]:i.DST_ALPHA,[hf]:i.ONE_MINUS_SRC_COLOR,[Ja]:i.ONE_MINUS_SRC_ALPHA,[pf]:i.ONE_MINUS_DST_COLOR,[df]:i.ONE_MINUS_DST_ALPHA,[gf]:i.CONSTANT_COLOR,[xf]:i.ONE_MINUS_CONSTANT_COLOR,[vf]:i.CONSTANT_ALPHA,[yf]:i.ONE_MINUS_CONSTANT_ALPHA};function F(j,Te,ue,ge,Ie,Re,Qe,Ct,on,ft){if(j===ti){x===!0&&(q(i.BLEND),x=!1);return}if(x===!1&&($(i.BLEND),x=!0),j!==tf){if(j!==m||ft!==y){if((p!==er||M!==er)&&(i.blendEquation(i.FUNC_ADD),p=er,M=er),ft)switch(j){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}_=null,S=null,w=null,A=null,C.set(0,0,0),b=0,m=j,y=ft}return}Ie=Ie||Te,Re=Re||ue,Qe=Qe||ge,(Te!==p||Ie!==M)&&(i.blendEquationSeparate(ie[Te],ie[Ie]),p=Te,M=Ie),(ue!==_||ge!==S||Re!==w||Qe!==A)&&(i.blendFuncSeparate(re[ue],re[ge],re[Re],re[Qe]),_=ue,S=ge,w=Re,A=Qe),(Ct.equals(C)===!1||on!==b)&&(i.blendColor(Ct.r,Ct.g,Ct.b,on),C.copy(Ct),b=on),m=j,y=!1}function xe(j,Te){j.side===$e?q(i.CULL_FACE):$(i.CULL_FACE);let ue=j.side===Pt;Te&&(ue=!ue),se(ue),j.blending===_r&&j.transparent===!1?F(ti):F(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),s.setMask(j.colorWrite);let ge=j.stencilWrite;a.setTest(ge),ge&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),Me(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(j){v!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),v=j)}function me(j){j!==$d?($(i.CULL_FACE),j!==T&&(j===Fh?i.cullFace(i.BACK):j===ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),T=j}function ae(j){j!==I&&(E&&i.lineWidth(j),I=j)}function Me(j,Te,ue){j?($(i.POLYGON_OFFSET_FILL),(R!==Te||D!==ue)&&(i.polygonOffset(Te,ue),R=Te,D=ue)):q(i.POLYGON_OFFSET_FILL)}function ve(j){j?$(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function z(j){j===void 0&&(j=i.TEXTURE0+P-1),L!==j&&(i.activeTexture(j),L=j)}function U(j,Te,ue){ue===void 0&&(L===null?ue=i.TEXTURE0+P-1:ue=L);let ge=H[ue];ge===void 0&&(ge={type:void 0,texture:void 0},H[ue]=ge),(ge.type!==j||ge.texture!==Te)&&(L!==ue&&(i.activeTexture(ue),L=ue),i.bindTexture(j,Te||Q[j]),ge.type=j,ge.texture=Te)}function te(){let j=H[L];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function he(){try{i.compressedTexImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function oe(){try{i.texSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function He(){try{i.texStorage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function de(){try{i.texStorage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Se(){try{i.texImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Oe(j){W.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),W.copy(j))}function Ee(j){G.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),G.copy(j))}function Ze(j,Te){let ue=c.get(Te);ue===void 0&&(ue=new WeakMap,c.set(Te,ue));let ge=ue.get(j);ge===void 0&&(ge=i.getUniformBlockIndex(Te,j.name),ue.set(j,ge))}function Ke(j,Te){let ge=c.get(Te).get(j);l.get(Te)!==ge&&(i.uniformBlockBinding(Te,ge,j.__bindingPointIndex),l.set(Te,ge))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},L=null,H={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,_=null,S=null,M=null,w=null,A=null,C=new Le(0,0,0),b=0,y=!1,v=null,T=null,I=null,R=null,D=null,W.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:q,bindFramebuffer:K,drawBuffers:J,useProgram:Y,setBlending:F,setMaterial:xe,setFlipSided:se,setCullFace:me,setLineWidth:ae,setPolygonOffset:Me,setScissorTest:ve,activeTexture:z,bindTexture:U,unbindTexture:te,compressedTexImage2D:he,compressedTexImage3D:fe,texImage2D:Se,texImage3D:Ne,updateUBOMapping:Ze,uniformBlockBinding:Ke,texStorage2D:He,texStorage3D:de,texSubImage2D:oe,texSubImage3D:we,compressedTexSubImage2D:pe,compressedTexSubImage3D:be,scissor:Oe,viewport:Ee,reset:lt}}function lM(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,U){return f?new OffscreenCanvas(z,U):cs("canvas")}function x(z,U,te){let he=1,fe=ve(z);if((fe.width>te||fe.height>te)&&(he=te/Math.max(fe.width,fe.height)),he<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let oe=Math.floor(he*fe.width),we=Math.floor(he*fe.height);u===void 0&&(u=g(oe,we));let pe=U?g(oe,we):u;return pe.width=oe,pe.height=we,pe.getContext("2d").drawImage(z,0,0,oe,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+oe+"x"+we+")."),pe}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),z;return z}function m(z){return z.generateMipmaps}function p(z){i.generateMipmap(z)}function _(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(z,U,te,he,fe=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let oe=U;if(U===i.RED&&(te===i.FLOAT&&(oe=i.R32F),te===i.HALF_FLOAT&&(oe=i.R16F),te===i.UNSIGNED_BYTE&&(oe=i.R8)),U===i.RED_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.R8UI),te===i.UNSIGNED_SHORT&&(oe=i.R16UI),te===i.UNSIGNED_INT&&(oe=i.R32UI),te===i.BYTE&&(oe=i.R8I),te===i.SHORT&&(oe=i.R16I),te===i.INT&&(oe=i.R32I)),U===i.RG&&(te===i.FLOAT&&(oe=i.RG32F),te===i.HALF_FLOAT&&(oe=i.RG16F),te===i.UNSIGNED_BYTE&&(oe=i.RG8)),U===i.RG_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.RG8UI),te===i.UNSIGNED_SHORT&&(oe=i.RG16UI),te===i.UNSIGNED_INT&&(oe=i.RG32UI),te===i.BYTE&&(oe=i.RG8I),te===i.SHORT&&(oe=i.RG16I),te===i.INT&&(oe=i.RG32I)),U===i.RGB_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),te===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),te===i.UNSIGNED_INT&&(oe=i.RGB32UI),te===i.BYTE&&(oe=i.RGB8I),te===i.SHORT&&(oe=i.RGB16I),te===i.INT&&(oe=i.RGB32I)),U===i.RGBA_INTEGER&&(te===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),te===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),te===i.UNSIGNED_INT&&(oe=i.RGBA32UI),te===i.BYTE&&(oe=i.RGBA8I),te===i.SHORT&&(oe=i.RGBA16I),te===i.INT&&(oe=i.RGBA32I)),U===i.RGB&&te===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),U===i.RGBA){let we=fe?no:st.getTransfer(he);te===i.FLOAT&&(oe=i.RGBA32F),te===i.HALF_FLOAT&&(oe=i.RGBA16F),te===i.UNSIGNED_BYTE&&(oe=we===mt?i.SRGB8_ALPHA8:i.RGBA8),te===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),te===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function M(z,U){let te;return z?U===null||U===pi||U===Ur?te=i.DEPTH24_STENCIL8:U===hn?te=i.DEPTH32F_STENCIL8:U===Ss&&(te=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===pi||U===Ur?te=i.DEPTH_COMPONENT24:U===hn?te=i.DEPTH_COMPONENT32F:U===Ss&&(te=i.DEPTH_COMPONENT16),te}function w(z,U){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==$t&&z.minFilter!==Mt?Math.log2(Math.max(U.width,U.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?U.mipmaps.length:1}function A(z){let U=z.target;U.removeEventListener("dispose",A),b(U),U.isVideoTexture&&h.delete(U)}function C(z){let U=z.target;U.removeEventListener("dispose",C),v(U)}function b(z){let U=n.get(z);if(U.__webglInit===void 0)return;let te=z.source,he=d.get(te);if(he){let fe=he[U.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&y(z),Object.keys(he).length===0&&d.delete(te)}n.remove(z)}function y(z){let U=n.get(z);i.deleteTexture(U.__webglTexture);let te=z.source,he=d.get(te);delete he[U.__cacheKey],o.memory.textures--}function v(z){let U=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(U.__webglFramebuffer[he]))for(let fe=0;fe<U.__webglFramebuffer[he].length;fe++)i.deleteFramebuffer(U.__webglFramebuffer[he][fe]);else i.deleteFramebuffer(U.__webglFramebuffer[he]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[he])}else{if(Array.isArray(U.__webglFramebuffer))for(let he=0;he<U.__webglFramebuffer.length;he++)i.deleteFramebuffer(U.__webglFramebuffer[he]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let he=0;he<U.__webglColorRenderbuffer.length;he++)U.__webglColorRenderbuffer[he]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[he]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let te=z.textures;for(let he=0,fe=te.length;he<fe;he++){let oe=n.get(te[he]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),o.memory.textures--),n.remove(te[he])}n.remove(z)}let T=0;function I(){T=0}function R(){let z=T;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),T+=1,z}function D(z){let U=[];return U.push(z.wrapS),U.push(z.wrapT),U.push(z.wrapR||0),U.push(z.magFilter),U.push(z.minFilter),U.push(z.anisotropy),U.push(z.internalFormat),U.push(z.format),U.push(z.type),U.push(z.generateMipmaps),U.push(z.premultiplyAlpha),U.push(z.flipY),U.push(z.unpackAlignment),U.push(z.colorSpace),U.join()}function P(z,U){let te=n.get(z);if(z.isVideoTexture&&ae(z),z.isRenderTargetTexture===!1&&z.version>0&&te.__version!==z.version){let he=z.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(te,z,U);return}}t.bindTexture(i.TEXTURE_2D,te.__webglTexture,i.TEXTURE0+U)}function E(z,U){let te=n.get(z);if(z.version>0&&te.__version!==z.version){G(te,z,U);return}t.bindTexture(i.TEXTURE_2D_ARRAY,te.__webglTexture,i.TEXTURE0+U)}function N(z,U){let te=n.get(z);if(z.version>0&&te.__version!==z.version){G(te,z,U);return}t.bindTexture(i.TEXTURE_3D,te.__webglTexture,i.TEXTURE0+U)}function B(z,U){let te=n.get(z);if(z.version>0&&te.__version!==z.version){V(te,z,U);return}t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture,i.TEXTURE0+U)}let L={[$n]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},H={[$t]:i.NEAREST,[Cf]:i.NEAREST_MIPMAP_NEAREST,[Xo]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[Fl]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},X={[Pf]:i.NEVER,[Bf]:i.ALWAYS,[Lf]:i.LESS,[Jh]:i.LEQUAL,[Df]:i.EQUAL,[Ff]:i.GEQUAL,[Uf]:i.GREATER,[Nf]:i.NOTEQUAL};function Z(z,U){if(U.type===hn&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===Mt||U.magFilter===Fl||U.magFilter===Xo||U.magFilter===Ln||U.minFilter===Mt||U.minFilter===Fl||U.minFilter===Xo||U.minFilter===Ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,L[U.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,L[U.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,L[U.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,H[U.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,H[U.minFilter]),U.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,X[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===$t||U.minFilter!==Xo&&U.minFilter!==Ln||U.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let te=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,r.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function W(z,U){let te=!1;z.__webglInit===void 0&&(z.__webglInit=!0,U.addEventListener("dispose",A));let he=U.source,fe=d.get(he);fe===void 0&&(fe={},d.set(he,fe));let oe=D(U);if(oe!==z.__cacheKey){fe[oe]===void 0&&(fe[oe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,te=!0),fe[oe].usedTimes++;let we=fe[z.__cacheKey];we!==void 0&&(fe[z.__cacheKey].usedTimes--,we.usedTimes===0&&y(U)),z.__cacheKey=oe,z.__webglTexture=fe[oe].texture}return te}function G(z,U,te){let he=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(he=i.TEXTURE_3D);let fe=W(z,U),oe=U.source;t.bindTexture(he,z.__webglTexture,i.TEXTURE0+te);let we=n.get(oe);if(oe.version!==we.__version||fe===!0){t.activeTexture(i.TEXTURE0+te);let pe=st.getPrimaries(st.workingColorSpace),be=U.colorSpace===Bi?null:st.getPrimaries(U.colorSpace),He=U.colorSpace===Bi||pe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let de=x(U.image,!1,r.maxTextureSize);de=Me(U,de);let Se=s.convert(U.format,U.colorSpace),Ne=s.convert(U.type),Oe=S(U.internalFormat,Se,Ne,U.colorSpace,U.isVideoTexture);Z(he,U);let Ee,Ze=U.mipmaps,Ke=U.isVideoTexture!==!0,lt=we.__version===void 0||fe===!0,j=oe.dataReady,Te=w(U,de);if(U.isDepthTexture)Oe=M(U.format===Sr,U.type),lt&&(Ke?t.texStorage2D(i.TEXTURE_2D,1,Oe,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Oe,de.width,de.height,0,Se,Ne,null));else if(U.isDataTexture)if(Ze.length>0){Ke&&lt&&t.texStorage2D(i.TEXTURE_2D,Te,Oe,Ze[0].width,Ze[0].height);for(let ue=0,ge=Ze.length;ue<ge;ue++)Ee=Ze[ue],Ke?j&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,Se,Ne,Ee.data):t.texImage2D(i.TEXTURE_2D,ue,Oe,Ee.width,Ee.height,0,Se,Ne,Ee.data);U.generateMipmaps=!1}else Ke?(lt&&t.texStorage2D(i.TEXTURE_2D,Te,Oe,de.width,de.height),j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de.width,de.height,Se,Ne,de.data)):t.texImage2D(i.TEXTURE_2D,0,Oe,de.width,de.height,0,Se,Ne,de.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){Ke&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Oe,Ze[0].width,Ze[0].height,de.depth);for(let ue=0,ge=Ze.length;ue<ge;ue++)if(Ee=Ze[ue],U.format!==nn)if(Se!==null)if(Ke){if(j)if(U.layerUpdates.size>0){let Ie=su(Ee.width,Ee.height,U.format,U.type);for(let Re of U.layerUpdates){let Qe=Ee.data.subarray(Re*Ie/Ee.data.BYTES_PER_ELEMENT,(Re+1)*Ie/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,Re,Ee.width,Ee.height,1,Se,Qe)}U.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ee.width,Ee.height,de.depth,Se,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Oe,Ee.width,Ee.height,de.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?j&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,Ee.width,Ee.height,de.depth,Se,Ne,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ue,Oe,Ee.width,Ee.height,de.depth,0,Se,Ne,Ee.data)}else{Ke&&lt&&t.texStorage2D(i.TEXTURE_2D,Te,Oe,Ze[0].width,Ze[0].height);for(let ue=0,ge=Ze.length;ue<ge;ue++)Ee=Ze[ue],U.format!==nn?Se!==null?Ke?j&&t.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,ue,Oe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?j&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Ee.width,Ee.height,Se,Ne,Ee.data):t.texImage2D(i.TEXTURE_2D,ue,Oe,Ee.width,Ee.height,0,Se,Ne,Ee.data)}else if(U.isDataArrayTexture)if(Ke){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Oe,de.width,de.height,de.depth),j)if(U.layerUpdates.size>0){let ue=su(de.width,de.height,U.format,U.type);for(let ge of U.layerUpdates){let Ie=de.data.subarray(ge*ue/de.data.BYTES_PER_ELEMENT,(ge+1)*ue/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,de.width,de.height,1,Se,Ne,Ie)}U.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Se,Ne,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,de.width,de.height,de.depth,0,Se,Ne,de.data);else if(U.isData3DTexture)Ke?(lt&&t.texStorage3D(i.TEXTURE_3D,Te,Oe,de.width,de.height,de.depth),j&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Se,Ne,de.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,de.width,de.height,de.depth,0,Se,Ne,de.data);else if(U.isFramebufferTexture){if(lt)if(Ke)t.texStorage2D(i.TEXTURE_2D,Te,Oe,de.width,de.height);else{let ue=de.width,ge=de.height;for(let Ie=0;Ie<Te;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,Oe,ue,ge,0,Se,Ne,null),ue>>=1,ge>>=1}}else if(Ze.length>0){if(Ke&&lt){let ue=ve(Ze[0]);t.texStorage2D(i.TEXTURE_2D,Te,Oe,ue.width,ue.height)}for(let ue=0,ge=Ze.length;ue<ge;ue++)Ee=Ze[ue],Ke?j&&t.texSubImage2D(i.TEXTURE_2D,ue,0,0,Se,Ne,Ee):t.texImage2D(i.TEXTURE_2D,ue,Oe,Se,Ne,Ee);U.generateMipmaps=!1}else if(Ke){if(lt){let ue=ve(de);t.texStorage2D(i.TEXTURE_2D,Te,Oe,ue.width,ue.height)}j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ne,de)}else t.texImage2D(i.TEXTURE_2D,0,Oe,Se,Ne,de);m(U)&&p(he),we.__version=oe.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function V(z,U,te){if(U.image.length!==6)return;let he=W(z,U),fe=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+te);let oe=n.get(fe);if(fe.version!==oe.__version||he===!0){t.activeTexture(i.TEXTURE0+te);let we=st.getPrimaries(st.workingColorSpace),pe=U.colorSpace===Bi?null:st.getPrimaries(U.colorSpace),be=U.colorSpace===Bi||we===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let He=U.isCompressedTexture||U.image[0].isCompressedTexture,de=U.image[0]&&U.image[0].isDataTexture,Se=[];for(let ge=0;ge<6;ge++)!He&&!de?Se[ge]=x(U.image[ge],!0,r.maxCubemapSize):Se[ge]=de?U.image[ge].image:U.image[ge],Se[ge]=Me(U,Se[ge]);let Ne=Se[0],Oe=s.convert(U.format,U.colorSpace),Ee=s.convert(U.type),Ze=S(U.internalFormat,Oe,Ee,U.colorSpace),Ke=U.isVideoTexture!==!0,lt=oe.__version===void 0||he===!0,j=fe.dataReady,Te=w(U,Ne);Z(i.TEXTURE_CUBE_MAP,U);let ue;if(He){Ke&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ze,Ne.width,Ne.height);for(let ge=0;ge<6;ge++){ue=Se[ge].mipmaps;for(let Ie=0;Ie<ue.length;Ie++){let Re=ue[Ie];U.format!==nn?Oe!==null?Ke?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,0,0,Re.width,Re.height,Oe,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,Ze,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,0,0,Re.width,Re.height,Oe,Ee,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,Ze,Re.width,Re.height,0,Oe,Ee,Re.data)}}}else{if(ue=U.mipmaps,Ke&&lt){ue.length>0&&Te++;let ge=ve(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,Ze,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(de){Ke?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Se[ge].width,Se[ge].height,Oe,Ee,Se[ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ze,Se[ge].width,Se[ge].height,0,Oe,Ee,Se[ge].data);for(let Ie=0;Ie<ue.length;Ie++){let Qe=ue[Ie].image[ge].image;Ke?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,0,0,Qe.width,Qe.height,Oe,Ee,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,Ze,Qe.width,Qe.height,0,Oe,Ee,Qe.data)}}else{Ke?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Oe,Ee,Se[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ze,Oe,Ee,Se[ge]);for(let Ie=0;Ie<ue.length;Ie++){let Re=ue[Ie];Ke?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,0,0,Oe,Ee,Re.image[ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,Ze,Oe,Ee,Re.image[ge])}}}m(U)&&p(i.TEXTURE_CUBE_MAP),oe.__version=fe.version,U.onUpdate&&U.onUpdate(U)}z.__version=U.version}function Q(z,U,te,he,fe,oe){let we=s.convert(te.format,te.colorSpace),pe=s.convert(te.type),be=S(te.internalFormat,we,pe,te.colorSpace),He=n.get(U),de=n.get(te);if(de.__renderTarget=U,!He.__hasExternalTextures){let Se=Math.max(1,U.width>>oe),Ne=Math.max(1,U.height>>oe);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,oe,be,Se,Ne,U.depth,0,we,pe,null):t.texImage2D(fe,oe,be,Se,Ne,0,we,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),me(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,fe,de.__webglTexture,0,se(U)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,fe,de.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function $(z,U,te){if(i.bindRenderbuffer(i.RENDERBUFFER,z),U.depthBuffer){let he=U.depthTexture,fe=he&&he.isDepthTexture?he.type:null,oe=M(U.stencilBuffer,fe),we=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=se(U);me(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,oe,U.width,U.height):te?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,oe,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,oe,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,z)}else{let he=U.textures;for(let fe=0;fe<he.length;fe++){let oe=he[fe],we=s.convert(oe.format,oe.colorSpace),pe=s.convert(oe.type),be=S(oe.internalFormat,we,pe,oe.colorSpace),He=se(U);te&&me(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,He,be,U.width,U.height):me(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He,be,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,be,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(z,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let he=n.get(U.depthTexture);he.__renderTarget=U,(!he.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),P(U.depthTexture,0);let fe=he.__webglTexture,oe=se(U);if(U.depthTexture.format===Mr)me(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(U.depthTexture.format===Sr)me(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function K(z){let U=n.get(z),te=z.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==z.depthTexture){let he=z.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),he){let fe=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,he.removeEventListener("dispose",fe)};he.addEventListener("dispose",fe),U.__depthDisposeCallback=fe}U.__boundDepthTexture=he}if(z.depthTexture&&!U.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");q(U.__webglFramebuffer,z)}else if(te){U.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[he]),U.__webglDepthbuffer[he]===void 0)U.__webglDepthbuffer[he]=i.createRenderbuffer(),$(U.__webglDepthbuffer[he],z,!1);else{let fe=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=U.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,oe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),$(U.__webglDepthbuffer,z,!1);else{let he=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(z,U,te){let he=n.get(z);U!==void 0&&Q(he.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),te!==void 0&&K(z)}function Y(z){let U=z.texture,te=n.get(z),he=n.get(U);z.addEventListener("dispose",C);let fe=z.textures,oe=z.isWebGLCubeRenderTarget===!0,we=fe.length>1;if(we||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=U.version,o.memory.textures++),oe){te.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(U.mipmaps&&U.mipmaps.length>0){te.__webglFramebuffer[pe]=[];for(let be=0;be<U.mipmaps.length;be++)te.__webglFramebuffer[pe][be]=i.createFramebuffer()}else te.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){te.__webglFramebuffer=[];for(let pe=0;pe<U.mipmaps.length;pe++)te.__webglFramebuffer[pe]=i.createFramebuffer()}else te.__webglFramebuffer=i.createFramebuffer();if(we)for(let pe=0,be=fe.length;pe<be;pe++){let He=n.get(fe[pe]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&me(z)===!1){te.__webglMultisampledFramebuffer=i.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let pe=0;pe<fe.length;pe++){let be=fe[pe];te.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,te.__webglColorRenderbuffer[pe]);let He=s.convert(be.format,be.colorSpace),de=s.convert(be.type),Se=S(be.internalFormat,He,de,be.colorSpace,z.isXRRenderTarget===!0),Ne=se(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Se,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,te.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(te.__webglDepthRenderbuffer=i.createRenderbuffer(),$(te.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Z(i.TEXTURE_CUBE_MAP,U);for(let pe=0;pe<6;pe++)if(U.mipmaps&&U.mipmaps.length>0)for(let be=0;be<U.mipmaps.length;be++)Q(te.__webglFramebuffer[pe][be],z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be);else Q(te.__webglFramebuffer[pe],z,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(U)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let pe=0,be=fe.length;pe<be;pe++){let He=fe[pe],de=n.get(He);t.bindTexture(i.TEXTURE_2D,de.__webglTexture),Z(i.TEXTURE_2D,He),Q(te.__webglFramebuffer,z,He,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),m(He)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(pe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,he.__webglTexture),Z(pe,U),U.mipmaps&&U.mipmaps.length>0)for(let be=0;be<U.mipmaps.length;be++)Q(te.__webglFramebuffer[be],z,U,i.COLOR_ATTACHMENT0,pe,be);else Q(te.__webglFramebuffer,z,U,i.COLOR_ATTACHMENT0,pe,0);m(U)&&p(pe),t.unbindTexture()}z.depthBuffer&&K(z)}function ie(z){let U=z.textures;for(let te=0,he=U.length;te<he;te++){let fe=U[te];if(m(fe)){let oe=_(z),we=n.get(fe).__webglTexture;t.bindTexture(oe,we),p(oe),t.unbindTexture()}}}let re=[],F=[];function xe(z){if(z.samples>0){if(me(z)===!1){let U=z.textures,te=z.width,he=z.height,fe=i.COLOR_BUFFER_BIT,oe=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(z),pe=U.length>1;if(pe)for(let be=0;be<U.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let be=0;be<U.length;be++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[be]);let He=n.get(U[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,te,he,0,0,te,he,fe,i.NEAREST),l===!0&&(re.length=0,F.length=0,re.push(i.COLOR_ATTACHMENT0+be),z.depthBuffer&&z.resolveDepthBuffer===!1&&(re.push(oe),F.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let be=0;be<U.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,we.__webglColorRenderbuffer[be]);let He=n.get(U[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let U=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function se(z){return Math.min(r.maxSamples,z.samples)}function me(z){let U=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function ae(z){let U=o.render.frame;h.get(z)!==U&&(h.set(z,U),z.update())}function Me(z,U){let te=z.colorSpace,he=z.format,fe=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||te!==Di&&te!==Bi&&(st.getTransfer(te)===mt?(he!==nn||fe!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),U}function ve(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=I,this.setTexture2D=P,this.setTexture2DArray=E,this.setTexture3D=N,this.setTextureCube=B,this.rebindTextures=J,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=me}function cM(i,e){function t(n,r=Bi){let s,o=st.getTransfer(r);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===Ss)return i.UNSIGNED_SHORT;if(n===Bl)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===Zt)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===nn)return i.RGBA;if(n===qh)return i.LUMINANCE;if(n===Yh)return i.LUMINANCE_ALPHA;if(n===Mr)return i.DEPTH_COMPONENT;if(n===Sr)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===Vl)return i.RED_INTEGER;if(n===Zh)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===qo||n===Yo||n===Zo||n===Ko)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===qo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===qo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===ql||n===Yl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Wl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Kl||n===jl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Zl||n===Kl)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jl||n===Ql||n===$l||n===ec||n===tc||n===nc||n===ic||n===rc||n===sc||n===oc||n===ac||n===lc||n===cc||n===hc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Jl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ql)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$l)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===uc||n===dc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===jo)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Kh||n===fc||n===pc||n===mc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===jo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hM={type:"move"},Qo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hM)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dM=`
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

}`,vu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new St,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nt({vertexShader:uM,fragmentShader:dM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends Ui{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new vu,m=t.getContextAttributes(),p=null,_=null,S=[],M=[],w=new ye,A=null,C=new Ot;C.viewport=new tt;let b=new Ot;b.viewport=new tt;let y=[C,b],v=new Sl,T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let V=S[G];return V===void 0&&(V=new Qo,S[G]=V),V.getTargetRaySpace()},this.getControllerGrip=function(G){let V=S[G];return V===void 0&&(V=new Qo,S[G]=V),V.getGripSpace()},this.getHand=function(G){let V=S[G];return V===void 0&&(V=new Qo,S[G]=V),V.getHandSpace()};function R(G){let V=M.indexOf(G.inputSource);if(V===-1)return;let Q=S[V];Q!==void 0&&(Q.update(G.inputSource,G.frame,c||o),Q.dispatchEvent({type:G.type,data:G.inputSource}))}function D(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",P);for(let G=0;G<S.length;G++){let V=M[G];V!==null&&(M[G]=null,S[G].disconnect(V))}T=null,I=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,r=null,_=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",D),r.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),r.renderState.layers===void 0){let V={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,V),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Vt(f.framebufferWidth,f.framebufferHeight,{format:nn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let V=null,Q=null,$=null;m.depth&&($=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=m.stencil?Sr:Mr,Q=m.stencil?Ur:pi);let q={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(q),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Vt(d.textureWidth,d.textureHeight,{format:nn,type:Vn,depthTexture:new Ar(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),W.setContext(r),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function P(G){for(let V=0;V<G.removed.length;V++){let Q=G.removed[V],$=M.indexOf(Q);$>=0&&(M[$]=null,S[$].disconnect(Q))}for(let V=0;V<G.added.length;V++){let Q=G.added[V],$=M.indexOf(Q);if($===-1){for(let K=0;K<S.length;K++)if(K>=M.length){M.push(Q),$=K;break}else if(M[K]===null){M[K]=Q,$=K;break}if($===-1)break}let q=S[$];q&&q.connect(Q)}}let E=new k,N=new k;function B(G,V,Q){E.setFromMatrixPosition(V.matrixWorld),N.setFromMatrixPosition(Q.matrixWorld);let $=E.distanceTo(N),q=V.projectionMatrix.elements,K=Q.projectionMatrix.elements,J=q[14]/(q[10]-1),Y=q[14]/(q[10]+1),ie=(q[9]+1)/q[5],re=(q[9]-1)/q[5],F=(q[8]-1)/q[0],xe=(K[8]+1)/K[0],se=J*F,me=J*xe,ae=$/(-F+xe),Me=ae*-F;if(V.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Me),G.translateZ(ae),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),q[10]===-1)G.projectionMatrix.copy(V.projectionMatrix),G.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let ve=J+ae,z=Y+ae,U=se-Me,te=me+($-Me),he=ie*Y/z*ve,fe=re*Y/z*ve;G.projectionMatrix.makePerspective(U,te,he,fe,ve,z),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function L(G,V){V===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(V.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let V=G.near,Q=G.far;x.texture!==null&&(x.depthNear>0&&(V=x.depthNear),x.depthFar>0&&(Q=x.depthFar)),v.near=b.near=C.near=V,v.far=b.far=C.far=Q,(T!==v.near||I!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,I=v.far),C.layers.mask=G.layers.mask|2,b.layers.mask=G.layers.mask|4,v.layers.mask=C.layers.mask|b.layers.mask;let $=G.parent,q=v.cameras;L(v,$);for(let K=0;K<q.length;K++)L(q[K],$);q.length===2?B(v,C,b):v.projectionMatrix.copy(C.projectionMatrix),H(G,v,$)};function H(G,V,Q){Q===null?G.matrix.copy(V.matrixWorld):(G.matrix.copy(Q.matrixWorld),G.matrix.invert(),G.matrix.multiply(V.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(V.projectionMatrix),G.projectionMatrixInverse.copy(V.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=wr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let X=null;function Z(G,V){if(h=V.getViewerPose(c||o),g=V,h!==null){let Q=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let $=!1;Q.length!==v.cameras.length&&(v.cameras.length=0,$=!0);for(let K=0;K<Q.length;K++){let J=Q[K],Y=null;if(f!==null)Y=f.getViewport(J);else{let re=u.getViewSubImage(d,J);Y=re.viewport,K===0&&(e.setRenderTargetTextures(_,re.colorTexture,d.ignoreDepthValues?void 0:re.depthStencilTexture),e.setRenderTarget(_))}let ie=y[K];ie===void 0&&(ie=new Ot,ie.layers.enable(K),ie.viewport=new tt,y[K]=ie),ie.matrix.fromArray(J.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(J.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Y.x,Y.y,Y.width,Y.height),K===0&&(v.matrix.copy(ie.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),$===!0&&v.cameras.push(ie)}let q=r.enabledFeatures;if(q&&q.includes("depth-sensing")){let K=u.getDepthInformation(Q[0]);K&&K.isValid&&K.texture&&x.init(e,K,r.renderState)}}for(let Q=0;Q<S.length;Q++){let $=M[Q],q=S[Q];$!==null&&q!==void 0&&q.update($,V,c||o)}X&&X(G,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),g=null}let W=new gp;W.setAnimationLoop(Z),this.setAnimationLoop=function(G){X=G},this.dispose=function(){}}},Or=new In,fM=new De;function pM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,tu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,_,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),S=_.envMap,M=_.envMapRotation;S&&(m.envMap.value=S,Or.copy(M),Or.x*=-1,Or.y*=-1,Or.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),m.envMapRotation.value.setFromMatrix4(fM.makeRotationFromEuler(Or)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,_,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function mM(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){let M=S.program;n.uniformBlockBinding(_,M)}function c(_,S){let M=r[_.id];M===void 0&&(g(_),M=h(_),r[_.id]=M,_.addEventListener("dispose",m));let w=S.program;n.updateUBOMapping(_,w);let A=e.render.frame;s[_.id]!==A&&(d(_),s[_.id]=A)}function h(_){let S=u();_.__bindingPointIndex=S;let M=i.createBuffer(),w=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let S=r[_.id],M=_.uniforms,w=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,C=M.length;A<C;A++){let b=Array.isArray(M[A])?M[A]:[M[A]];for(let y=0,v=b.length;y<v;y++){let T=b[y];if(f(T,A,y,w)===!0){let I=T.__offset,R=Array.isArray(T.value)?T.value:[T.value],D=0;for(let P=0;P<R.length;P++){let E=R[P],N=x(E);typeof E=="number"||typeof E=="boolean"?(T.__data[0]=E,i.bufferSubData(i.UNIFORM_BUFFER,I+D,T.__data)):E.isMatrix3?(T.__data[0]=E.elements[0],T.__data[1]=E.elements[1],T.__data[2]=E.elements[2],T.__data[3]=0,T.__data[4]=E.elements[3],T.__data[5]=E.elements[4],T.__data[6]=E.elements[5],T.__data[7]=0,T.__data[8]=E.elements[6],T.__data[9]=E.elements[7],T.__data[10]=E.elements[8],T.__data[11]=0):(E.toArray(T.__data,D),D+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,S,M,w){let A=_.value,C=S+"_"+M;if(w[C]===void 0)return typeof A=="number"||typeof A=="boolean"?w[C]=A:w[C]=A.clone(),!0;{let b=w[C];if(typeof A=="number"||typeof A=="boolean"){if(b!==A)return w[C]=A,!0}else if(b.equals(A)===!1)return b.copy(A),!0}return!1}function g(_){let S=_.uniforms,M=0,w=16;for(let C=0,b=S.length;C<b;C++){let y=Array.isArray(S[C])?S[C]:[S[C]];for(let v=0,T=y.length;v<T;v++){let I=y[v],R=Array.isArray(I.value)?I.value:[I.value];for(let D=0,P=R.length;D<P;D++){let E=R[D],N=x(E),B=M%w,L=B%N.boundary,H=B+L;M+=L,H!==0&&w-H<N.storage&&(M+=w-H),I.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=N.storage}}}let A=M%w;return A>0&&(M+=w-A),_.__size=M,_.__cache={},this}function x(_){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),S}function m(_){let S=_.target;S.removeEventListener("dispose",m);let M=o.indexOf(S.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var _c=class{constructor(e={}){let{canvas:t=Of(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=It,this.toneMapping=Fi,this.toneMappingExposure=1;let M=this,w=!1,A=0,C=0,b=null,y=-1,v=null,T=new tt,I=new tt,R=null,D=new Le(0),P=0,E=t.width,N=t.height,B=1,L=null,H=null,X=new tt(0,0,E,N),Z=new tt(0,0,E,N),W=!1,G=new tr,V=!1,Q=!1,$=new De,q=new De,K=new k,J=new tt,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function re(){return b===null?B:1}let F=n;function xe(O,ee){return t.getContext(O,ee)}try{let O={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wl}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Re,!1),F===null){let ee="webgl2";if(F=xe(ee,O),F===null)throw xe(ee)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let se,me,ae,Me,ve,z,U,te,he,fe,oe,we,pe,be,He,de,Se,Ne,Oe,Ee,Ze,Ke,lt,j;function Te(){se=new Lv(F),se.init(),Ke=new cM(F,se),me=new Av(F,se,e,Ke),ae=new aM(F,se),me.reverseDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),Me=new Nv(F),ve=new Zy,z=new lM(F,se,ae,ve,me,Ke,Me),U=new Cv(M),te=new Pv(M),he=new Gg(F),lt=new wv(F,he),fe=new Dv(F,he,Me,lt),oe=new Bv(F,fe,he,Me),Oe=new Fv(F,me,z),de=new Ev(ve),we=new Yy(M,U,te,se,me,lt,de),pe=new pM(M,ve),be=new jy,He=new nM(se),Ne=new Sv(M,U,te,ae,oe,f,l),Se=new sM(M,oe,me),j=new mM(F,Me,me,ae),Ee=new Tv(F,se,Me),Ze=new Uv(F,se,Me),Me.programs=we.programs,M.capabilities=me,M.extensions=se,M.properties=ve,M.renderLists=be,M.shadowMap=Se,M.state=ae,M.info=Me}Te();let ue=new yu(M,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let O=se.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=se.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(O){O!==void 0&&(B=O,this.setSize(E,N,!1))},this.getSize=function(O){return O.set(E,N)},this.setSize=function(O,ee,le=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=O,N=ee,t.width=Math.floor(O*B),t.height=Math.floor(ee*B),le===!0&&(t.style.width=O+"px",t.style.height=ee+"px"),this.setViewport(0,0,O,ee)},this.getDrawingBufferSize=function(O){return O.set(E*B,N*B).floor()},this.setDrawingBufferSize=function(O,ee,le){E=O,N=ee,B=le,t.width=Math.floor(O*le),t.height=Math.floor(ee*le),this.setViewport(0,0,O,ee)},this.getCurrentViewport=function(O){return O.copy(T)},this.getViewport=function(O){return O.copy(X)},this.setViewport=function(O,ee,le,ce){O.isVector4?X.set(O.x,O.y,O.z,O.w):X.set(O,ee,le,ce),ae.viewport(T.copy(X).multiplyScalar(B).round())},this.getScissor=function(O){return O.copy(Z)},this.setScissor=function(O,ee,le,ce){O.isVector4?Z.set(O.x,O.y,O.z,O.w):Z.set(O,ee,le,ce),ae.scissor(I.copy(Z).multiplyScalar(B).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(O){ae.setScissorTest(W=O)},this.setOpaqueSort=function(O){L=O},this.setTransparentSort=function(O){H=O},this.getClearColor=function(O){return O.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(O=!0,ee=!0,le=!0){let ce=0;if(O){let ne=!1;if(b!==null){let _e=b.texture.format;ne=_e===Hl||_e===Gl||_e===Vl}if(ne){let _e=b.texture.type,Ce=_e===Vn||_e===pi||_e===Ss||_e===Ur||_e===Ol||_e===zl,Pe=Ne.getClearColor(),Ue=Ne.getClearAlpha(),qe=Pe.r,Ye=Pe.g,ze=Pe.b;Ce?(g[0]=qe,g[1]=Ye,g[2]=ze,g[3]=Ue,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=qe,x[1]=Ye,x[2]=ze,x[3]=Ue,F.clearBufferiv(F.COLOR,0,x))}else ce|=F.COLOR_BUFFER_BIT}ee&&(ce|=F.DEPTH_BUFFER_BIT),le&&(ce|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ne.dispose(),be.dispose(),He.dispose(),ve.dispose(),U.dispose(),te.dispose(),oe.dispose(),lt.dispose(),j.dispose(),we.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",sd),ue.removeEventListener("sessionend",od),fr.stop()};function ge(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let O=Me.autoReset,ee=Se.enabled,le=Se.autoUpdate,ce=Se.needsUpdate,ne=Se.type;Te(),Me.autoReset=O,Se.enabled=ee,Se.autoUpdate=le,Se.needsUpdate=ce,Se.type=ne}function Re(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Qe(O){let ee=O.target;ee.removeEventListener("dispose",Qe),Ct(ee)}function Ct(O){on(O),ve.remove(O)}function on(O){let ee=ve.get(O).programs;ee!==void 0&&(ee.forEach(function(le){we.releaseProgram(le)}),O.isShaderMaterial&&we.releaseShaderCache(O))}this.renderBufferDirect=function(O,ee,le,ce,ne,_e){ee===null&&(ee=Y);let Ce=ne.isMesh&&ne.matrixWorld.determinant()<0,Pe=d0(O,ee,le,ce,ne);ae.setMaterial(ce,Ce);let Ue=le.index,qe=1;if(ce.wireframe===!0){if(Ue=fe.getWireframeAttribute(le),Ue===void 0)return;qe=2}let Ye=le.drawRange,ze=le.attributes.position,rt=Ye.start*qe,ct=(Ye.start+Ye.count)*qe;_e!==null&&(rt=Math.max(rt,_e.start*qe),ct=Math.min(ct,(_e.start+_e.count)*qe)),Ue!==null?(rt=Math.max(rt,0),ct=Math.min(ct,Ue.count)):ze!=null&&(rt=Math.max(rt,0),ct=Math.min(ct,ze.count));let Ft=ct-rt;if(Ft<0||Ft===1/0)return;lt.setup(ne,ce,Pe,le,Ue);let Rt,at=Ee;if(Ue!==null&&(Rt=he.get(Ue),at=Ze,at.setIndex(Rt)),ne.isMesh)ce.wireframe===!0?(ae.setLineWidth(ce.wireframeLinewidth*re()),at.setMode(F.LINES)):at.setMode(F.TRIANGLES);else if(ne.isLine){let ke=ce.linewidth;ke===void 0&&(ke=1),ae.setLineWidth(ke*re()),ne.isLineSegments?at.setMode(F.LINES):ne.isLineLoop?at.setMode(F.LINE_LOOP):at.setMode(F.LINE_STRIP)}else ne.isPoints?at.setMode(F.POINTS):ne.isSprite&&at.setMode(F.TRIANGLES);if(ne.isBatchedMesh)if(ne._multiDrawInstances!==null)at.renderMultiDrawInstances(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount,ne._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))at.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{let ke=ne._multiDrawStarts,Qt=ne._multiDrawCounts,ht=ne._multiDrawCount,Yn=Ue?he.get(Ue).bytesPerElement:1,qr=ve.get(ce).currentProgram.getUniforms();for(let An=0;An<ht;An++)qr.setValue(F,"_gl_DrawID",An),at.render(ke[An]/Yn,Qt[An])}else if(ne.isInstancedMesh)at.renderInstances(rt,Ft,ne.count);else if(le.isInstancedBufferGeometry){let ke=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Qt=Math.min(le.instanceCount,ke);at.renderInstances(rt,Ft,Qt)}else at.render(rt,Ft)};function ft(O,ee,le){O.transparent===!0&&O.side===$e&&O.forceSinglePass===!1?(O.side=Pt,O.needsUpdate=!0,Ma(O,ee,le),O.side=zn,O.needsUpdate=!0,Ma(O,ee,le),O.side=$e):Ma(O,ee,le)}this.compile=function(O,ee,le=null){le===null&&(le=O),p=He.get(le),p.init(ee),S.push(p),le.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),O!==le&&O.traverseVisible(function(ne){ne.isLight&&ne.layers.test(ee.layers)&&(p.pushLight(ne),ne.castShadow&&p.pushShadow(ne))}),p.setupLights();let ce=new Set;return O.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;let _e=ne.material;if(_e)if(Array.isArray(_e))for(let Ce=0;Ce<_e.length;Ce++){let Pe=_e[Ce];ft(Pe,le,ne),ce.add(Pe)}else ft(_e,le,ne),ce.add(_e)}),S.pop(),p=null,ce},this.compileAsync=function(O,ee,le=null){let ce=this.compile(O,ee,le);return new Promise(ne=>{function _e(){if(ce.forEach(function(Ce){ve.get(Ce).currentProgram.isReady()&&ce.delete(Ce)}),ce.size===0){ne(O);return}setTimeout(_e,10)}se.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let qn=null;function wi(O){qn&&qn(O)}function sd(){fr.stop()}function od(){fr.start()}let fr=new gp;fr.setAnimationLoop(wi),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(O){qn=O,ue.setAnimationLoop(O),O===null?fr.stop():fr.start()},ue.addEventListener("sessionstart",sd),ue.addEventListener("sessionend",od),this.render=function(O,ee){if(ee!==void 0&&ee.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ee.parent===null&&ee.matrixWorldAutoUpdate===!0&&ee.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(ee),ee=ue.getCamera()),O.isScene===!0&&O.onBeforeRender(M,O,ee,b),p=He.get(O,S.length),p.init(ee),S.push(p),q.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),G.setFromProjectionMatrix(q),Q=this.localClippingEnabled,V=de.init(this.clippingPlanes,Q),m=be.get(O,_.length),m.init(),_.push(m),ue.enabled===!0&&ue.isPresenting===!0){let _e=M.xr.getDepthSensingMesh();_e!==null&&Yc(_e,ee,-1/0,M.sortObjects)}Yc(O,ee,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(L,H),ie=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ie&&Ne.addToRenderList(m,O),this.info.render.frame++,V===!0&&de.beginShadows();let le=p.state.shadowsArray;Se.render(le,O,ee),V===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=m.opaque,ne=m.transmissive;if(p.setupLights(),ee.isArrayCamera){let _e=ee.cameras;if(ne.length>0)for(let Ce=0,Pe=_e.length;Ce<Pe;Ce++){let Ue=_e[Ce];ld(ce,ne,O,Ue)}ie&&Ne.render(O);for(let Ce=0,Pe=_e.length;Ce<Pe;Ce++){let Ue=_e[Ce];ad(m,O,Ue,Ue.viewport)}}else ne.length>0&&ld(ce,ne,O,ee),ie&&Ne.render(O),ad(m,O,ee);b!==null&&(z.updateMultisampleRenderTarget(b),z.updateRenderTargetMipmap(b)),O.isScene===!0&&O.onAfterRender(M,O,ee),lt.resetDefaultState(),y=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],V===!0&&de.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Yc(O,ee,le,ce){if(O.visible===!1)return;if(O.layers.test(ee.layers)){if(O.isGroup)le=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ee);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||G.intersectsSprite(O)){ce&&J.setFromMatrixPosition(O.matrixWorld).applyMatrix4(q);let Ce=oe.update(O),Pe=O.material;Pe.visible&&m.push(O,Ce,Pe,le,J.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||G.intersectsObject(O))){let Ce=oe.update(O),Pe=O.material;if(ce&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),J.copy(O.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),J.copy(Ce.boundingSphere.center)),J.applyMatrix4(O.matrixWorld).applyMatrix4(q)),Array.isArray(Pe)){let Ue=Ce.groups;for(let qe=0,Ye=Ue.length;qe<Ye;qe++){let ze=Ue[qe],rt=Pe[ze.materialIndex];rt&&rt.visible&&m.push(O,Ce,rt,le,J.z,ze)}}else Pe.visible&&m.push(O,Ce,Pe,le,J.z,null)}}let _e=O.children;for(let Ce=0,Pe=_e.length;Ce<Pe;Ce++)Yc(_e[Ce],ee,le,ce)}function ad(O,ee,le,ce){let ne=O.opaque,_e=O.transmissive,Ce=O.transparent;p.setupLightsView(le),V===!0&&de.setGlobalState(M.clippingPlanes,le),ce&&ae.viewport(T.copy(ce)),ne.length>0&&ya(ne,ee,le),_e.length>0&&ya(_e,ee,le),Ce.length>0&&ya(Ce,ee,le),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function ld(O,ee,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ce.id]===void 0&&(p.state.transmissionRenderTarget[ce.id]=new Vt(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Zt:Vn,minFilter:Ln,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let _e=p.state.transmissionRenderTarget[ce.id],Ce=ce.viewport||T;_e.setSize(Ce.z,Ce.w);let Pe=M.getRenderTarget();M.setRenderTarget(_e),M.getClearColor(D),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear(),ie&&Ne.render(le);let Ue=M.toneMapping;M.toneMapping=Fi;let qe=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),p.setupLightsView(ce),V===!0&&de.setGlobalState(M.clippingPlanes,ce),ya(O,le,ce),z.updateMultisampleRenderTarget(_e),z.updateRenderTargetMipmap(_e),se.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ze=0,rt=ee.length;ze<rt;ze++){let ct=ee[ze],Ft=ct.object,Rt=ct.geometry,at=ct.material,ke=ct.group;if(at.side===$e&&Ft.layers.test(ce.layers)){let Qt=at.side;at.side=Pt,at.needsUpdate=!0,cd(Ft,le,ce,Rt,at,ke),at.side=Qt,at.needsUpdate=!0,Ye=!0}}Ye===!0&&(z.updateMultisampleRenderTarget(_e),z.updateRenderTargetMipmap(_e))}M.setRenderTarget(Pe),M.setClearColor(D,P),qe!==void 0&&(ce.viewport=qe),M.toneMapping=Ue}function ya(O,ee,le){let ce=ee.isScene===!0?ee.overrideMaterial:null;for(let ne=0,_e=O.length;ne<_e;ne++){let Ce=O[ne],Pe=Ce.object,Ue=Ce.geometry,qe=ce===null?Ce.material:ce,Ye=Ce.group;Pe.layers.test(le.layers)&&cd(Pe,ee,le,Ue,qe,Ye)}}function cd(O,ee,le,ce,ne,_e){O.onBeforeRender(M,ee,le,ce,ne,_e),O.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ne.onBeforeRender(M,ee,le,ce,O,_e),ne.transparent===!0&&ne.side===$e&&ne.forceSinglePass===!1?(ne.side=Pt,ne.needsUpdate=!0,M.renderBufferDirect(le,ee,ce,ne,O,_e),ne.side=zn,ne.needsUpdate=!0,M.renderBufferDirect(le,ee,ce,ne,O,_e),ne.side=$e):M.renderBufferDirect(le,ee,ce,ne,O,_e),O.onAfterRender(M,ee,le,ce,ne,_e)}function Ma(O,ee,le){ee.isScene!==!0&&(ee=Y);let ce=ve.get(O),ne=p.state.lights,_e=p.state.shadowsArray,Ce=ne.state.version,Pe=we.getParameters(O,ne.state,_e,ee,le),Ue=we.getProgramCacheKey(Pe),qe=ce.programs;ce.environment=O.isMeshStandardMaterial?ee.environment:null,ce.fog=ee.fog,ce.envMap=(O.isMeshStandardMaterial?te:U).get(O.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&O.envMap===null?ee.environmentRotation:O.envMapRotation,qe===void 0&&(O.addEventListener("dispose",Qe),qe=new Map,ce.programs=qe);let Ye=qe.get(Ue);if(Ye!==void 0){if(ce.currentProgram===Ye&&ce.lightsStateVersion===Ce)return ud(O,Pe),Ye}else Pe.uniforms=we.getUniforms(O),O.onBeforeCompile(Pe,M),Ye=we.acquireProgram(Pe,Ue),qe.set(Ue,Ye),ce.uniforms=Pe.uniforms;let ze=ce.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(ze.clippingPlanes=de.uniform),ud(O,Pe),ce.needsLights=p0(O),ce.lightsStateVersion=Ce,ce.needsLights&&(ze.ambientLightColor.value=ne.state.ambient,ze.lightProbe.value=ne.state.probe,ze.directionalLights.value=ne.state.directional,ze.directionalLightShadows.value=ne.state.directionalShadow,ze.spotLights.value=ne.state.spot,ze.spotLightShadows.value=ne.state.spotShadow,ze.rectAreaLights.value=ne.state.rectArea,ze.ltc_1.value=ne.state.rectAreaLTC1,ze.ltc_2.value=ne.state.rectAreaLTC2,ze.pointLights.value=ne.state.point,ze.pointLightShadows.value=ne.state.pointShadow,ze.hemisphereLights.value=ne.state.hemi,ze.directionalShadowMap.value=ne.state.directionalShadowMap,ze.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,ze.spotShadowMap.value=ne.state.spotShadowMap,ze.spotLightMatrix.value=ne.state.spotLightMatrix,ze.spotLightMap.value=ne.state.spotLightMap,ze.pointShadowMap.value=ne.state.pointShadowMap,ze.pointShadowMatrix.value=ne.state.pointShadowMatrix),ce.currentProgram=Ye,ce.uniformsList=null,Ye}function hd(O){if(O.uniformsList===null){let ee=O.currentProgram.getUniforms();O.uniformsList=Es.seqWithValue(ee.seq,O.uniforms)}return O.uniformsList}function ud(O,ee){let le=ve.get(O);le.outputColorSpace=ee.outputColorSpace,le.batching=ee.batching,le.batchingColor=ee.batchingColor,le.instancing=ee.instancing,le.instancingColor=ee.instancingColor,le.instancingMorph=ee.instancingMorph,le.skinning=ee.skinning,le.morphTargets=ee.morphTargets,le.morphNormals=ee.morphNormals,le.morphColors=ee.morphColors,le.morphTargetsCount=ee.morphTargetsCount,le.numClippingPlanes=ee.numClippingPlanes,le.numIntersection=ee.numClipIntersection,le.vertexAlphas=ee.vertexAlphas,le.vertexTangents=ee.vertexTangents,le.toneMapping=ee.toneMapping}function d0(O,ee,le,ce,ne){ee.isScene!==!0&&(ee=Y),z.resetTextureUnits();let _e=ee.fog,Ce=ce.isMeshStandardMaterial?ee.environment:null,Pe=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Di,Ue=(ce.isMeshStandardMaterial?te:U).get(ce.envMap||Ce),qe=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Ye=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),ze=!!le.morphAttributes.position,rt=!!le.morphAttributes.normal,ct=!!le.morphAttributes.color,Ft=Fi;ce.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ft=M.toneMapping);let Rt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,at=Rt!==void 0?Rt.length:0,ke=ve.get(ce),Qt=p.state.lights;if(V===!0&&(Q===!0||O!==v)){let fn=O===v&&ce.id===y;de.setState(ce,O,fn)}let ht=!1;ce.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==Qt.state.version||ke.outputColorSpace!==Pe||ne.isBatchedMesh&&ke.batching===!1||!ne.isBatchedMesh&&ke.batching===!0||ne.isBatchedMesh&&ke.batchingColor===!0&&ne.colorTexture===null||ne.isBatchedMesh&&ke.batchingColor===!1&&ne.colorTexture!==null||ne.isInstancedMesh&&ke.instancing===!1||!ne.isInstancedMesh&&ke.instancing===!0||ne.isSkinnedMesh&&ke.skinning===!1||!ne.isSkinnedMesh&&ke.skinning===!0||ne.isInstancedMesh&&ke.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&ke.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&ke.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&ke.instancingMorph===!1&&ne.morphTexture!==null||ke.envMap!==Ue||ce.fog===!0&&ke.fog!==_e||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==de.numPlanes||ke.numIntersection!==de.numIntersection)||ke.vertexAlphas!==qe||ke.vertexTangents!==Ye||ke.morphTargets!==ze||ke.morphNormals!==rt||ke.morphColors!==ct||ke.toneMapping!==Ft||ke.morphTargetsCount!==at)&&(ht=!0):(ht=!0,ke.__version=ce.version);let Yn=ke.currentProgram;ht===!0&&(Yn=Ma(ce,ee,ne));let qr=!1,An=!1,Gs=!1,bt=Yn.getUniforms(),Fn=ke.uniforms;if(ae.useProgram(Yn.program)&&(qr=!0,An=!0,Gs=!0),ce.id!==y&&(y=ce.id,An=!0),qr||v!==O){ae.buffers.depth.getReversed()?($.copy(O.projectionMatrix),kf($),Vf($),bt.setValue(F,"projectionMatrix",$)):bt.setValue(F,"projectionMatrix",O.projectionMatrix),bt.setValue(F,"viewMatrix",O.matrixWorldInverse);let yn=bt.map.cameraPosition;yn!==void 0&&yn.setValue(F,K.setFromMatrixPosition(O.matrixWorld)),me.logarithmicDepthBuffer&&bt.setValue(F,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&bt.setValue(F,"isOrthographic",O.isOrthographicCamera===!0),v!==O&&(v=O,An=!0,Gs=!0)}if(ne.isSkinnedMesh){bt.setOptional(F,ne,"bindMatrix"),bt.setOptional(F,ne,"bindMatrixInverse");let fn=ne.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),bt.setValue(F,"boneTexture",fn.boneTexture,z))}ne.isBatchedMesh&&(bt.setOptional(F,ne,"batchingTexture"),bt.setValue(F,"batchingTexture",ne._matricesTexture,z),bt.setOptional(F,ne,"batchingIdTexture"),bt.setValue(F,"batchingIdTexture",ne._indirectTexture,z),bt.setOptional(F,ne,"batchingColorTexture"),ne._colorsTexture!==null&&bt.setValue(F,"batchingColorTexture",ne._colorsTexture,z));let Bn=le.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Oe.update(ne,le,Yn),(An||ke.receiveShadow!==ne.receiveShadow)&&(ke.receiveShadow=ne.receiveShadow,bt.setValue(F,"receiveShadow",ne.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Fn.envMap.value=Ue,Fn.flipEnvMap.value=Ue.isCubeTexture&&Ue.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&ee.environment!==null&&(Fn.envMapIntensity.value=ee.environmentIntensity),An&&(bt.setValue(F,"toneMappingExposure",M.toneMappingExposure),ke.needsLights&&f0(Fn,Gs),_e&&ce.fog===!0&&pe.refreshFogUniforms(Fn,_e),pe.refreshMaterialUniforms(Fn,ce,B,N,p.state.transmissionRenderTarget[O.id]),Es.upload(F,hd(ke),Fn,z)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Es.upload(F,hd(ke),Fn,z),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&bt.setValue(F,"center",ne.center),bt.setValue(F,"modelViewMatrix",ne.modelViewMatrix),bt.setValue(F,"normalMatrix",ne.normalMatrix),bt.setValue(F,"modelMatrix",ne.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let fn=ce.uniformsGroups;for(let yn=0,Zc=fn.length;yn<Zc;yn++){let pr=fn[yn];j.update(pr,Yn),j.bind(pr,Yn)}}return Yn}function f0(O,ee){O.ambientLightColor.needsUpdate=ee,O.lightProbe.needsUpdate=ee,O.directionalLights.needsUpdate=ee,O.directionalLightShadows.needsUpdate=ee,O.pointLights.needsUpdate=ee,O.pointLightShadows.needsUpdate=ee,O.spotLights.needsUpdate=ee,O.spotLightShadows.needsUpdate=ee,O.rectAreaLights.needsUpdate=ee,O.hemisphereLights.needsUpdate=ee}function p0(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(O,ee,le){ve.get(O.texture).__webglTexture=ee,ve.get(O.depthTexture).__webglTexture=le;let ce=ve.get(O);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=le===void 0,ce.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,ee){let le=ve.get(O);le.__webglFramebuffer=ee,le.__useDefaultFramebuffer=ee===void 0},this.setRenderTarget=function(O,ee=0,le=0){b=O,A=ee,C=le;let ce=!0,ne=null,_e=!1,Ce=!1;if(O){let Ue=ve.get(O);if(Ue.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(F.FRAMEBUFFER,null),ce=!1;else if(Ue.__webglFramebuffer===void 0)z.setupRenderTarget(O);else if(Ue.__hasExternalTextures)z.rebindTextures(O,ve.get(O.texture).__webglTexture,ve.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ze=O.depthTexture;if(Ue.__boundDepthTexture!==ze){if(ze!==null&&ve.has(ze)&&(O.width!==ze.image.width||O.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(O)}}let qe=O.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ce=!0);let Ye=ve.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Ye[ee])?ne=Ye[ee][le]:ne=Ye[ee],_e=!0):O.samples>0&&z.useMultisampledRTT(O)===!1?ne=ve.get(O).__webglMultisampledFramebuffer:Array.isArray(Ye)?ne=Ye[le]:ne=Ye,T.copy(O.viewport),I.copy(O.scissor),R=O.scissorTest}else T.copy(X).multiplyScalar(B).floor(),I.copy(Z).multiplyScalar(B).floor(),R=W;if(ae.bindFramebuffer(F.FRAMEBUFFER,ne)&&ce&&ae.drawBuffers(O,ne),ae.viewport(T),ae.scissor(I),ae.setScissorTest(R),_e){let Ue=ve.get(O.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Ue.__webglTexture,le)}else if(Ce){let Ue=ve.get(O.texture),qe=ee||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ue.__webglTexture,le||0,qe)}y=-1},this.readRenderTargetPixels=function(O,ee,le,ce,ne,_e,Ce){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ve.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe){ae.bindFramebuffer(F.FRAMEBUFFER,Pe);try{let Ue=O.texture,qe=Ue.format,Ye=Ue.type;if(!me.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!me.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ee>=0&&ee<=O.width-ce&&le>=0&&le<=O.height-ne&&F.readPixels(ee,le,ce,ne,Ke.convert(qe),Ke.convert(Ye),_e)}finally{let Ue=b!==null?ve.get(b).__webglFramebuffer:null;ae.bindFramebuffer(F.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(O,ee,le,ce,ne,_e,Ce){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ve.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Ce!==void 0&&(Pe=Pe[Ce]),Pe){let Ue=O.texture,qe=Ue.format,Ye=Ue.type;if(!me.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!me.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ee>=0&&ee<=O.width-ce&&le>=0&&le<=O.height-ne){ae.bindFramebuffer(F.FRAMEBUFFER,Pe);let ze=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),F.readPixels(ee,le,ce,ne,Ke.convert(qe),Ke.convert(Ye),0);let rt=b!==null?ve.get(b).__webglFramebuffer:null;ae.bindFramebuffer(F.FRAMEBUFFER,rt);let ct=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await zf(F,ct,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.deleteBuffer(ze),F.deleteSync(ct),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ee=null,le=0){O.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ee=arguments[0]||null,O=arguments[1]);let ce=Math.pow(2,-le),ne=Math.floor(O.image.width*ce),_e=Math.floor(O.image.height*ce),Ce=ee!==null?ee.x:0,Pe=ee!==null?ee.y:0;z.setTexture2D(O,0),F.copyTexSubImage2D(F.TEXTURE_2D,le,0,0,Ce,Pe,ne,_e),ae.unbindTexture()};let m0=F.createFramebuffer(),g0=F.createFramebuffer();this.copyTextureToTexture=function(O,ee,le=null,ce=null,ne=0,_e=null){O.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,O=arguments[1],ee=arguments[2],_e=arguments[3]||0,le=null),_e===null&&(ne!==0?(Nr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=ne,ne=0):_e=0);let Ce,Pe,Ue,qe,Ye,ze,rt,ct,Ft,Rt=O.isCompressedTexture?O.mipmaps[_e]:O.image;if(le!==null)Ce=le.max.x-le.min.x,Pe=le.max.y-le.min.y,Ue=le.isBox3?le.max.z-le.min.z:1,qe=le.min.x,Ye=le.min.y,ze=le.isBox3?le.min.z:0;else{let Bn=Math.pow(2,-ne);Ce=Math.floor(Rt.width*Bn),Pe=Math.floor(Rt.height*Bn),O.isDataArrayTexture?Ue=Rt.depth:O.isData3DTexture?Ue=Math.floor(Rt.depth*Bn):Ue=1,qe=0,Ye=0,ze=0}ce!==null?(rt=ce.x,ct=ce.y,Ft=ce.z):(rt=0,ct=0,Ft=0);let at=Ke.convert(ee.format),ke=Ke.convert(ee.type),Qt;ee.isData3DTexture?(z.setTexture3D(ee,0),Qt=F.TEXTURE_3D):ee.isDataArrayTexture||ee.isCompressedArrayTexture?(z.setTexture2DArray(ee,0),Qt=F.TEXTURE_2D_ARRAY):(z.setTexture2D(ee,0),Qt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,ee.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,ee.unpackAlignment);let ht=F.getParameter(F.UNPACK_ROW_LENGTH),Yn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),qr=F.getParameter(F.UNPACK_SKIP_PIXELS),An=F.getParameter(F.UNPACK_SKIP_ROWS),Gs=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Rt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Rt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,qe),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ye),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ze);let bt=O.isDataArrayTexture||O.isData3DTexture,Fn=ee.isDataArrayTexture||ee.isData3DTexture;if(O.isDepthTexture){let Bn=ve.get(O),fn=ve.get(ee),yn=ve.get(Bn.__renderTarget),Zc=ve.get(fn.__renderTarget);ae.bindFramebuffer(F.READ_FRAMEBUFFER,yn.__webglFramebuffer),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,Zc.__webglFramebuffer);for(let pr=0;pr<Ue;pr++)bt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.get(O).__webglTexture,ne,ze+pr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ve.get(ee).__webglTexture,_e,Ft+pr)),F.blitFramebuffer(qe,Ye,Ce,Pe,rt,ct,Ce,Pe,F.DEPTH_BUFFER_BIT,F.NEAREST);ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ne!==0||O.isRenderTargetTexture||ve.has(O)){let Bn=ve.get(O),fn=ve.get(ee);ae.bindFramebuffer(F.READ_FRAMEBUFFER,m0),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,g0);for(let yn=0;yn<Ue;yn++)bt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Bn.__webglTexture,ne,ze+yn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Bn.__webglTexture,ne),Fn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fn.__webglTexture,_e,Ft+yn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fn.__webglTexture,_e),ne!==0?F.blitFramebuffer(qe,Ye,Ce,Pe,rt,ct,Ce,Pe,F.COLOR_BUFFER_BIT,F.NEAREST):Fn?F.copyTexSubImage3D(Qt,_e,rt,ct,Ft+yn,qe,Ye,Ce,Pe):F.copyTexSubImage2D(Qt,_e,rt,ct,qe,Ye,Ce,Pe);ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Fn?O.isDataTexture||O.isData3DTexture?F.texSubImage3D(Qt,_e,rt,ct,Ft,Ce,Pe,Ue,at,ke,Rt.data):ee.isCompressedArrayTexture?F.compressedTexSubImage3D(Qt,_e,rt,ct,Ft,Ce,Pe,Ue,at,Rt.data):F.texSubImage3D(Qt,_e,rt,ct,Ft,Ce,Pe,Ue,at,ke,Rt):O.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_e,rt,ct,Ce,Pe,at,ke,Rt.data):O.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_e,rt,ct,Rt.width,Rt.height,at,Rt.data):F.texSubImage2D(F.TEXTURE_2D,_e,rt,ct,Ce,Pe,at,ke,Rt);F.pixelStorei(F.UNPACK_ROW_LENGTH,ht),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Yn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,qr),F.pixelStorei(F.UNPACK_SKIP_ROWS,An),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Gs),_e===0&&ee.generateMipmaps&&F.generateMipmap(Qt),ae.unbindTexture()},this.copyTextureToTexture3D=function(O,ee,le=null,ce=null,ne=0){return O.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ce=arguments[1]||null,O=arguments[2],ee=arguments[3],ne=arguments[4]||0),Nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,ee,le,ce,ne)},this.initRenderTarget=function(O){ve.get(O).__webglFramebuffer===void 0&&z.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?z.setTextureCube(O,0):O.isData3DTexture?z.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?z.setTexture2DArray(O,0):z.setTexture2D(O,0),ae.unbindTexture()},this.resetState=function(){A=0,C=0,b=null,ae.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};async function _p(i){let e=new WebAssembly.Instance(new WebAssembly.Module(await window.gameBytes("software.wasm"))).exports,t=i.getContext("2d",{alpha:!1});if(!t)throw Error("Canvas is unavailable");let n=e.memory;n.grow(2048);let r=e.__heap_base.value,s=new WeakMap,o=new WeakMap,a,l=r,c=n.buffer,h=new Float32Array(c,e.matrices(),16*19),u=I=>{let R=r;if(r+=I+7&-8,r>c.byteLength)throw Error("Scene too large for software mode");return R},d=u(24*55e4),f=r,g=document.createElement("canvas"),x=g.getContext("2d",{willReadFrequently:!0});function m(I){if(!I?.width)return[0,1,1];if(o.has(I))return o.get(I);let R=Math.min(1,512/Math.max(I.width,I.height)),D=g.width=Math.max(1,Math.round(I.width*R)),P=g.height=Math.max(1,Math.round(I.height*R));x.drawImage(I,0,0,D,P);let E=u(D*P*4);new Uint8Array(c,E,D*P*4).set(x.getImageData(0,0,D,P).data);let N=[E,D,P];return o.set(I,N),N}function p(I){if(s.has(I))return s.get(I);let{position:R,normal:D,uv:P,skinIndex:E,skinWeight:N}=I.attributes,B=I.index?.array,L=B&&E?Array.from(new Set(B)):null,H=L?L.length:R.count;if(H>55e4)return null;let X=u(H*32),Z=new Float32Array(c,X,H*8),W=E?u(H*32):0,G=E&&new Float32Array(c,W,H*8),V=B?u(B.length*4):0,Q=L?new Uint32Array(R.count):null;for(let q=0;q<H;q++){let K=L?L[q]:q,J=q*8;if(L&&(Q[K]=q),Z[J]=R.getX(K),Z[J+1]=R.getY(K),Z[J+2]=R.getZ(K),D&&(Z[J+3]=D.getX(K),Z[J+4]=D.getY(K),Z[J+5]=D.getZ(K)),P&&(Z[J+6]=P.getX(K),Z[J+7]=P.getY(K)),E)for(let Y=0;Y<4;Y++)G[J+Y]=E.getComponent(K,Y),G[J+4+Y]=N.getComponent(K,Y)}if(B){let q=new Uint32Array(c,V,B.length);if(L)for(let K=0;K<B.length;K++)q[K]=Q[B[K]];else q.set(B)}let $={ptr:X,count:H,bones:W,ip:V,len:B?B.length:H};return s.set(I,$),$}let _=new tr,S=new De,M=new De,w=new Le,A=new Mn,C=new k,b=I=>I>>16|I&65280|(I&255)<<16,y={render:{triangles:0}};function v(I,R,D,P){let E=Math.min(1,1280/I,800/R,Math.sqrt([205e3,325e3,515e3,855e3][D]/(I*R)))*P;i.width=Math.max(1,Math.floor(I*E)),i.height=Math.max(1,Math.floor(R*E)),i.style.width=I+"px",i.style.height=R+"px",a=new ImageData(new Uint8ClampedArray(c,e.screen(),i.width*i.height*4),i.width,i.height)}function T(I,R,D){let P=i.width,E=i.height,N=D.uniforms;R.updateMatrixWorld(),I.updateMatrixWorld(),S.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),_.setFromProjectionMatrix(S),h.set(R.matrixWorldInverse.elements),C.set(3330,1352,585).transformDirection(R.matrixWorldInverse);let B=P*.5*R.projectionMatrix.elements[0],L=E*.5*R.projectionMatrix.elements[5];e.begin(P,E,B,L,b(I.fog.color.getHex()),N.night.value,N.rain.value,C.z<0?P/2-B*C.x/C.z:-9e3,E/2+L*C.y/C.z,N.time.value),y.render.triangles=0;let H=[],X=[];function Z(V){if(V.isLOD&&V.update(R),V.isSkinnedMesh&&V.name==="Skin"&&X.push(V.parent.position),!V.isMesh||!V.visible)return;let Q=V.geometry,$=V.material;if(!(!$?.color||!$.visible||$.opacity<.09)){if($.transparent&&$.opacity<.99){H.push(V);return}W(V,Q,$)}}function W(V,Q,$){let q=D.surfaces.indexOf($)+1;Q.boundingSphere||Q.computeBoundingSphere();let K=V.isInstancedMesh?V.count:1,J,Y;for(let ie=0;ie<K;ie++){if(K>1||V.isInstancedMesh?(V.getMatrixAt(ie,M),M.premultiply(V.matrixWorld)):M.copy(V.matrixWorld),A.copy(Q.boundingSphere).applyMatrix4(M),V.isSkinnedMesh&&(A.radius+=115),!_.intersectsSphere(A))continue;let re=A.center.distanceTo(R.position);if(re-A.radius>11400||A.radius*L<re*1.1||(r>c.byteLength-32e6&&(r=f,s=new WeakMap,o=new WeakMap,J=null,Y=null),J??=p(Q),!J))continue;if(Y||(Y=m($.map?.image)),h.set(M.elements,16),V.isSkinnedMesh)for(let xe=0;xe<17;xe++)h.set(V.skeleton.bones[xe].matrixWorld.elements,32+xe*16);w.copy($.color),V.instanceColor?V.getColorAt(ie,w):$.vertexColors&&w.setHex(4481851);let F=$.emissive?.getHex()?Math.min(1.4,$.emissiveIntensity*.55):0;e.draw(J.ptr,J.count,d,J.bones,q),e.paint(J.ip,J.len,d,b(w.getHex()),Y[0],Y[1],Y[2],F,$.opacity,q),y.render.triangles+=J.len/3}}I.traverseVisible(Z);for(let V of H)W(V,V.geometry,V.material);for(let V of X)if(!(V.z<0)){for(let Q=1;Q<=4;Q++)e.shade(V.x-Q*37,V.y-Q*14,V.z,45,.18*(1-N.night.value));e.shade(V.x,V.y,V.z,52,.56)}let G=N.wheel.value;if(e.shade(G.x,G.y,G.z,89,.31),t.putImageData(a,0,0),N.rain.value){t.strokeStyle="#d9eef261",t.beginPath();for(let V=0;V<500;V++){let Q=(V*37.7+N.time.value*117)%P,$=(V*V*1.71+N.time.value*641)%E;t.moveTo(Q,$),t.lineTo(Q+2,$+10)}t.stroke()}}return{domElement:i,info:y,setSize:v,render:T,shadowMap:{}}}var bp=["Home","At work","Market run","Going home"],gM="Leela Devika Ashraf Sarita Roshan Kiran Mariam Faisal Tara Nandu Malu Vivek Anju Cyrus Jeena Amala Arvind Shyla Dinesh Subin Farah Jaya Manu Asha Veena Jomon Zoya Rekha Hari Aparna Joseph Farida Joy Geetha Ameen Sanjay Nitya Pavan Anoop Sandra Usha Rafi Lakshmi Basil Minu Renuka Ramesh Noor Akhil Roshni Vijay Hema Arathi Suresh".split(" "),xM=[["Shopkeeper","Do you still sell batteries?","Just the big torch cells. Somebody bought all the little ones before the power cut.","Who keeps the keys?","My aunt has one. There\u2019s another on a string around the cat\u2019s neck.","How late are you open?","Until the bus comes. Some evenings that means I sleep here."],["Fisher","How was the catch?","Silver bellies. Enough to feed six families if the ice holds.","Is the channel safe?","Watch the brown water past the landing. That\u2019s where the river pushes back.","Who goes out first?","The sisters in the green boat. They read the surf better than any of us."],["Coast guard","How do I read the light?","Two short turns and a pause. If it stays still, call the pier.","Did you see Arun?","I saw a jacket like his drying on the rail. By morning it was gone.","What\u2019s in the log?","A line of wet ink halfway down an otherwise dry page."],["Driver","What\u2019s the fastest route?","Take Clinic Road before school lets out. After that, walk.","Do you drive at night?","Only with a passenger. The meter ticks when I\u2019m standing still.","Can I get a lift?","I\u2019m off duty. Flag down a car on the avenue."],["Nurse","Why is this wing closed?","The pipes burst years ago. We still hear the call bells.","Who kept the records?","A clerk with a red bicycle. She copied every name twice.","Are you getting any rest?","An hour on the bench between rounds. I count every minute of it."],["Student","What are you studying?","Acoustics. My project is a map of sounds that vanished from this town.","What\u2019s that recorder for?","My grandmother wants to hear the last steam whistle again.","How do you get home?","The late train. I know the stops from the smell of the food."],["Deck officer","When does the ferry sail?","After the second bell. The first is for our dog to come aboard.","Where does it go?","Across the inlet to the old rope works. My father used to swim it.","What\u2019s in the hold?","Empty crates. One rattles even when you turn it upside down."],["Market porter","What\u2019s in the blue sacks?","Cardamom from the hills. You can tell which road I took by the scent.","Are you hiring?","Ask the traders early, before the first baskets hit the scales.","What does a day pay?","Enough for rent if my shoulder holds up. Tea comes free."],["Patrol officer","How is the night watch?","Quiet until the dogs start barking. Then every phone rings at once.","What happens after a report?","We check the last place a witness saw someone. A clear sighting changes the search.","Where is your post?","Under the banyan. The shade is good and the tea is better."]],vM=["My mother says I waved at her from a train. I\u2019ve never left Neeram.","The lamp was hot before I plugged it in.","There was a wet umbrella by my bed this morning. Mine is still on the bus.","I keep finding a second lunch wrapped in banana leaf.","I marked my wrist in ink. Someone had added a question mark.","The clock stopped, but the tide kept coming in."],Sp=gM.map((i,e)=>{let[t,...n]=xM[e%9];return[i,t,["Meera, a word before you go?","Did your radio pick up that whistle?","I was hoping I\u2019d run into you.","Look, the clock\u2019s lost a minute again.","Meera, I\u2019ve been meaning to tell you something.","Do you remember last night?"][Math.floor(e/9)],...n,"Anything strange lately?",vM[(e+Math.floor(e/9))%6]]}),wp=["I\u2019m making a cradle from the last good plank in my father\u2019s boat.","Jasmine for the weddings, marigolds for the boats. My sister does the weaving.","I want to be skipper before my little boy finishes school.","I salt what\u2019s left for the families who can\u2019t get here before dawn.","I keep a kettle going for the night crews. No one should have to wait in the dark.","I punch a ticket for every empty seat at midnight. It helps me count who\u2019s missing.","I put a flower inside the first block every morning. It tells me how fast the ice melts.","Every week I put the same red mark on the rocks. The sea keeps rubbing it out.","There\u2019s a blanket in the cab that smells of eucalyptus. It calms the children.","I walk the old ward at dusk. It\u2019s how I remember the people we lost.","I collect the tickets that nobody claims. One day I\u2019ll take that train myself.","I can tell which bolt is loose from the deck above. I learned that from my father.","I write the prices in chalk so the rain can have the last word.","I planted two palms when my daughters were born. The taller one is the younger child."];function Tp(i,e){let t=i.trim().toLowerCase();if(/sorry|thank|help you|apolog/.test(t))return 5;if(/lying|liar|shut up|hate/.test(t))return 6;if(/rain|weather|going|work|where are|home|shift/.test(t))return 4;if(/hour|memory|strange|night|forgot|remember/.test(t))return e.length>9?3:2;let n=0,r=-1;for(let s=3;s<e.length;s+=2){let o=(e[s]+" "+e[s+1]).toLowerCase().split(/\W+/).filter(a=>a.length>3&&!["have","what","from","that","this","your","with","about","they","where","does","were"].includes(a)&&t.includes(a)).length;o>n&&(n=o,r=(s-3)/2)}return r}var yM=[["Radio Works",0,-40500],["Fish landing",-15500,-40500],["Lighthouse",15900,-40500],["Clinic",6500,-21100],["Hospital",29e3,-5700],["Railway halt",6500,22700],["Ferry pier",-33400,-40500],["Spice market",-15500,-23e3],["Coconut grove",-33400,32900],["Cape Road grid",50800,-40500],["North bend",68200,-40500],["Slipway",-15500,-43300],["Back counter",-710,-40500]],_u=[["Ice run","A trawler needs new relay coils.",[[0,"Load the coils"],[1,"Deliver to the boat crew"]]],["Late fare","A porter missed his bus. Bring a car or an auto.",[[5,"Pick up Ajith","cab"],[6,"Drop off at the ferry","cab"]]],["Salt sprint","Take a supercar to Cape Road. Race two rivals over 174 m. Accept from inside a GT to go straight to the grid.",[[9,"Start in a supercar","gt"],[10,"Finish","finish"]]],["Evening catch","Watch the float and strike on the tug.",[[11,"Cast from the jetty","fish"]]],["Valve service","A receiver whistles at the top of the dial.",[[12,"Tune the receiver","tune"]]],["The brass token","A passenger left an unclaimed locker key.",[[6,"Collect a key"],[5,"Open the locker"],[1,"Return the net weights"]]],["A song for Babu","The children want to play a get-well song.",[[3,"Take Babu\u2019s request"],[0,"Record the chorus","tune"],[4,"Play the song"]]],["Ink in the tide","A dye stain on the nets threatens the catch.",[[1,"Collect a stained float","fish"],[7,"Trace the indigo"],[3,"Hand over the sample"]]],["Four empty chairs","A school reunion is missing its photograph.",[[8,"Check the old class bench"],[5,"Claim the photo envelope"],[7,"Give the print to the tea stall"]]],["False sunrise","A stray lamp is turning the boats inland.",[[2,"Read the keeper\u2019s log"],[6,"Retune the berth light","tune"],[2,"Confirm the bearing"]]],["The last matinee","Save a travelling cinema\u2019s final screening.",[[7,"Find a drive belt"],[5,"Collect the projectionist","cab"],[8,"Start the projector","tune"]]]];function $o(i){let e=_u[i[18]-1],t=e?.[2][i[19]];if(!t)return null;let[n,r,s]=t,[o,a,l]=yM[n];return{title:e[0],place:o,x:a,y:l,text:r,mode:s}}function Sc(i,e){return e<0||e>6?null:i[18]===2&&i[19]===1?"Ajith":i[18]===11&&i[19]===2?"Projectionist":null}function bu(i,e){return i==="gt"||i==="finish"?e[97]>=0&&e[100]>=1&&e[100]<=3:i==="cab"?e[97]>=0&&e[100]<=6:!0}function Ap(i,e){return 1+ +(e[8+12*42]>i)+ +(e[8+12*43]>i)}function Ep(i){return i<3e3?"Get ready\u3000"+Math.ceil((3e3-i)/1e3):"Go\u3000"+((i-3e3)/1e3).toFixed(1)+" s"}var Su=[[4,2],[7,1],[4,2],[2,1],[0,3],[2,3],[4,2],[7,1],[9,2],[7,1],[4,3],[7,3],[12,2],[9,1],[7,2],[9,1],[4,3],[2,3],[4,2],[7,1],[4,2],[2,1],[-3,3],[0,3]],Cp=48,wu=[[0,4,7],[0,4,9],[-5,2,7],[-5,2,7],[0,4,7],[-3,4,9],[0,4,7],[-5,2,7],[5,9,12],[0,4,7],[-3,4,9],[-5,2,7],[0,4,7],[0,4,9],[-3,4,9],[0,4,7]];function ni(i,e,t,n=.07){i.cancelScheduledValues(t),i.setTargetAtTime(e,t,n),i.setTargetAtTime(0,t+.3,.09)}var ea;function ta(i){if(ea)return ea;ea=i.createBuffer(1,48e3,24e3);let e=ea.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;return ea}function or(i,e,t,{type:n="bandpass",from:r,to:s=r,q:o=1,level:a,length:l}){let c=i.createBufferSource(),h=i.createBiquadFilter(),u=i.createGain();c.buffer=ta(i),h.type=n,h.Q.value=o,h.frequency.setValueAtTime(r,t),s!==r&&h.frequency.exponentialRampToValueAtTime(s,t+l),u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(a,t+.004),u.gain.exponentialRampToValueAtTime(1e-4,t+l),c.connect(h).connect(u).connect(e),c.start(t,Math.random()*1.5,l+.05)}function wc(i,e,t,n,r,s,o,a="sine"){let l=i.createOscillator(),c=i.createGain();l.type=a,l.frequency.setValueAtTime(n,t),l.frequency.exponentialRampToValueAtTime(r,t+o),c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(s,t+.005),c.gain.exponentialRampToValueAtTime(1e-4,t+o),l.connect(c).connect(e),l.start(t),l.stop(t+o+.02)}function Tc(i,e){let t=i.createGain(),n=i.createGain(),r=i.createConvolver(),s=Math.floor(i.sampleRate*1.3),o=i.createBuffer(2,s,i.sampleRate);for(let h=0;h<2;h++){let u=o.getChannelData(h);for(let d=0;d<s;d++)u[d]=(Math.random()*2-1)*(1-d/s)**3.4}r.buffer=o,n.gain.value=.4,t.connect(e),t.connect(n).connect(r).connect(e);function a(h,u,d=.08,f=1.5){for(let[g,x,m]of[[1,1,1],[2,.32,.5],[3.01,.14,.28],[5.42,.05,.07]]){let p=i.createOscillator(),_=i.createGain();p.frequency.value=293.66*2**(u/12)*g,_.gain.setValueAtTime(0,h),_.gain.linearRampToValueAtTime(d*x,h+.006),_.gain.exponentialRampToValueAtTime(1e-4,h+.06+f*m),p.connect(_).connect(t),p.start(h),p.stop(h+.1+f*m)}}function l(h,u,d=.02,f=1.6){let g=i.createBiquadFilter(),x=i.createGain();g.frequency.value=820,x.gain.setValueAtTime(0,h),x.gain.linearRampToValueAtTime(d,h+Math.min(.35,f*.3)),x.gain.setTargetAtTime(0,h+f*.8,.16),g.connect(x).connect(t);for(let m of u){let p=i.createOscillator();p.type="triangle",p.frequency.value=146.83*2**(m/12),p.connect(g),p.start(h),p.stop(h+f+.9)}}function c(h,u,d,{beat:f=.46,level:g=.08,full:x=!1}={}){let m=0;return Su.forEach(([p,_],S)=>{S<u||(S<d&&a(h+m*f,p,g,Math.max(1.1,_*f*1.5)),S<d&&(m+=_))}),x&&wu.forEach((p,_)=>l(h+_*3*f,p,.021,3*f)),h+m*f}return{pluck:a,chord:l,sing:c}}var MM=["Close call","Wheelie","Slide","Jump","Hands free","Flat out","Over a vehicle"],Rp=["km/h","m","m","m","s","km/h",""],na=[[i=>`Pass ${i} vehicles at speed`,"Slip by close, without touching"],[i=>`Hold a wheelie for ${i} m`,"Hold Shift while riding"],[i=>`Jump ${i} m`,"Ramps fly red banners"],[i=>`Score ${i} in one run`,"Chain tricks, then ride clean"],[i=>`Let go in the air ${i}\xD7`,"Shift in mid-air, release to land"],[i=>`Find ${i} stray signal${i>1?"s":""}`,"Follow the static"],[i=>`Climb ${i} ledges`,"Space at a low wall"],[i=>`Ride ${i} m without a knock`,"Any road will do"],[i=>`Chat with ${i} locals`,"T beside someone"],[()=>"Finish a job","\u2191 Phone, then Work board"],[i=>`Slide ${i} m in all`,"Hold Space while turning"],[i=>`Reach ${i} km/h`,"On the motorbike, with an open road"],[()=>"Jump over a vehicle","Take a ramp beside the road"]],ia=["New in town","Familiar face","Road regular","Local favourite","Talk of Neeram","Legend of the coast"],Au=i=>Math.round((2400+i*190)*.036),Tu=[0,3,8,15,24,36],Is=i=>"\u20B9 "+Math.round(i).toLocaleString("en-IN");function Ip(i,e){let t=new Float32Array(i.memory.buffer,i.thrills(),132),n=document.getElementById("hud");n.insertAdjacentHTML("beforeend",'<div id="run"><span><span></span><em></em></span><strong></strong><i><u></u></i></div><div id="news" role="status"></div><div id="caption" role="status"><small></small><p></p></div>'),document.querySelector("#hud header").insertAdjacentHTML("beforeend",'<div id="dares"><div class="rank"><span></span><i><u></u></i></div>'+'<div class="dare"><span></span><em></em><strong></strong><small></small><i><u></u></i></div>'.repeat(3)+'<div class="signal"><span>Stray signal</span><em></em><b></b><b></b><b></b><b></b><b></b></div></div>');let r=(T,I=n)=>I.querySelector(T),s=r("#run"),o=r("#news"),a=r("#caption"),l=r("#dares"),c=[...l.querySelectorAll(".dare")].map(T=>({el:T,name:r("span",T),count:r("em",T),pay:r("strong",T),hint:r("small",T),bar:r("i",T),fill:r("u",T),id:-1,goal:0,done:0})),h=(T,I)=>{T.textContent!==I&&(T.textContent=I)},u=(T,I,R="on")=>T.classList.toggle(R,!!I),d=(T,I)=>{let R="scaleX("+Math.max(0,Math.min(1,I)).toFixed(3)+")";T.style.transform!==R&&(T.style.transform=R)},f=[],g=[],x=0,m="",p=0,_="",S=!1,M=0,w=0,A=0,C=(T,I=2600)=>g.push([T,I]),b=(T,I)=>MM[T]+(Rp[T]?"  "+I.toFixed(T===4?1:0)+" "+Rp[T]:"");function y(T,I,R,D){if(T===1&&(m=b(I,R),p=D+1500),T===2&&(_=Is(I)+" banked",S=!1,M=D+1900),T===3&&(_="Run lost",S=!0,M=D+1500),T===4){let P=c.find(E=>E.id===I&&!E.done);P?(P.done=D+2600,C(P.name.textContent+"\u3000 "+Is(R))):C("Dare done\u3000 "+Is(R))}T===5&&C(ia[I]+"\u3000 Top speed "+Au(I)+" km/h\u3000 "+Is(R),4600),T===6&&R===12&&C("The town map now shows where to listen",5200),T===7&&C("Every stray signal found\u3000 "+Is(I),6e3),f.forEach(P=>P(T,I,R))}function v(){i.thrills();let T=performance.now(),I=!!(e[25]||e[16]||e[79]);for(t[8]<x&&(x=t[8]),x=Math.max(x,t[8]-8);x<t[8];x++){let L=36+3*(x%8);y(t[L],t[L+1],t[L+2],T)}let R=t[0]>1,D=T<M&&!R,P=t[3]>=0?b(t[3],t[4]):T<p?m:"";if(u(s,!I&&(R||D)),u(s,D&&S,"lost"),R?(h(s.children[0].firstChild,P),h(s.children[0].lastChild,t[1]>1?"\xD7 "+t[1]:""),h(s.children[1],Math.round(t[0]*Math.max(1,t[1])).toLocaleString("en-IN")),d(s.children[2].firstChild,t[2])):D&&(h(s.children[0].firstChild,S?"":"Clean run"),h(s.children[0].lastChild,""),h(s.children[1],_),d(s.children[2].firstChild,0)),T>w&&g.length){let[L,H]=g.shift();h(o,L),w=T+(g.length?Math.min(H,1700):H)}u(o,!I&&T<w),u(a,!I&&T<A);let E=t[5];l.hidden=I,h(l.firstChild.firstChild,ia[E]),d(l.firstChild.lastChild.firstChild,E<5?(t[6]-Tu[E])/(Tu[E+1]-Tu[E]):1),c.forEach((L,H)=>{let X=24+4*H,Z=t[X],W=t[X+1],G=Math.min(t[X+2],W);if(L.done){if(u(L.el,1,"done"),d(L.fill,1),T<L.done)return;L.done=0,u(L.el,0,"done")}L.el.hidden=Z<0,!(Z<0)&&((L.id!==Z||L.goal!==W)&&(L.id=Z,L.goal=W,h(L.name,na[Z][0](W)),h(L.pay,Is(t[X+3]))),h(L.hint,E?"":na[Z][1]),h(L.count,W>1&&G?Math.floor(G)+" / "+W:""),d(L.fill,W>1?G/W:0),u(L.bar,W>1&&G))});let N=t[14]>=0?Math.max(0,Math.ceil(5*(1-t[13]/6500))):0,B=l.lastChild;if(B.hidden=!N,N){h(B.children[1],t[9]+" / 24");for(let L=0;L<5;L++)u(B.children[2+L],L<N)}}return{v:t,tick:v,tell:C,listen:T=>f.push(T),say(T,I,R){h(a.firstChild,T),h(a.lastChild,I),A=performance.now()+R}}}var sa=["\u2026testing. One, two. If you can hear this, the hour has started without you.","The clocks have stopped being polite. Mine says eleven. Then eleven again.","Somebody left a kettle on in Market Lane. It has been singing since yesterday.","I read the weather to an empty town. Clear skies. No one to enjoy them.","A boat came in with its nets still warm. Nobody aboard remembers rowing.","To the girl who mends radios: yours is the only light I can see from here.","I have started naming the stray dogs. They are the only ones who keep time.","Requests tonight: one. A lullaby, from someone who would not give their name.","The lighthouse turns, and for one beat it misses. I count it every night.","If you find a train ticket with no date on it, keep it. It\u2019s for coming back.","I tried leaving. The road is longer in this hour. It brings you home.","Halfway. If you have followed me this far, you are stubborn. Good.","The spice market smells stronger when no one is there to buy.","I left a chair out by the hospital wall. It was gone before I sat down.","The sea keeps a diary. It writes the same page, then tears it up.","Someone laughed on this channel last night. It wasn\u2019t me. I was so glad.","Play this back slowly and you will hear the town breathing.","I have forgotten my own face, but not the jingle for Kaveri Meals.","There is a coconut tree that drops one fruit at the exact end of the hour. Set your watch.","Don\u2019t be sad for me. Do you know how quiet it is to have a whole town to yourself?","The tide has gone out further than the map allows. I walked on the sea floor and found a bus bell.","My voice is getting thin. Turn me up.","When the last piece is in place, the song will play. It was always your song.","This is Radio Neeram, signing off. Thank you for staying up with me, Meera."],ra=(i,e,t)=>(t=Math.max(0,Math.min(1,(t-i)/(e-i))),t*t*(3-2*t));function _M(){let i=(b,y=.5,v=0)=>new cn({color:b,roughness:y,metalness:v}),e=i(4989975,.5),t=i(14271900,.95),n=i(13225674,.28,.75),r=i(2301981,.6),s=new en({color:16767124}),o=new en({color:16767394,vertexColors:!0,side:$e}),a=i(5978658,.8),l=new Po(.966,1,64),c=16.5,h=20,u=4,d=new ys;d.moveTo(-c+u,0),d.lineTo(c-u,0),d.quadraticCurveTo(c,0,c,u),d.lineTo(c,h-u),d.quadraticCurveTo(c,h,c-u,h),d.lineTo(-c+u,h),d.quadraticCurveTo(-c,h,-c,h-u),d.lineTo(-c,u),d.quadraticCurveTo(-c,0,-c+u,0);let f=new Co(d,{depth:9,bevelEnabled:!0,bevelSize:.8,bevelThickness:.8,bevelSegments:2,curveSegments:5});f.rotateX(Math.PI/2),f.translate(0,4.5,1);let g=new kt(1,1);g.rotateX(Math.PI/2);let x=new zt(1.9,2.1,2,14),m=new zt(.35,.45,1,6);m.rotateX(Math.PI/2),m.translate(0,0,.5);let p=new wt(9,.75,6,18,Math.PI);p.rotateX(Math.PI/2);let _=new zt(25,17,58,18,4,!0),S=new zt(25.5,25.5,2.4,18),M=new wt(17.4,1.1,6,20);_.rotateX(Math.PI/2),S.rotateX(Math.PI/2);let w=[],A=_.attributes.position;for(let b=0;b<A.count;b++){let y=(A.getZ(b)+29)/58;w.push(1.05-.28*y,.98-.62*y,.86-.8*y)}_.setAttribute("color",new Be(w,3));let C=new nt({transparent:!0,depthWrite:!1,blending:fi,uniforms:{tone:{value:new Le(16758114)},power:{value:1},base:{value:-1e4}},vertexShader:"varying vec2 at;varying float high;uniform float base;void main(){at=uv*2.-1.;high=(modelMatrix*vec4(position,1.)).z-base;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 at;varying float high;uniform vec3 tone;uniform float power;void main(){float d=length(at);gl_FragColor=vec4(tone,power*.85*pow(max(0.,1.-d),2.3)*smoothstep(-3.,34.,high));}"});return b=>{let y=new ut,v=new ut,T=(E,N,B=0,L=0,H=0,X=1,Z=1,W=1)=>{let G=new Ve(E,N);return G.position.set(B,L,H),G.scale.set(X,Z,W),G.castShadow=N!==s&&N!==o,v.add(G),G};T(f,e),T(g,t,-5,-5.5,10.5,17,1,14),T(g,r,9.6,-5.55,13.4,9.4,1,8),T(g,s,9.6,-5.7,13.4,8,1,6.4);for(let E of[6.8,12.2])T(x,n,E,-6,5);T(p,n,0,0,20.5);let I=T(m,n,14,2,20,1,1,44);I.rotation.y=.28;let R=null;if(b){R=new ut;let E=(N,B,L)=>{let H=new Ve(N,B);H.position.z=L,R.add(H)};E(_,o,98),E(S,a,128),E(M,a,69);for(let N=0;N<4;N++){let B=new Ve(m,a),L=N*Math.PI/2+.78;B.position.set(9*Math.cos(L),4*Math.sin(L),20),B.scale.set(.6,.6,50),R.add(B)}v.add(R)}let D=new Ve(new kt(2,2),C.clone());D.position.z=b?98:16,D.scale.setScalar(b?150:78);let P=[0,1,2].map(()=>{let E=new Ve(l,new en({color:11071714,transparent:!0,opacity:0,depthWrite:!1,side:$e}));return E.position.z=b?30:44,y.add(E),E});return y.add(v,D),y.userData={set:v,rings:P,shine:D,gone:0},y}}function Pp(i,e,t){let n=e.v,r=[],s=_M();return e.listen((o,a,l)=>{o===6&&(r[a]&&(r[a].userData.gone=performance.now()),e.say("Stray signal\u3000"+l+" / 24\u3000\xB7\u3000\u20B9 150",sa[l-1],3400+sa[l-1].length*62))}),o=>{let a=performance.now(),l=a*.001,c=!!t[79];for(let h=0;h<24;h++){let u=60+3*h,d=n[u+2]>=0,f=Math.hypot(n[u]-t[12],n[u+1]-t[13]),g=r[h];if(!g){if(!d||f>9e3)continue;g=r[h]=s(h>19),g.position.set(n[u],-n[u+1],n[u+2]),h<20&&(g.userData.shine.material.uniforms.base.value=n[u+2]),i.add(g)}let x=g.userData,m=d?x.gone=0:x.gone?(a-x.gone)/700:2;if(g.visible=!c&&f<9e3&&m<1,!g.visible)continue;let p=h>19?7*Math.sin(l*1.1+h):0;x.set.position.z=p+46*m;let _=Math.atan2(t[12]-n[u],t[13]-n[u+1])+.3*Math.sin(l*.5+h)*(h>19),S=_-x.set.rotation.z;x.set.rotation.z+=Math.atan2(Math.sin(S),Math.cos(S))*.04,x.set.scale.setScalar(Math.max(.001,1-m*m)),x.shine.quaternion.copy(g.quaternion).invert().multiply(o.quaternion),x.shine.material.uniforms.power.value=(1-m)*(.85+.15*Math.sin(l*7+h)*Math.sin(l*3.1)),x.rings.forEach((M,w)=>{let A=m?Math.min(1,m*1.25-w*.12):(l*.36+w/3+h*.13)%1;M.quaternion.copy(x.shine.quaternion),M.scale.setScalar(m?24+Math.max(0,A)*165:9+A*92),M.material.opacity=A<=0?0:m?.6*(1-A):.55*Math.sin(Math.PI*Math.min(1,A*1.6)*.5)*(1-A)**1.4})}}}function Lp(i,e,t){let n=t.v,r=i.createStereoPanner(),s=i.createBiquadFilter(),o=i.createGain();o.gain.value=0,s.frequency.value=8e3,r.connect(s).connect(o).connect(e);let a=()=>{let A=i.createGain();return A.gain.value=0,A},l=a(),c=a(),h=a(),u=i.createBufferSource(),d=i.createBiquadFilter();u.buffer=ta(i),u.loop=!0,u.playbackRate.value=.8,d.type="bandpass",d.frequency.value=1750,d.Q.value=.75;let f=i.createOscillator(),g=i.createGain(),x=i.createGain();f.frequency.value=5.3,g.gain.value=.3,x.gain.value=.65,f.connect(g).connect(x.gain),u.connect(d).connect(x).connect(l).connect(r);let m=i.createOscillator();m.frequency.value=900,m.connect(c).connect(r);let p=i.createBiquadFilter(),_=i.createBiquadFilter();p.type="highpass",p.frequency.value=340,_.type="lowpass",_.frequency.value=3100,h.connect(p).connect(_).connect(r);let S=Tc(i,h);u.start(),m.start(),f.start();let M=0,w=-1;return A=>{let C=i.currentTime,b=n[14]>=0?Math.max(0,1-n[13]/6500):0,y=b>0&&!(A[25]||A[16]||A[79]),v=Math.atan2(n[11],n[10])-A[9],T=Math.hypot(n[10],n[11]);if(r.pan.setTargetAtTime(Math.sin(v)*.9*Math.min(1,T/300),C,.07),s.frequency.setTargetAtTime(Math.cos(v)<-.1&&T>300?1500:8500,C,.12),ni(o.gain,y?.34*ra(0,.08,b)+.66*b**1.5:0,C,.12),ni(l.gain,y?.27*(1-.88*ra(.2,.95,b)):0,C,.1),ni(c.gain,y?.042*ra(0,.3,b)*(1-ra(.35,.9,b)):0,C,.1),m.frequency.setTargetAtTime(280+1150*(1-b)**1.6+36*Math.sin(C*1.9)+18*Math.sin(C*5.1),C,.05),ni(h.gain,y?1.5*ra(.12,.85,b):0,C,.1),n[14]!==w&&(w=n[14],M=Math.max(M,C+.3)),y&&b>.12&&C>M-.1){let I=Math.min(3,Math.floor(n[9]/6));M=S.sing(Math.max(C,M),I*6,I*6+6,{beat:.42,level:.12})+1.1}}}function Dp(i){let e=window.speechSynthesis;if(!e||!window.SpeechSynthesisUtterance)return;let t=0;i.listen((n,r,s)=>{n===6&&(clearTimeout(t),t=setTimeout(()=>{if(document.getElementById("soundSwitch").getAttribute("aria-pressed")==="true"||document.hidden)return;let o=e.getVoices().filter(c=>c.localService&&/^en/i.test(c.lang)),a=o.find(c=>c.lang==="en-IN")||o[0];if(!a)return;let l=new SpeechSynthesisUtterance(sa[s-1]);l.voice=a,l.rate=.86,l.pitch=.82,l.volume=.8,e.cancel(),e.speak(l)},900))})}var Vr=[["Radio Works garage",-480,-40500],["Inlet Motors",2410,-40500],["Harbour Arms",-2100,-40500],["Marigold Tailors",3740,-40500],["Kaveri Meals",-3400,-40500],["Fish landing boat",-14070,-44120],["Cape Road Fuels",55600,-39600],["Coir mill",64200,-39050]],Up=[["Manoj \xB7 Conductor","A porter at the railway halt needs a lift to the ferry. Any car or auto will do.",[6500,22700]],["Leela \xB7 Landing","Bring coils from Radio Works. Try the slipway for fish and walk along the north edge for the launch.",[-15500,-40500]],["Nandu \xB7 Parts","My delivery went missing by the spice market. Check the road just east of the crossing.",[-15500,-23e3]],["Ambika \xB7 Garage","Buy at Inlet Motors, then collect just south of your workshop. Return here to store your vehicle.",[-480,-40500]]];function Eu(i){let e=Math.floor(i)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function Np({menu:i,close:e,book:t,work:n,notice:r,w:s,fun:o}){let a=o.v,l=x=>Math.round(x).toLocaleString("en-IN");function c(){s.thrills();let x=a[5],m=a[7]-a[6];i(ia[x],[0,1,2].filter(p=>a[24+4*p]>=0).map(p=>{let _=24+4*p,S=a[_+1],M=Math.min(S,Math.floor(a[_+2]));return[na[a[_]][0](S)+"<em>"+(S>1&&M?M+" / "+S+"\u3000":"")+"\u20B9 "+a[_+3]+"</em><small>"+na[a[_]][1]+"</small>",()=>{s.order(8,p),c()}]}),"Top speed "+Au(x)+" km/h."+(x<5?" "+m+" more dare"+(m>1?"s":"")+" or signals to "+ia[x+1]+".":" Nobody in Neeram rides better.")+'<span class="bests"><b>'+l(a[15])+"</b>Best run<b>"+l(a[16])+" m</b>Longest jump<b>"+l(a[17])+" m</b>Longest wheelie</span>Choose a dare to swap it for another.")}function h(x=Math.min(3,Math.floor(Math.max(0,a[9]-1)/6))){let m=a[9],p=Math.max(1,Math.ceil(m/6)),_=[];x>0&&_.push(["Earlier lines",()=>h(x-1)]),x<p-1&&_.push(["Later lines",()=>h(x+1)]),i("Lost broadcast",_,m?'<span class="lines">'+sa.slice(x*6,Math.min(m,x*6+6)).map((S,M)=>"<span><i>"+(x*6+M+1)+"</i>"+S+"</span>").join("")+"</span>"+(m<24?(m<12?"":"The town map shows where to listen. ")+(24-m)+" still out there.":"Radio Neeram is back on the air. Press N when you ride or drive."):"Twenty-four little radios are scattered around town, each holding a piece of one broadcast. Listen for static, and follow it.")}function u(x){if(e(),x[3])return r("Not with the police about");r(s.order(9,0)?"Your motorbike is beside you":"No room for the motorbike here")}function d(x){t[22]=x+1,e(),r("Pinned \xB7 "+f(x)[0])}function f(x){if(x<0)return null;if(x<Vr.length)return Vr[x];let m=Up[x-Vr.length];return m&&[m[0],...m[2]]}function g(x){i("Meera\u2019s phone",[["Work board",()=>n.list()],["Local stories",()=>n.list(!0)],["Dares and rank",c],["Lost broadcast \xB7 "+a[9]+" / 24",()=>h()],["Bring my motorbike here",()=>u(x)],["Contacts",()=>i("Contacts",Up.map(([m,p],_)=>[m,()=>i(m,[["Pin meeting point",()=>d(_+Vr.length)],["Work board",()=>n.list()]],p)]))],["Waypoints",()=>i("Where to?",Vr.map(([m],p)=>[m,()=>d(p)]).concat([["Clear pin",()=>{t[22]=0,e()}]]))],["Save or load",()=>{e(),document.getElementById("saveButton").click()}],["Blood effects \xB7 "+(t[17]?"On":"Off"),()=>{t[17]^=1,g(x)}]],Eu(x[880])+"\u3000\xB7\u3000"+(x[881]?"Monsoon":"Neeram coast"))}return{open:g,target:()=>f(t[22]-1)}}function Fp({book:i,a:e,w:t,menu:n,close:r,pane:s,notice:o}){let a=0;function l(d=!1){let f=_u.flatMap(([g,x],m)=>{if(d!==m>=5)return[];let p=i[20]&1<<m+1;return[[g+(p?"\u3000\u2713":""),()=>n(g,p?[]:[["Take job",()=>{if(r(),t.order(3,m+1),a=0,m===2&&bu("gt",e)&&t.order(7,0)){o("");return}o(g+" \xB7 Job accepted")}]],x+(p?"\u3000Completed.":""))]]});d||f.push(["Local stories\u3000\u2192",()=>l(!0)]),i[18]&&f.push(["Cancel current job",()=>{t.order(3,0),r()}]),n(d?"Local stories":"Work board",f,"Accepting a job replaces your current route.")}function c(){let d=t.order(4,0);o(d>1?"Paid\u3000+ \u20B9 "+d:d?"Checkpoint complete":"Time expired")}function h(){let d=$o(i);if(!d||Math.hypot(d.x-e[12],d.y-e[13])>610)return!1;if(!bu(d.mode,e))return o(d.mode==="cab"?"Bring a car or an auto":"Bring a supercar"),!0;if(d.mode==="gt")return t.order(7,0)?o(""):o("Clear the grid and lose any pursuit"),!0;if(d.mode==="finish")return!0;if(d.mode==="fish"){let f=e[14];if(!a||f<a||f>a+3)return a=f+1.2,o("Line out \xB7 Wait for the tug"),!0;f-a<1.25?(a=0,c()):(a=0,o("It got away \xB7 Cast again"))}else if(d.mode==="tune"){let f=87+i[18]*7%18,g=x=>n("Shortwave bench",[["\u2212 1 MHz",()=>g(x-1)],["+ 1 MHz",()=>g(x+1)],["Lock frequency",()=>{x===f?(r(),c()):g(x)}]],x+" MHz\u3000 /\u3000 Signal "+Math.max(0,100-15*Math.abs(x-f))+"% \xB7 Lock at 100%");g(f+(i[18]%2?3:-4))}else c();return!0}function u(){let d=$o(i);if(d?.mode==="finish")return i[23]===2?(t.order(3,3),o("Sprint lost \xB7 Select Salt sprint to retry"),""):i[23]===1?(c(),""):Ep(i[21])+"\u3000\xB7\u3000"+Math.max(0,Math.round((d.x-e[12])/100))+" m to finish";if(d?.mode==="fish"&&e[14]>=a&&a&&e[14]-a<1.25&&o("Tug!\u3000F\u3000Reel in now"),!d)return"";let f=Math.hypot(d.x-e[12],d.y-e[13])/100,g=Sc(i,e[97]>=0?e[100]:-1);return(g?g+" aboard \xB7 ":"")+(f<6.1&&d.mode!=="finish"?"F\u3000":"")+d.text+" \xB7 "+d.place+"\u3000"+Math.round(f)+" m"}return{list:l,tick:u,interact:h}}function Op(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new je,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Bp(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let g=Bp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Bp(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new ot(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var oa=new k;function Gn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;oa.copy(e),oa[n]=0,oa.normalize();let c=.5*o/(o+a),h=1-oa.angleTo(i)/l;return Math.sign(oa[t])===1?h*c:a/(o+a)+c+c*(1-h)}var ar=class extends mn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,l=new k,c=new k(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,g=new k,x=.5/r;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),d[p+0]=Gn(g,l,"z","y",s,n),d[p+1]=1-Gn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),d[p+0]=1-Gn(g,l,"z","y",s,n),d[p+1]=1-Gn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),d[p+0]=1-Gn(g,l,"x","z",s,e),d[p+1]=Gn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),d[p+0]=1-Gn(g,l,"x","z",s,e),d[p+1]=1-Gn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),d[p+0]=1-Gn(g,l,"x","y",s,e),d[p+1]=1-Gn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),d[p+0]=Gn(g,l,"x","y",s,e),d[p+1]=1-Gn(g,l,"y","x",s,t);break}}};var Ac=class extends Fo{constructor(e){super(e),this.type=Zt}parse(e){let o=function(b,y){switch(b){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(y||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(y||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(y||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(y||""))}},h=`
`,u=function(b,y,v){y=y||1024;let I=b.pos,R=-1,D=0,P="",E=String.fromCharCode.apply(null,new Uint16Array(b.subarray(I,I+128)));for(;0>(R=E.indexOf(h))&&D<y&&I<b.byteLength;)P+=E,D+=E.length,I+=128,E+=String.fromCharCode.apply(null,new Uint16Array(b.subarray(I,I+128)));return-1<R?(v!==!1&&(b.pos+=D+R+1),P+E.slice(0,R)):!1},d=function(b){let y=/^#\?(\S+)/,v=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,T=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,I=/^\s*FORMAT=(\S+)\s*$/,R=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},P,E;for((b.pos>=b.byteLength||!(P=u(b)))&&o(1,"no header found"),(E=P.match(y))||o(3,"bad initial token"),D.valid|=1,D.programtype=E[1],D.string+=P+`
`;P=u(b),P!==!1;){if(D.string+=P+`
`,P.charAt(0)==="#"){D.comments+=P+`
`;continue}if((E=P.match(v))&&(D.gamma=parseFloat(E[1])),(E=P.match(T))&&(D.exposure=parseFloat(E[1])),(E=P.match(I))&&(D.valid|=2,D.format=E[1]),(E=P.match(R))&&(D.valid|=4,D.height=parseInt(E[1],10),D.width=parseInt(E[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||o(3,"missing format specifier"),D.valid&4||o(3,"missing image size specifier"),D},f=function(b,y,v){let T=y;if(T<8||T>32767||b[0]!==2||b[1]!==2||b[2]&128)return new Uint8Array(b);T!==(b[2]<<8|b[3])&&o(3,"wrong scanline width");let I=new Uint8Array(4*y*v);I.length||o(4,"unable to allocate buffer space");let R=0,D=0,P=4*T,E=new Uint8Array(4),N=new Uint8Array(P),B=v;for(;B>0&&D<b.byteLength;){D+4>b.byteLength&&o(1),E[0]=b[D++],E[1]=b[D++],E[2]=b[D++],E[3]=b[D++],(E[0]!=2||E[1]!=2||(E[2]<<8|E[3])!=T)&&o(3,"bad rgbe scanline format");let L=0,H;for(;L<P&&D<b.byteLength;){H=b[D++];let Z=H>128;if(Z&&(H-=128),(H===0||L+H>P)&&o(3,"bad scanline data"),Z){let W=b[D++];for(let G=0;G<H;G++)N[L++]=W}else N.set(b.subarray(D,D+H),L),L+=H,D+=H}let X=T;for(let Z=0;Z<X;Z++){let W=0;I[R]=N[Z+W],W+=T,I[R+1]=N[Z+W],W+=T,I[R+2]=N[Z+W],W+=T,I[R+3]=N[Z+W],R+=4}B--}return I},g=function(b,y,v,T){let I=b[y+3],R=Math.pow(2,I-128)/255;v[T+0]=b[y+0]*R,v[T+1]=b[y+1]*R,v[T+2]=b[y+2]*R,v[T+3]=1},x=function(b,y,v,T){let I=b[y+3],R=Math.pow(2,I-128)/255;v[T+0]=ws.toHalfFloat(Math.min(b[y+0]*R,65504)),v[T+1]=ws.toHalfFloat(Math.min(b[y+1]*R,65504)),v[T+2]=ws.toHalfFloat(Math.min(b[y+2]*R,65504)),v[T+3]=ws.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let p=d(m),_=p.width,S=p.height,M=f(m.subarray(m.pos),_,S),w,A,C;switch(this.type){case hn:C=M.length/4;let b=new Float32Array(C*4);for(let v=0;v<C;v++)g(M,v*4,b,v*4);w=b,A=hn;break;case Zt:C=M.length/4;let y=new Uint16Array(C*4);for(let v=0;v<C;v++)x(M,v*4,y,v*4);w=y,A=Zt;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:_,height:S,data:w,header:p.string,gamma:p.gamma,exposure:p.exposure,type:A}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(o,a){switch(o.type){case hn:case Zt:o.colorSpace=Di,o.minFilter=Mt,o.magFilter=Mt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,n,r)}};var kp={road:["asphalt_02",5921365,12108807],stone:["concrete_pavement_02",8813423,15386626],lime:["plastered_wall_03",9010546,16705536],paint:["peeling_painted_wall",9858141,14407171],iron:["rusty_metal_02",11309146,12872707],hide:["brown_leather",5319952,14723339],weave:["cotton_jersey",12757917,15387654],denim:["denim_fabric",5140878,9817862]},bM=new Set(["road","hide","weave","denim"]),SM=["Diffuse","nor_gl","arm"],wM=new No,Vp=Object.fromEntries(Object.entries(kp).map(([i,[,e,t]])=>[i,[e,8421631,t].map((n,r)=>{let s=document.createElement("canvas"),o=s.getContext("2d");s.width=s.height=2,o.fillStyle="#"+n.toString(16).padStart(6,"0"),o.fillRect(0,0,2,2);let a=new St(s);return r||(a.colorSpace=It),a.wrapS=a.wrapT=$n,a.needsUpdate=!0,a})])),Ec=0,Cu=-1;function Sn(i,e=1,t=.72){let[n,r,s]=Vp[i];return{map:n,normalMap:r,normalScale:new ye(e,e),roughnessMap:s,aoMap:s,metalnessMap:s,aoMapIntensity:t}}async function Iu(i){if(i===Cu)return;Cu=i;let e=++Ec;document.body.dataset.stock="loading";let t=[],n=0;SM.forEach((s,o)=>{for(let[a,[l]]of Object.entries(kp)){let c=bM.has(a)?["small_","small_","mid_",""][i]:i?"":"small_",h=Vp[a][o];h.userData.size!==c&&t.push(async()=>{let u;try{u=await window.steady(()=>wM.loadAsync(window.assetURL(c+l+"_"+s+".jpg")))}catch{n++;return}window.neeram?.arrived(),e===Ec&&(h.dispose(),h.image=u,h.userData.size=c,h.anisotropy=[2,2,4,8][i],h.needsUpdate=!0)})}});async function r(){for(;t.length&&e===Ec;)await t.shift()()}if(await Promise.all(Array.from({length:4},r)),e===Ec){if(n)throw Cu=-1,Error("Some surfaces did not arrive");document.body.dataset.stock="ready"}}var zp,Ru=-1;async function Cc(i,e,t,n=!1){let r=+(t>1);if(r<=Ru&&!n)return;let s=await window.steady(()=>new Ac().loadAsync(window.assetURL((r?"":"small_")+"sunset.hdr")));window.neeram?.arrived();let o=new Cs(i),a=o.fromEquirectangular(s);if(s.dispose(),o.dispose(),r<Ru&&!n){a.dispose();return}e.environment=a.texture,e.environmentRotation.set(Math.PI/2,0,-.34,"ZXY"),e.environmentIntensity=.52,zp?.dispose(),zp=a,Ru=r}function aa(i){let e=Xe.shadowmap_pars_fragment;i.fragmentShader=i.fragmentShader.replace("#include <shadowmap_pars_fragment>",e.replace("float dx0 = - texelSize.x * shadowRadius;",`
    float reach=0.,hits=0.;
    for(int i=0;i<4;i++){
      vec2 axis=vec2((i==0||i==3)?1.:-1.,i<2?1.:-1.);
      float block=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+axis*texelSize*2.25));
      float gap=shadowCoord.z-block;
      reach+=max(gap,0.);hits+=step(.0001,gap);
    }
    shadowRadius=clamp(.95+95.*reach/max(hits,1.),1.,4.2);
    float dx0 = - texelSize.x * shadowRadius;
 `))}var Oi=(...i)=>new k(...i),Fe=(i,e=.64,t=.03,n={})=>new bn({color:i,roughness:e,metalness:t,...n});function Xt(){let i=new Map;function e(o,a,l=0,c=0,h=0){i.has(o)||i.set(o,[]),i.get(o).push(a.translate(l,c,h))}function t(o,a,l,c=0,h=[0,0,0]){let u=c?new ar(...l,1,c):new mn(...l);e(o,u.applyMatrix4(new De().makeRotationFromEuler(new In(...h))),...a)}function n(o,a,l,c,h=10,u=c){let d=Oi(...l).sub(Oi(...a)),f=Oi(...a).addScaledVector(d,.5),g=new zt(u,c,d.length(),h);g.applyQuaternion(new Rn().setFromUnitVectors(Oi(0,1,0),d.normalize())),e(o,g,...f.toArray())}function r(o,a,l,c=12,h=6){e(o,new Lo(new vs(a.map(u=>Oi(...u))),c,l,h,!1))}function s(){let o=new ut;for(let[a,l]of i){let c=Op(l.map(u=>u.index?u.toNonIndexed():u)),h=new Ve(c,a);h.castShadow=h.receiveShadow=!0,o.add(h)}return i.clear(),o}return{add:e,box:t,pipe:n,cable:r,group:s}}function Gp(i){let e=[],t=[],n=[];for(let o=0;o<i.length;o++){let[a,l,c,h]=i[o];for(let u=0;u<=32;u++){let d=Math.PI*2*u/32;e.push(a,c*Math.sin(d),l-h*Math.cos(d)),t.push(o/(i.length-1),u/32);let f=o*33+u;o&&u&&n.push(f-1,f-32-2,f,f,f-32-2,f-32-1)}}let s=new je;return s.setIndex(n),s.setAttribute("position",new Be(e,3)),s.setAttribute("uv",new Be(t,2)),s.computeVertexNormals(),s}var Hp=Oi(51,0,67.5),TM=Oi(-.38,0,.925).normalize(),Pu=Oi(10,21,-24.9),AM=Oi(-32,2.5,-3).normalize();function Wp(i){let e=Fe(14539986,.17,.96,{envMapIntensity:1.45}),t=Fe(9801339,.35,.81),n=Fe(2302756,.75,0),r=Fe(1579546,.82,0),s=Fe(2631721,.29,.63),o=Fe(6299158,.26,.39,{clearcoat:.88,clearcoatRoughness:.12}),a=Fe(12751446,.31,.74),l=Fe(9466475,.84,0,{...Sn("hide",.45),sheen:.33,sheenColor:new Le(8349782)}),c=Fe(9048331,.21,.24,{emissive:7803653,clearcoat:1}),h=Fe(15302946,.27,.1,{emissive:4727048}),u=Fe(16772304,.21,.35,{emissive:16767640}),d=new po,f=[],g=[],x=[],m=[];for(let w of[!0,!1]){let{box:A,pipe:C,cable:b,add:y,group:v}=Xt(),T=Xt(),I=w?44:18,R=(W,G,V,Q,$,q,K=I)=>y(W,new wt($,q,w?12:7,K).rotateX(Math.PI/2),G,V,Q);R(n,0,0,0,25.9,5.17,I*2);for(let W of[-1,1])if(R(e,0,W*2.45,0,21.12,.88),R(n,0,W*4.85,0,25.1,.46),w){R(t,0,W*4.58,0,11.5,1.5);for(let G=0;G<64;G++){let V=G*Math.PI/32;A(r,[Math.sin(V)*30.66,W*2.34,Math.cos(V)*30.66],[1.83,4.45,1.14],0,[0,V,.38*W,"YXZ"])}}for(let W=0;W<(w?36:16);W++){let G=W*Math.PI*2/(w?36:16);C(e,[Math.sin(G-.6)*5.4,W%2?3:-3,Math.cos(G-.6)*5.4],[Math.sin(G)*21,0,Math.cos(G)*21],.3,5)}C(s,[0,-6,0],[0,6,0],7,I),C(e,[0,-7,0],[0,7,0],5.9,I);let D=v(),P=D.clone();D.position.set(-66,0,31.6),P.position.set(66,0,31.6),f.push(D,P);for(let W of[-1,1]){let G=new wt(33.65,7.1,10,I,.94*Math.PI),V=G.attributes.position;for(let $=0;$<V.count;$++){let q=V.getX($),K=V.getY($),J=Math.hypot(q,K);V.setXYZ($,q*(34+(J-33.65)*.26)/J,K*(34+(J-33.65)*.26)/J,V.getZ($))}G.computeVertexNormals(),(W>0?T.add:y)(o,G.rotateZ(W>0?.31:-.23).rotateX(Math.PI/2),W*66,0,31.6);let Q=W*9;if(T.pipe(s,[66,Q,31],[53,Q,63],3.25),T.pipe(e,[54,Q,59],[36,Q,104],2.2),T.pipe(e,[66,Q,31],[82,Q,62],.73),T.pipe(e,[66,Q,31],[48,Q,59],.73),C(s,[-66,Q,31],[-4,Q,39],2.45),C(e,[-66,Q,31],[-48,Q,72],2.52),w){let $=[];for(let q=0;q<=66;q++){let K=q/66;$.push([-62+11*K+3*Math.cos(K*17*Math.PI),Q+3*Math.sin(K*17*Math.PI),40+25*K])}b(s,$,.82,100,5)}if(C(s,[-68,Q,69],[34,Q,72],2.52),b(s,[[35,Q,83],[30,Q,49],[12,Q,25],[-23,Q,27],[-45,Q,70]],2.35),T.cable(e,[[34,0,104],[37,W*13,107],[32,W*24,109],[29,W*37,109]],1.45),T.pipe(n,[32,W*24,109],[29,W*37,109],2.2),T.pipe(e,[36.5,W*22,110],[38.5,W*36,107],.83),T.pipe(e,[33,W*21.5,109.4],[36.5,W*22,110],.83),T.cable(e,[[32,W*21,110],[33,W*23,120],[33,W*31,126]],.72),T.add(s,new tn(1,16,10).scale(1.95,6.4,5.55),33,31*W,126),T.pipe(e,[31.7,W*31,126],[30.98,W*31,126],5.26,22),w)for(let $=0;$<2;$++)T.cable(n,[[32,W*(21+$),109],[48,W*(21+$),99],[45,W*10,75],[24,W*12,53+$]],.36);C(s,[-80,0,63],[-80,W*18,63],1.23),C(e,[-77,W*18,63],[-82,W*18,63],3.42,16),C(h,[-82,W*18,63],[-84,W*18,63],3,16),C(n,[1,12*W,31],[1,26*W,31],2.3),C(e,[-68,0,31],[-68,W*12,31],1.88)}let E=[[-10,80,.1,.1],[-8,80,6,7],[-1,81,12,10],[10,83,17,14],[20,84,18,15],[29,85,16,14],[36,85,11,11],[39,85,6,6],[40,85,.1,.1]];y(o,Gp(E));for(let W of[-1,1])b(a,E.map(([G,V,Q])=>[G,Q*W,V]),.39,24),b(a,E.slice(1,-1).map(([G,V,Q])=>[G,(Q-.18)*W,V-1.7]),.22,16);C(e,[20,0,97],[20,0,100],4.5,24);let N=[[-83,78,0,0],[-81,78,10,4],[-76,78,15,6],[-58,78,16,7],[-47,77,16,7],[-38,75,16,6],[-28,74,16,6],[-16,75,13,6],[-7,77,10,5],[0,78,0,0]];y(l,Gp(N));for(let W of[-1,1])b(n,N.map(([G,V,Q])=>[G,W*Q,V]),.5,26);if(w)for(let W=0;W<11;W++){let G=-75+W*5.9,V=G<-46?84.7:80.3;b(l,[[G,-13,V-3],[G,-6,V-.44],[G,0,V],[G,6,V-.44],[G,13,V-3]],.56,8)}A(s,[-3,0,46],[43,25,34],5);for(let W=0;W<(w?10:4);W++)A(t,[9,0,50+W*(w?2.1:5)],[21,32,1.17],.48);C(e,[-4,-18,41],[-4,18,41],11,28),C(s,[-4,-18.4,41],[-4,18.4,41],7.5,28),C(e,[-4,-19,41],[-4,19,41],5.6,28),b(e,[[16,-12,60],[25,-16,52],[25,-18,34],[14,-18,26],[-12,-18,26],[-37,-18,28]],2.7),C(e,[-22,-18,26],[-87,-18,36],3,24,5.5),C(r,[-86.8,-18,36],[-88,-18,36.25],4.32,24),T.pipe(e,[44,0,93],[57,0,93],11.3,I),T.pipe(u,[57,0,93],[58,0,93],10,I),T.pipe(s,[36,0,101],[36,0,109],6,20),T.pipe(e,[36,0,109],[36,0,110],6,20),A(s,[-93,0,55],[3,22,14],1.2,[0,-.24,0]),A(c,[-91,0,65],[7,16,6],2),A(t,[-95,0,55],[1,20,11],.5,[0,-.24,0]);for(let W=0;W<6;W++)A(r,[-95.7,-7.2+W*2.9,55],[.5,1.22,5],0,[0,-.24,0]);let B=v(),L=new ut,H=T.group();H.add(P),H.position.copy(Hp).negate(),L.position.copy(Hp),L.add(H),g.push(L),T.pipe(s,[0,0,0],Pu.toArray(),1.15,8),T.pipe(s,Pu.toArray(),[14,23,-25],1.9,8);let X=T.group();X.position.set(-2,13,30),x.push(X);let Z=new ut;Z.position.x=-66,B.position.x=66,Z.add(B),m.push(Z),B.add(D,L,X),d.addLevel(Z,w?0:1390,.12)}i.add(d);let p,_,S=new Rn().setFromUnitVectors(Pu.clone().normalize(),AM),M=new Rn;return w=>{let A=w[19],C=-w[20],b=-w[93];d.visible=!w[79]&&Math.hypot(w[0]-A,-w[1]-C)<12500,d.rotation.order="ZXY",d.rotation.set(w[103],0,b,"ZXY"),d.position.set(A,C,w[106]);for(let v of m)v.rotation.y=-w[107];for(let v of g)v.quaternion.setFromAxisAngle(TM,-w[104]);for(let v of x)v.quaternion.slerpQuaternions(S,M,w[105]);let y=((A-p)*Math.cos(b)+(C-_)*Math.sin(b))/31.6;if(Math.abs(y)<6)for(let v of f)v.rotation.y+=y;p=A,_=C}}var Gr=["Saloon","Varuna GT","Agni R","Tara S","Cove hatch","Range SUV","Auto-rickshaw","Kite scooter","Parcel truck","Fishing launch"],EM=[0,27081,15940884,14804452],CM=[0,596271,2104866,1062705],Xp=i=>Fe(i,.19,.42,{side:$e,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.42}),vt=Fe(1317150,.38,.38,{side:$e}),lr=Fe(329740,.55,.07,{side:$e}),xi=Fe(11846599,.19,.86,{side:$e}),Lu=Fe(13142347,.25,.67),qp=Fe(1381913,.82),RM=Fe(5527127,.47,.71),Yp=Fe(2432801,.76),Zp=Fe(15203071,.14,.21,{emissive:11134719,emissiveIntensity:2.4}),Kp=Fe(1582386,.13,.25,{side:$e,transparent:!0,opacity:.69,depthWrite:!1,envMapIntensity:1.75});function Dn(i){let e=[],t=[],n=[],r=i[0].length;i.forEach((o,a)=>o.forEach((l,c)=>{e.push(...l),t.push(a/(i.length-1),c/(r-1));let h=a*r+c;a&&c&&n.push(h-r-1,h-r,h,h-r-1,h,h-1)}));let s=new je;return s.setIndex(n),s.setAttribute("position",new Be(e,3)),s.setAttribute("uv",new Be(t,2)),s.computeVertexNormals(),s}function IM(i,e){let t=Math.min(i.length-2,Math.floor(e)),n=e-t;return i[t].map((r,s)=>{let o=i[Math.max(0,t-1)][s],a=i[t+1][s],l=i[Math.min(i.length-1,t+2)][s];return r+.5*n*(a-o+n*(2*o-5*r+4*a-l+n*(3*(r-a)+l-o)))})}function jp(i,e){return Array.from({length:(i.length-1)*e+1},(t,n)=>IM(i,n/e))}function Jp(i,e,t){let{add:n,box:r,cable:s,pipe:o,group:a}=Xt(),l=i===1,c=i===2,h=i===3,u=Xp(EM[i]),d=Xp(CM[i]),f=h?Lu:l?xi:u,g=l?128:c?121:119,x=[[-216,73,67,69],[-213,85,70,71],[-201,93,73,73],[-174,97,79,75],[-141,98,83,78],[-105,95,80,79],[-73,91,76,77],[-32,88,71,75],[11,87,69,73],[60,90,69,72],[102,95,76,71],[134,96,78,66],[163,94,72,60],[190,89,60,54],[207,80,52,48],[215,64,45,45]];if(c)for(let b of x)b[1]+=b[0]<0?1:0,b[3]-=b[0]>70?5:2;let m=jp(x,e?6:3),p=b=>{let y=m.findIndex(R=>R[0]>=b);if(y<=0)return m[0];let v=m[y-1],T=m[y],I=(b-v[0])/(T[0]-v[0]);return v.map((R,D)=>R+(T[D]-R)*I)},_=m.map(b=>b[0]);for(let b of[-134,132])for(let y=0;y<=20;y++)_.push(b-38*Math.cos(Math.PI*y/20));_.sort((b,y)=>b-y);let S=[],M=[];for(let b of _){let[,y,v,T]=p(b),I=Math.min(Math.abs(b+134),Math.abs(b-132)),R=I>38.01?12:34+Math.sqrt(Math.max(0,1444-I*I)),D=Math.max(R+3,v),P=Math.max(0,1-Math.abs(b)/98),N=[[y-7,R],[y-3,R+.11*(D-R)],[y-1-5*P,R+.44*(D-R)],[y+.2,D-7],[y,D-3],[y-1,D],[y-4,D+1.3],[y-12,D+1.8]].map(([L,H])=>[b,L,H]);S.push(N);let B=[[y-12,D+1.8],[y-20,D*.57+T*.43],[y-28,T+1],[y-38,T],[0,T+.65]];M.push(B.map(([L,H])=>[b,L,H]))}for(let b of[1,-1]){let y=E=>E.map(N=>N.map(([B,L,H])=>[B,L*b,H])),v=y(S),T=y(M);if(l){let E=_.findIndex(N=>N>=-91);n(d,Dn(v.slice(0,E+1))),n(u,Dn(v.slice(E)))}else n(u,Dn(v));let I=_.findIndex(E=>E>=-69),R=_.findIndex(E=>E>=87);n(l?d:u,Dn(T.slice(0,I+1))),n(u,Dn(T.slice(R))),n(u,Dn(T.slice(I,R+1).map(E=>E.slice(0,2))));let D=(E,N,B,L=14)=>s(E,N.map(([H,X,Z])=>[H,X*b,Z]),B,e?L:Math.max(5,L>>1));for(let E of[-134,132]){let N=Array.from({length:19},(B,L)=>{let H=E-38*Math.cos(L*Math.PI/18);return[H,p(H)[1]-3,34+38*Math.sin(L*Math.PI/18)]});D(E<0&&l?d:u,N,1.65,24),o(lr,[E,b*61,34],[E,b*71,34],36.3,24)}D(vt,[[-99,90,13],[-67,91,12],[6,87,11],[70,89,12],[94,90,14]],3.2),D(f,[[-95,93,14],[-55,91,13],[56,88,13],[92,91,14]],.95);let P=l?[[[-94,96,68],[-89,96,24]],[[-73,94,76],[-66,93,19]],[[-50,92,72],[-37,90,33]],[[-33,90,67],[-30,89,60]]]:[[[-94,98,66],[-92,96,22]],[[-72,96,61],[-70,94,17]],[[-37,92,55],[-39,89,35]],[[14,89,56],[12,88,53]]];if(n(lr,Dn(y(P))),D(d,P.map(E=>E[0]),2),l?D(xi,[[-85,92,90],[-101,97,80],[-96,98,48],[-82,97,25],[-57,93,17],[-12,90,15],[69,89,16]],1.7,30):D(u,[[-97,96,19],[-69,96,22],[-33,92,38],[23,89,57]],2.3),e){D(vt,[[68,91,70],[77,92,62],[73,89,29],[60,88,18],[7,87,17],[-41,89,18]],.47),r(xi,[-29,b*88,66],[12,1.5,2],.6);for(let E=0;E<4;E++)D(vt,[[-82+E*5,95-E*.6,59],[-78+E*5,94-E*.56,34+E]],.65,4)}D(vt,[[57,81,77],[53,94,84],[53,99,85]],2),r(d,[53,b*99,86],[15,15,7],3.2,[0,.1,b*-.16]),r(xi,[46,b*99,86],[1,12,4],.45)}r(lr,[0,0,22],[400,133,21],6);let w=c?[[-104,75,81,-52,59,g-5],[-38,78,76,-28,63,g],[20,78,74,15,62,g],[96,71,72,40,57,g-6]]:[[-87,75,80,-53,57,g-8],[-52,79,76,-39,62,g-2],[-3,79,74,-9,63,g],[52,78,73,22,62,g-1],[95,69,73,42,57,g-8]],A=jp(w,e?5:2);h||n(l?d:u,Dn(A.map(([b,y,v,T,I,R])=>[[T,I,R],[T,I-6,R+2.2],[T,0,R+3.8],[T,6-I,R+2.2],[T,-I,R]])));for(let b of[1,-1]){let y=A.map(([I,R,D,P,E,N])=>[[I,b*R,D],[P,b*E,N]]),v=A.map(([I,R,D])=>{let[,P,E]=p(I);return[[I,b*R,D],[I,b*(P-13),E+1.6],[I,b*(P-4),E]]});n(u,Dn(v)),s(vt,y.map(I=>I[0]),1.7),h?(o(vt,...y[y.length-1],3.1),s(d,[[-64,37*b,77],[-62,37*b,104],[-50,37*b,108],[-27,37*b,93]],9,16),s(xi,[[-31,b*20,78],[-30,b*23,108],[-30,b*38,113],[-30,b*53,108],[-31,b*56,78]],2.8,14)):(n(Kp,Dn(y)),s(l?xi:d,y.map(I=>I[1]),2.1,18),o(vt,...y[0],3),o(vt,...y[y.length-1],2.8),n(l?d:u,Dn([[y[0][1],y[0][0]],[[-110,b*48,87],[-120,b*80,82]],[[-158,b*50,78],[-163,b*74,80]]])));let T=h?Lu:Yp;r(T,[-6,b*36,67],[13,43,63],6,[0,-.2,0]),r(T,[-12,b*36,91],[12,24,23],5),r(vt,[6,b*71,52],[149,6,44],2)}let C=(b,y)=>{let[v,T,I,R,D,P]=b,E=Array.from({length:13},(N,B)=>{let L=(B-6)/6,H=1-L*L;return[[v+H*(y?-12:9),L*T,I-H],[R+H*(y?-9:7),L*D,P+2*H]]});n(Kp,Dn(E)),s(vt,E.map(N=>N[0]),1.6),s(h?xi:d,E.map(N=>N[1]),2.1),h||n(d,Dn(E.map((N,B)=>[N[1],[R,N[1][1],P+3*(1-Math.abs(B-6)/6)]])))};C(w.at(-1),!1),h||C(w[0],!0),r(vt,[65,0,71],[45,137,13],6),r(Yp,[-60,0,57],[20,138,43],4),n(vt,new wt(15,1.9,6,26).rotateY(1.25),49,-36,74),r(lr,[48,-36,74],[6,19,6],2),r(vt,[-147,0,77],[90,93,4],2,[0,.064,0]);for(let b=0;b<8;b++)r(b%2?vt:d,[-108-b*10,0,82-b*.64],[7,81,2.3],1,[0,-.23,0]);for(let b of[-1,1])o(f,[-102,43*b,82],[-188,43*b,76],1);if(c){for(let b of[-1,1])r(vt,[-187,b*47,88],[8,3,35],1,[0,-.47,0]),r(u,[-193,b*91,104],[32,3,13],1,[0,.15,0]);r(vt,[-193,0,104],[30,184,4],1.6,[0,-.1,0]),r(u,[-206,0,105],[4,183,3],1)}else s(d,[[-198,-83,73],[-211,-52,75],[-212,0,74],[-211,52,75],[-198,83,73]],2.2,28);r(l?d:u,[-203,0,48],[24,169,46],8),r(vt,[-211,0,56],[10,163,26],4),r(lr,[-213,0,31],[9,162,24],3),r(vt,[-200,0,16],[40,168,8],3),l&&s(t,[[-197,-86,63],[-215,-76,64],[-217,0,64],[-215,76,64],[-197,86,63]],1.7,38);for(let b=-4;b<=4;b++)r(vt,[-202,17*b,16],[34,2.4,18],1,[0,.27,0]);for(let b of[-1,1]){if(h)for(let y of[54,70])n(t,new wt(5.8,1.65,7,26).rotateY(Math.PI/2),-217,y*b,57);if(c)for(let y of[0,6])s(t,[[-217,b*24,57+y],[-218,b*61,50+y],[-214,b*80,58+y]],1.35,9);for(let y=0;y<2;y++){let v=b*((l?33:58)+y*12);o(xi,[-220,v,31],[-208,v,31],5.4,18),o(lr,[-221,v,31],[-219,v,31],4.5,18)}if(e)for(let y=0;y<4;y++)r(vt,[-216.5,b*54,42+y*3],[1,52,1])}r(u,[202,0,31],[24,154,29],7),r(vt,[207,0,22],[15,167,18],4),r(lr,[215,0,31],[4,l?52:81,30],2),r(vt,[201,0,11],[35,171,5],2);for(let b of[-1,1]){let y=(v,T,I)=>s(v,T.map(([R,D,P])=>[R,D*b,P]),I,15);if(r(lr,[208,60*b,28],[15,42,24],6),y(vt,[[215,36,42],[208,59,47],[195,81,52],[181,89,60]],5.8),y(Zp,[[218,36,44],[213,58,50],[200,82,55],[182,92,63]],1.38),h||y(Zp,[[217,45,39],[212,64,43],[201,80,47]],.9),l&&y(xi,[[218,22,16],[218,27,37],[216,18,48],[216,0,49]],1.55),c&&y(u,[[219,45,11],[215,56,26],[209,80,39]],2.5),e)for(let v=0;v<5;v++)r(vt,[217,b*(45+v*7),28],[1,1.25,17]);y(d,[[104,54,71],[137,51,65],[168,45,58],[197,34,52]],1.2)}return a()}function Qp(i,e){let{group:t,box:n,pipe:r,add:s}=Xt(),o=i===1?8:i===2?5:10,a=i===3?Lu:xi;r(qp,[0,-12,0],[0,12,0],34,e?48:22);for(let l of[-1,1]){let c=l*13.3;r(vt,[0,l*11,0],[0,l*12.3,0],26.7,36),r(RM,[0,l*12.4,0],[0,l*12.7,0],20,28),e&&(s(a,new wt(25,1.1,7,48).rotateX(Math.PI/2),0,c,0),s(qp,new wt(29,3.1,8,42).rotateX(Math.PI/2),0,l*10.2,0));for(let h=0;h<o;h++){let u=2*Math.PI*h/o;for(let d of i===3?[0]:[-1,1]){let f=Math.cos(u)*13,g=Math.sin(u)*13;n(a,[f-d*1.5*Math.sin(u),c,g+d*1.5*Math.cos(u)],[25,1.65,i===2?2.5:1.6],.65,[0,-u-d*.13,0])}}r(vt,[0,l*13.5,0],[0,l*15,0],5.9,18),r(a,[0,l*15,0],[0,l*15.4,0],3.4,16)}return t()}var dn=i=>document.getElementById(i),la=["Fists","Pistol","Carbine","SMG","Shotgun","Lathi"],PM=[[-33400,33320,5],[6500,23100,3],[-15500,-22400,4]],LM=[1800,8400,9600,7200,1300,3300,900,620,2600],Ps=[["Radio Works \xB7 Garage",-480,-40500],["Inlet Motors",2410,-40500],["Harbour Arms",-2100,-40500],["Marigold Tailors",3740,-40500],["Kaveri Meals",-3400,-40500]];function $p(i,e,t,n,r,s){let o=new Uint32Array(i.memory.buffer,i.wallet(),32);document.body.insertAdjacentHTML("beforeend",'<aside id="pocket" hidden></aside>'),dn("hud").insertAdjacentHTML("beforeend",'<div id="localTip" hidden></div>');let a=dn("pocket"),l=dn("localTip"),c,h,u=-1,d=[],f="",g=0,x=W=>{f=W,g=W?performance.now()+3800:0},m=!1,p=0;function _(){m=!1,a.classList.remove("wheel"),a.hidden=!0,r()}function S(W,G,V=""){r(),a.hidden=!1,d=G.map(Q=>Q[1]),a.innerHTML="<small>NEERAM\u3000 /\u3000 \u20B9 "+o[0].toLocaleString("en-IN")+"</small><h2>"+W+"</h2><p>"+V+"</p>"+G.map(([Q],$)=>"<button><b>"+($+1)+"</b>"+Q+"</button>").join("")+'<button class="back">Esc\u3000 Close</button>',a.querySelectorAll("button").forEach((Q,$)=>Q.onclick=d[$]||_)}function M(){i.order(6,0),m=!0,p=c[0],a.classList.add("wheel"),S("Equipment",la.map((W,G)=>[W+"<small>"+(o[2]&1<<G?G&&G<5?"\u3000"+(G===c[0]?c[1]:o[G+2])+" / "+o[6+G]:"":"\u3000Locked")+"</small>",()=>{p=G,A()}]),"Point or press 1\u20136 \xB7 Release Tab"),a.querySelectorAll("button").forEach((W,G)=>{G<6&&(W.style.setProperty("--i",G),W.onpointerenter=()=>w(G))}),w(p)}function w(W){p=W,a.querySelectorAll("button").forEach((G,V)=>G.classList.toggle("picked",V===W))}function A(){m&&(_(),i.order(2,p)||x("Locked \xB7 Visit Harbour Arms"))}addEventListener("keyup",W=>{W.code==="Tab"&&A()},!0),addEventListener("blur",()=>{m&&_()});function C(){let W=la.slice(1).map((G,V)=>{let Q=V+1,$=o[2]&1<<Q,q=$?Q===5?0:100:[450,1700,950,1200,180][V];return[G+($?Q===5?" \xB7 Owned":" \xB7 Reserve":"")+"\u3000\u20B9 "+q,()=>{if(_(),o[0]<q)return x("Insufficient cash");o[0]-=q,o[2]|=1<<Q,Q!==5&&(o[6+Q]+=[18,48,48,12][V]),x(G+" \xB7 Equipment updated")}]});W.push(["Armour \xB7 100\u3000\u20B9 450",()=>b(1)]),S(Ps[2][0],W,"Licensed sporting goods \xB7 Neeram district")}function b(W){_(),x(i.order(5,W)?"Purchase complete":"Insufficient cash")}function y(){if(u===2)return C();if(u===3)return S(Ps[3][0],["Ochre","Indigo","Pine","Rose"].map((W,G)=>[W+"\u3000\u20B9 200",()=>b(G+2)]));if(u===4)return S(Ps[4][0],[["Fish curry and rice\u3000\u20B9 60",()=>b(0)]],"Restores 50 health");D()}let v=Fp({book:o,a:e,w:i,menu:S,close:_,pane:a,notice:x}),T=Np({menu:S,close:_,book:o,work:v,notice:x,w:i,fun:s}),I=n.group.getObjectByName("Jacket"),R=-1;function D(){let W=u===1,G=LM.flatMap((V,Q)=>{let $=o[1]&1<<Q;return!W&&!$?[]:[[Gr[Q]+(W?$?"\u3000Owned":"\u3000\u20B9 "+V:h[8+34*12+11]===Q&&Math.hypot(h[416]-e[12],h[417]-e[13])<780?"\u3000Store":"\u3000Retrieve"),()=>{if(_(),W){if($||o[0]<V)return x($?"Already in garage":"Insufficient cash");o[1]|=1<<Q,o[0]-=V,x("Keys received \xB7 Collect at Radio Works")}else x(i.order(1,Q)?"Garage updated \xB7 "+Gr[Q]:"Parking space blocked")}]]});S(Ps[u][0],G,W?"Collect at the Radio Works garage.":"One vehicle out at a time. Buy at Inlet Motors, 29 m north.")}let P,E=0,N=0,B=["Off","Palm Court","Jetty FM","Night Freight","Radio Neeram"],L=new Map;Su.reduce((W,[G,V])=>(L.set(W,[G,V]),W+V),0);let H=()=>(o[24]&16777215)===16777215;function X(W,G,V,Q,$=P.currentTime){let q=P.createOscillator(),K=P.createGain();q.type=W,q.frequency.value=G,K.gain.setValueAtTime(0,$),K.gain.linearRampToValueAtTime(V,$+.021),K.gain.exponentialRampToValueAtTime(1e-4,$+Q),q.connect(K).connect(P.destination),q.start($),q.stop($+Q+.02)}setInterval(()=>{if(dn("soundSwitch").getAttribute("aria-pressed")==="true"||!E||!e[10]||e[25]||a.hidden===!1)return;if(E===4){let G=N++%(Cp*2)/2,V=L.get(G);if(V&&(X("sine",293.66*2**(V[0]/12),.05,.5+V[1]*.55),X("sine",587.33*2**(V[0]/12),.013,.4)),G%3===0)for(let Q of wu[G/3])X("triangle",146.83*2**(Q/12),.011,1.5);return}let W=[[0,4,7,11,12,7,4,2],[0,7,10,12,14,10,7,3],[0,0,5,3,7,8,5,3]][E-1];X(E===2?"sine":"triangle",(E===3?82.41:164.81)*2**((W[N++%8]+[0,5,3,-2][(N>>3)%4])/12),.034,.48)},228),addEventListener("keydown",W=>{if(W.ctrlKey||W.metaKey||W.altKey)return;let G=W.code;function V(){W.stopImmediatePropagation(),W.preventDefault()}if(!a.hidden){if(V(),W.repeat)return;G==="Escape"?_():m?+W.key>0&&+W.key<=6&&w(+W.key-1):d[+W.key-1]?.();return}if(!(!c||e[16]||e[25]||e[79]||c[10]>=0||c[6]||!dn("quality").hidden||!dn("saves").hidden||dn("photo")?.hidden===!1||dn("titleScreen")?.offsetWidth||dn("help")?.open||W.target.matches("input"))){if(G==="ArrowUp"){V(),W.repeat||T.open(c);return}if(G==="KeyF"&&!W.repeat&&v.interact()){V();return}if(G==="Tab"&&!e[10]&&!e[40]&&!e[41]){V(),W.repeat||M();return}if(G==="KeyN"&&e[10]){V(),W.repeat||(P??=new AudioContext,P.resume(),E=(E+1)%(H()?5:4),N=0,x(E===4?B[4]:"Radio\u3000"+B[E]));return}G==="KeyF"&&u>=0&&!e[29]&&!e[10]&&(V(),W.repeat||y())}},!0);function Z(W,G){c=W,h=G,PM.forEach(([J,Y,ie],re)=>{!e[10]&&!(o[16]&1<<re)&&Math.hypot(e[12]-J,e[13]-Y)<210&&(o[16]|=1<<re,o[2]|=1<<ie,x("Recovered \xB7 "+la[ie]))}),u=Ps.findIndex(([,J,Y])=>Math.hypot(J-e[12],Y-e[13])<320),I&&R!==o[12]&&(R=o[12],I.material.color.setHex([16777215,6719215,5814132,16413555][R]??16777215));let V=T.target(),Q=dn("navRoute");if(Q.hidden=!V||!!e[25]||!!e[16]||!!e[79],V){let[J,Y,ie]=V,re=Y-e[12],F=ie-e[13];Q.firstChild.style.transform="rotate("+(Math.atan2(F,re)-e[9])+"rad)",Q.lastChild.textContent=J+" \xB7 "+Math.round(Math.hypot(re,F)/100)+" m",Math.hypot(re,F)<210&&(o[22]=0,x("Arrived \xB7 "+J))}dn("balance").textContent="\u20B9 "+o[0].toLocaleString("en-IN"),dn("townClock").textContent=Eu(W[880]),dn("vest").value=o[11],dn("protection").textContent=o[11],dn("stance").textContent=W[885]?"In cover":W[886]?"Crouched":"\u2191 Phone";let $=v.tick(),q=o[18]===3&&o[19]===1;dn("hud").classList.toggle("sprint",q),q&&o[21]>=3e3&&($=Ap(e[12],h)+" / 3\u3000\xB7\u3000"+$);let K=performance.now()<g?f:$||(u>=0&&!e[10]&&!e[29]?"F\u3000"+Ps[u][0]:e[97]===33?"Return to the Fish landing mooring to exit":e[97]>=0?"N\u3000Radio \xB7 "+B[E]:"");l.hidden=!K||e[25]||e[16]||W[10]>=0,l.textContent!==K&&(l.textContent=K)}return{tick:Z,open:()=>!a.hidden}}var ii=Fe(1580578),Hn=Fe(11842723,.32,.7),em=Fe(6523288,.22,.2,{transparent:!0,opacity:.48}),tm=Fe(10049848),Ls=Fe(14800310);function im(i,e,t){let{box:n,pipe:r,group:s}=Xt(),o=Fe([14458923,3309177,12142117,1203316][i-6],.34,.22),a=e?7:0;if(i===9){for(let l=0;l<9;l++){let c=l*52-208,h=91-32*Math.pow(c/208,4);n(o,[c,0,1],[56,h*2,68],a),n(tm,[c,0,35],[54,h*2,5]);for(let u of[-1,1])n(Ls,[c,u*h,51],[56,10,37],4),n(o,[c,u*h,65],[56,12,8])}for(let l of[-151,99])n(tm,[l,0,71],[34,175,9],a);n(ii,[-239,0,50],[32,44,86],a);for(let l of[-1,1])r(Hn,[68,l*68,52],[49,l*68,182],3);n(Ls,[0,0,184],[129,152,7],a)}else if(i===8){n(ii,[0,0,49],[438,173,22],a),n(Ls,[-90,0,150],[272,195,189],a),n(o,[131,0,80],[161,192,86],a),n(em,[118,0,152],[133,177,64],a),n(o,[117,0,188],[147,192,12],a);for(let l of[-1,1])r(Hn,[188,l*90,113],[182,l*90,185],5),n(o,[-90,l*98,135],[263,3,19]),n(Hn,[-228,l*21,151],[5,5,174]),n(Ls,[211,l*60,83],[6,40,19]),n(ii,[218,0,56],[11,179,21],a);if(e)for(let l=0;l<13;l++)n(Hn,[-210+l*20,0,200],[4,197,76])}else{let l=i===6;if(!l){n(o,[-44,0,46],[116,43,34],a),n(o,[-52,0,62],[88,34,8],a&&3),n(ii,[-36,0,73],[94,32,14],a&&6),n(o,[41,0,29],[62,35,7],a&&3),n(ii,[41,0,33.4],[52,30,2.2],a&&1),n(o,[71,0,72],[10,46,78],a&&4,[0,-.2,0]),n(Hn,[-86,0,82],[30,26,2.4],a&&1);for(let c of[-1,1])n(t,[-101,c*13,52],[5,8,9],a&&2);return s()}if(n(o,[-34,0,47],[l?201:135,l?135:47,36],a),n(ii,[-41,0,73],[l?134:95,l?96:48,21],9),n(o,[70,0,78],[25,l?125:50,74],a,[0,-.17,0]),r(Hn,[80,0,24],[57,0,119],5),r(ii,[57,-37,118],[57,37,118],4),r(Ls,[82,0,92],[94,0,92],11,14),l){n(ii,[-23,0,174],[213,151,20],9),n(em,[60,0,140],[6,129,55],2,[0,-.22,0]),n(ii,[-125,0,121],[12,135,90],5),n(o,[-123,0,87],[21,140,46],5);for(let c of[-1,1])for(let h of[-106,67])r(Hn,[h,c*65,60],[h-15,c*65,171],3)}}for(let l of[-1,1])n(t,[-[135,102,230,236][i-6],l*[46,14,72,45][i-6],66],[9,15,10],2);return s()}var Du=[62,0,66];function rm(){let{box:i,pipe:e,cable:t,group:n}=Xt(),r=Fe(3309177,.34,.22);e(Hn,[78,0,24],[50,0,106],2.6),i(r,[80,0,51],[44,15,7],3,[0,.12,0]),t(Hn,[[50,0,106],[49,9,111],[45.4,20,113],[44.4,35,113]],1.25),t(Hn,[[50,0,106],[49,-9,111],[45.4,-20,113],[44.4,-35,113]],1.25);for(let s of[-1,1])e(ii,[45.4,s*19,113],[44.4,s*36,113],2.2),e(Hn,[50.5,s*20,113.6],[52,s*34,111],.7),e(Hn,[47,s*18,113],[45,s*25,128],.5),e(ii,[45.6,s*25,130],[44.6,s*25,130],4.6,18);return i(r,[54,0,108],[15,17,15],5),e(Ls,[60,0,107],[63,0,107],6.4,20),n()}var nm=Fe(2235675),DM=Fe(15759644,.6,0,{emissive:16728582,emissiveIntensity:3});function sm(i,e,t){let n=Math.floor(e/25);if(n!==i.stage){i.stage=n;for(let r of i.layers)for(let s of r.model.children){if(!n&&!s.userData.original)continue;let o=s.userData.original??=s.geometry;s.geometry!==o&&s.geometry.dispose(),s.geometry=n?o.clone():o;let a=s.geometry.attributes.position;if(n)for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l),u=a.getZ(l),d=Math.max(0,c-76)*Math.max(0,1-Math.hypot(h-48,u-65)/106)*n;a.setXYZ(l,c-d*.12,h,u+d*.055)}}}n>=2&&!i.plume&&(i.plume=Array.from({length:9},()=>{let r=new Ve(new Ro(1,1),nm);return i.body.add(r),r})),i.plume?.forEach((r,s)=>{r.visible=n>=2;let o=(t*.77+s/9)%1;r.material=n===4&&o<.52?DM:nm,r.position.set(i.kind===7?53:119+Math.sin(8*o)*12,28+14*Math.cos(s),87+o*157),r.scale.setScalar(8+20*Math.sin(o*Math.PI))})}var cr={value:0},Lt=(i,e,t)=>{let n=Math.min(1,Math.max(0,(i-e)/(t-e)));return n*n*(3-2*n)},om=new Set;function gn(i,e,t){return i.includes(e)?i.replace(e,t):(om.has(e)||(om.add(e),console.warn("Flesh: shader hook missing",e.slice(0,48))),i)}var Uu=new Map;function am(i,e){if(Uu.has(e))return Uu.get(e);let t=new DataView(i.buffer,i.byteOffset,i.byteLength),n=new TextDecoder,r=t.getUint32(4,!0),s=8,o=null;for(let a=0;a<r&&!o;a++){let l=n.decode(i.subarray(s,s+16)).split("\0")[0];s+=16;let c=t.getUint32(s,!0),h=t.getUint32(s+4,!0);if(s+=8,l==="Iris"){let u=[0,1].map(()=>({lo:1e9,hi:-1e9,front:-1e9,y:0,x:0,z:0,c:0}));for(let g=0;g<c;g++){let x=s+g*64,m=t.getFloat32(x,!0),p=t.getFloat32(x+4,!0),_=t.getFloat32(x+8,!0),S=u[p>0?0:1];S.lo=Math.min(S.lo,_),S.hi=Math.max(S.hi,_),S.front=Math.max(S.front,m),S.x+=m,S.y+=p,S.z+=_,S.c++}let d=u.map(g=>{let x=(g.hi-g.lo)/2;return{r:x,center:new k(g.front-x*.96,g.y/g.c,(g.hi+g.lo)/2)}}),f=new k((u[0].x+u[1].x)/(u[0].c+u[1].c),0,(u[0].z+u[1].z)/(u[0].c+u[1].c));o={eyes:d,mid:f,radius:(d[0].r+d[1].r)/2,between:d[0].center.clone().add(d[1].center).multiplyScalar(.5)}}s+=c*64+h*2}return o??={eyes:[{r:1.5,center:new k(9.6,3,155)},{r:1.5,center:new k(9.6,-3,155)}],mid:new k(10.5,0,155),radius:1.5,between:new k(9.6,0,155)},Uu.set(e,o),o}var Wn=null;function lm(){if(Wn)return Wn;let i=512,e=new Float32Array(i*i),t=new Float32Array(i*i),n=91731,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=l=>(l%i+i)%i;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=c/i*6.2831853,u=l/i*6.2831853;e[l*i+c]=.22*Math.sin(3*h+1.3)*Math.sin(2*u+.4)+.14*Math.sin(5*h+2*u+.7)+.11*Math.sin(7*u-3*h+2.1)+.06*Math.sin(11*h-9*u+.3)}for(let l=0;l<1700;l++){let c=l%2,h=(c?.72:-.64)+(r()-.5)*.5,u=8+r()*30,d=.16+r()*.22,f=r()*i,g=r()*i,x=(r()-.5)*.05,m=h;for(let p=0;p<u;p+=.7){m+=x,f+=Math.cos(m)*.7,g+=Math.sin(m)*.7;let _=Math.sin(Math.PI*p/u);for(let S=-2;S<=2;S++)for(let M=-2;M<=2;M++){let w=Math.round(f)+M,A=Math.round(g)+S,C=w-f,b=A-g,y=-C*Math.sin(m)+b*Math.cos(m),v=Math.exp(-y*y*1.6)*_*d*(Math.abs(C)+Math.abs(b)<3.2?1:0)*.35,T=s(A)*i+s(w);e[T]-=v,t[T]+=v*1.4}}}for(let l=0;l<6800;l++){let c=r()*i,h=r()*i,u=.8+r()*1.5,d=.45+r()*.75,f=Math.ceil(u*2.6);for(let g=-f;g<=f;g++)for(let x=-f;x<=f;x++){let m=Math.floor(c)+x,p=Math.floor(h)+g,_=m-c,S=p-h,M=(_*_+S*S)/(u*u),w=Math.exp(-M*1.3)*d,A=Math.exp(-((Math.sqrt(M)-1.45)**2)*3)*.025*d,C=s(p)*i+s(m);e[C]+=A-w,t[C]+=w}}let o=new Uint8Array(i*i*4),a=.9;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(e[l*i+s(c+1)]-e[l*i+s(c-1)])*a,u=(e[s(l+1)*i+c]-e[s(l-1)*i+c])*a,d=Math.hypot(h,u,1),f=(l*i+c)*4;o[f]=Math.round((-h/d*.5+.5)*255),o[f+1]=Math.round((-u/d*.5+.5)*255),o[f+2]=Math.round((1/d*.5+.5)*255),o[f+3]=Math.round(Math.min(1,t[l*i+c]*.75)*255)}return Wn=new ui(o,i,i,nn),Wn.wrapS=Wn.wrapT=$n,Wn.magFilter=Mt,Wn.minFilter=Ln,Wn.generateMipmaps=!0,Wn.anisotropy=4,Wn.repeat.set(16,16),Wn.needsUpdate=!0,Wn}function cm(i,e){let t=i.attributes.position,n=t.count,r=new Float32Array(n*4),s=new Float32Array(n*2),o=e.mid,a=(l,c,h,u)=>Lt(l,c-u,c+u)*(1-Lt(l,h-u,h+u));for(let l=0;l<n;l++){let c=t.getX(l)-o.x,h=Math.abs(t.getY(l)),u=t.getZ(l)-o.z,d=Lt(h,6.3,7.6)*a(c,-13.5,-4.5,1.2)*a(u,-7.5,2.8,1.2)*(h<11.5?1:0),f=Math.exp(-((c-3)**2/3.4+h*h/2.8+(u+3.6)**2/2.6)),g=Lt(h,36,41)*(u<-40?1:0),x=a(u,1.6,8.5,1.2)*a(h,0,4.6,1.4)*Lt(c,-6.5,-3.5),m=a(u,-4.6,1.8,.8)*a(h,0,1.9,.6)*Lt(c,.3,1.3),p=a(u,-11.4,-8.7,.7)*a(h,0,2.7,.8)*Lt(c,-1.2,.4),_=a(u,-8.4,-5.8,.35)*a(h,0,2.55,.5)*Lt(c,.5,1.6),S=Math.exp(-((c-.4)**2/5+(h-3.9)**2/4.4+(u+2.6)**2/4.4));r[l*4]=Math.min(1,d+.7*f+.5*g),r[l*4+1]=Math.min(1,x+m+.6*p)*(1-_),r[l*4+2]=_,r[l*4+3]=Math.min(1,.85*S+.7*f+.55*d);let M=a(u,-14.5,-6.4,1)*Lt(c,-8.5,-5.5)*(1-Lt(h,6.2,7.2)),w=a(u,-6.8,-3.4,.9)*a(h,3.1,6.4,.7)*Lt(c,-7,-4.5),A=a(u,-6.1,-4.6,.45)*a(h,0,3.1,.45)*Lt(c,.4,1.3);s[l*2]=Math.min(1,M+w)*(1-_),s[l*2+1]=A*(1-_*.8)}i.setAttribute("flesh",new ot(r,4)),i.setAttribute("stubble",new ot(s,2))}function hm(i,e){let t=i.attributes.position,n=i.attributes.normal,r=t.count,s=new Float32Array(r*4),o=e.mid,a=new k(o.x-6.5,0,o.z+10.5),l=new k,c=new k,h=new k(-.22,0,-1).normalize();for(let u=0;u<r;u++){l.set(t.getX(u),t.getY(u),t.getZ(u)).sub(a).normalize();let d=Lt(t.getZ(u)-o.z,-5,-10)*Lt(t.getX(u)-o.x,-11,-15);l.lerp(h,d).normalize(),c.set(n.getX(u),n.getY(u),n.getZ(u)),l.addScaledVector(c,-l.dot(c)),l.lengthSq()<1e-6&&l.set(0,0,1).cross(c),l.normalize(),s.set([l.x,l.y,l.z,1],u*4)}i.setAttribute("tangent",new ot(s,4))}function um(i,e){let t=i.attributes.position,n=i.attributes.normal,r=t.count,s=new Float32Array(r*3),o=e.mid,a=!1;for(let l=0;l<r;l++){let c=t.getZ(l)-o.z,h=Math.abs(t.getY(l)),u=n.getX(l),d=Lt(c,-50,-38)*Lt(c,-15,-26)*Lt(h,17,10)*Lt(u,.02,.55);d<=0||(a=!0,s[l*3]=n.getX(l)*.42*d,s[l*3+1]=n.getY(l)*.42*d,s[l*3+2]=n.getZ(l)*.42*d+.14*d)}return a?(i.morphAttributes.position??=[],i.morphAttributes.position.push(new ot(s,3)),i.morphTargetsRelative=!0,i.morphAttributes.position.length-1):-1}function dm(i,e){let t=Xe.lights_physical_pars_fragment,n=t.indexOf("void RE_Direct_Physical("),r=t.indexOf("void RE_IndirectDiffuse_Physical(");if(n<0||r<0){console.warn("Flesh: skin lighting hook missing");return}let o=t.slice(0,n)+`
vec3 skinLit=vec3(0.);
float skinPore=0.;
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float ndl = dot( geometryNormal, directLight.direction );
	float dotNL = saturate( ndl );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	PhysicalMaterial oily = material;
	oily.roughness = max( material.roughness * .52, .09 );
	reflectedLight.directSpecular += irradiance * ( .88 * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material ) + .12 * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, oily ) ) * ( 1. - .45 * skinPore );
	vec3 wrap = vec3( .5, .21, .12 ) * ( 1. + 1.3 * vFlesh.x );
	vec3 scatter = saturate( ( vec3( ndl ) + wrap ) / ( 1. + wrap ) );
	vec3 light = mix( skinLit, directLight.color, smoothstep( -.04, .32, ndl ) );
	reflectedLight.directDiffuse += scatter * light * BRDF_Lambert( material.diffuseColor );
	vec3 back = normalize( directLight.direction + geometryNormal * .45 );
	float through = pow( saturate( dot( geometryViewDir, -back ) ), 3.5 ) * vFlesh.x;
	reflectedLight.directDiffuse += through * skinLit * vec3( 1., .3, .17 ) * 1.45 * material.diffuseColor;
}
`+t.slice(r),a=Xe.lights_fragment_begin;for(let l of["Point","Spot","Directional"]){let c=`get${l}LightInfo( ${l.toLowerCase()}Light, `,h=a.indexOf(c);if(h<0)continue;let u=a.indexOf(";",h)+1;a=a.slice(0,u)+" skinLit = directLight.color;"+a.slice(u)}a=gn(a,"directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",`
		if ( directLight.visible && receiveShadow ) {
			float skinShadow = getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] );
			float skinOuter = skinShadow;
			if ( vFlesh.x > .01 || dot( geometryNormal, directLight.direction ) < .32 ) skinOuter = getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias - .0009, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] );
			directLight.color *= pow( vec3( skinShadow ), vec3( .6, 1., 1.22 ) );
			skinLit *= skinOuter;
		}`),i.uniforms.beard={value:e},i.uniforms.wet=cr,i.vertexShader=`attribute vec4 flesh;attribute vec2 stubble;
varying vec4 vFlesh;varying vec2 vStubble;
`+gn(i.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
vFlesh=flesh;vStubble=stubble;`),i.fragmentShader=`varying vec4 vFlesh;varying vec2 vStubble;uniform vec4 beard;uniform float wet;
`+i.fragmentShader.replace("#include <lights_physical_pars_fragment>",o).replace("#include <lights_fragment_begin>",a).replace("#include <map_fragment>",`
     #include <map_fragment>
     float poreCavity=texture2D(normalMap,vNormalMapUv).a;
     diffuseColor.rgb*=mix(vec3(1.),vec3(1.09,.9,.88),vFlesh.w*.55);
     diffuseColor.rgb*=mix(vec3(1.),vec3(1.06,.86,.88),vFlesh.z*.5);
     diffuseColor.rgb*=1.-.035*poreCavity;
     diffuseColor.rgb*=1.-.08*wet;
     float shave=max(vStubble.x*beard.x,vStubble.y*beard.y);
     float beardHair=0.;
     if(shave>.002){
       vec2 follicle=vMapUv*1500.;
       float seedF=fract(sin(dot(floor(follicle),vec2(12.9898,78.233)))*43758.5453);
       float dotF=(1.-smoothstep(.1,.34,length(fract(follicle)-.5)))*step(.3,seedF);
       float far=smoothstep(.22,.75,max(fwidth(follicle.x),fwidth(follicle.y)));
       float cover=mix(dotF,.32,far);
       cover=mix(cover,1.,beard.w*vStubble.y*beard.y);
       vec3 hairTone=mix(vec3(.016,.012,.01),vec3(.36,.34,.31),beard.z);
       diffuseColor.rgb*=1.-.2*shave;
       beardHair=shave*cover;
       diffuseColor.rgb=mix(diffuseColor.rgb,hairTone,beardHair*.86);
     }
   `).replace("#include <roughnessmap_fragment>",`
     #include <roughnessmap_fragment>
     roughnessFactor=mix(mix(mix(.6,.47,vFlesh.y),.36,vFlesh.z)+.12*poreCavity,.78,beardHair);
     roughnessFactor*=1.-.45*wet;
     skinPore=poreCavity;
   `)}function fm(i,e,t,n){Object.assign(i.uniforms,{gaze:t,eyeA:{value:e.eyes[0].center},eyeB:{value:e.eyes[1].center},eyeR:{value:e.radius},irisInner:{value:n[0]},irisOuter:{value:n[1]}});let r=`
   uniform vec4 gaze;uniform vec3 eyeA,eyeB;varying vec3 vEye;
   vec3 eyeTurn(vec3 d,vec2 g){
     float cy=cos(g.x),sy=sin(g.x),cp=cos(g.y),sp=sin(g.y);
     d=vec3(d.x*cp-d.z*sp,d.y,d.x*sp+d.z*cp);
     return vec3(d.x*cy-d.y*sy,d.x*sy+d.y*cy,d.z);
   }
 `;i.vertexShader=r+gn(gn(i.vertexShader,"#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=eyeTurn(objectNormal,position.y>0.?gaze.xy:gaze.zw);`),"#include <begin_vertex>",`#include <begin_vertex>
   vec3 eyeC=transformed.y>0.?eyeA:eyeB;
   transformed=eyeC+eyeTurn(transformed-eyeC,transformed.y>0.?gaze.xy:gaze.zw);
   vEye=transformed-eyeC;`),i.fragmentShader=`uniform vec3 irisInner,irisOuter;uniform float eyeR;varying vec3 vEye;
`+gn(gn(i.fragmentShader,"#include <map_fragment>",`
   #include <map_fragment>
   float ir=min(length(vMapUv-vec2(.289,.293)),length(vMapUv-vec2(.705,.703)))/.113;
   float irisMask=1.-smoothstep(.93,1.03,ir);
   float fibres=dot(diffuseColor.rgb,vec3(.299,.587,.114));
   vec3 iris=mix(irisInner,irisOuter,smoothstep(.28,.96,ir))*(.4+2.4*fibres)*vec3(1.16,.92,.78);
   float limbal=smoothstep(.72,.99,ir)*(1.-smoothstep(.99,1.16,ir));
   iris*=1.-.55*limbal;
   vec3 sclera=diffuseColor.rgb*vec3(.93,.9,.87);
   sclera=mix(sclera,sclera*vec3(1.02,.9,.86),smoothstep(1.4,2.6,ir));
   diffuseColor.rgb=mix(sclera*(1.-.42*limbal),iris,irisMask);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.006),1.-smoothstep(.27,.33,ir));
  `),"#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   roughnessFactor=mix(.32,.5,irisMask);
   vec3 eyeLocal=vEye/eyeR;
   float lid=smoothstep(.12,.8,eyeLocal.z)*.46+smoothstep(.5,.95,abs(eyeLocal.y))*.2+(1.-smoothstep(-.85,-.35,eyeLocal.z))*.14;
  `).replace("#include <lights_physical_fragment>",`
   #include <lights_physical_fragment>
   material.clearcoat*=.2*max(0.,1.-lid*1.6);
  `).replace("#include <opaque_fragment>",`
   outgoingLight*=1.-lid;
   float glint=smoothstep(.9962,.9993,dot(normal,normalize(vec3(-.13,.27,1.))));
   outgoingLight+=vec3(.95,.9,.82)*glint*.55*(1.-smoothstep(.15,.45,lid));
   #include <opaque_fragment>
  `)}function Nu(i,e,t){i.uniforms.hairCrown={value:new k(e.mid.x-6.5,0,e.mid.z+10.5)},i.uniforms.hairNape={value:e.mid.z},i.uniforms.wet=cr,i.vertexShader=`varying vec3 vHairP;
`+gn(i.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
vHairP=position;`),i.fragmentShader=`uniform vec3 hairCrown;uniform float hairNape,wet;varying vec3 vHairP;
`+gn(gn(i.fragmentShader,"#include <map_fragment>",`
   #include <map_fragment>
   vec3 hq=vHairP-hairCrown;
   float tail=(1.-smoothstep(-10.,-5.,vHairP.z-hairNape))*(1.-smoothstep(-15.,-11.,vHairP.x-hairCrown.x-6.5));
   float lane=mix(atan(hq.y,hq.x)*150.,vHairP.y*9.,tail);
   float fade=1.-smoothstep(.25,.9,fwidth(lane));
   float strand=fract(sin(floor(lane)*91.17+floor(lane*.31)*7.3)*4317.3);
   float clump=.5+.5*sin(lane*.21+strand*1.7);
   diffuseColor.rgb*=mix(1.,.72+.42*strand*clump+.12*clump,fade)*(1.-.32*wet);
  `),"#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor*mix(1.,.82+.36*strand,fade)*(1.-.42*wet),.14,.9);
  `),t&&(i.fragmentShader=gn(i.fragmentShader,"#include <alphatest_fragment>","if(diffuseColor.a>=.5||diffuseColor.a<.035)discard;"))}function pm(i){let e=Math.imul(i+7,2654435761)>>>0||1,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,n=-1,r=-9,s=.6+t()*2.4,o=0,a=0,l=0,c=0,h=0,u=0,d=0,f=t()*6.283,g=.24+t()*.05,x=!1,m=0,p=1+t()*3,_=0,S={blink:0,eyeYaw:0,eyePitch:0,headYaw:0,headPitch:0,breath:0,brow:0};return function(M,w,A=!1,C=0,b=0){let y=n<0?0:Math.min(.1,Math.max(0,M-n));n=M,M>=s&&(r=M,s=M+(t()<.14?.3:1.9+t()*4.3));let v=M-r,T=v<.065?v/.065:v<.1?1:v<.23?1-(v-.1)/.13:0;T=T*T*(3-2*T),w&&(A||M>=p)&&(A?(x=!0,m=M+1):(x=t()<.6,m=M+1.1+t()*2.9,p=m+1.4+t()*4.5)),(!w||M>m)&&(x=!1);let I=x?w[0]:0,R=x?w[1]:0,D=C*xt.clamp(I*.62,-.5,.5),P=C*xt.clamp(R*.4,-.22,.22);if(u+=(D-u)*Math.min(1,y*3.6),d+=(P-d)*Math.min(1,y*3.6),M>=o){let L=(t()-.5)*(A?.07:.16),H=(t()-.5)*(A?.04:.08);Math.hypot(L-a,H-l)>.11&&t()<.3&&(s=Math.min(s,M+.02)),a=L,l=H,o=M+(A?.35+t()*1.1:.5+t()*2.4)}let E=xt.clamp(I-u+a,-.42,.42),N=xt.clamp(R-d+l,-.24,.22);c+=(E-c)*Math.min(1,y*26),h+=(N-h)*Math.min(1,y*26),_+=(b*1.35-_)*Math.min(1,y*(b*1.35>_?9:2.4)),f+=y*6.2832*g;let B=.5+.5*Math.sin(f);return S.blink=.09+.91*T,S.eyeYaw=c,S.eyePitch=h-T*.05,S.headYaw=u,S.headPitch=d-(A?Math.min(.06,_*.05):0),S.breath=B*B*(3-2*B),S.brow=A?Math.min(.85,_):0,S}}function mm(i,e=.2){i.uniforms.drape={value:e},i.uniforms.wet=cr,i.vertexShader=`varying vec3 vClothP;
`+gn(i.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
vClothP=position;`);let t=gn(Xe.lights_physical_pars_fragment,"reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += saturate( ( dot( geometryNormal, directLight.direction ) + .26 ) / 1.26 ) * directLight.color * BRDF_Lambert( material.diffuseColor );");i.fragmentShader=`uniform float drape,wet;varying vec3 vClothP;
float clothHash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float clothNoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(clothHash(i),clothHash(i+vec3(1.,0.,0.)),f.x),mix(clothHash(i+vec3(0.,1.,0.)),clothHash(i+vec3(1.,1.,0.)),f.x),f.y),
            mix(mix(clothHash(i+vec3(0.,0.,1.)),clothHash(i+vec3(1.,0.,1.)),f.x),mix(clothHash(i+vec3(0.,1.,1.)),clothHash(i+vec3(1.,1.,1.)),f.x),f.y),f.z);
}
`+gn(gn(gn(i.fragmentShader.replace("#include <lights_physical_pars_fragment>",t),"#include <map_fragment>",`#include <map_fragment>
 diffuseColor.rgb*=1.-.3*wet;`),"#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
 roughnessFactor*=1.-.28*wet;`),"#include <clearcoat_normal_fragment_begin>",`
 {
   vec3 q=vClothP*vec3(.085,.085,.3);
   float crease=1.-abs(2.*clothNoise(q)-1.);
   float h=(crease*crease*crease+.22*clothNoise(q*vec3(2.6,2.6,1.7)+7.1))*drape;
   vec3 pos=-vViewPosition,dpdx=dFdx(pos),dpdy=dFdy(pos);
   vec3 r1=cross(dpdy,normal),r2=cross(normal,dpdx);
   float det=dot(dpdx,r1);
   vec3 grad=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);
   normal=normalize(abs(det)*normal-grad);
 }
 #include <clearcoat_normal_fragment_begin>`)}var ca={value:new tt(.92,.373,.076,1)},Rc=new WeakMap;function gm(i,e,t,n,r){let s=Rc.get(i)?.get(t);if(!s){let l=i.attributes.position,c=i.attributes.normal,h=i.attributes.tangent,u=i.attributes.skinIndex,d=i.attributes.skinWeight,f=e.mid,g=new k(f.x-6,0,f.z+1),x=[];for(let D=0;D<l.count;D++){let P=0;for(let E=0;E<4;E++)u.getComponent(D,E)===2&&(P+=d.getComponent(D,E));P<.95||l.getZ(D)<f.z-4||l.getX(D)>f.x-5.5||(l.getX(D)-g.x)*c.getX(D)+(l.getY(D)-g.y)*c.getY(D)+(l.getZ(D)-g.z)*c.getZ(D)<=0||x.push(D)}let m=Math.imul(n+11,2654435761)>>>0||3,p=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,_=6,S=[],M=[],w=[],A=[],C=t*4,b=new k,y=new k,v=new k,T=new k,I=new k,R=new k;for(let D=0;D<t&&x.length;D++){let P=x[Math.floor(p()*x.length)];b.set(l.getX(P),l.getY(P),l.getZ(P)),y.set(c.getX(P),c.getY(P),c.getZ(P)).normalize(),v.set(h.getX(P),h.getY(P),h.getZ(P)).normalize(),T.crossVectors(y,v);let E=1.6+p()*4.4,N=.45+p()*1.9,B=(p()-.5)*1.4,L=(p()-.5)*1.1,H=S.length/3,X=[];for(let Z=0;Z<=_;Z++){let W=Z/_;X.push(I.copy(b).addScaledVector(y,.05+N*W*W).addScaledVector(v,E*W).addScaledVector(T,B*W*W+L*Math.sin(W*3.1)*.35).add(R.set(0,0,-.25*W*W*E*.3)).clone())}if(X.some(Z=>Z.x>f.x-3.5&&Z.z<f.z+9)){if(D--,--C<0)break;continue}for(let Z=0;Z<=_;Z++){let W=X[Math.max(0,Z-1)],G=X[Math.min(_,Z+1)];I.subVectors(G,W).normalize();for(let V of[-1,1])S.push(X[Z].x,X[Z].y,X[Z].z),M.push(I.x,I.y,I.z),w.push(Z/_,V);if(Z<_){let V=H+Z*2;A.push(V,V+1,V+2,V+1,V+3,V+2)}}}s=new je,s.setAttribute("position",new Be(S,3)),s.setAttribute("dir",new Be(M,3)),s.setAttribute("strand",new Be(w,2)),s.setIndex(A),Rc.has(i)||Rc.set(i,new Map),Rc.get(i).set(t,s)}let o=new nt({transparent:!0,depthWrite:!1,side:$e,uniforms:{tint:{value:new Le(r)},sunlight:ca,wet:cr,fade:{value:1},width:{value:.017}},vertexShader:`attribute vec3 dir;attribute vec2 strand;uniform float width;varying vec2 vStrand;varying vec3 vWorld;
   void main(){
     vec4 mv=modelViewMatrix*vec4(position,1.);
     vec3 tv=normalize((modelViewMatrix*vec4(dir,0.)).xyz);
     vec3 side=normalize(cross(tv,normalize(mv.xyz)));
     mv.xyz+=side*width*(1.-.55*strand.x)*strand.y;
     vStrand=strand;vWorld=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`uniform vec3 tint;uniform vec4 sunlight;uniform float wet,fade;varying vec2 vStrand;varying vec3 vWorld;
   void main(){
     vec3 v=normalize(vWorld-cameraPosition);
     float through=pow(max(0.,dot(v,sunlight.xyz)),5.);
     vec3 c=vec3(.019,.014,.011)*(1.+2.2*sunlight.w)+tint*.4+vec3(1.,.6,.32)*through*1.5*sunlight.w;
     float a=.34*(1.-vStrand.y*vStrand.y)*(1.-smoothstep(.62,1.,vStrand.x))*smoothstep(0.,.1,vStrand.x)*fade*(1.-.75*wet);
     gl_FragColor=vec4(c,a);
   }`}),a=new Ve(s,o);return a.name="Flyaways",a.matrixAutoUpdate=!1,a.frustumCulled=!1,a}function xm(i,e,t){let n=i.attributes.position,r=n.count,s=new Float32Array(r*3),o=e.mid;for(let a=0;a<r;a++){let l=n.getX(a)-o.x,c=Math.abs(n.getY(a)),h=n.getZ(a)-o.z,u=t==="Brow"?1:Lt(h,.3,1.6)*(1-Lt(h,3.6,6.8))*Lt(l,-4.2,-1.6)*(1-Lt(c,4.6,6));s[a*3+2]=.3*u,s[a*3]=-.04*u}return i.morphAttributes.position??=[],i.morphAttributes.position.push(new ot(s,3)),i.morphTargetsRelative=!0,i.morphAttributes.position.length-1}var UM=window.neeram.cast,vm=new Map,Fu=new WeakMap,ym=()=>document.body.dataset.renderer==="cpu",Mm=[[7226402,3021581],[6240796,2496268],[8016936,3811348],[5124121,2036490],[6965802,3878690],[8477228,4008470],[5583904,2299145]].map(i=>i.map(e=>new Le(e)));function NM(i,e){for(let t=0;t<e;t++){let n=t*16,r=xt.smoothstep(i[n+2],7.5,13);if(r)for(let s=0;s<4;s++){let o=Math.round(i[n+8+s]),a=i[n+12+s];if(o!==5&&o!==11||!a)continue;let l=-1;for(let c=0;c<4;c++)(Math.round(i[n+8+c])===o-1&&i[n+12+c]||l<0&&c!==s&&!i[n+12+c])&&(l=c);l<0||(i[n+8+l]=o-1,i[n+12+l]+=a*r,i[n+12+s]=a*(1-r))}}}function FM(i,e){return["Iris","Brow","Lash"].includes(e)?null:(Fu.has(i)||Fu.set(i,BM(i,e==="Jacket"?4.4:2.35)),Fu.get(i))}function vi(i,e,t=-1,n=t+1,r=!1){let s=t<0?-1:[0,1,2,3,4,5,0,3,4,5,0,3,0,5,4,1][t],o=t<0?0:r?4:t===3?3:s===0||s===4?1:2,a=UM[s+1],l=new DataView(a.buffer),c=0;function h(){let re=l.getUint32(c,!0);return c+=4,re}if(h()!==309)throw Error("Wrong player mesh");let u=h(),d=new ut;e.add(d),d.scale.set(1,-1,1);let f=Array.from({length:17},()=>new ps),g=new mo(f,f.map(()=>new De)),x=[],m=[],p=[],_=[],S=null,M=am(a,s),w=pm(t+2),A={value:new tt},C=1e9,b=Mm[(t+1)%Mm.length],y=new tt;if([1,2,3,5].includes(s)){let re=Math.imul(n+31,2654435761)>>>0,F=re%5;y.set([.16,.55,.28,.85,.5][F],[.2,.45,.95,.8,.9][F],s===3?.72:(re>>>8)%7*.025,F>=2?.65:0)}let v=new TextDecoder,T={Skin:9794660,Braid:11638408,Iris:16775156,Brow:9396556,Lash:2955538,Boots:9791831,Gold:16761185,Vermilion:10423315,Hide:9389608,Copper:14853970,Strap:4269596,Radio:2306871,Thread:16435072};t>=0&&(T.Skin=[10122341,8279624,9529433,9992039,11765361,11174513][s],T.Braid=t===3?16777215:5981248,d.scale.multiplyScalar([.986,1.03,1.071,1.016,.977,1.04,.94,1.06,1,1.08,1.013,1,.97,1.05,.98,1.04][t]));for(let re=0;re<u;re++){let F=v.decode(a.subarray(c,c+16)).split("\0")[0];c+=16;let xe=h(),se=h(),me=s+":"+re+":"+(n>=12&&!r),ae=vm.get(me);if(ae)c+=xe*64+se*2;else{ae=new je;let pe=new us(new Float32Array(a.buffer.slice(c,c+xe*64)),16);c+=xe*64;for(let[He,de,Se]of[["position",3,0],["normal",3,3],["uv",2,6],["skinIndex",4,8],["skinWeight",4,12]])ae.setAttribute(He,new ds(pe,de,Se));F==="Boots"&&NM(pe.array,xe),ae.setIndex(new ot(new Uint16Array(a.buffer,c,se).slice(),1)),c+=se*2;let be={lid:-1,jaw:-1,curl:-1,breath:-1,brow:-1};if(F==="Skin"||F==="Lash"){let He=new Float32Array(xe*3);for(let de=0;de<xe;de++){let[Se,Ne,Oe]=pe.array.subarray(de*16,de*16+3),Ee=Math.abs(Ne)-2.97;if(Se<9.9||Math.abs(Ee)>1.52||Oe<155.01||Oe>156.6)continue;let Ze=Math.max(0,1-Ee*Ee*.47)*Math.min(1,(156.6-Oe)/1.04);He[3*de]=.34*Ze,He[3*de+2]=-.92*Ze}if(ae.morphAttributes.position=[new ot(He,3)],be.lid=0,n>=12&&F==="Skin"&&!r){let de=new Float32Array(xe*3);for(let Se=0;Se<xe;Se++){let Ne=pe.array[Se*16],Oe=pe.array[Se*16+1],Ee=pe.array[Se*16+2],Ze=xt.smoothstep(Ne,6,12)*(1-xt.smoothstep(Math.abs(Oe),2,7))*xt.smoothstep(Ee,140,146)*(1-xt.smoothstep(Ee,147.1,148.8));de[3*Se]=-.23*Ze,de[3*Se+2]=-.67*Ze}ae.morphAttributes.position.push(new ot(de,3)),be.jaw=ae.morphAttributes.position.length-1}if(F==="Skin"){let de=new Float32Array(xe*3);for(let Se=0;Se<xe;Se++){let Ne=Se*16,Oe=pe.array[Ne+1]>0?1:-1,Ee=pe.array[Ne]-14.79,Ze=Oe*pe.array[Ne+1]-43.83,Ke=pe.array[Ne+2]-101.38;if(Math.abs(Ze)>16||Math.abs(Ee)>17||Math.abs(Ke)>16)continue;let lt=.663*Ee+.398*Ze-.635*Ke;if(lt<=8.5)continue;let j=(lt-8.5)*.34,Te=Math.sin(j)/.34-(lt-8.5),ue=(1-Math.cos(j))/.34;de[Se*3]=Te*.663+ue*.29,de[Se*3+1]=Oe*(Te*.398-ue*.916),de[Se*3+2]=-Te*.635-ue*.276}ae.morphAttributes.position.push(new ot(de,3)),be.curl=ae.morphAttributes.position.length-1}ae.morphTargetsRelative=!0}["Skin","Jacket","Strap"].includes(F)&&(be.breath=um(ae,M)),t>=0&&(F==="Skin"||F==="Brow")&&(be.brow=xm(ae,M,F)),F==="Skin"&&cm(ae,M),F==="Braid"&&hm(ae,M),ae.userData.morph=be,vm.set(me,ae)}let Me=document.getElementById("part"+(s+1)+F),ve=OM(Me),z=["Braid","Lash","Brow"].includes(F),U=F==="Jacket",te=F==="Skin",he=F==="Braid",fe=U?Sn("weave",.46,.55):["Hide","Strap","Boots"].includes(F)?Sn("hide",.48,.43):{},oe=new bn({...fe,map:ve,color:T[F]||16777215,side:$e,metalness:["Copper","Gold"].includes(F)?.55:0,roughness:F==="Iris"?.28:F==="Braid"?.56:.83,alphaTest:z?he&&!ym()?.5:.18:0,transparent:F==="Lash"||F==="Brow"});(te||he||U)&&(oe.sheen=te?.24:he?.25:.21,oe.sheenRoughness=te?.8:.56,oe.sheenColor.setHex(te?11822411:he?8809050:6907732)),he&&(oe.anisotropy=.9,oe.anisotropyRotation=Math.PI*.5,oe.roughness=.44),te&&(oe.roughness=.5,oe.ior=1.4,oe.sheen=.12,oe.normalMap=lm(),oe.normalScale=new ye(.32,.32)),F==="Iris"&&(oe.clearcoat=1,oe.clearcoatRoughness=.035,oe.roughness=.32,oe.specularIntensity=.55),oe.customProgramCacheKey=()=>F+(t>=0&&U?t:"")+(r?"uniform":""),oe.onBeforeCompile=pe=>{aa(pe),te&&dm(pe,y),F==="Iris"&&fm(pe,M,A,b),he&&Nu(pe,M,!1),U&&mm(pe),U&&(pe.uniforms.denim={value:Sn("denim").normalMap},pe.vertexShader=pe.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vNormalMapUv*=5.;vRoughnessMapUv*=5.;vAoMapUv*=5.;vMetalnessMapUv*=5.;
       `),pe.fragmentShader=`uniform sampler2D denim;
`+pe.fragmentShader.replace("#include <normal_fragment_maps>",`
         vec3 knit=texture2D(normalMap,vNormalMapUv).xyz;
         vec3 twill=texture2D(denim,vNormalMapUv*.57).xyz;
         vec3 fiberN=mix(knit,twill,smoothstep(.0,.09,diffuseColor.b-diffuseColor.r))*2.-1.;
         fiberN.xy*=normalScale;
         normal=normalize(tbn*normalize(fiberN));
       `)),F==="Jacket"&&r?pe.fragmentShader=pe.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       float l=dot(diffuseColor.rgb,vec3(.21,.72,.07));
       diffuseColor.rgb=vec3(.63,.48,.26)*(.11+1.42*sqrt(l));
    `):F==="Jacket"&&t>=0?pe.fragmentShader=pe.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       vec3 rgb=diffuseColor.rgb;
       float grey=dot(rgb,vec3(.32,.55,.13));
       vec3 tone=vec3(${["1.,.33,.15",".18,.91,.95",".88,.72,.48",".9,.65,.37",".61,.95,.85","1.,.21,.08","1.,.74,.34",".18,.37,.89",".97,.32,.25",".38,.72,.39",".74,.32,.8",".95,.64,.39",".99,.19,.15",".32,.61,.68","1.,.68,.12",".66,.74,.92"][t]});
       diffuseColor.rgb=mix(rgb,grey*tone*${[1.1,1.34,1.55,1.18,4.5,2.07,1.55,2.9,2.35,1.78,1.85,2.76,2.1,1.8,3.2,1.95][t].toFixed(2)},.89);
    `):F==="Jacket"&&(pe.fragmentShader=pe.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       vec3 old=diffuseColor.rgb;
       float l=dot(old,vec3(.21,.72,.07));
       float cloth=smoothstep(-.011,.002,old.g-old.b)*(1.-smoothstep(.006,.026,old.r-old.g));
       diffuseColor.rgb=mix(old*vec3(.5,.58,.66),vec3(.86,.435,.098)*l*5.5,cloth);
    `)),(F==="Jacket"||F==="Hide")&&(pe.fragmentShader=pe.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
        float edge=pow(1.-clamp(normal.z,0.,1.),3.);
        float keylight=max(0.,dot(nWorld,normalize(vec3(.55,.72,.48))));
        outgoingLight+=edge*keylight*vec3(.48,.19,.06)+diffuseColor.rgb*.088;
        #include <opaque_fragment>
    `))};let we=new fs(ae,oe);if(we.userData.morph=ae.userData.morph,ae.userData.morph.lid>=0&&m.push(we),(ae.userData.morph.breath>=0||ae.userData.morph.brow>=0)&&p.push(we),we.name=F,we.bindMode=Ho,we.bind(g,new De),we.frustumCulled=!1,we.castShadow=!["Iris","Lash","Brow"].includes(F),we.receiveShadow=!0,d.add(we),t>=0&&x.push({mesh:we,g:ae,simple:FM(ae,F)}),he&&!ym()){let pe=new bn({map:ve,color:oe.color,side:$e,roughness:oe.roughness,transparent:!0,depthWrite:!1,sheen:oe.sheen,sheenRoughness:oe.sheenRoughness,sheenColor:oe.sheenColor,anisotropy:oe.anisotropy,anisotropyRotation:oe.anisotropyRotation});pe.customProgramCacheKey=()=>"BraidVeil",pe.onBeforeCompile=He=>{aa(He),Nu(He,M,!0)};let be=new fs(ae,pe);be.name="BraidVeil",be.bindMode=Ho,be.bind(g,new De),be.frustumCulled=!1,be.receiveShadow=!0,d.add(be),_.push(be),S=gm(ae,M,t<0?260:80,n,t<0?2759956:2037778),d.add(S)}}let I=new Float32Array(i.memory.buffer,i.joints(),17*16+5),R=new De,D=new De,P=new k,E=[0,0],N=new k,B=new k,L=new De,H=new De,X=new De;function Z(re){return C=1e9,!re||(d.updateMatrixWorld(),R.multiplyMatrices(d.matrixWorld,f[2].matrixWorld),P.copy(re).applyMatrix4(D.copy(R).invert()).sub(M.between),P.x<2)?null:(E[0]=Math.atan2(P.y,P.x),E[1]=Math.atan2(P.z,Math.hypot(P.x,P.y)),C=P.length(),Math.abs(E[0])<1.3?E:null)}function W(re,F){if(Math.abs(re)+Math.abs(F)<2e-4)return;let xe=f[2].matrixWorld;N.set(.1,0,144.1).applyMatrix4(xe),L.makeRotationAxis(B.setFromMatrixColumn(xe,2).normalize(),re),L.multiply(H.makeRotationAxis(B.setFromMatrixColumn(xe,1).normalize(),-F)),X.makeTranslation(N.x,N.y,N.z).multiply(L).multiply(H.makeTranslation(-N.x,-N.y,-N.z)),xe.premultiply(X),f[15].matrixWorld.premultiply(X)}function G(re,F,xe=0,se=-1){for(let ae of m){let Me=ae.userData.morph,ve=ae.morphTargetInfluences;ve[Me.lid]=re.blink,Me.jaw>=0&&(ve[Me.jaw]=xe),Me.curl>=0&&se>=0&&(ve[Me.curl]=se)}for(let ae of p){let Me=ae.userData.morph,ve=ae.morphTargetInfluences;Me.breath>=0&&(ve[Me.breath]=F?re.breath:0),Me.brow>=0&&(ve[Me.brow]=F?re.brow:0)}let me=F?Math.atan(M.eyes[0].center.y/Math.max(35,C)):0;F?A.value.set(re.eyeYaw-me,re.eyePitch,re.eyeYaw+me,re.eyePitch):A.value.set(0,0,0,0)}if(t>=0)return{group:d,idle(re,F=0,xe=0,se=null,me=!1,ae=n){let Me=F>820,ve=F<1700;for(let{mesh:U,g:te,simple:he}of x)U.visible=!Me||!!he,U.geometry=Me&&he?he:te;for(let U of _)U.visible=F<1500;i.joints(ae,re,Math.abs(d.scale.z),o);for(let U=0;U<17;U++)f[U].matrixWorld.fromArray(I,16*U);let z=w(performance.now()*.001,ve&&se?Z(se):null,me,ve?1:0,xe);ve&&W(z.headYaw,z.headPitch),G(z,ve,xe,I[276]),S&&(S.visible=F<330,S.matrix.copy(f[2].matrixWorld),S.material.uniforms.fade.value=1-xt.smoothstep(F,190,330))}};let V=!1,Q=0,$=55,q=.045,K=new k,J=new k;function Y(re){re[16]||re[25]||!d.visible||(V=!V,Q=-.28,$=55,q=.045)}function ie(re,F,xe=0){i.joints(),d.visible=!!I[272],(!d.visible||re[16]||re[25]||re[7]>2)&&(V=!1),d.position.set(re[12],-re[13],re[11]),d.rotation.z=-re[8];for(let me=0;me<17;me++)f[me].matrixWorld.fromArray(I,16*me);V&&(d.updateMatrixWorld(),K.set(I[273],I[274],I[275]-4).applyMatrix4(d.matrixWorld),J.set(Math.cos(Q-re[8])*Math.cos(q),Math.sin(Q-re[8])*Math.cos(q),Math.sin(q)),F.position.copy(K).addScaledVector(J,$),F.lookAt(K));let se=w(performance.now()*.001,V?Z(F.position):null,V,0);if(G(se,!0,0,Math.max(I[276],Math.min(1,xe*14,(.46-xe)*18))),S){let me=F.position.distanceTo(d.position)-60;S.visible=d.visible&&me<330,S.matrix.copy(f[2].matrixWorld),S.material.uniforms.fade.value=1-xt.smoothstep(me,190,330)}document.getElementById("hud").classList.toggle("portrait",V)}return{group:d,pose:ie,toggle:Y,active:()=>V,orbit:(re,F)=>{Q-=re,q=xt.clamp(q+F,-.45,.75)},zoom:re=>{$=xt.clamp($+re*.067,35,220)}}}function BM(i,e){let t=new Map,n=[],r=i.getAttribute("position");for(let l=0;l<r.count;l++){let c=Math.round(r.getX(l)/e)+Math.round(r.getY(l)/e)*1024+Math.round(r.getZ(l)/e)*1048576;t.has(c)||t.set(c,l),n.push(t.get(c))}let s=[],o=i.index.array;for(let l=0;l<o.length;l+=3){let c=n[o[l]],h=n[o[l+1]],u=n[o[l+2]];c!==h&&h!==u&&u!==c&&s.push(c,h,u)}let a=new je;return a.attributes=i.attributes,a.morphAttributes=i.morphAttributes,a.morphTargetsRelative=!0,a.setIndex(s),a}var Bu=new WeakMap;function OM(i){if(!i)return null;if(Bu.has(i))return Bu.get(i);let e=new St(i);return e.colorSpace=It,e.anisotropy=4,i.complete?e.needsUpdate=!0:i.addEventListener("load",()=>e.needsUpdate=!0,{once:!0}),Bu.set(i,e),e}var Dt=Fe(1382684,.38,.13),_m=Fe(1579292,.87),Ic=Fe(10398380,.26,.78),yi=Fe(11975610,.19,.89),bm=Fe(3425360,.16,.22,{transparent:!0,opacity:.69,depthWrite:!1,side:$e,envMapIntensity:1.55}),Ou=Fe(3485485,.85),zu=Fe(16773852,.18,.13,{emissive:16768154,emissiveIntensity:1.72}),zi=Fe(10162958,.21,.15,{emissive:15536905,emissiveIntensity:.48}),rn=Fe(12042193,.22,.47,{side:$e,clearcoat:.91,clearcoatRoughness:.17}),zM=[2248281,11709088,9514785,3425888,14998220,4340544,7562308,3630451],kM=zM.map(i=>{let e=rn.clone();return e.color.setHex(i),e});function Hr(i){let e=new je,t=[],n=[],r=[],s=i[0].length;return i.forEach((o,a)=>o.forEach((l,c)=>{let h=t.length/3;t.push(...l),r.push(c/(s-1),a/(i.length-1)),a&&c&&n.push(h-s-1,h-s,h,h-s-1,h,h-1)})),e.setIndex(n),e.setAttribute("uv",new Be(r,2)),e.setAttribute("position",new Be(t,3)),e.computeVertexNormals(),e}function Sm(i,e){let{box:t,cable:n,pipe:r,add:s,group:o}=Xt(),a=[[-210,68,70,78],[-206,78,73,85],[-191,86,76,89],[-151,89,77,93],[-102,88,78,94],[-43,87,77,94],[42,87,76,92],[97,88,75,90],[147,89,74,85],[188,85,68,78],[205,79,65,73],[211,68,61,68]];function l(x){let m=1;for(;m<a.length-1&&x>a[m][0];)m++;let p=a[m-1],_=a[m],S=(x-p[0])/(_[0]-p[0]);return p.map((M,w)=>M+(_[w]-M)*S)}let c=a.map(([x])=>x);for(let x of[-131,130])for(let m=0;m<=16;m++)c.push(x-38*Math.cos(m*Math.PI/16));c.sort((x,m)=>x-m);let h=x=>{let m=Math.min(Math.abs(x+131),Math.abs(x-130));return m>38.01?19:32+Math.sqrt(Math.max(0,38*38-m*m))},u=c.map(x=>{let[,m,p,_]=l(x),S=h(x);p=Math.max(S+4,p);let M=[[m-6,S],[m-1,S+(p-S)*.19],[m+1,p-2],[m,p+1],[m-3,p+4],[m-9,_-3],[m-24,_-1]];return[...M,[0,_],...M.slice().reverse().map(([w,A])=>[-w,A])].map(([w,A])=>[x,w,A])});s(rn,Hr(u)),t(Dt,[0,0,37],[378,144,41],9);for(let x of[-1,1]){let m=x<0;if(t(rn,[x*198,0,m?52:45],[26,155,m?62:50],9),t(Dt,[x*201,0,25],[19,155,16],6),t(rn,[x*202,0,38],[22,161,15],6),t(Dt,[x*211,0,m?55:51],[3,m?61:98,17],2),t(yi,[x*211,0,m?68:62],[2,120,2],.8),t(Dt,[x*212,0,29],[2,130,8],1),e)for(let p=0;p<4;p++)t(Ic,[x*212.6,0,44+p*4],[1,90,1])}let d=i?155:146,f=[i?[-191,69,89,-165,59,d-9]:[-158,70,91,-91,60,d-8],i?[-164,77,89,-149,65,d-3]:[-133,76,89,-78,65,d-3],[-78,79,86,-62,67,d],[-24,80,85,-24,68,d+1],[54,79,84,21,66,d-2],[84,76,85,34,63,d-5],[103,69,86,46,59,d-9]],g=f.map(([x,m,p,_,S,M])=>[[_,S,M],[_,S-4,M+2],[_,0,M+4],[_,4-S,M+2],[_,-S,M]]);s(rn,Hr(g));for(let x of[-1,1]){let m=f.map(([p,_,S,M,w,A])=>[[p,x*_,S],[M,x*w,A]]);s(bm,Hr(m.slice(1,-1)));for(let p of[0,1])n(p?rn:Ic,m.map(_=>_[p]),p?2.6:1.35,19);for(let p of[0,1,3,5,6])r(p===3?Dt:rn,m[p][0],m[p][1],p===3?4.2:p===1?5.2:3.6,10);s(rn,Hr(m.slice(0,2))),s(rn,Hr(m.slice(-2))),s(rn,Hr(f.map(([p,_,S])=>[[p,x*(l(p)[1]-2),l(p)[2]+1],[p,x*_,S+1]]).map(p=>x===1?p:p.reverse()))),i&&r(Dt,[-145,x*55,d+4],[25,x*55,d+3],2.3);for(let p of[-131,130]){let _=Array.from({length:21},(S,M)=>{let w=p-38*Math.cos(M*Math.PI/20);return[w,x*(l(w)[1]-1),32+38*Math.sin(M*Math.PI/20)]});n(i?Dt:rn,_,i?3.4:2,25),r(Dt,[p,x*61,32],[p,x*76,32],36,22)}t(i?Dt:rn,[0,x*83,20],[181,7,9],2),t(yi,[0,x*87,24],[178,1.5,1.6]);for(let p of[-83,-5])t(yi,[p,x*89,72],[15,3,3],1);if(e){for(let p of[-93,-24,80])n(Dt,[[p,x*82,85],[p,x*89,75],[p-1,x*88,50],[p-3,x*84,24]],.49);n(rn,[[99,x*62,88],[143,x*61,84],[190,x*56,76]],1.4)}r(Dt,[60,x*74,88],[63,x*93,96],2.5),t(rn,[62,x*96,98],[12,18,10],4),t(yi,[56,x*96,98],[1,14,7],.4);for(let p of[-1,1]){let _=p===1?62:70;t(Dt,[p*204,x*62,_],[15,41,15],4),t(p===1?zu:zi,[p*210,x*62,_],[6,37,10],2),t(p===1?zu:zi,[p*192,x*82,_+2],[30,5,7],2,[0,0,-p*x*.13]),t(p===1?yi:zu,[p*213,x*64,_-2],[.8,18,1.4])}t(zi,[-211,x*62,30],[2,19,3],1),r(yi,[-211,x*50,18],[-191,x*50,18],4.1,15),r(Dt,[-212,x*50,18],[-210,x*50,18],3.3,15),t(Ou,[1,x*38,83],[15,45,48],6,[0,-.15,0]),t(Ou,[-4,x*38,111],[12,25,18],4),t(Ou,[-85,x*36,104],[14,25,18],5)}for(let x of[0,f.length-1]){let[m,p,_,S,M,w]=f[x];s(bm,Hr([[-p,-M],[0,0],[p,M]].map(([A,C])=>[[m,A,_],[S,C,w]]))),r(Dt,[m,-p,_],[m,p,_],1.8),r(rn,[S,-M,w],[S,M,w],2.4),r(yi,[m,-p,_+2],[m,p,_+2],.82)}return t(Dt,[65,0,87],[31,143,9],4),t(Dt,[-55,0,72],[80,138,14],3),s(Dt,new wt(16,1.8,6,26).rotateY(1.22),49,-36,93),t(Dt,[49,-36,93],[6,21,5]),t(zi,[i?-179:-145,0,96],[4,27,2]),e&&(r(Dt,[-60,0,d+3],[-71,0,d+13],1.4),t(rn,[-63,0,d+4],[11,5,4],1.4),r(yi,[-210,-71,79],[-210,71,79],.8),t(yi,[-212,0,73],[2,11,3],.7)),o()}function wm(i){let{pipe:e,box:t,group:n,add:r}=Xt();e(_m,[0,-10,0],[0,10,0],31.8,i?40:18);for(let s of[-1,1]){e(Ic,[0,10*s,0],[0,10.5*s,0],21,28),e(Dt,[0,10.6*s,0],[0,10.9*s,0],19,26),e(yi,[0,11*s,0],[0,12*s,0],5,16),i&&r(_m,new wt(26,4.3,8,40).rotateX(Math.PI/2),0,s*7,0);for(let o=0;o<9;o++){let a=o*Math.PI*2/9;t(Ic,[Math.cos(a)*11,s*11.4,Math.sin(a)*11],[17,1.3,3.6],.6,[0,-a,0])}}return n()}function VM(i){let e=document.createElement("canvas");e.width=384,e.height=88;let t=e.getContext("2d");t.fillStyle="#ebe9df",t.fillRect(0,0,384,88),t.fillStyle="#183461",t.fillRect(0,0,28,88),t.fillStyle="#161b21",t.font="bold 56px Arial",t.textAlign="center",t.fillText("NR  07  "+String(3028+i*173),206,66);let n=new nr(e);return n.colorSpace=It,new Ve(new kt(50,11).rotateX(Math.PI/2).rotateZ(-Math.PI/2),new cn({map:n}))}var GM=new k(-.3,0,.954).normalize();function Tm(i,e,t){let n=new Float32Array(i.memory.buffer,i.traffic(),580),r=[!1,!0].map(C=>[Sm(C,!1),Sm(C,!0)]),s=[wm(!1),wm(!0)],o=[],a=[],l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),h=c.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"#000b"),h.addColorStop(.62,"#0008"),h.addColorStop(1,"#0000"),c.fillStyle=h,c.fillRect(0,0,128,128);let u=new en({map:new nr(l),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),d=zi.clone();d.emissiveIntensity=3.8;let f=[],g=[],x=[];function m(C,b){let y=b>0&&b<=3;y&&!f[b]&&(f[b]=[!1,!0].map(L=>Jp(b,L,zi)),g[b]=[!1,!0].map(L=>Qp(b,L)));let v=y?g[b]:s,T=new ut,I=new ut,R=[],D=[];T.add(I),e.add(T);for(let L=0;L<2;L++){let H=b>=6?im(b,L,zi):(y?f[b]:r[+(b===4||b===5)])[L].clone();b===4&&H.scale.set(.84,.93,.98),b===5&&H.scale.set(1.06,1.09,1.24),I.add(H);let X=[];for(let Z of H.children)Z.material===rn&&(Z.material=kM[C%8]),Z.material===zi&&X.push(Z),Z.material.transparent&&(Z.castShadow=!1);D.push({model:H,lamps:X})}let P=VM(C);P.position.set(b?-218:-213.5,0,b?45:54),b&&P.scale.setScalar(.79),I.add(P);for(let L of b?[-134,132]:[-131,130])for(let H of b?[-83,83]:[-81,81]){if(b===9||b===7&&H<0||b===6&&L>0&&H<0)continue;let X=new ut,Z=v[1].clone();X.add(Z),X.position.set(L,H,b?34:32),b===4&&(X.position.x*=.84),b===5&&X.scale.setScalar(1.13),(b===6||b===7)&&(X.scale.set(.78,.6,.78),X.position.set(L>0?80:-79,L>0||b===7?0:H*.69,25)),(b===7?I:T).add(X),R.push({pivot:X,wheel:Z})}let E=new Ve(new kt(593,283),u);E.position.z=1.4,T.add(E);let N=null;if(b===7){E.scale.set(.44,.3,1);let L=rm();L.position.fromArray(Du).negate(),N=new ut,N.position.fromArray(Du),N.add(L),I.add(N)}let B=[];if(C>=38&&C<=41)for(let L of[-1,1]){let H=new Ve(new mn(23,48,12),new en({color:L===1?2647290:15282209}));I.add(H),H.position.set(-21,25*L,157),B.push(H)}return{root:T,body:I,layers:D,axles:R,tag:P,kind:b,rims:v,signals:B,fork:N}}let p=new Map,_=new Uint32Array(i.memory.buffer,i.wallet(),32),S=new _n(new mn,Dt,44*3),M=new _t,w=new _t;S.frustumCulled=!1,e.add(S);function A(C,b){S.count=0;for(let v of p.values())v.group.visible=!1;let y=0;for(let v=0;v<n[5];v++){let T=8+v*12,I=n[T],R=-n[T+1],D=-n[T+2],P=Math.hypot(C[0]-I,-C[1]-R);if(!C[79]&&P>(document.body.dataset.renderer==="cpu"?3850:5350)&&P<14500&&n[T+11]<6&&v<38){o[v]&&(o[v].root.visible=!1),M.position.set(I,R,0),M.rotation.z=D,M.updateMatrix();for(let[q,K,J,Y]of[[25,303,168,44],[64,411,182,61],[113,212,152,50]])w.position.z=q,w.scale.set(K,J,Y),w.updateMatrix(),S.setMatrixAt(S.count++,w.matrix.premultiply(M.matrix));continue}if(C[79]||P>[5600,7800,9100,11200][b]){o[v]&&(o[v].root.visible=!1);continue}let E=n[T+11];if(o[v]?.kind!==E){o[v]&&(o[v].root.visible=!1);let q=x[v]??=[];o[v]=q[E]??=m(v,E)}let{root:N,body:B,layers:L,axles:H,tag:X,rims:Z,fork:W}=o[v];o[v].signals.forEach((q,K)=>q.visible=Math.floor(C[14]*7)%2===K),N.visible=!0,N.position.set(I,R,0),N.rotation.z=D;let G=+(P<(document.body.dataset.renderer==="cpu"?900:2500));B.rotation.set(-n[T+6],E===7?0:n[T+7],0),W&&W.quaternion.setFromAxisAngle(GM,-n[T+4]),X.visible=!!G&&E<6,E===9&&(N.position.z=-28+5*Math.sin(C[14]*2),B.rotation.x+=.035*Math.sin(C[14]*1.8));let V=n[8+12*n[5]+v];sm(o[v],V,C[14]),L[1-G].model.visible=!1,L[G].model.visible=!0,L[G].lamps.forEach(q=>q.material=V>=25?Dt:n[T+8]?d:zi);for(let{pivot:q,wheel:K}of H){q.position.x>0&&(q.rotation.z=-n[T+4]),K.rotation.y=n[T+5];for(let J=0;J<K.children.length;J++)K.children[J].geometry=Z[G].children[J].geometry}let Q=null;if(n[0]===v)Q=t.group;else if((n[T+9]||v>=38)&&P<1760&&y<4){let q=a[y++]??=vi(i,e,[1,4,0,5][v%4],101);Q=q.group,Q.visible=!0,q.idle(C[14],P,0,null,!1,200+v)}let $=n[0]===v&&Sc(_,E);if($){p.has($)||p.set($,vi(i,e,$==="Ajith"?0:3,101));let q=p.get($),K=q.group;q.idle(C[14],P),K.visible=!0;let J=E===6?-83:0,Y=E===6?0:35;K.position.set(I+J*Math.cos(D)-Y*Math.sin(D),R+J*Math.sin(D)+Y*Math.cos(D),E===6?24:E===5?16:E>0&&E<4?-19:0),K.rotation.z=D}Q&&(Q.position.set(I+(E===8?120:0)*Math.cos(D)+(E>=6?0:36)*Math.sin(D),R+(E===8?120:0)*Math.sin(D)-(E>=6?0:36)*Math.cos(D),E>=6?[20,0,42,10][E-6]:E?E===1?-17:-23:v%2?5:0),Q.rotation.z=D)}S.instanceMatrix.needsUpdate=!0,S.visible=S.count>0;for(let v=y;v<a.length;v++)a[v].group.visible=!1}return{buffer:n,sync:A}}var ku=[16763278,12446205,16101285,10341293,11643870,12836319,15788740,13209459];function Am(i,e){let t=new Map,n=new De,r=new Le,s=new k;function o(l){let c=new ut,h=vi(e,c,l,12);h.idle(0,4e3);let u=[];for(let d of h.group.children){if(!d.visible)continue;let f=new cn({map:d.material.map,color:d.material.color,alphaTest:d.material.alphaTest,side:$e});f.onBeforeCompile=m=>{m.vertexShader=`uniform float gait;
`+m.vertexShader.replace("#include <begin_vertex>",`
         #include <begin_vertex>
         float stride=sin(gait+instanceMatrix[3].x*.036+instanceMatrix[3].y*.026);
         transformed.x+=sign(position.y)*stride*max(0.,80.-position.z)*.27;
       `),m.uniforms.gait=a};let g=d.geometry.clone();g.morphAttributes={},g.scale(1,-1,1);let x=new _n(g,f,68);x.frustumCulled=!1,x.count=0,x.name=d.name,i.add(x),u.push(x)}return t.set(l,u),u}let a={value:0};return{clear(l){a.value=l;for(let c of t.values())for(let h of c)h.count=0},add(l,c,h,u,d){let f=.94+l%7*.018;n.makeRotationZ(d).scale(s.setScalar(f)).setPosition(h,u,0);for(let g of t.get(c)||o(c))g.setMatrixAt(g.count,n),g.name==="Jacket"&&g.setColorAt(g.count,r.setHex(ku[l%8])),g.count++},flush(){for(let l of t.values())for(let c of l)c.visible=!!c.count,c.count&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0))}}}var hr=[["Thomas","Boat carpenter","Meera! Hear that knocking under the pier?","Is it a loose plank?","I\u2019ve nailed it down twice. It knocks three times when the light turns.","Did Arun hear it?","He used to knock back. Made a proper game of it."],["Latha","Florist","Meera, take some jasmine for the shop.","What do I owe you?","One song on that old radio. Something my mother would dance to.","Who ordered the rest?","Someone pays for a string every evening. In the morning it\u2019s still here."],["Ajeesh","Deckhand","Meera! I found another watch in the nets.","What time did it stop?","One minute to midnight. Same as the last one.","Can I see it?","I gave it to the harbour office. Ask for the tin marked \u201Ckeys\u201D."],["Rani","Fish seller","Meera, don\u2019t go out on the rocks alone.","Is the tide coming in?","Fast. Look at the steps. You could see four when I got here.","Have you seen my brother?","I keep thinking I do. Then the man turns round. I\u2019m sorry, mole."],["Saleem","Tea stall owner","Meera! Your tea is getting cold.","Did I order one?","Every night I pour two. Every morning I wash three glasses.","Any news from the boats?","The men are staying in. Something\u2019s answering them on the emergency band."],["Manoj","Night bus conductor","Meera! Your brother\u2019s stop bell rang again.","Was anyone on the bus?","Just me. Three rings at the lighthouse bend. That was how Arun used to say goodnight.","Do you still drive that route?","Last bus leaves at eleven. I keep his seat by the window free."],["Biju","Ice merchant","Meera, the boats came back with their lamps on.","In daylight?","Every one of them. Nobody remembers leaving the harbour.","Is Ravi all right?","He\u2019s by the ice shed. Go gently. He hasn\u2019t slept much."],["Deepa","Coast surveyor","Meera, did the beam skip a turn?","How can you tell?","I time it between the two palms. I had time to finish a cup of tea.","Where\u2019s the keeper?","Try the house beyond the tower. He leaves the porch light on."],["Anil","Clinic driver","Meera, give this road a miss after dark.","Why, what happened?","I took a call here and woke up in the ambulance at the railway halt.","Have you told the doctor?","She wrote down the time. Then she showed me yesterday\u2019s page. Same time."],["Mary","Retired nurse","Meera, I know that radio bag.","Have we met?","You brought us music in the ward the night the generator failed.","What do you miss about this place?","The night shift. We knew each other by the sound of our shoes."],["Vinod","Ticket clerk","Meera! I\u2019ve kept that ticket aside.","Where was it for?","Kochi. Two seats together. Your brother always wanted the window.","When does the train leave?","It\u2019s gone, I\u2019m afraid. I remember the whistle but I never saw it move."],["Ismail","Ferry mechanic","Meera! The loudspeaker\u2019s playing tricks.","What did you hear?","My own voice, calling the last ferry. I was still halfway across.","Should I bring my tools?","Bring your ears first. I\u2019d like someone else to hear it too."],["Nisha","Spice trader","Meera, smell that? The first rain\u2019s coming.","How do you know?","The pepper sacks give it away long before the clouds do.","Still open this late?","I\u2019m waiting for a delivery. The receipt says I signed for it an hour ago."],["Gopal","Coconut grower","Meera, mind the fallen fronds.","Was there a storm?","The trees say yes. Everyone in my house slept through it.","Can you see the sea from here?","Climb the hill on a clear night. The lighthouse shines right through the leaves."]];hr.forEach((i,e)=>i.push("Tell me about your day.",wp[e]));hr.push(...Sp);function Em(i,e){let t=y=>document.getElementById(y),n=t("hud"),r=t("encounter"),s=t("callout"),o=-1,a=-1,l=-1,c=0,h=new Map,u=window.speechSynthesis,d=0;function f(y,v){if(d=performance.now()+y.length*62,!u||t("soundSwitch").getAttribute("aria-pressed")==="true")return;let T=u.getVoices().filter(R=>R.localService&&/^en/i.test(R.lang));if(!T.length||!window.SpeechSynthesisUtterance)return;let I=new SpeechSynthesisUtterance(y);I.voice=T.find(R=>R.lang==="en-IN")||T[v%T.length],I.rate=.98,I.pitch=.9+v%4*.07,u.cancel(),u.speak(I)}t("soundSwitch").addEventListener("click",()=>u?.cancel());let g=t("chatField"),x=t("chatChoices"),m=y=>i[608+4*y+1],p=y=>m(y)<0?"Keep your distance. I saw what happened.":i[881]?"Quickly, Meera. This rain is getting through my shirt.":hr[y][2];function _(y,v,T,I=!1){let R=document.createElement("button"),D=document.createElement("b");D.textContent=y,R.append(D,document.createTextNode(v)),R.onclick=T,R.classList.toggle("asked",I),x.append(R)}function S(){let y=hr[o],v=608+4*o;l=-1;let T=["Shaken","Wary","Listening","Friendly","Trusting"][2+m(o)];t("chatWho").textContent=y[0]+"   /   "+y[1]+"   \xB7   "+T+"   \xB7   "+bp[i[v]];let I=m(o)<0?p(o):h.has(o)?m(o)>0?"I was hoping you\u2019d come back, Meera.":"Still thinking about it, Meera? What else?":p(o);t("chatWords").textContent=I,t("chatReply").hidden=!0,t("again").hidden=!0,x.hidden=!1,x.replaceChildren();for(let R=0;R<3;R++)_(R+1,y[3+R*2],()=>M(R),!!(h.get(o)&1<<R));_(4,"Where are you headed?",()=>M(4)),y.length>9&&_(5,y[9],()=>M(3),!!(h.get(o)&8)),t("chatForm").hidden=!1,g.value="",f(I,o)}function M(y,v=""){if(o<0||l!==-1)return;let T=hr[o],I=i[608+o*4];l=y===-1?7:y;let R=h.get(o)||0,D,P;y===4?(D="Where are you headed?",P=["I\u2019m home. I was just getting some air.","I\u2019m on shift. I\u2019ll stop at the market before I go home.","The market. I promised to bring something back for dinner.","Home, at last. I\u2019ve been on my feet all day."][I],i[881]&&(P+=" I should\u2019ve brought an umbrella.")):y===5?(D="I\u2019m sorry. Can I help?",P=m(o)<0?"Give me a little time. I appreciate you asking.":"Just keep an ear on that radio for us.",c|=1024):y===6?(D="You\u2019re hiding something.",P="You can believe what you like. Leave my family out of it.",c|=512):y<0?P="I don\u2019t know about that. Try asking about my work or the missing hour.":(D=T[3+y*2],P=T[4+y*2],R&1<<y&&(P="Like I said, Meera. "+P)),h.set(o,R|1<<l),t("chatReply").textContent="Meera   /   "+(v||D),t("chatReply").hidden=!1,t("chatWords").textContent=P,g.blur(),t("chatForm").hidden=!0,x.replaceChildren(),t("again").hidden=!1,x.hidden=y===5||y===6,x.hidden||(_(1,"Thank you. Can I help?",()=>w(5)),_(2,"I don\u2019t believe you.",()=>w(6))),f(P,o)}function w(y){l=-1,M(y)}function A(){u?.cancel(),c|=32,e()}s.onclick=()=>{c=16,e()},t("again").onclick=S,t("goodbye").onclick=A,t("chatForm").onsubmit=y=>{y.preventDefault();let v=g.value.trim();v&&M(Tp(v,hr[o]),v)};function C(y){if(o<0)return!1;if(y.stopImmediatePropagation(),y.target===g&&y.code!=="Escape"||y.code==="Tab"||y.target.tagName==="BUTTON"&&["Enter","Space"].includes(y.code)||(y.preventDefault(),y.repeat))return!0;["Escape","KeyQ","KeyT"].includes(y.code)&&A();let v=Number(y.code.slice(5));return l===-1&&y.code==="Digit5"&&hr[o].length>9&&M(3),y.code.startsWith("Digit")&&v>=1&&v<=4&&(l===-1?M(v===4?4:v-1):!x.hidden&&v<=2&&w(4+v)),y.code==="KeyF"&&l>=0&&S(),!0}function b(y){i[10]!==o&&(o=i[10],e(),r.hidden=o<0,n.classList.toggle("conversing",o>=0),o>=0&&(S(),t("goodbye").blur()));let v=!y[16]&&!y[25]&&!y[79]&&o<0&&!i[6]?i[8]:-1;if(s.hidden=v<0,v>=0){let T=hr[v];t("localName").textContent=T[0]+"  \xB7  "+T[1],t("greet").textContent=i[9]===v?p(v):"Talk to "+T[0],i[9]===v&&a!==v&&f(p(v),v),s.classList.toggle("lifted",!!y[29]||!!y[6])}a>=0&&v<0&&o<0&&u?.cancel(),a=v}return{input:C,show:b,mouth(){let y=performance.now();return y<d?.42+.27*Math.sin(y*.031)+.18*Math.cos(y*.066):0},take(){let y=c;return c=0,y}}}var Kt=i=>document.getElementById(i),Ds=new cn({color:4409419,roughness:.27,metalness:.84}),Mi=new cn({color:1645345,roughness:.7}),Cm=new cn({color:10389083,roughness:.87}),Pc=new cn({color:16435306,metalness:.51,roughness:.32}),HM=new en({color:new Le(6,2.7,.75)});function Ut(i,e,t,n,r,s,o,a){let l=new Ve(new ar(s,o,a,1,Math.min(s,o,a)*.16),e);return l.position.set(t,n,r),i.add(l),l}function Rm(i,e,t=0){let n=new ut;if(i.add(n),Ut(n,Ds,7,0,5,19,3.6,4.4),Ut(n,Mi,1,0,-1,5.3,3.5,12).rotation.y=.23,Ut(n,Mi,6,0,0,7,1,1),Ut(n,Ds,9,0,1,1,1,3),Ut(n,Mi,13,0,7.5,1,1,1),e){Ut(n,Mi,-8,0,4,17,4.3,6),Ut(n,Mi,-16,0,4,2,5,11),Ut(n,Ds,12,0,-2,5,3,14).rotation.y=-.18,Ut(n,Mi,24,0,4,20,4.8,5),Ut(n,Ds,6,0,9,10,3,3);for(let a=0;a<5;a++)Ut(n,Ds,22+a*2,0,4,.9,5,5.5)}t===3&&(n.scale.x=.74),t===4&&Ut(n,Cm,29,0,2,23,6,5);let r=t===4?64:e?47:18,s=new Ve(new zt(1.1,1.1,r-11,12),Ds);s.rotation.z=Math.PI/2,s.position.set((r+11)/2,0,5),n.add(s);let o=new Ve(new Io(1),HM);return o.position.set(r+5,0,5),o.scale.set(9,3,4),n.add(o),(a,l,c,h,u)=>{n.visible=a,a&&(n.rotation.set(0,-c,l,"ZYX"),n.position.set(e?33:44,11,0).applyQuaternion(n.quaternion),n.position.z+=u?102:135,o.visible=h>0)}}function WM(i){let e=new Ve(new zt(10.9,10.4,6.5,20).rotateX(Math.PI/2),Cm);e.position.set(0,0,164),i.add(e),Ut(i,Mi,10,0,161,10,17,1.4),Ut(i,Pc,11,0,164,1,3,3),Ut(i,Mi,1,0,95,24,31,5),Ut(i,Pc,13,0,95,1,6,4);for(let t of[-1,1])Ut(i,Mi,2,t*13,138,9,7,2);return Ut(i,Pc,13,-7,124,1.4,5,5),Rm(i,!1)}function Im(i,e,t,n,r,s,o){let a=new Float32Array(i.memory.buffer,i.walkers(),896),l=Am(e,i),c=document.body.dataset.renderer==="cpu",h=Em(a,o),u=Kt("hud"),d=[],f=[1,2,3,4].map(Y=>Rm(t.group,Y!==1,Y)),g=Ut(t.group,new cn({color:9000236}),29,21,85,4,4,98),x=new Uint32Array(i.memory.buffer,i.wallet(),32),m=Ut(e,new en({color:8200730}),0,0,0,6,6,7),p=!1,_=null,S=()=>a[0]&&!s[16]&&!s[25]&&!u.inert&&!t.active(),M=Kt("badges");M.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.12 6.53 7.2 1.02-5.2 5.1 1.23 7.15L12 18.43 5.65 21.8l1.23-7.15-5.2-5.1 7.2-1.02z"/></svg>'.repeat(5);let w=0,A=!1,C=!1,b=.5,y=.5,v=0,T=0,I=0,R=0,D=0,P=0,E=()=>{b=y=.5},N=()=>{_=null,p=A=C=!1,w=0,E()},B=Y=>{b=Y.clientX/innerWidth,y=Y.clientY/innerHeight};addEventListener("blur",N),addEventListener("keyup",Y=>{Y.code==="Enter"&&(C=!1)},!0),addEventListener("keydown",Y=>{if(!(Y.metaKey||Y.altKey||Y.ctrlKey)&&!h.input(Y)&&!(u.inert||s[16]||s[25]||s[79]||t.active())){if(a[6]){Y.stopImmediatePropagation(),Y.preventDefault();return}if(Y.code==="KeyT"&&a[8]>=0&&s[44]<0){Y.preventDefault(),Y.stopImmediatePropagation(),Y.repeat||(o(),w|=16);return}if(s[97]>=0&&Y.code.startsWith("Shift")&&!Y.repeat&&K("horn"),!(s[10]||s[40]||s[41])){if(["KeyQ","KeyC","KeyR","KeyY"].includes(Y.code)){Y.preventDefault(),Y.stopImmediatePropagation(),Y.repeat||(Y.code==="KeyY"?x[17]^=1:w|=Y.code==="KeyC"?2048:Y.code==="KeyQ"?4096:8);return}if(Y.code==="KeyU"&&(!a[0]||a[0]===5)){Y.preventDefault(),Y.stopImmediatePropagation(),Y.repeat||(w|=64);return}if(Y.code==="KeyX"||Y.code==="KeyZ"||a[0]&&["Enter","KeyL","Escape"].includes(Y.code)){if(Y.preventDefault(),Y.stopImmediatePropagation(),Y.repeat)return;Y.code==="Enter"?(E(),C=!0,w|=4):Y.code==="KeyL"?w|=8:(N(),w|=Y.code==="KeyZ"?2:1)}Y.code.startsWith("Arrow")&&E()}}},!0),n.addEventListener("contextmenu",Y=>{S()&&Y.preventDefault()}),n.addEventListener("pointerdown",Y=>{if(!S()){!s[10]&&!s[25]&&!s[16]&&!t.active()&&a[10]<0&&Y.button===0&&(_=[Y.clientX,Y.clientY]);return}Y.button===2&&(p=!0),Y.button===0?(Y.stopImmediatePropagation(),Y.preventDefault(),n.setPointerCapture(Y.pointerId),p||B(Y),A=!0,w|=4):E()},!0),n.addEventListener("pointermove",Y=>{S()&&!(Y.buttons&6)&&!C&&B(Y)},!0),addEventListener("pointerup",Y=>{Y.button===2&&(p=!1),Y.button===0&&_&&(Math.hypot(Y.clientX-_[0],Y.clientY-_[1])<5&&(w|=64),_=null)});for(let Y of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(Y,()=>A=!1);function L(Y){let ie=Math.tan(r.fov*Math.PI/360),re=w|(p?8192:0)|h.take()|(c?256:0)|(Y===1?128:0)|(A||C?4:0);return w=0,[re,(b*2-1)*r.aspect*ie,(y*2-1)*ie]}let H=new k,X=new k,Z=new k,W=new k,G=Array.from({length:6},()=>{let Y=new gs(new je().setFromPoints([X,Z]),new ms({color:16764800,transparent:!0,opacity:.6,depthWrite:!1}));return Y.frustumCulled=!1,Y.visible=!1,e.add(Y),Y});function V(Y,ie,re,F){let xe=G[Y],se=xe.geometry.attributes.position;xe.visible=!0,xe.material.opacity=F,se.setXYZ(0,ie.x,ie.y,ie.z),se.setXYZ(1,re.x,re.y,re.z),se.needsUpdate=!0}let Q=performance.now(),$=0;function q(Y){let ie=performance.now(),re=Math.min(.1,(ie-Q)/1e3);Q=ie,$++;for(let se of G)se.visible=!1;t.group.visible=t.group.visible&&a[10]<0,l.clear(s[14]*5);let F=[];for(let se=0;se<73;se++){let me=24+se*8;if(d[se]&&(d[se].group.visible=!1),!a[me+3]||s[79]||a[10]>=0&&a[10]!==se)continue;let ae=Math.hypot(a[me]-r.position.x,-a[me+1]-r.position.y);ae<(c?2980:[3100,4500,6600,8200][Y])&&F.push([se,ae])}F.sort((se,me)=>se[1]-me[1]);let xe=0;for(let[se,me]of F){let ae=24+se*8,Me=a[ae],ve=-a[ae+1],z=se>=68,U=608+se*4,te=z?0:a[U+3],he=z?2:se<14?11+[0,1,2,3,4,2,4,1,2,3,4,0,1,0][se]:[0,3,1,4,2,5][(se*5+Math.floor(se/9))%6];if(!z&&se!==a[10]&&se!==a[8]){if(c&&xe>=6&&me>700)continue;if(!c&&!te&&!a[ae+4]&&me>2150){l.add(se,he,Me,ve,-a[ae+2]);continue}}if(xe++,!d[se]){let de=d[se]=vi(i,e,he,12+se,z);if(z)de.sidearm=WM(de.group);else{de.group.scale.multiplyScalar(.94+se%7*.018),de.group.scale.y*=.91+se*3%8*.025;let Se=de.group.getObjectByName("Jacket");Se&&Se.material.color.setHex(ku[se%8]),de.phone=new ut,de.group.add(de.phone),Ut(de.phone,Mi,0,0,0,1.2,7.5,14),Ut(de.phone,Pc,-.7,0,0,.2,6.8,13),de.phone.visible=!1}}let fe=d[se],oe=fe.group;oe.visible=!0,z||(fe.phone.visible=(te===3||te===4)&&!a[ae+4],fe.phone.position.set(te===3?7:37,te===3?12:0,te===3?152:144),fe.phone.rotation.z=te===3?1.57:0);let we=a[ae+4]?Math.min(1,((z?9:32)-a[ae+4])/.42):0,pe=-a[ae+2];fe.turned!==$-1?fe.yaw=pe:fe.yaw+=Math.atan2(Math.sin(pe-fe.yaw),Math.cos(pe-fe.yaw))*Math.min(1,re*9),fe.turned=$,oe.position.set(Me,ve,1+we*10),oe.rotation.set(we*.24,-we*1.575+(a[ae+6]<0?-.19*Math.sin(-a[ae+6]*3.65):0),fe.yaw,"ZYX"),te===2&&(oe.rotation.y+=.33);let be=se===a[10]||se===a[9],He=!z&&!we&&!te&&(be||Math.hypot(Me-s[12],ve+s[13])<560)?W.set(s[12],-s[13],s[11]+150):null;fe.idle(be?performance.now()/1e3:s[14],oe.position.distanceTo(r.position),be?h.mouth():0,He,be),z&&(fe.sidearm(!we,0,a[ae+5]*.6,a[ae+5]),!we&&a[ae+5]>.045&&(X.set(63,11,140).applyQuaternion(oe.quaternion).add(oe.position),Z.set(s[12],-s[13],s[11]+109),V(se-68+1,X,Z,.42*a[ae+5]/.14)))}if(l.flush(),a[0]&&a[11]>.018){let se=a[18]+s[8],me=a[0]===1?62:80;X.set(s[12]+me*Math.cos(se)-11*Math.sin(se),-s[13]-me*Math.sin(se)-11*Math.cos(se),s[11]+140+me*Math.sin(a[19])),Z.set(a[15],-a[16],a[17]),V(0,X,Z,.58*a[11]/.095)}g.visible=a[0]===5,g.position.set(25+32*Math.sin(a[21]*6),17,85+30*Math.sin(a[21]*6)),g.rotation.y=-.3-1.4*Math.sin(a[21]*6),m.visible=!!x[17]&&!!a[12]&&!!a[11],m.position.set(a[15],-a[16],a[17]),f.forEach((se,me)=>se(a[0]===me+1,a[18],a[19]+a[11]-a[2]*.37,a[11],a[886]))}function K(Y){Kt("soundSwitch").getAttribute("aria-pressed")==="true"||document.hidden||window.dispatchEvent(new CustomEvent("streetSound",{detail:Y}))}function J(){let Y=a[0],ie=a[3],re=a[4];if(Y||(p=A=C=!1),h.show(s),u.classList.toggle("armed",!!Y),a[6]){let se=Kt("detained");se.querySelector("strong").textContent=re?"Detained":"Emergency ward",se.querySelector("small").textContent=re?"NEERAM POLICE":"OLD HOSPITAL",se.querySelector("span").textContent=re?"Fine \u20B9 "+Math.min(350,x[0])+" \xB7 Returning to Radio Works":"Treatment \xB7 Mission progress retained"}u.classList.toggle("caught",!!a[6]),u.classList.toggle("pursuit",!!ie),n.style.cursor=Y?"none":"",Kt("reticle").hidden=!Y||Y===5;let F=a[893],xe=p&&F>=0&&Y>0&&Y<5;if(xe){let se=24+F*8;H.set(a[se],-a[se+1],108).project(r)}if(Kt("reticle").classList.toggle("following",xe),Kt("reticle").style.left=(xe?(H.x+1)/2:b)*100+"%",Kt("reticle").style.top=(xe?(1-H.y)/2:y)*100+"%",Kt("reticle").classList.toggle("strike",!!a[12]),Kt("injury").style.opacity=a[5]*1.75,Kt("incident").hidden=!!s[79]||!!s[25],Kt("dispatch").hidden=!ie,ie){let se=Array.from({length:5},(me,ae)=>24+(68+ae)*8).filter(me=>a[me+3]&&!a[me+4]).length;Kt("policeState").textContent=a[892]?"Move to avoid arrest":a[7]?"Searching  \xB7  "+Math.ceil(5.5-a[20])+" s":se?"In pursuit  /  "+se+" on foot":"Police alerted",M.setAttribute("aria-label",ie+" of 5 wanted stars"),Array.from(M.children).forEach((me,ae)=>me.classList.toggle("lit",ae<ie))}Kt("health").value=re,Kt("strength").textContent=re,Kt("arsenal").hidden=!1,Kt("ammo").textContent=la[Y],Kt("rounds").textContent=Y?Y===5?"Melee":a[2]?"Loading\u2026":a[1]+" / "+a[888]:"Unarmed",a[22]>R&&K("swing"),a[23]>D&&K("hit"),s[99]>P&&K("bump"),P=s[99],R=a[22],D=a[23],a[13]>v&&K(Y===2?"rapid":"shot"),a[14]>T&&K("patrol"),!I&&ie&&K("alarm"),v=a[13],T=a[14],I=ie}return{people:q,draw:J,args:L,s:a,stop:N,aim(Y){Y!==p&&(Y||!A)&&(p=Y,Y&&E())}}}var Vi=Math.PI;function Pm(i){let e=Fe(9203801,.93,.54,Sn("iron",.65)),t=Fe(5724502,.39,.74),n=Fe(2435112,.58,.18),r=Fe(11699274,.38,.69),s=Fe(1394499,.58,.32),o=Fe(12692618,.81),a=Fe(2371895,.14,.46,{clearcoat:.74}),l=Fe(16179645,.92,0,Sn("weave",.28)),c=Fe(8464668,.9,.01,Sn("weave",.24)),h=Fe(3155232,.82,.06),u=Fe(6309170,.76,.02),d=Fe(9910310,.71,.07),f=Fe(16772540,.36,0,{emissive:16762493,emissiveIntensity:2.2}),g=Fe(15391418,.9,0,Sn("lime",.63)),x=Fe(9578519,.79,0,Sn("lime",.56)),m=Xt();for(let P=0;P<9;P++){let E=470-P*26,N=P*380;m.pipe(P%2?x:g,[0,0,N],[0,0,N+380],E,64,E-26),m.pipe(P%2?d:o,[0,0,N],[0,0,N+10],E+4,64);for(let B=0;B<4;B++){let L=B*Vi*.5+(P%2?Vi/4:0),H=Math.cos(L),X=Math.sin(L);m.box(n,[(E-11)*H,(E-11)*X,N+199],[13,75,135],4,[0,0,L]);for(let Z of[-1,1])m.box(o,[(E-5)*H,(E-5)*X,N+199+Z*65],[27,93,10],1,[0,0,L])}}m.pipe(n,[0,0,3330],[0,0,3438],245,64,397),m.pipe(t,[0,0,3438],[0,0,3475],426,64),m.pipe(a,[0,0,3475],[0,0,3850],230,32),m.pipe(f,[0,0,3570],[0,0,3760],232,32);for(let P=0;P<32;P++){let E=Math.cos(P*Vi/16),N=Math.sin(P*Vi/16);m.pipe(t,[408*E,408*N,3470],[408*E,408*N,3590],5,7),P%2===0&&(m.pipe(n,[237*E,237*N,3471],[237*E,237*N,3860],9,8),m.pipe(n,[257*E,257*N,3270],[403*E,403*N,3438],10,7))}for(let P of[3520,3590])m.add(t,new wt(408,5,5,64),0,0,P);for(let P of[3540,3610,3690,3810])m.add(t,new wt(235,5,6,48),0,0,P);m.pipe(t,[0,0,3850],[0,0,3886],341,42),m.add(e,new tn(1,44,20).scale(331,331,193),0,0,3880),m.pipe(t,[0,0,4020],[0,0,4350],16,12,6),m.add(r,new tn(37,18,10),0,0,4100);let p=m.group();p.position.set(15900,45300,0),i.add(p);function _(P,E,N,B,L,H){let X=2*E/L;for(let Z=0;Z<L;Z++){let W=new kt(X,1,8,10),G=W.attributes.position;for(let V=0;V<G.count;V++){let Q=G.getX(V)/X,$=.5-G.getY(V),q=Math.min(1,$/.8),K=1-Q*Q*4;G.setXYZ(V,G.getX(V),q*B+Math.sin(4*Q)*q*1.6,N-q*32-Math.sin(q*Vi)*5-K*3-Math.max(0,$-.8)*(85+K*45))}W.computeVertexNormals(),P.add(Z%2?l:H,W,-E+X*(Z+.5),0,0)}}l.side=c.side=$e;function S(P,E,N,B,L){let H=Xt(),{pipe:X,box:Z,cable:W,add:G}=H,V=E>490,Q=N===11?123:0,$=Math.min(P*1.85,N===11?860:932)*.5;for(let q of[-1,1]){Z(n,[Q,62,288+q*43],[$*2+12,13,6],1.6),X(r,[Q-$,69,288+q*41],[Q+$,69,288+q*41],1.2,6),Z(e,[Q+q*($+3),63,288],[6,13,91],1.5);for(let K=0;K<4;K++)Z(t,[q*(P-19),31,61+K*148],[15,14,4]);W(e,[[q*(P-19),31,7],[q*(P-19),31,E-88],[q*(P-19),60,E-45],[q*(P-19),60,E-17]],5,11,9)}X(e,[-P-42,61,E-23],[P+42,61,E-23],9,10);for(let q=0;q<(V?2:1);q++)for(let K=-1;K<=1;K++){let J=K*P*.59,Y=335*q;if(q===0&&K===0)continue;let ie=q?58:P*.235;for(let re of[-1,1])if(Z(t,[J+re*ie*.53,26,Y+151],[4,7,139],.6),Z(u,[J,30,Y+151+re*33],[ie*2,6,4],.6),L)for(let F=0;F<12;F++)Z(s,[J+re*(ie+35),34,Y+91+F*11],[41,6,6],0,[.34,0,0])}if(V){for(let q=-1;q<=1;q++)Z(u,[q*P*.84,108,479],[10,11,290],1);X(e,[-P,107,400],[P,107,400],2,6)}if(L){let q=N===11||B%2===0?s:c;q.side=$e,_(H,P,264,194,20,q),X(e,[-P,192,231],[P,192,231],3.8);for(let J of[-1,1]){X(t,[J*(P-8),12,326],[J*(P-8),191,231],1.25),Z(n,[J*P*.82,48,179],[22,24,42],2);for(let Y=0;Y<4;Y++)Z(r,[J*P*.82,61,165+Y*8],[15,3,2])}let K=(B%2?-1:1)*P*.34;Z(o,[K,45,E-121],[93,42,57],4),X(n,[K-12,66,E-121],[K-12,69,E-121],23,22);for(let J=-4;J<5;J++)Z(t,[K-12,70,E-121+J*5],[2*Math.sqrt(530-25*J*J),2,1.7]);W(n,[[K+44,40,E-111],[K+84,40,E-137],[K+108,40,E-121],[K+113,21,E-153]],2,12);for(let J=0;J<3;J++)W(n,[[-P-80,114,E-52+J*9],[-P*.58,150,E-90-J*6],[P*.4,138,E-97-J*7],[P+45,92,E-65+J*12]],1.1,17,4);for(let J=0;J<3;J++){let Y=-P*.69+J*37,ie=77;X(t,[Y,ie,7],[Y,ie,55],15,14),X(t,[Y,ie,55],[Y,ie,64],15,14,9),X(n,[Y,ie,64],[Y,ie,67],10,16),G(r,new wt(15,1,5,16),Y,ie,12)}for(let J=0;J<4;J++)G(n,new wt(22,1.56,6,20).rotateX(Vi/2),P*.69,46+J*3,136)}return H.group()}function M(){let P=Xt();for(let N of[-1,1]){P.pipe(t,[-141,N*70,214],[141,N*70,214],2,6);for(let B=0;B<12;B++)P.box(u,[-111+20*B,N*56,73],[18,4,40],1);for(let B of[-1,1])P.pipe(t,[B*127,N*64,104],[B*127,N*64,217],2.2),P.add(h,new wt(27,3,8,32).rotateX(Vi/2),B*104,N*53,29)}for(let N=-2;N<=2;N++)P.pipe(n,[N*47,62,214],[N*47,62,184],.65,5),P.pipe(r,[N*47,62,184],[N*47,62,176],4,8,8),P.add(f,new tn(4.2,10,8),N*47,62,174);P.cable(t,[[-90,0,163],[-110,0,159],[-110,0,135],[-90,0,130]],2,14);let E=P.group();for(let N of[0,Vi]){let B=Xt();_(B,149,247,95,12,c);let L=B.group();L.rotation.z=N,E.add(L)}return E}let w=Xt(),A=14928,C=()=>(A=Math.imul(A,1664525)+1013904223>>>0)/4294967296;for(let P=-37;P<=67;P++){let E=126*P;if(w.box(P%3===1?e:t,[E,40969,5.6],[124,36,4.5],1),w.box(n,[E,41999,36],[2,2,85]),w.box(P%3===1?u:e,[E,42046,86],[124,109,7],2),P%12===0){w.box(n,[E,40927,.35],[76,41,1.8]);for(let N=0;N<14;N++)w.box(t,[E-34+N*5.2,40927,1.6],[2.4,40,2])}for(let N of[-1,1])for(let B=0;B<3;B++){let L=E+C()*126,H=40500+N*(404+C()*37);Math.abs(L+4800)<480||Math.abs(L-6500)<480||w.add(C()<.4?h:u,new tn(1,5,3).scale(4+C()*6,2.2,.56).rotateZ(C()*6),L,H,.26)}}let b=Xt();b.box(u,[0,0,86],[186,65,13],1),b.box(n,[0,0,21],[179,65,5],1);for(let P of[-44,44]){b.box(e,[P,34,78],[85,4,13],.7),b.box(r,[P,38,77],[12,5,2],.7);for(let E of[12,71,86])b.pipe(t,[P*2,36,E],[P*2,37,E],2,6)}for(let P=0;P<3;P++)b.box(h,[0,0,25+9*P],[80-P*3,60,8],1),b.box(o,[0,31,25+9*P],[72-P*3,1.3,6]);b.box(h,[0,27.5,121],[72,4,42],1.8),b.box(a,[0,30,132],[67,2,13],.8);for(let P=0;P<36;P++)b.box(P===13?f:o,[-31+P*1.76,31.1,132],[.48,.3,P%5===0?7:4]);for(let P=0;P<15;P++)b.box(u,[-30+P*2.2,31,113],[1.4,2,19]);for(let P of[12,26])b.pipe(r,[P,29,113],[P,34,113],6.5,24),b.pipe(n,[P,34,113],[P,36,113],5,18);b.cable(h,[[-24,8,143],[-21,8,151],[20,8,151],[24,8,143]],1.6),b.cable(n,[[36,2,111],[61,-36,102],[98,-22,98],[107,-24,33],[92,-23,19]],.95);for(let P=0;P<4;P++)b.add(n,new wt(15,1.25,6,18),-61,6,100+P*2);let y=b.group();y.position.set(650,39955,0);let v=w.group();i.add(v,y);let T=Xt();for(let P=-2;P<=4;P++){let E=2300*P+570,N=890+(P+21)%4*133,B=(P+20)*.69;if(Math.abs(E+4800)<650||Math.abs(E-6500)<650)continue;let L=Math.cos(B)*N*.083,H=-Math.sin(B)*N*.083;for(let X=0;X<N/19;X++){let Z=X*19/N;T.pipe(X%4===2?u:h,[E+L*Z,41670+H*Z,Z*N],[E+L*Z,41670+H*Z,Z*N+2+C()*4],21+C()*1.9,9,20)}for(let X=0;X<16;X++){let Z=C()*6.28;T.add(X%3===1?h:s,new tn(1,7,5).scale(11,12,17),E+L+Math.cos(Z)*22,41670+H+Math.sin(Z)*23,N-12-C()*54)}}let I=T.group();i.add(I);let R=new Map;function D(P,E,N){let B=!!E[79];p.visible=!B,y.visible=!B&&Math.hypot(E[12]-650,E[13]+39955)<4600,I.visible=v.visible=!B&&Math.abs(E[13]+40500)<6800&&Math.abs(E[12])<14200;let L=new Set;if(!B)for(let[H,X,Z,W,G,V,Q]of P){if(![3,11,12,22].includes(H))continue;let $=Math.hypot(X-E[12],Z-E[13]);if($>[3400,5300,7e3,9e3][N])continue;let q=$<Math.min(5390,[2480,3600,4530,5300][N]),K=X+"/"+Z+"/"+q;if(L.add(K),R.has(K))continue;let J=H===22?M():S(W,V,H,Q,q),Y=Q>=8||H===12;J.position.set(X,-Z+(H===22?0:Y?-G:G),0),J.rotation.z=Y?Vi:0,R.set(K,J),i.add(J)}for(let[H,X]of R)L.has(H)||(i.remove(X),X.traverse(Z=>Z.geometry?.dispose()),R.delete(H))}return D}var XM=[0,2,4,7,9,12,14,16];function Lm(i,e,t){let n=i.createDynamicsCompressor();n.threshold.value=-15,n.knee.value=14,n.ratio.value=5,n.attack.value=.004,n.release.value=.16,n.connect(e);let r=Tc(i,n),s=(H=0)=>{let X=i.createGain();return X.gain.value=H,X},o=(H,X,Z=1)=>{let W=i.createBiquadFilter();return W.type=H,W.frequency.value=X,W.Q.value=Z,W},a=i.createOscillator(),l=i.createOscillator(),c=s(.24),h=s(.8),u=o("lowpass",320,.8),d=s();a.setPeriodicWave(i.createPeriodicWave(new Float32Array(12),Float32Array.from([0,.6,.95,.7,.42,.22,.3,.17,.2,.12,.09,.05]))),l.connect(c).connect(h.gain),a.connect(h).connect(u).connect(d).connect(n);let f=i.createBufferSource();f.buffer=ta(i),f.loop=!0;let g=o("bandpass",620,.9),x=s(),m=s(.9),p=s();a.connect(m).connect(x.gain),f.connect(g).connect(x).connect(p).connect(n);let _=o("bandpass",700,.6),S=s();f.connect(_).connect(S).connect(n);let M=o("bandpass",980,11),w=o("bandpass",1610,14),A=s(),C=o("highpass",2600,.4),b=s();f.connect(M).connect(A),f.connect(w).connect(A),A.connect(n),f.connect(C).connect(b).connect(n),a.start(),l.start(),f.start();let y=0,v=0,T=.5,I=-9,R=!1,D=0,P=-9,E=-1,N=-1,B=0,L=0;return t.listen((H,X,Z)=>{let W=i.currentTime+.02;H===1&&r.pluck(W,12+XM[Math.min(7,Math.max(0,t.v[1]-1))],.045,.45),H===2&&(r.pluck(W,7,.07,.7),r.pluck(W+.1,12,.09,1.2)),H===3&&(r.pluck(W+.12,-5,.05,.5),r.pluck(W+.3,-8,.055,.8)),H===4&&[0,4,7,12].forEach((G,V)=>r.pluck(W+.18+V*.085,G,.085,1.2)),H===5&&(r.chord(W+.5,[0,4,7,12],.045,2.2),[0,2,4,7,9,12,16].forEach((G,V)=>r.pluck(W+.5+V*.1,G,.09,1.6))),H===6&&r.sing(W+.15,Math.floor((Z-1)/6)*6,Z,{beat:.3,level:.1}),H===7&&r.sing(W+3.4,0,24,{beat:.56,level:.1,full:!0})}),H=>{let X=i.currentTime,Z=Math.min(.1,Math.max(.001,X-v));v=X;let W=!!(H[25]||H[79]),G=H[10]&&H[97]<0,V=H[7],Q=Math.max(2e3,H[114]),$=G&&!W&&H[105]<.4;$&&!R&&(I=X),R=$,T+=(Math.max(0,Math.min(1,.55+(V-y)/Z/1500))-T)*Math.min(1,Z*7),y=V;let q=[0,.2,.41,.67,1.02],K=Math.min(1,V/Q),J=D;K>q[J+1]+.012&&J<3&&J++,K<q[J]-.03&&J>0&&J--,J!==D&&(D=J,P=X);let Y=Math.max(0,Math.min(1,(K-q[J])/(q[J+1]-q[J]))),ie=J?.46:.1,re=ie+(1-ie)*Y+.42*Math.exp(-(X-I)*2.6)+(H[109]?.2:0)+H[107]*.1,F=X-P<.1?.45:1,xe=16+47*re;a.frequency.setTargetAtTime(xe,X,.05),l.frequency.setTargetAtTime(xe/2,X,.05),u.frequency.setTargetAtTime(230+re*(300+620*T),X,.06),g.frequency.setTargetAtTime(430+re*620,X,.06),ni(d.gain,$?F*(.055+.075*re)*(.62+.5*T):0,X,.04),ni(p.gain,$?F*(.02+.075*re*T):0,X,.04);let se=W?0:Math.min(1.2,V/3300);_.frequency.setTargetAtTime(420+1e3*se,X,.1),ni(S.gain,G?se*se*.17+(H[109]?.035:0):0,X,.12);let me=G&&H[115]&&!W?Math.min(1,V/900)*(.35+Math.min(.65,Math.abs(H[108])*1.6)):0;if(M.frequency.setTargetAtTime(820+240*Math.min(1,V/2400),X,.05),w.frequency.setTargetAtTime(1380+380*Math.min(1,V/2400),X,.05),ni(A.gain,me*(H[96]?.12:.85),X,.035),ni(b.gain,me*(H[96]?.14:.035),X,.05),(E<0||W)&&(E=H[111],N=H[112]),H[111]!==E){E=H[111];let Me=Math.max(.25,Math.min(1,H[110]));wc(i,n,X,150,46,.34*Me,.2),or(i,n,X,{from:900,to:300,q:.7,level:.42*Me,length:.16});for(let[ve,z]of[[438,.05],[1013,.036],[1571,.022]])wc(i,n,X+.006,ve,ve*.985,z*Me,.3,"triangle")}if(H[112]!==N){N=H[112];let Me=.45+.55*Math.min(1,H[113]);G?(wc(i,n,X,118,40,.4*Me,.24),or(i,n,X,{from:420,to:170,q:.8,level:.3*Me,length:.15}),or(i,n,X+.02,{from:2300,q:2,level:.05*Me,length:.12})):or(i,n,X,{from:300,to:140,q:.8,level:.24*Me,length:.12})}let ae=Math.cos(H[94])>0?1:-1;if(!H[10]&&!W&&V>40&&ae!==B&&X-L>.1){L=X;let Me=.35+.65*Math.min(1,V/560),ve=ae>0?1:.93;or(i,n,X,{from:235*ve,to:120,q:.9,level:.36*Me,length:.09}),or(i,n,X+.008,{from:1850*ve,q:1.1,level:.085*Me,length:.055}),H[96]&&or(i,n,X,{from:3100,to:1500,q:.8,level:.12*Me,length:.13})}B=ae}}var Gu=[];function Dm(i){let e=i.createGain(),t=i.createGain(),n=i.createGain();e.gain.value=t.gain.value=0,e.connect(n),t.connect(n),n.connect(i.destination);let r=1439;function s(){return r=Math.imul(r,1664525)+1013904223>>>0,r/2147483648-1}let o=i.createBuffer(2,24e3*14,24e3);for(let _=0;_<2;_++){let S=o.getChannelData(_),M=0,w=0;for(let A=0;A<S.length;A++){let C=A*2*Math.PI/S.length,b=Math.pow(.5+.5*Math.sin(C*2+.22*_+.61*Math.cos(C)),2),y=s();M+=.024*(y-M),w+=(.12+.19*b)*(y-w),S[A]=(.48+b)*(.68*M+.095*w)*Math.min(1,A/80,(S.length-A)/80)}}let a=i.createBufferSource();a.buffer=o,a.loop=!0,a.connect(e),a.start();let l=i.createGain(),c=i.createBiquadFilter();l.gain.value=0,c.type="highpass",c.frequency.value=1850,a.connect(c),c.connect(l),l.connect(n);let h=i.createOscillator();h.setPeriodicWave(i.createPeriodicWave(new Float32Array(10),Float32Array.from([0,.5,.9,.64,.29,.11,.32,.13,.22,.12])));let u=i.createBiquadFilter();u.frequency.value=310,h.connect(u),u.connect(t),h.start(),window.addEventListener("streetSound",({detail:_})=>{let S=_==="alarm",M=i.currentTime,w=i.createOscillator(),A=i.createGain();if(w.connect(A),A.connect(n),["hit","swing","horn","bump"].includes(_)){let C=_==="horn",b=_==="swing",y=C?382:_==="bump"?98:157;if(w.type=C?"triangle":"sine",w.frequency.setValueAtTime(y,M),w.frequency.exponentialRampToValueAtTime(C?378:41,M+.11),!C){let v=i.createBufferSource(),T=i.createGain();T.gain.value=b?5:1.5,v.buffer=o,v.playbackRate.value=b?1.75:.67,v.connect(T),T.connect(A),v.start(M,.55,.5)}A.gain.setValueAtTime(1e-4,M),A.gain.linearRampToValueAtTime(b?.044:C?.1:.23,M+.014),C&&A.gain.setValueAtTime(.1,M+.24),A.gain.exponentialRampToValueAtTime(1e-4,M+(C?.32:.19)),w.start(M),w.stop(M+.36);return}if(S){w.frequency.setValueAtTime(476,M);for(let C=1;C<=6;C++)w.frequency.linearRampToValueAtTime(C%2?840:476,M+.3*C);A.gain.setValueAtTime(.001,M),A.gain.linearRampToValueAtTime(.045,M+.3),A.gain.exponentialRampToValueAtTime(1e-4,M+1.94)}else{let C=_==="patrol"?.12:_==="rapid"?.21:.29,b=i.createBufferSource();b.buffer=o,b.playbackRate.value=3.7;let y=i.createGain();y.gain.value=4.5,b.connect(y),y.connect(A),b.start(M,1,.5),w.frequency.setValueAtTime(182,M),w.frequency.exponentialRampToValueAtTime(38,M+.115),A.gain.setValueAtTime(C,M),A.gain.exponentialRampToValueAtTime(1e-4,M+.31)}w.start(M),w.stop(M+(S?2:.36))});let d=i.createOscillator(),f=i.createGain(),g=i.createBiquadFilter();d.type="sawtooth",g.frequency.value=870,g.Q.value=.55,f.gain.value=0,d.connect(g),g.connect(f),f.connect(n),d.start();let x=()=>n.gain.setTargetAtTime(document.hidden||m?0:1,i.currentTime,.04),m=!1,p=Gu.map(_=>_(i,n));return document.addEventListener("visibilitychange",x),{mute(_){m=_,x()},mix(_){let S=i.currentTime,M=Math.min(1,_[7]/1440),w=Math.exp(-Math.abs(_[13]+42e3)*26e-5);l.gain.setTargetAtTime(_[96]?.81:0,S,.32),e.gain.setTargetAtTime(_[79]?.006:(_[25]?.11:.28)*w,S,.48);let A=Math.min(3,Math.floor(_[7]/575)),C=_[100],b=_[7]/Math.max(1,_[102]),y=Math.min(5,Math.floor(b*6)),v=.19+Math.min(.8,(b*6-y)*.36+Math.min(.44,y*.22));f.gain.setTargetAtTime(C&&!_[25]?.009+v*.025:0,S,.065),d.frequency.setTargetAtTime([1,205,364,265,195,155,310,340,122,168][C]*v,S,.045),g.frequency.setTargetAtTime(420+v*[0,580,1260,890,470,410,810,960,275,320][C],S,.085),h.frequency.setTargetAtTime(C?[0,69,111,93,63,52,84,99,38,47][C]*v+13:29+_[7]/(1+A*.58)*.062,S,.13),t.gain.setTargetAtTime(_[97]>=0&&!_[25]?.038+M*.056:0,S,.13),p.forEach(T=>T(_))}}}var ua="Enter",qM={WASD:"LS","W / S":"RT / LT","A / D":"LS",Shift:"RB",Space:"A",E:"Y",T:"X",F:"X",U:"RT",X:"D-pad \u25B8",Z:"D-pad \u25C2",N:"D-pad \u25B8",R:"D-pad \u25BE","\u2191":"Start","\u2194":"RS",Click:"RT","Right drag":"LT","Shift E":"RB + Y"};function Um(i,e,t,{look:n,aim:r}){let s=new Map,o=[],a=v=>document.getElementById(v),l=a("pocket"),c=0,h=0,u=!1,d=0,f=-1,g=-1,x=0,m=performance.now(),p=!1,_=v=>{v!==p&&(p=v,r(v))},S=v=>!!v&&!v.hidden&&v.getClientRects().length>0;function M(v,T){if(!!s.get(v)===T)return;s.set(v,T);let I=v.startsWith("Key")?v.slice(3).toLowerCase():v.startsWith("Digit")?v.slice(5):v;document.body.dispatchEvent(new KeyboardEvent(T?"keydown":"keyup",{code:v,key:I,bubbles:!0,cancelable:!0}))}let w=v=>{M(v,!0),M(v,!1)};function A(v,T){let I=[...v.querySelectorAll("button")].filter(D=>S(D)&&!D.disabled);if(!I.length)return;let R=I.indexOf(document.activeElement);I[(R<0?T>0?0:I.length-1:R+T+I.length)%I.length].focus()}function C(v,T,I,R){v.vibrationActuator?.playEffect?.("dual-rumble",{duration:R,strongMagnitude:Math.min(1,T),weakMagnitude:Math.min(1,I)})?.catch?.(()=>{})}function b(v){let T=S(a("callout"));for(let I of document.querySelectorAll("#prompt b,#callout b,#keys b")){let R=I.dataset.key??I.textContent,D=R==="F"&&T?"D-pad \u25BE":qM[R];v&&D?(I.dataset.key===void 0&&(I.dataset.key=R),I.textContent!==D&&(I.textContent=D)):!v&&I.dataset.key!==void 0&&(I.textContent=R,delete I.dataset.key)}}addEventListener("keydown",v=>{v.isTrusted&&u&&(u=!1,b(!1))},!0);function y(){c=0;let v=[...navigator.getGamepads?.()??[]].find(V=>V?.connected&&V.mapping==="standard"),T=performance.now(),I=Math.min(.05,(T-m)/1e3);if(m=T,!v){if(h){h=0;for(let[V,Q]of s)Q&&M(V,!1);_(!1)}return}h=1;let R=V=>v.buttons[V].pressed||v.buttons[V].value>.35,D=V=>R(V)&&!o[V],[P,E,N,B]=v.axes.map(V=>Math.abs(V)<.16?0:(V-Math.sign(V)*.16)/.84);(v.buttons.some((V,Q)=>R(Q))||P||E||N||B)&&(u=!0);let L=a("titleScreen"),H=a("encounter"),X=()=>{for(let V=0;V<v.buttons.length;V++)o[V]=R(V)},Z=S(l)?l:a("quality").hidden?a("saves").hidden?a("help")?.open?a("help"):S(H)?H:null:a("saves"):a("quality");if(L?.offsetWidth&&!a("help")?.open){(D(0)||D(9))&&a("begin")?.click(),X();return}let W=!!i[10];if(!(!Z&&!i[16]&&!i[25]))for(let V of[ua])M(V,!1);if(Z){D(12)&&A(Z,-1),D(13)&&A(Z,1),D(0)&&Z.contains(document.activeElement)&&document.activeElement.click(),D(1)&&w(Z===H?"KeyQ":Z===a("help")?"KeyX":"Escape"),D(1)&&Z===a("help")&&a("help").close(),_(!1),X();return}if(i[16]){(D(14)||D(12))&&w("Digit"+((i[17]+8)%9+1)),(D(15)||D(13))&&w("Digit"+((i[17]+1)%9+1)),D(0)&&w("Space"),D(3)&&w(ua),D(2)&&w("KeyC"),(D(1)||D(8))&&w("KeyM"),X();return}if(i[25]){M("KeyF",R(0)),D(1)&&w("KeyQ"),D(2)&&w("Digit1"),D(3)&&w("Digit2"),D(4)&&w("Digit3"),D(5)&&w("Digit4"),M("Space",R(7)),(P<-.3||R(14))&&(c|=4),(P>.3||R(15))&&(c|=8),X();return}if(M("KeyF",!1),M("Space",!1),(N||B)&&n(N*Math.abs(N)*2.9*I,B*Math.abs(B)*1.7*I),D(3)&&w("KeyE"),D(8)&&w("KeyM"),(D(9)||D(12))&&w("ArrowUp"),(R(5)||R(10))&&(c|=16),R(0)&&(c|=32),W)R(7)&&(c|=1),R(6)&&(c|=2),R(2)&&(c|=16),d+=Math.min(1,Math.abs(P)*1.15),d>=1&&(d-=1,c|=P<0?4:8),P||(d=0),D(15)&&w("KeyN"),D(4)&&i[97]>=0&&w("ShiftLeft"),_(!1),M(ua,!1);else{if(Math.hypot(P,E)>.25){let Q=Math.round(Math.atan2(P,-E)/(Math.PI/4));Math.abs(Q)<2&&(c|=1),Math.abs(Q)>2&&(c|=2),Q>0&&Q<4&&(c|=8),Q<0&&Q>-4&&(c|=4)}let V=!!e[0]&&e[0]!==5;_(V&&R(6)),V?M(ua,R(7)):(M(ua,!1),D(7)&&w("KeyU")),D(2)&&w(S(a("callout"))?"KeyT":"KeyF"),D(1)&&w(V&&R(6)?"KeyQ":"KeyC"),D(13)&&w(V?"KeyR":"KeyF"),D(14)&&w("KeyZ"),D(15)&&w("KeyX")}f<0&&(f=i[111],g=i[112]),i[111]!==f&&(f=i[111],C(v,.4+.6*i[110],.5,240)),i[112]!==g&&(g=i[112],C(v,.25+.5*i[113],.2,140)),W&&i[115]&&T>x&&(x=T+120,C(v,.05,.35,130)),X()}return{read:y,label:()=>b(u),bits:()=>c}}var Lc=72,Dc=260,Uc=1.6;function Nm(i,e){let t=new Vo,n=new kt(2,2);t.index=n.index,t.setAttribute("position",n.attributes.position);let r=new Ni(new Float32Array(Lc*4),4).setUsage(mi),s=new Ni(new Float32Array(Lc*2),2).setUsage(mi);t.setAttribute("spot",r),t.setAttribute("look",s);let o=new Ve(t,new nt({transparent:!0,depthWrite:!1,uniforms:{night:e.night,rain:e.rain},vertexShader:`attribute vec4 spot;attribute vec2 look;varying vec2 at;varying float strength,turn,high;
   void main(){at=position.xy;strength=look.x;turn=look.y;
    vec4 p=viewMatrix*vec4(spot.xyz,1.);p.xy+=position.xy*spot.w;
    high=spot.z+position.y*spot.w;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec2 at;varying float strength,turn,high;uniform float night,rain;
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
   void main(){
    float c=cos(turn),s=sin(turn);vec2 q=mat2(c,-s,s,c)*at;
    float cloud=.55*n(q*2.1+turn*7.)+.45*n(q*4.7-turn*3.),d=length(at);
    float a=strength*smoothstep(1.,.15,d)*smoothstep(.1,.66,cloud+.42*(1.-d))*smoothstep(-4.,22.,high);
    vec3 tone=mix(vec3(.68,.575,.49),vec3(.60,.64,.67),rain)*(1.-.72*night)*(.82+.3*q.y);
    gl_FragColor=vec4(tone,a);}`}));o.frustumCulled=!1,o.renderOrder=4,i.add(o);let a=Array.from({length:Lc},()=>({age:9,life:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1,grow:1,power:0,turn:0,spin:0})),l=0,c=0;function h(w,A,C,b,y,v,T,I,R,D){let P=a[l=(l+1)%Lc];Object.assign(P,{age:0,life:R,x:w,y:A,z:C,vx:b,vy:y,vz:v,size:T,grow:I,power:D,turn:Math.random()*6.3,spin:(Math.random()-.5)*1.3})}let u=new je,d=new ot(new Float32Array(Dc*12),3).setUsage(mi),f=new ot(new Float32Array(Dc*8).fill(-99),2).setUsage(mi),g=[];for(let w=0;w<Dc;w++)g.push(w*4,w*4+1,w*4+2,w*4+2,w*4+1,w*4+3);u.setAttribute("position",d),u.setAttribute("born",f),u.setIndex(g);let x={value:0},m=new Ve(u,new nt({transparent:!0,depthWrite:!1,side:$e,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{clock:x},vertexShader:"attribute vec2 born;varying vec2 b;void main(){b=born;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 b;uniform float clock;void main(){float a=.62*b.y*(1.-smoothstep(9.,16.,clock-b.x));if(a<.01)discard;gl_FragColor=vec4(.035,.032,.03,a);}"}));m.frustumCulled=!1,m.renderOrder=1,i.add(m);let p=0,_=null,S=-1,M=new k;return(w,A)=>{let C=Math.min(.05,Math.max(0,A*.001)),b=e.rain.value>.35,y=!w[79];x.value+=C,o.visible=m.visible=y,(S<0||!y)&&(S=w[112]);let v=w[93],T=Math.cos(v),I=-Math.sin(v);if(M.set(w[19]-66*T,-w[20]-66*I,w[106]),w[10]&&w[97]<0&&w[115]&&!w[109]&&w[7]>160&&y){let P=w[7],E=v-w[108],N=Math.cos(E)*P,B=-Math.sin(E)*P;for(c+=C*Math.min(46,10+P*.018);c>1;c--)h(M.x+(Math.random()-.5)*22,M.y+(Math.random()-.5)*22,8,N*.16+(Math.random()-.5)*70,B*.16+(Math.random()-.5)*70,b?90:34+Math.random()*30,b?9:13,b?58:92,b?.55:1.15,(b?.6:.85)*Math.min(1,P/800));let L=-Math.sin(E),H=-Math.cos(E),X=[M.x+L*4.6,M.y+H*4.6],Z=[M.x-L*4.6,M.y-H*4.6];if(_&&!b){let W=Math.hypot(_.x-M.x,_.y-M.y);if(W>14){if(W<160){let G=p=(p+1)%Dc;d.array.set([..._.L,Uc,..._.R,Uc,...X,Uc,...Z,Uc],G*12);for(let V=0;V<4;V++)f.array[G*8+V*2]=x.value,f.array[G*8+V*2+1]=Math.min(1,.4+Math.abs(w[108])*2);d.needsUpdate=f.needsUpdate=!0}_={x:M.x,y:M.y,L:X,R:Z}}}else _={x:M.x,y:M.y,L:X,R:Z}}else _=null,c=0;if(w[112]!==S){S=w[112];let P=.4+.6*Math.min(1,w[113]);if(w[10])for(let E=0;E<16;E++){let N=E/16*6.283+Math.random()*.4,B=90+Math.random()*120;h(w[19]+Math.cos(N)*30+(E%2?66:-66)*T,-w[20]+Math.sin(N)*20+(E%2?66:-66)*I,6,Math.cos(N)*B+T*w[7]*.22,Math.sin(N)*B+I*w[7]*.22,26+Math.random()*34,11,b?50:74,.9,.7*P)}}let D=0;for(let P of a){if((P.age+=C)>=P.life)continue;let E=Math.exp(-2.6*C);P.vx*=E,P.vy*=E,P.vz*=E,P.x+=P.vx*C,P.y+=P.vy*C,P.z+=P.vz*C,P.turn+=P.spin*C;let N=P.age/P.life;r.array.set([P.x,P.y,P.z+P.size*.5,P.size+P.grow*Math.sqrt(N)],D*4),s.array.set([P.power*Math.min(1,N*9)*(1-N)**1.25,P.turn],D*2),D++}t.instanceCount=D,o.visible=o.visible&&D>0,D&&(r.needsUpdate=s.needsUpdate=!0)}}function Fm(){let i=l=>document.getElementById(l),e=Array.from({length:31},(l,c)=>{let h=c*8-120,u=c%5===0;return'<g transform="rotate('+h+')"><path stroke="'+(c>=25?"#fe936a":"#fff3cf")+'" stroke-width="'+(u?1.7:.8)+'" d="M0 -54v'+(u?10:5)+'"/>'+(u?'<text transform="translate(0 -36) rotate('+-h+')" y="3.4">'+c*2+"</text>":"")+"</g>"}).join("");i("dash").insertAdjacentHTML("afterbegin",'<svg viewBox="-60 -60 120 120" aria-hidden="true" font-family="Arial" font-size="10" text-anchor="middle" fill="#fff3cf">'+e+'<path id="pointer" d="M-1.7 10 -.6 -49 .6 -49 1.7 10Z" fill="#ff7142"/><circle r="5" stroke="#b39f76" fill="#27241c" stroke-width="2"/></svg>');let t={openPhoto:["Photo mode  \xB7  O",'<path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="4"/>'],weather:["Weather  \xB7  P",'<path d="M5 15a4.8 4.8 0 0 1 .7-9.5A6.2 6.2 0 0 1 17.5 8a3.6 3.6 0 0 1 .7 7H5zM8 18l-1 2m5-2-1 3m5-3-1 2"/>'],boardKey:["Missions  \xB7  B",'<path d="M5 21V4m0 1c5-5 8 4 15-1v10c-6 5-10-4-15 1"/>'],journal:["Field notes  \xB7  J",'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M3 7h4m-4 5h4m-4 5h4m5-9h5"/>'],saveButton:["Save & load  \xB7  K",'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2.1"/><circle cx="16" cy="11" r="2.1"/><path d="M8 13h8m-11 6 2-3h10l2 3"/>'],soundSwitch:["Mute sound",'<path d="M3 9h4l5-5v16l-5-5H3z"/><path class="waves" d="M16 8q4 4 0 8m3-11q7 7 0 14"/><path class="muted" d="m16 9 6 6m0-6-6 6"/>'],hints:["Controls  \xB7  ?",'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .45-1 2M12 17v-.2"/>']};for(let[l,[c,h]]of Object.entries(t)){let u=i(l);u.setAttribute("aria-label",c),u.innerHTML='<svg viewBox="0 0 24 24" fill="none" width="21" height="21" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+h+"</svg>"}let n=i("hints"),r=i("hud"),s=!0,o=l=>{r.classList.toggle("quiet",!l),n.setAttribute("aria-pressed",String(l))};function a(){n.dataset.manual="yes",s=!1,o(r.classList.contains("quiet"))}n.onclick=a,addEventListener("keydown",l=>{if(!(l.repeat||l.ctrlKey||l.altKey||l.metaKey||r.hidden||r.inert||r.classList.contains("busy"))){if(l.code==="Slash"){a();return}s&&["KeyW","KeyS","KeyD","KeyA","KeyE"].includes(l.code)&&(s=!1,setTimeout(()=>{n.dataset.manual!=="yes"&&o(!1)},4300))}})}function Bm(i,e,t,n,r,s){let o=I=>document.getElementById(I),a=o("photo"),l=o("hud"),c=new k,h=new k,u=!1,d=!0,f=0,g=0,x=0,m=!1,p=!1,_,S=()=>a.classList.toggle("clean"),M=["height","length","iris","ev"].map(I=>o("cam-"+I));function w(){for(let I of M)I.nextElementSibling.textContent=I.value+I.dataset.unit;d=!0}function A(){f=_.yaw,g=_.pitch,x=_.distance;for(let I of M)I.value=I.defaultValue;o("cam-height").value=_.aim,w()}for(let I of M)I.oninput=w;function C(){!u&&!n()||(u?(r(),i.fov=57,i.updateProjectionMatrix()):(_=r(),A(),a.classList.remove("clean")),u=!u,m=p=!1,a.hidden=!u,document.body.classList.toggle("shooting",u),l.inert=u,o("openPhoto").blur())}function b(){p=d=!0}function y(){p=!1,e.toBlob(I=>{if(!I){o("photoStatus").textContent="Capture failed";return}let R=URL.createObjectURL(I),D=document.createElement("a");D.href=R,D.download="Neeram-"+new Date().toISOString().replaceAll(":","-")+".png",D.click(),setTimeout(()=>URL.revokeObjectURL(R),1e4),o("photoStatus").textContent="PNG ready",setTimeout(()=>o("photoStatus").textContent="",1600)},"image/png")}function v(){s(),d=!0}o("openPhoto").onclick=o("leavePhoto").onclick=C,o("resetPhoto").onclick=A,o("takePhoto").onclick=b,o("skyPhoto").onclick=v,o("grid").onclick=()=>{a.classList.toggle("thirds"),o("grid").setAttribute("aria-pressed",String(a.classList.contains("thirds")))},addEventListener("keydown",I=>{I.ctrlKey||I.metaKey||I.altKey||!u&&I.code!=="KeyO"||(I.stopImmediatePropagation(),!["Tab","ArrowRight","ArrowLeft","ArrowDown","ArrowUp"].includes(I.code)&&(I.code==="Enter"&&I.target.tagName==="BUTTON"||(I.preventDefault(),!I.repeat&&((I.code==="KeyO"||I.code==="Escape")&&C(),I.code==="KeyH"&&S(),I.code==="KeyP"&&v(),I.code==="KeyR"&&A(),(I.code==="Space"||I.code==="Enter")&&b()))))},!0),e.addEventListener("pointerdown",I=>{u&&(m=!0,e.setPointerCapture(I.pointerId),I.stopImmediatePropagation())},!0),e.addEventListener("pointermove",I=>{u&&(I.stopImmediatePropagation(),m&&(f+=I.movementX*.006,g=xt.clamp(g+I.movementY*.005,-.53,1.36),d=!0))},!0);for(let I of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(I,()=>m=!1);e.addEventListener("wheel",I=>{u&&(I.stopImmediatePropagation(),I.preventDefault(),x=xt.clamp(x*Math.exp(.001*I.deltaY),50,1040),d=!0)},{capture:!0,passive:!1}),addEventListener("resize",()=>d=!0);function T(I,R){if(!d)return;d=!1,c.set(I[12],-I[13],I[11]+Number(M[0].value)),h.set(-Math.cos(f)*Math.cos(g),Math.sin(f)*Math.cos(g),Math.sin(g));let D=t(+M[0].value,h.x,-h.y,h.z,x);i.position.copy(c).addScaledVector(h,D),i.lookAt(c),i.fov=2*180/Math.PI*Math.atan(12/+M[1].value),i.updateProjectionMatrix(),i.updateMatrixWorld(),R(D,+M[2].value,Math.pow(2,+M[3].value)),p&&y()}return{active:()=>u,show:T}}var Om={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},YM=new Pr(-1,1,1,-1,0,1),Hu=class extends je{constructor(){super(),this.setAttribute("position",new Be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Be([0,2,0,0,2,0],2))}},ZM=new Hu,Us=class{constructor(e){this._mesh=new Ve(ZM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,YM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ns=class extends Gi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=sr.clone(e.uniforms),this.material=new nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Us(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var da=class extends Gi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Nc=class extends Gi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Fc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ye);this._width=n.width,this._height=n.height,t=new Vt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Zt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ns(Om),this.copyPass.material.blending=ti,this.clock=new Go}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}da!==void 0&&(o instanceof da?n=!0:o instanceof Nc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ye);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var fa={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new ye(1/1024,1/512)}},vertexShader:`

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

		}`},pa={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new ye(1/1024,1/512)}},vertexShader:`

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

		}`},Bc={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new ye(1/1024,1/512)}},vertexShader:`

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

		}`};var Oc=class extends Gi{constructor(e,t){super(),this.edgesRT=new Vt(e,t,{depthBuffer:!1,type:Zt}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Vt(e,t,{depthBuffer:!1,type:Zt}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,r=new Image;r.src=this.getAreaTexture(),r.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new St,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=r,this.areaTexture.minFilter=Mt,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let s=new Image;s.src=this.getSearchTexture(),s.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new St,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=s,this.searchTexture.magFilter=$t,this.searchTexture.minFilter=$t,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=sr.clone(fa.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new nt({defines:Object.assign({},fa.defines),uniforms:this.uniformsEdges,vertexShader:fa.vertexShader,fragmentShader:fa.fragmentShader}),this.uniformsWeights=sr.clone(pa.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new nt({defines:Object.assign({},pa.defines),uniforms:this.uniformsWeights,vertexShader:pa.vertexShader,fragmentShader:pa.fragmentShader}),this.uniformsBlend=sr.clone(Bc.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new nt({uniforms:this.uniformsBlend,vertexShader:Bc.vertexShader,fragmentShader:Bc.fragmentShader}),this.fsQuad=new Us(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};function KM(){let e=new Uint8Array(55296),t=0;for(let r=0;r<24;r++)for(let s=0;s<24;s++)for(let o=0;o<24;o++){let a=new Le(o/23,s/23,r/23),l=a.r*.24+a.g*.66+a.b*.1;a.lerp(new Le(l,l,l),.106);let c=.005*(1-l),h=[a.r*(.955+.085*l)+c*.43,a.g+c,a.b*(1.044-.102*l)+c*1.46];for(let u of h)e[t++]=Math.round(255*xt.clamp(u,0,1));e[t++]=255}let n=new hs(e,24,24,24);return n.magFilter=n.minFilter=Mt,n.needsUpdate=!0,n}function zm(i,e,t,n){let s=i.extensions.has("EXT_color_buffer_float")?Zt:Vn,o=new Vt(1,1,{type:s,depthTexture:new Ar(1,1,pi)}),a=new Vt(1,1,{type:s}),l=new Ot,c=new k,h=new k,u=new ye,d={stock:{value:KM()},wet:n.uniforms.rain,clockTime:n.uniforms.time,camWorld:{value:t.matrixWorld},clip:{value:new De},invProj:{value:t.projectionMatrixInverse},origin:{value:t.position},toneMappingExposure:{value:1},film:{value:o.texture},zbuf:{value:o.depthTexture},tap:{value:new ye},custom:{value:new k(0,0,1)},sun:{value:h},focus:{value:0},quality:{value:1}},f=new nt({uniforms:d,toneMapped:!1,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
   }`}),g=new Fc(i,new Vt(1,1,{depthBuffer:!1}));g.setPixelRatio(1);let x=new Ns(f),m=new Oc(1,1);g.addPass(x),g.addPass(m),i.info.autoReset=!1;let p="",_=(S,M,w,A=0,C=0,b=1)=>{d.custom.value.set(A,C,b),i.info.reset(),i.getDrawingBufferSize(u),o.setSize(u.x,u.y),d.tap.value.set(1/u.x,1/u.y),d.focus.value=+M,d.quality.value=S;let y=n.uniforms;if(h.set(1,.406,.083).multiplyScalar(8e4).add(t.position).project(t),h.set(h.x*.5+.5,h.y*.5+.5,h.z<1&&!w&&!M?(1-y.night.value)*(1-y.rain.value):0),y.mirrorTex.value=null,y.mirrorOn.value=0,S>0&&!M&&!w&&t.position.z<850){let I=[0,.28,.385,.5][S];a.setSize(Math.floor(u.x*I),Math.floor(u.y*I)),l.copy(t),l.position.z*=-1,t.getWorldDirection(c),c.z*=-1,l.up.set(0,0,-1),l.lookAt(c.add(l.position)),l.updateMatrixWorld(),y.reflectionVP.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),i.setRenderTarget(a),i.render(e,l),y.mirrorTex.value=a.texture,y.mirrorOn.value=1,i.shadowMap.autoUpdate=!1}i.setRenderTarget(o),i.render(e,t),i.shadowMap.autoUpdate=!0,i.setRenderTarget(null),d.clip.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),m.enabled=S>0&&m.areaTexture.image.complete&&m.searchTexture.image.complete;let T=u.x+"x"+u.y;T!==p&&(p=T,g.setSize(u.x,u.y)),g.render(0)};return _.ready=Promise.all([m.areaTexture.image.decode(),m.searchTexture.image.decode()]),_.warm=async(S,M,w)=>{let A=i.getContext(),C=S>0,b=performance.now()+3e4,y=async E=>{for(;!E()&&performance.now()<b;)await new Promise(N=>setTimeout(N,16))};i.setRenderTarget(o),i.compile(e,t);let v=new Ms({depthPacking:gc}),T={[zn]:Pt,[Pt]:zn,[$e]:$e};i.compile({traverseVisible:E=>e.traverseVisible(E),traverse:E=>e.traverse(N=>{if(N.castShadow&&N.isMesh)for(let B of[N.material].flat())E(Object.create(N,{material:{value:N.customDepthMaterial??Object.assign(v,{side:B.shadowSide??T[B.side],map:B.map??null,alphaMap:B.alphaMap??null,alphaTest:B.alphaTest})}}))})},t);let I=(E,N,B)=>{E.fsQuad.material=N,i.setRenderTarget(B),i.compile(E.fsQuad._mesh,t)};I(x,x.material,C?g.renderTarget1:null),C&&(I(m,m.materialEdges,m.edgesRT),I(m,m.materialWeights,m.weightsRT),I(m,m.materialBlend,null)),i.setRenderTarget(null);let R=[...i.info.programs],D=0;await y(()=>{let E=R.filter(N=>N.isReady()).length;for(;D<Math.floor(w*E/R.length);D++)M();return E===R.length});for(let E of R)E.getUniforms(),E.getAttributes();_(S,!1,!1);let P=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);A.flush(),await y(()=>A.getSyncParameter(P,A.SYNC_STATUS)!==A.UNSIGNALED)},_}var{sin:Fs,cos:Bs,PI:km}=Math;function jM(i){let e=[],t=[],n=new Le;function r(c,h){e.push(...c),t.push(h.r,h.g,h.b)}function s(c,h,u,d){r(c,d),r(h,d),r(u,d)}let o=48333;function a(){return o=1664525*o+1013904223>>>0,o/4294967296}for(let c=0;c<(i?21:14);c++){let h=2.39996*c,u=c/(i?20:13),d=160-456*u,f=257+115*Fs(km*u)+a()*55,g=(p,_=0,S=0)=>{let M=f*p,w=d*p+(520-160*u)*p*(1-p);return[M*Bs(h)-_*Fs(h),M*Fs(h)+_*Bs(h),w+S]},x=i?26:6,m=new Le(c%4===0?5141547:c%4===1?1857334:c%4===2?4355131:3366947);u>.93&&m.setHex(8152108);for(let p=0;p<x;p++){let _=p/x,S=(p+1)/x,M=4*(1-_)+1;i&&(n.setHex(8292669),s(g(_,-M),g(_,M),g(S,M),n),s(g(_,-M),g(S,M),g(S,-M),n));for(let w of[-1,1]){let A=C=>w*(6+58*Math.pow(Math.max(0,Fs(km*C)),.6));if(n.copy(m).multiplyScalar(.53+a()*.72),!i)s(g(_),g(S),g(S,A(S),-39),n),s(g(_),g(S,A(S),-39),g(_,A(_),-39),n);else{let C=A(_)*(.7+.33*a()),b=g(_+.13,C,-48-27*u-a()*27),y=g(_+.065,C*.72,-17),v=g(S+.042,C*.68,-19);s(g(_),g(S+.008),y,n),s(g(S+.008),v,y,n),s(y,v,b,n)}}}}let l=new je;return l.setAttribute("position",new Be(e,3)),l.setAttribute("color",new Be(t,3)),l.computeVertexNormals(),l}function Vm(i,e){let t=new bn({roughness:.86,side:$e,vertexColors:!0});t.onBeforeCompile=_=>{Object.assign(_.uniforms,e),_.vertexShader=`uniform float time,rain;
`+_.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float wind=time*1.74+instanceMatrix[3].x*.002+dot(position.xy,vec2(.009,.007));
     float amp=smoothstep(44.,398.,length(position.xy));
     transformed+=vec3(17.,9.,12.)*amp*(.64+rain*1.28)*(sin(wind)+.34*sin(2.62*wind));
   `)};let n=[!1,!0].map(_=>{let S=new _n(jM(_),t,_?82:360);return S.frustumCulled=!1,S.count=0,S.castShadow=_,i.add(S),S}),r=new De;function s(_,S,M){for(let w of n)w.count=0;for(let[w,A,C,b,y,v,T]of _){if(w!==2)continue;let I=Math.hypot(A-S[3],C-S[4]);if(I>13900)continue;let R=I<[2400,4150,5700,7900][M],D=n[+R];D.count>=D.instanceMatrix.count||(r.makeRotationZ(T*.57),r.scale(new k().setScalar(.9+v*14e-5)),r.setPosition(A+Bs(T*.69)*v*.083,-C-Fs(T*.69)*v*.083,v-14),D.setMatrixAt(D.count++,r))}for(let w of n)w.instanceMatrix.needsUpdate=!0}let o=new je,a=[],l=6142;function c(){return l=1664525*l+1013904223>>>0,l/4294967296}for(let _=0;_<8500;_++){let S=c(),M=c(),w=c();a.push(S,M,w,S,M,w+2)}o.setAttribute("position",new Be(a,3));let h=new go(o,new nt({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`uniform float time;varying float alpha; varying float glint;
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
    }`,fragmentShader:"varying float alpha;varying float glint;void main(){gl_FragColor=vec4(mix(vec3(.46,.63,.76),vec3(1.45,1.11,.77),glint),alpha*(.66+glint*.63));}"}));h.frustumCulled=!1,h.renderOrder=3,i.add(h);let u=new je,d=[];for(let _=0;_<1200;_++)d.push(c(),c(),c());u.setAttribute("position",new Be(d,3));let f=new xo(u,new nt({uniforms:e,transparent:!0,depthWrite:!1,blending:fi,vertexShader:`uniform float time; varying float alpha;
    void main(){
      float t=fract(position.z*43.+time*2.8);
      vec2 tile=mod(position.xy*1440.-cameraPosition.xy+720.,1440.)-720.;
      vec3 w=vec3(tile+cameraPosition.xy+t*vec2(cos(position.z*33.),sin(position.z*33.))*7.,1.+28.*t*(1.-t));
      vec4 vp=viewMatrix*vec4(w,1.);
      alpha=(1.-t)*.49*(1.-smoothstep(420.,730.,length(tile)))*step(0.,cameraPosition.z);
      if(w.y>39800.&&w.y<40052.)alpha=0.;
      gl_Position=projectionMatrix*vp;gl_PointSize=clamp(684./max(1.,-vp.z),1.,6.);
    }`,fragmentShader:"varying float alpha;void main(){gl_FragColor=vec4(.61,.71,.77,alpha*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));}"}));f.frustumCulled=!1,i.add(f);let g=new zt(2090,65,27200,26,1,!0).translate(0,13600,0),x=new Ve(g,new nt({uniforms:e,side:Pt,transparent:!0,depthWrite:!1,blending:fi,vertexShader:`varying float x;varying float edge;void main(){
      vec4 view=modelViewMatrix*vec4(position,1.);
      x=uv.y;edge=abs(dot(normalize(view.xyz),normalize(normalMatrix*normal)));
      gl_Position=projectionMatrix*view;
    }`,fragmentShader:`uniform float night,rain;varying float x;varying float edge;
      void main(){
       float power=(.21+night+rain*.43)*pow(1.-x,2.4)*smoothstep(.0,.72,edge);
       gl_FragColor=vec4(1.,.82,.48,power*.34);
      }`}));x.position.set(15900,45300,3660),i.add(x);let m=new zo(16767893,0,2310,.37,.62,2);i.add(m,m.target);function p(_,S,M){n.forEach(H=>H.visible=!M),x.visible=!M,h.visible=!M&&e.rain.value>.1,f.visible=h.visible&&S>0,o.setDrawRange(0,[4800,11300,15400,17e3][S]);let w=2.27+e.time.value*.419;x.rotation.order="ZXY",x.rotation.z=w,x.rotation.x=-.093;let A=_[97]>=0,C=A?_[12]:_[19],b=A?_[13]:_[20],y=A?_[8]:_[93],v=Bs(y),T=-Fs(y),I=A?0:_[107],R=A?0:_[106],D=Bs(I),P=Math.sin(I),E=A?217:-66+138*D-64*P,N=A?69:32+R+138*P+64*D,B=I-.162;m.position.set(C+E*v,-b+E*T,N);let L=A?940:E+868*Bs(B);m.target.position.set(C+L*v,-b+L*T,A?-46:N+868*Math.sin(B)),m.intensity=_[10]&&!M&&(A||_[105]<.4)?A?254e4:145e4:0}return{plant:s,update:p}}function Gm(i){let e=new je,t=new ot(new Float32Array(9*10*9),3);t.setUsage(mi),e.setAttribute("position",t);let n=new Ve(e,new en({color:3680563,side:$e}));return n.frustumCulled=!1,i.add(n),(r,s)=>{if(!(n.visible=s))return;let o=0;for(let a=0;a<9;a++){let g=function(x,m,p){t.setXYZ(o++,c+x*Math.cos(l)+m*Math.sin(l),h+m*Math.cos(l)-x*Math.sin(l),u+p+m*d)},l=.092*r+.23*a,c=4940+Math.sin(l)*2260+a*220,h=44070+Math.cos(l)*1920-a*53,u=1190+Math.sin(a*13.1+r*.37)*305+a*22,d=-.16+.14*Math.sin(r*.92+a),f=.19+.53*Math.sin(9.2*r+4.6*a)*Math.max(0,Math.sin(r*2.24+a));for(let x of[-1,1])g(25,0,1),g(-25,x*7,1),g(0,0,-6),g(11,0,0),g(-14,0,0),g(9,x*34,f*37),g(-14,0,0),g(-6,x*31,f*34),g(9,x*34,f*37),g(-6,x*31,f*34),g(9,x*34,f*37),g(-19,x*69,f*61-13),g(8,0,0),g(14,x*5,1),g(27,0,2)}t.needsUpdate=!0}}function JM(){let i=5643;function e(){return i=Math.imul(1664525,i)+1013904223>>>0,(i>>>8)/16777216}let t=256,n=new Uint8Array(t*t*4);for(let s=0;s<n.length;s+=4)n[s]=e()*256,n[s+1]=e()*256,n[s+2]=e()*256,n[s+3]=255;let r=new ui(n,t,t,nn);return r.wrapT=r.wrapS=$n,r.magFilter=Mt,r.minFilter=Ln,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Wu=`
uniform sampler2D field;
uniform float time,night,rain;
float noise2(vec2 p){return texture2D(field,(p+.5)/256.).r;}
float mist(vec2 p){
 return .54*noise2(p)+.27*noise2(p*2.12)+.13*noise2(p*4.31)+.06*noise2(p*9.2);
}
vec3 lightDir(){return normalize(vec3(1.,.406,.083+night*.21));}
`;function Hm(i){let e=Gm(i),t={rain:{value:0},axle:{value:new ye},reflectionVP:{value:new De},mirrorTex:{value:null},mirrorOn:{value:0},field:{value:JM()},night:{value:0},time:{value:0},foot:{value:new k},wheel:{value:new k},low:{value:0}},n=Vm(i,t);for(let _ of["sunset"]){let S=document.getElementById(_),M=new St(S);M.wrapS=M.wrapT=$n,M.anisotropy=4,S.complete?M.needsUpdate=!0:S.addEventListener("load",()=>M.needsUpdate=!0,{once:!0}),t[_+"Scan"]={value:M}}let r=new Ve(new tn(125e3,36,24),new nt({side:Pt,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Wu+`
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
   }`}));i.add(r);let s=new Ve(new kt(26e4,26e4),new nt({uniforms:t,vertexShader:`varying vec3 wp;
    void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Wu+`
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
    }`}));s.position.set(0,50600,-144),i.add(s);function o(_,S,M){let w=new bn({...Sn(_,M),roughness:.94,metalness:_==="iron"?.68:0});return w.customProgramCacheKey=()=>_,w.onBeforeCompile=A=>{Object.assign(A.uniforms,t),aa(A),A.vertexShader=`varying vec3 groundPos;varying float lamp;varying float surfaceType;
`+A.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    groundPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
    vec3 an=abs(normalize(mat3(instanceMatrix)*normal));
    vec2 plane=an.z>.66?groundPos.xy:vec2(an.y>an.x?groundPos.x:groundPos.y,groundPos.z);
    surfaceType=${{road:"1.",stone:"2.",lime:"4.",paint:"5.",iron:"6."}[_]||"0."};
    vMapUv=plane/${S.toFixed(2)};
    vNormalMapUv=vMapUv;vRoughnessMapUv=vMapUv;vMetalnessMapUv=vMapUv;vAoMapUv=vMapUv;
    lamp=distance(instanceColor,vec3(1.,.73791,.26225))<.003?1.:
      distance(instanceColor,vec3(.76815,.45641,.17465))<.004?.36:0.;
  `),A.fragmentShader=Wu+`
varying vec3 groundPos; varying float lamp;varying float surfaceType;uniform vec3 foot,wheel;uniform vec2 axle; uniform float low,mirrorOn;uniform mat4 reflectionVP;uniform sampler2D mirrorTex,sunsetScan;
`+A.fragmentShader.replace("#include <color_fragment>",`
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
  `)},w}let a=[o("lime",360,.32),o("road",507,.32),o("stone",342,.54),o("paint",258,.48),o("iron",240,.3)],l=a[0],c=new _n(new kt(1,1),new nt({uniforms:t,transparent:!0,blending:fi,depthWrite:!1,vertexShader:`varying vec2 st;varying float strength;void main(){
   vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   v.xy+=position.xy*instanceMatrix[0][0];v.z+=8.;
   st=uv-.5;strength=smoothstep(0.,120.,-v.z);
   gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform float night;varying vec2 st;varying float strength;
   void main(){float r=length(st);float a=(exp(-r*10.)*.47+exp(-r*38.))*strength;
    gl_FragColor=vec4(1.,.54,.185,a*(.56+night*.92));}`}),256);c.count=0,c.frustumCulled=!1,i.add(c);let h=new De;function u(_,S){c.count=0;for(let M=0;M<17*S&&c.count<256;M+=17){if(_[M+1]!==16768908)continue;let w=_[M+5]>20?192:110;h.makeScale(w,w,w),h.setPosition(_[M+2],-_[M+3],_[M+4]),c.setMatrixAt(c.count++,h)}c.instanceMatrix.needsUpdate=!0}let d=new Bo(16774633,15118497,1.75);d.position.set(0,0,1),i.add(d);let f=new _s(16752711,118e3,860,2);i.add(f);let g=new _s(16766096,44e4,1500,2);g.position.set(15900,44150,281),i.add(g);let x=new ko(16769177,2.16);x.castShadow=!0,x.shadow.mapSize.set(1536,1536),Object.assign(x.shadow.camera,{left:-1830,right:1830,top:1830,bottom:-1830,near:5,far:8400}),x.shadow.normalBias=.7,x.shadow.bias=-85e-6,i.add(x,x.target);let m=new Le(2506080);i.fog=new uo(16367e3,47e-6);function p(_,S,M,w=0,A=1e3,C=!1){let b=_[79]&&_[92]<0,y=_[92]<0&&_[24]>=8&&(_[24]<15||_[78]===2),v=Math.cos((A-720)*Math.PI/720),T=1-xt.smoothstep(v,-.21,.14),I=b||w===2||y?1:T,R=I>.68,D=!b&&w===1;t.rain.value=+D,t.axle.value.set(Math.cos(_[93]),-Math.sin(_[93])),e(_[14],!b&&!R),t.time.value=_[14],t.night.value=Math.max(I,D?.61:0),n.update(_,M,b),i.environmentIntensity=b?.085:xt.lerp(D?.29:.49,.11,I),i.fog.density=D?89e-6:R?56e-6:43e-6,t.foot.value.set(_[12],-_[13],_[11]),t.wheel.value.set(_[19],-_[20],b?-999:_[106]),s.visible=r.visible=!b,r.position.copy(S.position);let P=Math.round(_[3]/12)*12,E=-Math.round(_[4]/12)*12,N=_[25]===5||_[25]===8,B=C?820:N?660:M===0?1170:1720,L=x.shadow.camera;L.right!==B&&(Object.assign(L,{left:-B,right:B,bottom:-B,top:B}),L.updateProjectionMatrix()),x.target.position.set(P,E,0),x.position.set(P+3330,E+1352,585+2100*Math.max(0,v-.32)),x.color.setHex(R?12046335:D?13691647:16764560),x.intensity=b?0:xt.lerp(D?.72:5.4,.94,I),i.fog.color.setHex(D?8689821:14792857).lerp(m,I),d.color.setHex(R?10470632:D?11852778:12703984),d.groundColor.setHex(R?7889536:D?10063252:16430479),d.intensity=b?1.63:R?1.21:D?1.3:1.19,g.intensity=b?433e3:0;let H=_[24]===9?[-16150,44580]:_[24]===10||_[24]===11?[16750,43840]:[655,40105];f.position.set(H[0],H[1],211),f.intensity=b?0:R?241e3:D?193e3:68e3}return{material:l,surfaces:a,lamps:u,update:p,sun:x,uniforms:t,plant:n.plant}}function Wm(i){let e=2166136261;for(let t of i.subarray(0,212))e=Math.imul(e^t,16777619);return e>>>0}function Xm(i,e){let t=new Uint8Array(216),n=new DataView(t.buffer);return t.set(i),t.set([78,83,48,49],80),e.forEach((r,s)=>n.setUint32(84+s*4,r,!0)),n.setUint32(212,Wm(t),!0),t}function qm(i){let e=new DataView(i.buffer,i.byteOffset,i.byteLength);return Array.from({length:32},(t,n)=>e.getUint32(84+n*4,!0))}function Ym(i){if(i.length===80)return!0;if(i.length!==216)return!1;let e=new DataView(i.buffer,i.byteOffset,i.length);return e.getUint32(80)===1314074673&&e.getUint32(212,!0)===Wm(i)}var wn=i=>document.getElementById(i);function Zm(i,e,t){let n=new Uint8Array(i.memory.buffer),r=new Uint8Array(i.memory.buffer,i.tapeData(),i.tapeSize()),s=new TextDecoder,o=N=>{let B=i.message(N);return s.decode(n.subarray(B,n.indexOf(0,B)))},a=wn("saves"),l=wn("slots"),c=wn("saveNote"),h=wn("writeSlot"),u=wn("readSlot"),d=wn("pickFile"),f=0,g=[],x="",m=null,p,_=0,S=(N,B)=>"last-signal.v1."+(N+1)+"."+B;function M(N){if(!N||!Ym(N)||(r.set(N.subarray(0,80)),i.inspect(0)<0))return null;let L=new DataView(N.buffer,N.byteOffset,N.byteLength),H=L.getUint32(8,!0),X=new Date(L.getUint32(12,!0)*1e3),Z=o(100+i.inspect(1)),W=i.inspect(2),G=o(140);return{bytes:N,revision:H,title:G,where:Z,clues:W,ride:i.inspect(3),date:X.toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}}function w(N){try{return!N||N.length>320?null:M(Uint8Array.from(atob(N),B=>B.charCodeAt(0)))}catch{return null}}function A(N){try{let B=[0,1].map(Z=>localStorage.getItem(S(N,Z))),L=B.map(w),H=(L[1]?.revision||0)>(L[0]?.revision||0)?1:0,X=B.some((Z,W)=>Z!==null&&!L[W]);return{raw:B,active:H,damaged:X,best:L[H]}}catch{return{blocked:!0}}}function C(N){return N.where+"  \xB7  "+N.clues+(N.clues===1?" clue":" clues")+(N.ride?"  \xB7  On bike":"")}function b(N=""){g=[0,1,2].map(A),l.replaceChildren(),g.forEach((L,H)=>{let X=document.createElement("button"),Z=L.best;X.setAttribute("aria-pressed",String(H===f)),X.innerHTML="<b>0"+(H+1)+"</b><span><strong></strong><span></span></span><time></time>",X.querySelector("strong").textContent=Z?Z.title:L.blocked?"Storage unavailable":L.damaged?"Unreadable save":"Empty slot",X.querySelector("span span").textContent=Z?C(Z):L.blocked?"Use a backup file below":L.damaged?"Both copies unavailable":"Ready to record",X.querySelector("time").textContent=Z?(L.damaged?"Recovered \xB7 ":"")+Z.date:"",X.onclick=()=>y(H),l.append(X)});let B=g[f];h.disabled=!!B.blocked,u.disabled=!B.best&&!m,h.textContent=x==="write"?"S   Confirm overwrite":"S   Save game",u.textContent=m?"L   Load backup":x==="read"?"L   Confirm load":"L   Load game",c.textContent=N||(B.blocked?"Browser storage unavailable. Download a backup to keep playing later.":B.damaged&&B.best?"A damaged copy was skipped. The last good save is available.":"Choose a slot with 1\u20133. Loading replaces your current progress.")}function y(N){f=N,x="",m=null,_++,b()}function v(N){let B=wn("saveToast");B.textContent=N,B.hidden=!1,clearTimeout(p),p=setTimeout(()=>B.hidden=!0,3100)}function T(){a.hidden=!0,t(),_++,x="",m=null,wn("hud").inert=!1}function I(){if(!a.hidden){T();return}if(!(e[16]||e[25])){if(e[40]||e[41]){v("Wait until you land to save or load.");return}t(),wn("hud").inert=!0,wn("saveToast").hidden=!0,a.hidden=!1,y(f)}}function R(N){return N>4294967295||!i.record(N,Math.floor(Date.now()/1e3))?null:Xm(r,new Uint32Array(i.memory.buffer,i.wallet(),32))}function D(){let N=A(f);if(N.blocked){b();return}if((N.best||N.damaged)&&(x!=="write"||JSON.stringify(g[f].raw)!==JSON.stringify(N.raw))){m=null,x="write",b("Replace slot "+(f+1)+"? Press S again to confirm.");return}x="",m=null;let B=R((N.best?.revision||0)+1);if(!B){b("Could not save here. Move to open ground and try again.");return}let L=S(f,N.best?1-N.active:0),H=btoa(String.fromCharCode(...B));try{if(localStorage.setItem(L,H),localStorage.getItem(L)!==H||!w(H))throw Error();b("Saved in slot "+(f+1)+". Press K to return to Neeram.")}catch{b("Write failed. Download a backup to keep this progress.")}}function P(){if(!m){let L=A(f);if(!L.best){x="",b("No valid save in this slot.");return}if(x!=="read"||JSON.stringify(g[f].raw)!==JSON.stringify(L.raw)){x="read",b("Load slot "+(f+1)+"? Unsaved progress will be lost. Press L to confirm.");return}}let N=m||g[f].best;if(r.set(N.bytes.subarray(0,80)),!i.restore()){y(f),c.textContent="Cannot read this save.";return}N.bytes.length>80&&new Uint32Array(i.memory.buffer,i.wallet(),32).set(qm(N.bytes)),i.order(0,0);let B=m?"backup":"slot "+(f+1);T(),v("Loaded "+B+" \xB7 "+N.title)}function E(){x="",m=null;let N=R(1);if(!N){b("Move to open ground and try again.");return}let B=document.createElement("a");B.href=URL.createObjectURL(new Blob([N],{type:"application/octet-stream"})),B.download="Last-Signal-"+new Date().toISOString().slice(0,19).replace(/:/g,"-")+".tls",B.click(),setTimeout(()=>URL.revokeObjectURL(B.href),15e3),b("Backup requested. Check Downloads for your .tls file.")}return d.onchange=async()=>{let N=d.files[0];if(d.value="",!N)return;let B=++_;x="",m=null;let L=null;try{(N.size===80||N.size===216)&&(L=M(new Uint8Array(await N.arrayBuffer())))}catch{}if(!(B!==_||a.hidden)){if(!L){b("Invalid backup. Your game is unchanged.");return}m=L,b(L.title+" \xB7 "+C(L)+" \xB7 Press L to replace your current game.")}},wn("saveButton").onclick=I,wn("exitSave").onclick=T,h.onclick=D,u.onclick=P,wn("exportSave").onclick=E,wn("importSave").onclick=()=>{y(f),d.click()},addEventListener("keydown",N=>{N.metaKey||N.ctrlKey||N.altKey||a.hidden&&N.code!=="KeyK"||(N.stopImmediatePropagation(),!(N.code==="Tab"||N.code==="Enter"||N.code==="Space")&&(N.preventDefault(),!N.repeat&&(N.code==="KeyK"||N.code==="Escape"?I():/^Digit[123]$/.test(N.code)?y(+N.code.slice(-1)-1):N.code==="KeyS"?D():N.code==="KeyL"&&P())))},!0),()=>!a.hidden}var We=i=>document.getElementById(i);function Km(i,e){let t=new TextDecoder,n=new Uint8Array(i.memory.buffer),r=R=>{let D=i.message(R);return t.decode(n.subarray(D,n.indexOf(0,D)))},s=We("speaker"),o=We("line"),a=We("panelTitle"),l=We("actionsRow"),c=We("readback"),h=We("receiver"),u=We("target"),d=new k,f="",g=0,x,m,p,_=!1;function S(){window.AudioContext&&(x||(x=new AudioContext,p=Dm(x),p.mute(_)),x.state==="suspended"&&x.resume().catch(()=>{}))}window.addEventListener("keydown",S,!0),window.addEventListener("pointerdown",S,!0),We("soundSwitch").onclick=()=>{_=!_,p?.mute(_),_&&m&&m.stop(),We("soundSwitch").setAttribute("aria-pressed",String(_)),We("soundSwitch").setAttribute("aria-label",_?"Turn sound on":"Mute sound")};function M(){if(_||!x)return;let R=i.soundCount();if(!R){m&&m.stop();return}let D=new Int16Array(i.memory.buffer,i.audioData(),R),P=x.createBuffer(1,R,24e3),E=P.getChannelData(0);for(let N=0;N<R;N++)E[N]=D[N]/32768;m&&m.stop(),m=x.createBufferSource(),m.buffer=P,m.connect(x.destination),m.start()}for(let R=0;R<11;R++){let D=document.createElement("em");D.textContent=88+R*2,D.style.left=R*10+"%",We("ruler").append(D)}let w=(R,D)=>"<span><b>"+R+"</b>"+D+"</span>",A=We("responses"),C=We("notebook"),b=We("talkPrompt");We("boardKey").onclick=()=>e(536870912),We("journal").onclick=()=>e(268435456),b.onclick=()=>e(134217728);for(let R of[C,A,l])R.onclick=D=>{let P=D.target.closest("button");P&&e(Number(P.dataset.bit))};let y=(R,D,P)=>'<button data-bit="'+R+'"><b>'+D+"</b>"+P+"</button>";function v(R){let D="";for(let P=0;P<5;P++){let E=50+5*P,N=[P<4?r(41+P):"",r(45+P),r(50+P)].filter(Boolean);D+='<button data-bit="'+(32768<<P)+'"><b>'+(P+1)+"</b><span><strong>"+r(60+P)+"</strong> &nbsp; "+r(80+P)+" \xB7 "+r(70+P)+"<br>"+(N.join(" ")||"No clues yet.")+"</span><em>"+(R[48]===P?"Tracking":R[E+3]?"Revisit":R[E+4]?"New lead":"Ask")+"</em></button>"}C.innerHTML="<small>Meera Radio Works &nbsp; / &nbsp; Field notes</small><h2>People of Neeram</h2>"+(r(40)?"<p>Arun &nbsp; / &nbsp; "+r(40)+"</p>":"")+D+"<nav>Choose a name to track \xB7 M then Enter to travel nearby"+y(16384,"C","Clear")+y(268435456,"J","Close")+"</nav>"}function T(R){let P=[R[24]<6?"Dead Frequency":R[24]<12?"The Missing Hour":"The Last Signal","Letters Never Sent","The Empty Ward"].map((E,N)=>{let B=R[75]===N,L=r(18+N),H=N===0||R[88+N],X=B?"Tracking":H?"Track":L.startsWith("Complete")?"Done":R[24]<6||R[24]===6&&N===2?"Locked":"Closed";return"<button "+(H?"":"disabled ")+'class="'+(B?"active":"")+'" data-bit="'+(32768<<N)+'"><b>'+(N+1)+"</b><span><strong>"+E+"</strong><br>"+L+"</span><em>"+X+"</em></button>"});C.innerHTML="<small>Neeram &nbsp; / &nbsp; "+r(13)+"</small><h2>Mission log</h2>"+P.join("")+"<nav>"+(R[24]<8?"Finish side missions before starting the recorder.":"The lost hour has begun. Side missions are closed.")+y(536870912,"B","Close")+"</nav>"}function I(R,D){p?.mix(R);let[P,E,N,B,L,H,X,Z,W,G,V,Q,$,q,K,J]=R.subarray(24,40),Y=R[48],ie=Y>=0,re=50+Y*5;ie&&(N=R[re],B=R[re+1],L=0,J=0),b.hidden=!!E||R[44]<0,We("hud").classList.toggle("indoors",!!R[79]),b.hidden||(b.style.bottom=H||R[6]===6?"21%":"12%",b.dataset.person!=R[44]&&(b.dataset.person=R[44],b.innerHTML="<b>T</b> Talk to "+r(60+R[44])));let F=N-R[12],xe=B-R[13],se=Math.hypot(F,xe)/100,me=[P,E,X,J,R[45],R[46],R[47],Y,...R.subarray(75,82),R[84],R[85]].join();if(q!==g&&(g=q,M()),f!==me){f=me,We("hud").classList.toggle("busy",!!E),h.hidden=!E,h.classList.toggle("instrument",[2,3,9,10].includes(E)),h.classList.toggle("finale",E===4&&P===17),We("boardKey").setAttribute("aria-label",P===17?"Revisit switch  \xB7  B":"Missions  \xB7  B"),document.querySelector("header h1").textContent=r(12),We("objective").textContent=r(J?18:0),We("tip").textContent=J?"B to revisit the switch \xB7 N to restart":r(1),We("missionLabel").textContent=r(13),We("recorder").hidden=E!==9,We("dial").hidden=E!==2&&E!==10,We("pattern").hidden=E!==3,c.hidden=![2,3,9,10].includes(E),a.hidden=E===1||E===8,o.hidden=[2,3,9,10].includes(E),We("panel").hidden=E===6||E===7,C.hidden=E!==6&&E!==7,A.hidden=E!==5||!!R[46],h.classList.toggle("reading",E===6||E===7),h.classList.toggle("talking",E===5||E===8),A.classList.toggle("selector",E===8&&!!R[87]),We("journal").hidden=!!E,ie&&(We("objective").textContent="Find "+r(60+Y),We("tip").textContent=r(70+Y)+" \xB7 M then "+(R[re+2]+1)+" to select stop",We("missionLabel").textContent="FIELD NOTES  /  J TO CHANGE");let Me=w("Q","Back");if(E===7)T(R);else if(E===8){s.textContent=r(14),o.textContent=r(15);let ve=r(16);A.hidden=!ve&&!R[87],R[87]?A.innerHTML=Array.from({length:6},(z,U)=>y(32768<<U,U+1,"")).join(""):ve&&(A.innerHTML=y(32768,1,ve)+y(65536,2,r(17))),l.innerHTML=(R[86]?"":y(33554432,"Q","Back"))+(A.hidden?y(16777216,"F","Continue"):'<span id="sceneHint"></span>')}else E===9?(s.textContent=r(13)+"   /   Splice "+(P-7)+" of 3",a.textContent=R[85]?"Hold through three knocks":R[84]?"You drifted off. Try again.":"Keep the tape moving",l.innerHTML=Me+w("Space","Hold to wind")):E===6?v(R):E===5?(a.hidden=!0,s.textContent=r(6)+"  /  "+r(10),o.textContent=r(7),R[46]?l.innerHTML='<span class="clue">'+(R[47]?"Earlier":"Noted")+" &nbsp; / &nbsp; "+r(11)+"</span>"+y(16777216,"F","Continue"):(A.innerHTML=y(32768,1,r(8))+y(65536,2,r(9)),l.innerHTML=y(33554432,"Q","Leave")+"<span>Choose Meera\u2019s reply</span>")):E===1?(s.textContent=r(3),o.textContent=r(4),l.innerHTML=Me+w("F",X===4?"Bridge contact":X===31?"Tune":X===39?"Keep reel":"Continue")):E===2||E===10?(s.textContent=E===10?r(13)+"  /  Recording":P===0?"Meera Radio Works  /  Receiver":"Lighthouse  /  Receiver",a.textContent="Find the carrier",l.innerHTML=Me+w("A / D","Turn dial")+w("F","Lock signal"),We("notch").style.left=(W-88)*5+"%"):E===3?(s.textContent="Ice shed  /  Return signal",a.textContent="Answer the knock",l.innerHTML=Me+w("1","Short")+w("2","Long")+w("F","Tap or hold")):E===4&&(P===17?(s.textContent="The Last Signal   /   "+(R[78]===1?"Ending A":"Ending B"),a.textContent=r(18),o.textContent=R[78]===1?"The hours return. Arun is gone. At three, the town remembers.":"Arun lives. The lost hours are gone. Tonight, the town will remember.",l.innerHTML=w("N","New game")+w("B","Revisit switch")+w("F","Explore Neeram")):(s.textContent="Mission 01  /  Complete",a.textContent="Dead Frequency",o.textContent="The reel is in your handwriting. Take it to Dr. Nila or press B in town to help Ravi first.",l.innerHTML=w("F","Continue to The Missing Hour")))}if(E===8&&We("sceneHint")&&(We("sceneHint").textContent=$?R[87]?"Try the bed with the violin case.":"Wrong command. Try again.":R[87]?"Choose bed 1\u20136":"Choose 1 or 2"),E===9){We("track").firstElementChild.style.width=R[82]*100+"%";for(let Me of We("recorder").querySelectorAll("i"))Me.style.transform="rotate("+R[82]*800+"deg)";We("winding").innerHTML="<span>"+(R[85]?Math.floor(3*R[82])+" / 3 knocks":Math.round(100*R[82])+"% wound")+"</span><span>"+Math.ceil(R[83])+" s awake</span>",c.textContent=R[85]?"Keep holding Space through all three knocks.":"Hold Space to fill the stripe. Then tune the dial."}if(E===2||E===10){We("frequency").textContent=Z.toFixed(1)+" MHz",We("needle").style.left=(Z-88)*5+"%";for(let Me of We("dialrow").querySelectorAll("u"))Me.style.transform="rotate("+(Z-98)*13+"deg)";c.textContent=G?"Signal clear. Press F to lock.":$?"Only static. Align the needle with the three marks.":"Move the red needle to the three marks."}if(E===10&&(c.textContent=Math.ceil(R[83])+" s awake \xB7 "+c.textContent),E===3&&(Array.from(We("rhythm").children).forEach((Me,ve)=>Me.classList.toggle("matched",ve<V)),We("held").firstElementChild.style.width=Math.min(100,Q/.7*100)+"%",c.textContent=R[42]?Q>=.35?"Long \u2022 release F":"Short \u2022 release or keep holding":$?"Try again. One short, two long.":"Tap F once, then hold past the line twice."),E)return;let ae=Math.atan2(xe,F)-R[9];We("bearing").style.transform="rotate("+ae+"rad)",We("bearing").hidden=!!J,We("range").textContent=J?"FREE ROAM":(ie?r(80+Y):R[79]?"Relay room":r(5))+" \xB7 "+Math.round(se)+" m",d.set(N,-B,ie?211:L+R[88]).project(D),u.hidden=!!J||(ie?R[44]===Y:!!H)||d.z>1||d.z<0||Math.abs(d.x)>.92||Math.abs(d.y)>.82||d.x>.53&&d.y>.24,We("tracker").classList.toggle("onscreen",!u.hidden),u.hidden||(u.style.left=(d.x+1)*50+"%",u.style.top=(1-d.y)*50+"%",u.firstElementChild.textContent=Math.round(se)+" m"),H&&(We("prompt").innerHTML="<b>F</b> "+r(2),We("prompt").style.display="flex")}return I}var xn=i=>document.getElementById(i),Xu=["Meera Radio Works","Fish landing","Lighthouse","Dr. Nila\u2019s clinic","Old hospital","Railway halt","Ferry pier","Spice market","Coconut grove"],QM=["Market Lane","Fish Landing","Lighthouse Point","Clinic Road","Old Hospital","Railway Halt","Ferry Pier","Spice Market","Coconut Grove"],qu="#ffca63",Tn="#183637",Hi="#fff5d6",jm="#507b80";function Jm(i,e){let t=new Uint32Array(i.memory.buffer,i.wallet(),32),n=new Float32Array(i.memory.buffer,i.thrills(),132),r=new Float32Array(i.memory.buffer,i.atlas(),2e4*17).slice(),s=0,o=Xu.map(()=>[r[s++],r[s++]]),a=r.slice(s,s+=8),l=r.slice(s,s+=8),c=Array.from({length:3},()=>[r[s++],r[s++],r[s++]]),h=r[s++],u=[];for(let w=0;w<h;w++)u.push(r.slice(s,s+=7));let d=document.createElement("canvas");d.width=1500,d.height=1800;let f=d.getContext("2d");f.scale(.015,.015),f.translate(5e4,7e4),f.fillStyle=jm,f.fillRect(-5e4,-7e4,1e5,12e4);for(let w=0;w<5;w++){f.strokeStyle="#e3f1dd52",f.lineWidth=w%2?42:75,f.beginPath();for(let A=-7e4;A<=5e4;A+=225)f.lineTo(-42300-1380*w+Math.sin(A/3300+w*.9)*318+Math.cos(A/827)*112,A);f.stroke()}f.fillStyle="#cec39e",f.fillRect(-42e3,-7e4,92e3,12e4);for(let[w,A,C]of c)f.fillRect(-42e3-C,-w-A,C+10,2*A);f.fillStyle="#e7d5ac",f.fillRect(-42e3,-7e4,2760,12e4);for(let[w,A,C,b,y]of u)(w===2||w===10)&&(f.fillStyle=w===2?"#8e9972":"#849370",f.beginPath(),f.arc(C,-A,w===2?360:570,0,7),f.fill());f.fillStyle="#9f9679";for(let w of a)f.fillRect(-41e3,-w-725,91e3,1450);for(let w of l)f.fillRect(w-732,-7e4,1464,12e4);f.fillStyle="#fff6d8";for(let w of a)f.fillRect(-40500,-w-399,90500,798);for(let w of l)f.fillRect(w-412,-7e4,824,12e4);for(let[w,A,C]of c)f.fillRect(-42e3-C,-w-360,C+1500,720);f.fillRect(-41225,-7e4,1450,2e4),f.fillRect(-40700,-60070,90700,1340),f.fillStyle="#594d44",f.fillRect(22624,-5e4,152,1e5);for(let w=-5e4;w<5e4;w+=520)f.fillRect(22414,w,572,95);for(let[w,A,C,b,y,v]of u)w!==2&&w!==10&&w!==0&&(f.fillStyle=v>300?w===1?"#988567":"#7c6952":"#898169",f.fillRect(C-y,-A-b,y*2,b*2));for(let w=1;w<=3;w++){let A=-5e4+w*25e3,C=f.createLinearGradient(A-1200,0,A+1300,0);C.addColorStop(0,"#43311800"),C.addColorStop(.47,"#4331182b"),C.addColorStop(.5,"#fff9e441"),C.addColorStop(1,"#fff9e400"),f.fillStyle=C,f.fillRect(A-1200,-5e4,2500,1e5)}let g=Xu.map((w,A)=>{let C=document.createElement("button");return C.innerHTML="<span><i>0"+(A+1)+"</i>"+w+"</span><em></em>",C.onclick=()=>e(32768<<A),xn("places").append(C),C}),x=xn("map"),m=xn("atlas"),p=xn("mini");xn("radar").onclick=xn("exit").onclick=()=>e(4096),xn("mark").onclick=()=>e(32),xn("go").onclick=()=>e(8192),xn("clear").onclick=()=>e(16384);let _=[];m.onclick=w=>{let A=m.getBoundingClientRect(),C=7e4-(w.clientY-A.top)/A.height*12e4,b=(w.clientX-A.left)/A.width*12e4-6e4,y=-1,v=4200;_.forEach(([T,I],R)=>{let D=Math.hypot(T-C,I-b);D<v&&(y=R,v=D)}),y>=0&&e(32768<<y)};let S="";function M(w,A,C){let b=!!w[16],y=w[17],v=w[18],T=w[12],I=w[13],R=w[21],D=q=>Math.round(Math.hypot(o[q][0]-T,o[q][1]-I)/100);if(b){let q=xn("go"),K=!!A[895];q.disabled!==K&&(q.disabled=K,q.innerHTML=K?A[3]?"Lose police first":"Finish the trip":"<b>Enter</b> Travel")}if(x.hidden=!b,xn("hud").hidden=b,xn("area").textContent=T>5e4?I<-39600?"Cape Road":T>60400?"Coir Mills":"North Neeram":D(R)<62?QM[R]:I<-38600?"Coast Road":Math.abs(I-22700)<1300?"Railway Line":"Neeram",xn("pin").hidden=v<0,v>=0){let q=Math.atan2(o[v][1]-I,o[v][0]-T)-w[9];xn("pin").children[0].style.transform="rotate("+q+"rad)",xn("pin").children[1].textContent=Xu[v]+"  \xB7  "+(D(v)<6?"Here":D(v)+" m")}let E=[b,y,v,T,I,w[9],w[10],w[24],w[26],w[27]].join()+(b?"":Math.floor(w[14]*10)+"-"+A[3]);if(w[79]||E===S)return;S=E,b&&g.forEach((q,K)=>{q.className=(K===y?"active ":"")+(K===w[38]&&!w[39]?"current":""),q.lastChild.textContent=(K===v?"\u25C6 ":"")+D(K)+" m"});let N=b?m:p,B=N.width,L=N.getContext("2d"),H=B/(b?12e4:17500),X=([q,K])=>[B/2+(K-(b?0:I))*H,B/2-(q-(b?1e4:T))*H],[Z,W]=X([7e4,-5e4]);if(L.fillStyle=jm,L.fillRect(0,0,B,B),L.drawImage(d,Z,W,1e5*H,12e4*H),L.textAlign="center",L.textBaseline="middle",b){L.strokeStyle="#33372927",L.lineWidth=1;for(let q=0;q<B;q+=B/10)L.beginPath(),L.moveTo(q,0),L.lineTo(q,B),L.moveTo(0,q),L.lineTo(B,q),L.stroke();L.save(),L.translate(40,B*.54),L.rotate(-Math.PI/2),L.fillStyle="#f9f1d8cf",L.font="italic 28px Georgia",L.fillText("A r a b i a n   S e a",0,0),L.restore(),L.fillStyle=Tn,L.fillRect(B-225,B-54,195,40),L.fillStyle=Hi,L.fillRect(B-215,B-36,130,5),L.font="bold 18px monospace",L.fillText("100m",B-57,B-32)}function G(q,K,J,Y,ie){L.fillStyle=Y,L.strokeStyle=ie,L.lineWidth=4,L.beginPath(),L.arc(q,K,J,0,7),L.fill(),L.stroke()}if(o.forEach((q,K)=>{let[J,Y]=X(q),ie=b?y===K:K===v;!b&&D(K)<7||(b&&D(K)<42&&(L.strokeStyle=Tn,L.lineWidth=4,L.beginPath(),L.moveTo(J,Y),Y-=65,L.lineTo(J,Y),L.stroke()),b&&(_[K]=[7e4-Y/H,J/H-6e4]),b&&K===y&&G(J,Y,45,"#ffbe4f70",Hi),(ie||v===K)&&G(J,Y,b?35:28,qu,Tn),G(J,Y,b?25:19,ie?qu:Tn,Hi),L.font="bold "+(b?30:24)+"px monospace",L.fillStyle=ie?Tn:Hi,L.fillText(K+1,J,Y+1))}),(!w[10]||w[97]>=0)&&Math.hypot(w[19]-T,w[20]-I)>(b?2200:840)){let[q,K]=X([w[19],w[20]]);L.save(),L.translate(q,K),L.rotate(Math.PI/4),L.fillStyle="#982c24",L.strokeStyle=Hi,L.lineWidth=4,L.fillRect(-11,-11,22,22),L.strokeRect(-11,-11,22,22),L.restore()}if(!w[39]){let[q,K]=X([w[26],w[27]]);L.save(),L.translate(q,K),L.rotate(Math.PI/4),L.fillStyle=qu,L.strokeStyle=Tn,L.lineWidth=4,L.fillRect(-14,-14,28,28),L.strokeRect(-14,-14,28,28),L.restore()}for(let[q,K,J,,,,Y]of u)if(q===25&&(b||Math.hypot(K-T,J-I)<12500)){let[ie,re]=X([K,J]);L.save(),L.translate(ie,re),L.rotate(Y*Math.PI/2),L.lineJoin="round",L.beginPath();for(let F of[0,13])L.moveTo(-13,8-F),L.lineTo(0,-5-F),L.lineTo(13,8-F);L.strokeStyle=Tn,L.lineWidth=b?9:10,L.stroke(),L.strokeStyle="#ff9a3c",L.lineWidth=5,L.stroke(),L.restore()}if(b)for(let q=0;q<24;q++){let K=60+3*q,J=n[K+2]<0;if(!J&&n[9]<12)continue;let[Y,ie]=X([n[K]+(J?0:2100*Math.sin(q*2.4)),n[K+1]+(J?0:2100*Math.cos(q*2.4))]);if(J){G(Y,ie,8,"#a5e6da",Tn);continue}L.beginPath(),L.arc(Y,ie,3600*H,0,7),L.fillStyle="#1f8f8033",L.fill(),L.setLineDash([7,7]),L.strokeStyle="#17665dbb",L.lineWidth=3,L.stroke(),L.setLineDash([])}if(A[3]){let[q,K]=X([A[889],A[890]]);L.beginPath(),L.arc(q,K,A[891]*H,0,2*Math.PI),L.fillStyle="#bd311e30",L.fill(),L.strokeStyle="#b73826",L.lineWidth=3,L.stroke()}if(!b)for(let q=0;q<C[5];q++){let K=8+q*12;if(q===C[0])continue;let[J,Y]=X([C[K],C[K+1]]);L.save(),L.translate(J,Y),L.rotate(C[K+2]),L.fillStyle=q>=42?"#bf53e5":q>=38?"#af231c":q===34?"#66ffbf":C[K+11]>=1&&C[K+11]<=3?"#e6a334":C[K+9]?"#28454d":"#226d76",L.strokeStyle=C[K+11]?"#443222":"#fff1cd",L.lineWidth=3,L.beginPath(),L.roundRect(-11,-18,22,36,5),L.fill(),L.stroke(),L.fillStyle="#fff1cd",L.fillRect(-7,-10,14,6),L.restore()}if(!b)for(let q=0;q<73;q++){let K=24+8*q;if(!A[K+3]||A[K+4])continue;let[J,Y]=X([A[K],A[K+1]]);q>=68?G(J,Y,19,"#d53926","#ffefcb"):G(J,Y,10,"#fdf3d5","#274948")}Vr.forEach(([,q,K],J)=>{let[Y,ie]=X([q,K]);b&&J<5&&t[22]!==J+1&&J!==1||(G(Y,ie,b?23:16,t[22]===J+1?"#fac432":"#107063","#fff8da"),L.font="bold "+(b?26:22)+"px monospace",L.fillStyle="#fffbe0",L.fillText("GDAOFBPM"[J],Y,ie+1))}),b&&(L.fillStyle=Tn,L.font="bold 23px system-ui",L.fillText("CAPE ROAD",352,82),L.fillText("COIR MILLS",475,130));let V=$o(t);if(V){let[q,K]=X([V.x,V.y]),J=b?1:Math.min(1,B*.435/Math.max(.01,Math.hypot(q-B/2,K-B/2)));G(B/2+(q-B/2)*J,B/2+(K-B/2)*J,b?25:17,"#c34097","#fff6dd")}let[Q,$]=X([T,I]);if(L.save(),L.translate(Q,$),L.rotate(w[9]),L.beginPath(),L.moveTo(0,-31),L.lineTo(21,23),L.lineTo(0,14),L.lineTo(-21,23),L.closePath(),L.fillStyle="#d44321",L.fill(),L.strokeStyle=Tn,L.lineWidth=8,L.stroke(),L.strokeStyle=Hi,L.lineWidth=4,L.stroke(),L.restore(),b){L.save(),L.translate(B-85,92),G(0,0,51,"#fff6d9c9",Tn);for(let q=0;q<8;q++){L.rotate(Math.PI/4);let K=q%2?58:35;L.beginPath(),L.moveTo(-8,0),L.lineTo(0,-K),L.lineTo(8,0),L.closePath(),L.fillStyle=q===7?"#aa4124":Tn,L.fill(),L.beginPath(),L.moveTo(0,0),L.lineTo(0,-K+4),L.lineTo(6,0),L.fillStyle=Hi,L.fill()}L.font="bold 23px Georgia",L.fillStyle=Tn,L.fillText("N",0,-73),L.restore()}else G(B/2,27,24,Tn,Hi),L.fillStyle=Hi,L.font="bold 29px monospace",L.fillText("N",B/2,28)}return{show:M,lots:u}}var Ge=i=>document.getElementById(i),Nt=new WebAssembly.Instance(new WebAssembly.Module(window.neeram.core),{env:{cosf:Math.cos,sinf:Math.sin,atan2f:Math.atan2,memset:(i,e,t)=>(new Uint8Array(Nt.memory.buffer).fill(e,i,i+t),i),memcpy:(i,e,t)=>(new Uint8Array(Nt.memory.buffer).copyWithin(i,e,e+t),i)}}).exports,Jt=new fo,At=new Ot(57,1,7,155e3);At.up.set(0,0,1);var Ju=document.createElement("canvas"),nd;try{window.neeram.compat||(nd=Ju.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"}))}catch{}var vn=!nd,sn=vn?await _p(Ju):new _c({canvas:Ju,context:nd,antialias:!1,alpha:!1,powerPreference:"high-performance"});document.body.dataset.renderer=vn?"cpu":"webgl2";vn&&(document.getElementById("quality").querySelector("h2").textContent="Compatibility mode",document.querySelectorAll("#quality button[data-level] span").forEach((i,e)=>{i.textContent=["Low","Medium","High","Maximum"][e];let t=document.createElement("em");t.textContent="CPU rendering \xB7 up to "+["0.2","0.3","0.5","0.85"][e]+" megapixels",i.append(t)}));sn.shadowMap.enabled=!0;sn.shadowMap.type=bs;sn.toneMapping=Dl;sn.outputColorSpace=It;document.body.append(sn.domElement);var it=0,ma=!1,zc=0;try{let i=localStorage.getItem("signal.graphics");["0","1","2","3"].includes(i)&&(it=+i)}catch{}vn&&(it=0);var a0=vn?null:Cc(sn,Jt,it);a0?.catch(()=>{});var Xi=1,ga=0,xa=0,Wr=!0;try{Wr=localStorage.getItem("signal.adaptive")!=="off"}catch{}function $M(i){if(!Wr||document.hidden||i<=1||i>160||(ga+=i,++xa<75))return;let e=ga/xa,t=[16.7,16.7,16.7,34][it];xa=ga=0;let n=e>t*1.17?Math.max(.62,Xi-.075):e<t*.86?Math.min(1,Xi+.04):Xi;n!==Xi&&(Xi=n,Xc())}function Xc(){let i=innerWidth,e=innerHeight;vn?sn.setSize(i,e,it,Xi):(sn.setPixelRatio(Xi*Math.min(devicePixelRatio,[1,1.25,2,1/0][it],3840/i,2160/e,Math.sqrt([65e4,135e4,37e5,8294400][it]/(i*e)))),sn.setSize(i,e)),At.aspect=i/e,At.updateProjectionMatrix()}Xc();addEventListener("resize",Xc);var qt=vi(Nt,Jt),e_=new k,jt=Hm(Jt),t_=jt.material,Hc=vn?()=>sn.render(Jt,At,jt):zm(sn,Jt,At,jt);await Hc.ready;var Qu=[new ar(1,1,1,1,.044),new tn(.5,14,10),new zt(.5,.5,1,24).rotateX(Math.PI/2)],l0=[new mn,new tn(.5,7,5),new zt(.5,.5,1,8).rotateX(Math.PI/2)],n_=[l0[0],new tn(.5,5,3),new zt(.5,.5,1,6).rotateX(Math.PI/2)],Wc=new De,kc=new Le,dt=new Float32Array(Nt.memory.buffer,Nt.parts(),2e4*17);function c0(i,e){let t=dt;Wc.set(t[e+8]*t[e+5],-t[e+11]*t[e+6],t[e+14]*t[e+7],t[e+2],-t[e+9]*t[e+5],t[e+12]*t[e+6],-t[e+15]*t[e+7],-t[e+3],t[e+10]*t[e+5],-t[e+13]*t[e+6],t[e+16]*t[e+7],t[e+4],0,0,0,1),kc.setHex(t[e+1]),t[e+1]===13578e3&&kc.multiplyScalar(2.1),i.setMatrixAt(i.count,Wc),i.setColorAt(i.count++,kc)}var Yu=[Qu[0],Qu[1],new zt(.5,.5,1,12).rotateX(Math.PI/2)].map(i=>{let e=new _n(i,t_,320);return e.frustumCulled=!1,e.setColorAt(0,kc),e.castShadow=e.receiveShadow=!0,e.instanceMatrix.setUsage(mi),Jt.add(e),e}),i_=Wp(Jt);function r_(i){for(let e of Yu)e.count=0;for(let e=(i-4)*17;e<i*17;e+=17)c0(Yu[dt[e]],e);for(let e of Yu)e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}var Vc=new ut;Jt.add(Vc);var $u=[];function s_(i){for(let o of $u)o&&(o.present=!1);let e=Nt.yardParts();for(let o of Vc.children)o.dispose();Vc.clear();let t=new Map,n=!1,r=i[3],s=i[4];for(let o=0;o<e*17;o+=17){let a=dt[o+1];if(a>=65792&&a<65803){let A=a-65792,C=$u[A]??=vi(Nt,Jt,A);C.present=!0,C.group.position.set(dt[o+2],-dt[o+3],dt[o+4]),Wc.set(dt[o+8],-dt[o+11],dt[o+14],0,-dt[o+9],dt[o+12],-dt[o+15],0,dt[o+10],-dt[o+13],dt[o+16],0,0,0,0,1),C.group.quaternion.setFromRotationMatrix(Wc);continue}if(a===2649975)continue;let l=dt[o+2],c=dt[o+3],h=dt[o+4],u=dt[o];if(l===15900&&c===-45300&&u===2&&dt[o+5]===960&&(n=!0),n&&l===16373&&c===-45300&&h===146&&(n=!1),n||c<-39820&&c>-40090&&l>-3e3&&l<5340&&u===0&&Math.abs(l-r)<1700&&(dt[o+6]===183&&h===241||dt[o+6]===8&&h===218)||u===0&&dt[o+6]===94&&h===227&&c<-41600&&c>-41860&&Math.hypot(r-l,s-c)<3200)continue;let d=Math.hypot(r-l,s-c),f=Math.max(dt[o+5],dt[o+6],dt[o+7]),g=Math.min(dt[o+5],dt[o+6],dt[o+7]);if(d>3e3&&f/d<[.014,.007,.003,.0016][it]||(vn||it===0)&&d>14500&&f<530)continue;let x=f>6400,m=u===1&&(a===3309655||a===1529924),p=a===5593440||a===6316388?1:a===13608058||a===13018234?2:(a===2307912||a===4543579||a===11714748)&&d<4200?4:(a===1273966||a===7947832||a===12010793||a===13255463)&&d<5100?3:0,_=vn||x||m?0:u?d<850&&f<215&&it>0?2:d>[1900,3450,6200,9700][it]?0:1:d<[480,850,1260,1720][it]&&g>3&&f<400?2:0,S=!x&&d<[2250,3750,5550,7600][it]&&f>9&&h>1&&g>2,M=d<4300||x?0:1+(l>r?1:0)+(c>s?2:0),w=p*256+M*32+u*8+_*2+(S?1:0);t.has(w)||t.set(w,{layer:p,type:u,detail:_,shadow:S,ids:[]}),t.get(w).ids.push(o)}for(let{layer:o,type:a,detail:l,shadow:c,ids:h}of t.values()){let u=(l===2?Qu:l===1?l0:n_)[a],d=new _n(u,jt.surfaces[o],h.length);d.count=0,d.castShadow=c,d.receiveShadow=!0;for(let f of h)c0(d,f);d.computeBoundingSphere(),Vc.add(d)}jt.lamps(dt,e)}var ed=-1,Qm=1e8,$m=1e8,e0=["KADAL STORES","COIR & CO.","MALABAR TEA","CASHEW HOUSE","SAGAR LODGE","CAFE MONSOON","SILK & SPICE","KUMAR STORES"],id=new ut;Jt.add(id);var Zu=new Map;function t0(i,e,t,n,r,s,o){let a=i+o;if(!Zu.has(a)){let d=function(){return(u=Math.imul(1664525,u)+1013904223>>>0)/4294967296},c=document.createElement("canvas");c.width=2048,c.height=256;let h=c.getContext("2d");h.scale(2,2),h.fillStyle=o,h.fillRect(0,0,1024,128),h.strokeStyle="#ffcf78",h.lineWidth=4,h.strokeRect(6,6,1012,116),h.fillStyle="#fff5df",h.textAlign="center",h.font="bold 73px Georgia",h.fillText(i,512,90,975);let u=874;for(let g=0;g<8200;g++)h.fillStyle=d()>.44?"#ead0aaa1":"#03130e80",h.globalAlpha=d()*.64,h.fillRect(d()*1024,d()*128,d()*2,d()*3);let f=new nr(c);f.colorSpace=It,f.anisotropy=4,Zu.set(a,new bn({map:f,roughness:.8,color:14205861,emissiveMap:f,emissive:4732450}))}let l=new Ve(o_,Zu.get(a));l.position.set(e,-t,n),l.scale.set(r,82,1),l.rotation.order="ZXY",l.rotation.x=Math.PI/2,l.rotation.z=s?0:Math.PI,id.add(l)}var o_=new kt;function a_(i){let e=i[12],t=i[13],n=i[91]+(i[25]===5?1e6+1e5*i[49]:0);if(!(ed===n&&(Qm-e)**2+($m-t)**2<1450**2)&&(Qm=e,$m=t,ed=n,s_(i),l_(Gc.lots,i,it),jt.plant(Gc.lots,i,it),id.clear(),!i[79])){e>49e3&&t<-3e4&&t0("NEERAM COIR MILL",64200,-38510,546,1100,!1,"#914324");for(let[r,s,o,a,l,c,h]of Gc.lots)if(!(Math.abs(s-e)>8500||Math.abs(o-t)>8500)&&(r===3||r===11||r===12)){let u=o===-39310&&r===3?{[-2220]:"HARBOUR ARMS",[-860]:"KAVERI MEALS",1860:"INLET MOTORS",3220:"MARIGOLD TAILORS"}[s]||e0[h%8]:s===55600?"CAPE ROAD FUELS":s===-16450&&o===-45200?"NEERAM ICE WORKS":r===11?"MEERA RADIO WORKS":r===12?"NEERAM FERRY":e0[h%8];t0(u,s+(r===11?123:0),o+(h<8?-1:1)*(l+63),288,Math.min(a*1.85,r===11?860:932),h>=8,r===11?"#105653":h%2?"#933f27":"#192f38")}}}var ks={KeyB:536870912,KeyT:134217728,KeyJ:268435456,KeyF:16777216,KeyQ:33554432,KeyN:67108864,KeyM:4096,Enter:8192,KeyC:16384,KeyW:1,KeyS:2,KeyA:4,KeyD:8,ShiftLeft:16,ShiftRight:16,Space:32,KeyE:64,KeyR:128,ArrowLeft:256,ArrowRight:512,ArrowUp:1024,ArrowDown:2048};for(let i=0;i<9;i++)ks["Digit"+(i+1)]=32768<<i;var dr=0,Si=0,Nn=0,si=0,oi=0,bi=!1,l_=Pm(Jt),Gc=Jm(Nt,i=>{Nn|=i});addEventListener("keydown",i=>{i.key==="Escape"&&!Ge("map").hidden&&(Nn|=4096),ks[i.code]&&!i.metaKey&&!i.ctrlKey&&(i.preventDefault(),Si|=ks[i.code],i.repeat||(Nn|=ks[i.code]))});addEventListener("keyup",i=>{Si&=~ks[i.code]});addEventListener("blur",()=>{bi=!1,Si=Nn=si=oi=0});var Xn=sn.domElement;Xn.addEventListener("webglcontextlost",()=>{try{localStorage.setItem("signal.graphics",String(Math.max(0,it-1)))}catch{}Xn.style.visibility="hidden",Ge("err").dataset.lost="yes",Ge("err").textContent="The picture stopped because graphics memory ran out. Press K to save, then reload the page. It will start one picture level lower."});Xn.addEventListener("webglcontextrestored",()=>{Xn.style.visibility="",delete Ge("err").dataset.lost,Ge("err").textContent="";try{localStorage.setItem("signal.graphics",String(it))}catch{}Cc(sn,Jt,it,!0)});Xn.onwheel=i=>{qt.active()&&(i.preventDefault(),qt.zoom(i.deltaY))};Xn.onpointerdown=i=>{Xn.setPointerCapture(i.pointerId),bi=!0};Xn.onpointerup=Xn.onpointercancel=()=>bi=!1;Xn.onpointermove=i=>{bi&&qt.active()?qt.orbit(i.movementX*.009,i.movementY*.006):bi&&(si+=i.movementX*.006,oi+=i.movementY*.005)};Ge("expand").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.fullscreenEnabled||(Ge("expand").hidden=!0);var qc=[[["WASD","Move"],["Shift","Run"],["Space","Climb"],["E","Ride"],["T","Talk"],["U","Punch"],["X","Draw"],["Tab","Gear"],["\u2191","Phone"]],[["W / S","Throttle / reverse"],["A / D","Steer"],["Shift","Wheelie"],["Space","Brake \xB7 slide"],["E","Get off"],["N","Radio"],["\u2191","Phone"]]];qc.push([["WASD","Move"],["Shift","Run"],["R","Back to stairs"]]);qc.push([["Click","Fire"],["Right drag","Look"],["R","Reload"],["Z","Switch"],["X","Holster"]]);qc.push([["W / S","Drive / reverse"],["A / D","Steer"],["Space","Brake"],["Shift","Horn"],["E","Exit"],["N","Radio"]]);var Ku=["","<b>Space</b> Climb ledge","<b>E</b> Get off","","Climbing\u2026","Brake or find more space","<b>E</b> Ride motorbike","<b>E</b> Drive car","<b>E</b> Exit car","Stop and find a clear door","<b>E</b> Hail car","Car stopping \xB7 approach a door","<b>U</b> Punch"],gt=new Float32Array(Nt.memory.buffer,Nt.statusData(),116),Xr=Ip(Nt,gt),c_=Pp(Jt,Xr,gt);Gu.push((i,e)=>Lm(i,e,Xr),(i,e)=>Lp(i,e,Xr));Dp(Xr);var n0=$p(Nt,gt,Jt,qt,()=>{Si=Nn=si=oi=0,bi=!1},Xr),ur=Im(Nt,Jt,qt,Xn,At,gt,()=>{Si=Nn=si=oi=0,bi=!1}),Un=ur.s,ju=Um(gt,Un,Xr,{look(i,e){si+=i,oi+=e},aim:ur.aim}),h_=vn?()=>{}:Nm(Jt,jt.uniforms),u_=matchMedia("(prefers-reduced-motion: reduce)"),Vs=document.createElement("div");Vs.id="marque";Vs.hidden=!0;Ge("hud").append(Vs);var i0=-1,r0=-1,Os=Tm(Nt,Jt,qt);function va(i){i!==it&&(it=i,Xi=1,xa=ga=0,vn||Promise.all([Iu(i),Cc(sn,Jt,i)]).catch(()=>{Ge("err").textContent="Unable to load higher resolution materials."})),sn.shadowMap.type=i>=2?bs:Tl,ed=-1,Xc();let e=jt.sun.shadow,t=[768,1536,2560,4096][it];e.mapSize.x!==t&&(e.mapSize.set(t,t),e.map&&(e.map.dispose(),e.map=null)),document.querySelectorAll("#quality button[data-level]").forEach((r,s)=>r.setAttribute("aria-pressed",String(s===i)));let n=sn.domElement;Ge("renderSize").textContent="3D view  \xB7  "+n.width+" \xD7 "+n.height+" px";try{vn||localStorage.setItem("signal.graphics",String(i))}catch{}}var _i=Ge("quality");function h0(){_i.hidden&&(gt[16]||gt[25]||!Ge("saves").hidden)||(bi=!1,Si=Nn=si=oi=0,_i.hidden=!_i.hidden,Ge("hud").inert=!_i.hidden,_i.hidden||va(it))}Ge("openQuality").onclick=Ge("backQuality").onclick=h0;Ge("monitor").onclick=()=>{ma=!ma,Ge("monitor").setAttribute("aria-pressed",String(ma)),Ge("perf").hidden=!ma};for(let i of document.querySelectorAll("#quality button[data-level]"))i.onclick=()=>va(+i.dataset.level);var s0=Bm(At,Xn,Nt.lensRange,()=>!gt[16]&&!gt[25]&&!gt[79]&&_i.hidden&&Ge("saves").hidden,()=>(bi=!1,Si=Nn=si=oi=0,qt.active()&&qt.toggle(gt),{yaw:gt[9],pitch:gt[15],aim:gt[97]>=0?129:gt[10]?120:112,distance:gt[97]>=0?710:gt[10]?464:310}),rd);addEventListener("keydown",i=>{if(!(i.ctrlKey||i.metaKey||i.altKey)){if(_i.hidden&&Ge("saves").hidden){if((gt[97]>=0||Un[0]||Un[3])&&i.code==="KeyV")return;if(i.code==="KeyV"||qt.active()&&i.code==="Escape"){i.repeat||qt.toggle(gt);return}qt.active()&&ks[i.code]&&qt.toggle(gt)}if(i.code==="KeyG"||!_i.hidden){if(i.stopImmediatePropagation(),i.repeat)return;(i.code==="KeyG"||i.code==="Escape")&&h0(),/^Digit[1234]$/.test(i.code)&&va(Number(i.code.slice(-1))-1)}else i.code==="KeyH"&&!i.repeat&&!gt[25]&&!gt[16]&&Ge("saves").hidden&&Ge("hud").classList.toggle("clearView")}},!0);var td=Ge("adaptive");td.setAttribute("aria-pressed",String(Wr));td.onclick=()=>{Wr=!Wr,td.setAttribute("aria-pressed",String(Wr));try{localStorage.setItem("signal.adaptive",Wr?"on":"off")}catch{}Xi=1,ga=xa=0,va(it)};va(it);Fm();var o0=["Local time","Monsoon","Moonlight"];function rd(){gt[16]||gt[25]||!_i.hidden||!Ge("saves").hidden||gt[79]||(dr=(dr+1)%3,Ge("weather").setAttribute("aria-label",o0[dr]+"  \xB7  P"),Ge("forecast").textContent=o0[dr],Ge("forecast").getAnimations().forEach(i=>i.cancel()),Ge("forecast").animate([{opacity:1},{opacity:0}],{duration:200,delay:1050,fill:"backwards"}))}Ge("weather").onclick=rd;addEventListener("keydown",i=>{i.code==="KeyP"&&!i.repeat&&!i.ctrlKey&&!i.metaKey&&rd()});var d_=Km(Nt,i=>{Nn|=i}),qi=performance.now(),Wi=-1,ri=-1,u0=!1,f_=Zm(Nt,gt,()=>{Si=Nn=si=oi=0,bi=!1,Wi=-1,qi=performance.now()});function zs(i){if(ju.read(),n0.open()||!_i.hidden||f_()){ur.stop(),qi=i,requestAnimationFrame(zs);return}if(s0.active()){ur.stop(),qi=i,s0.show(gt,(c,h,u)=>{jt.update(gt,At,vn?0:it,dr,Un[880]),Hc(it,!1,!1,c,h,u)}),requestAnimationFrame(zs);return}let e=i-qi;$M(e),e>0&&e<300&&(zc=zc?.92*zc+.08*1e3/e:1e3/e);let t=Nt.update(Math.max((i-qi)*.001,0),Si|Nn|ju.bits(),si,oi,...ur.args(dr));qi=i,si=oi=Nn=0,r_(t),Nt.statusData(),Nt.walkers();let n=gt;if(i_(n),Nt.traffic(),n0.tick(Un,Os.buffer),Xr.tick(),Gc.show(n,Un,Os.buffer),n[16]){ur.stop(),requestAnimationFrame(zs);return}a_(n),Ge("radar").style.visibility=n[79]?"hidden":"",Ge("journal").style.display=n[79]?"none":"",Ge("area").textContent=n[79]?"Relay room":Ge("area").textContent,At.position.set(n[0],-n[1],n[2]),At.lookAt(n[3],-n[4],n[5]),qt.pose(n,At,Un[21]);let r=n[100]?51+Math.min(13,n[7]*.0024):n[97]>=0?55+Math.min(7,n[7]*.0032):Un[10]>=0?39:Un[0]?Un[894]?39:46:qt.active()?47:n[25]?57:50.6+Math.min(1,n[7]/1260)*7+(n[10]?Math.max(0,Math.min(1,(n[7]-1260)/2100))*6:0);At.fov!==r&&(At.fov=r,At.updateProjectionMatrix()),n[10]&&!n[25]&&!qt.active()&&At.rotateZ(n[95]*-.036);let s=u_.matches||n[25]||qt.active()?0:n[110]*.02+(n[10]&&n[97]<0?Math.max(0,n[7]-2e3)*7e-7:0);if(s>1e-5){let c=i*.001;At.rotateX(s*Math.sin(c*71)*Math.cos(c*23)),At.rotateY(s*.8*Math.sin(c*59+1)*Math.cos(c*31)),At.rotateZ(s*.9*Math.sin(c*47+2))}jt.update(n,At,vn?0:it,dr,Un[880],qt.active()),ur.people(it),Os.sync(n,it),ca.value.set(jt.sun.position.x-jt.sun.target.position.x,jt.sun.position.y-jt.sun.target.position.y,jt.sun.position.z-jt.sun.target.position.z,0),ca.value.normalize(),ca.value.w=Math.min(1.2,jt.sun.intensity/5.4),cr.value=xt.clamp(cr.value+(jt.uniforms.rain.value>cr.value?.1:-.033)*Math.min(.1,Math.max(0,e*.001)),0,1);for(let c of $u)if(c&&(c.group.visible=c.present&&c.group.position.distanceTo(At.position)<[2750,4450,6400,8200][it],c.group.visible)){let h=Math.hypot(c.group.position.x-n[12],c.group.position.y+n[13]);c.idle(i*.001,c.group.position.distanceTo(At.position),0,h<620?e_.set(n[12],-n[13],n[11]+150):null)}let o=n[100],a=n[101];(o!==i0||a!==r0)&&(Wi=-1,i0=o,r0=a,Vs.hidden=!o,Vs.textContent=Gr[o],Vs.dataset.car=o),(Wi!==n[6]||Wi===-1||n[29])&&(Wi=n[29]?-1:n[79]?0:n[6],Ge("prompt").innerHTML=Ku[Wi]||"",Ge("prompt").style.display=Ku[Wi]?"flex":"none",Wi===7&&a&&(Ge("prompt").innerHTML="<b>E</b> Drive "+Gr[a]),Wi===10&&a&&(Ge("prompt").innerHTML="<b>E</b> Hail "+Gr[a])),n[6]===7&&Os.buffer[1]>=0&&Os.buffer[8+12*Os.buffer[1]+9]&&(Ge("prompt").innerHTML="<b>E</b> Board\u3000<b>Shift E</b> Pull driver out"),o===9&&n[6]===8&&(Ge("prompt").innerHTML="<b>E</b> Disembark at Fish landing"),o===7&&n[6]===8&&(Ge("prompt").innerHTML="<b>E</b> Get off"),o&&o<4&&n[97]!==34&&n[6]===8&&(Ge("prompt").innerHTML=n[7]<2?"<b>E</b> Exit &nbsp; <b>C</b> Change supercar":Ku[8]),ri!==(n[79]?2:n[97]>=0?4:Un[0]?3:n[10])&&(ri=n[79]?2:n[97]>=0?4:Un[0]?3:n[10],Ge("keys").innerHTML=qc[ri].map(([c,h])=>"<span><b>"+c+"</b>"+h+"</span>").join("")+(ri===3?"":'<span id="view"><b>\u2194</b> Look</span>')),Ge("dash").hidden=ri!==1&&ri!==4;let l=Ge("dash").querySelector("svg");if(l.dataset.kind!==String(o?5:ri)&&(l.dataset.kind=o?5:ri,l.querySelectorAll("text").forEach((c,h)=>c.textContent=h*(o&&o<4?40:20))),ri===1||ri===4){let c=n[7]*.036;Ge("speed").textContent=(ri===4?n[98]<-2?"R  ":n[7]<2?"P  ":"D  ":"")+Math.round(c)+" km/h",Ge("pointer").setAttribute("transform","rotate("+(Math.min(240,c*(o&&o<4?1:2))-120)+")")}At.updateMatrixWorld(),c_(At),h_(n,e),ju.label(),n[96]=+(!n[79]&&dr===1),d_(n,At),ur.draw(),u0&&(Hc(it,qt.active()||!!n[25],n[79]&&n[92]<0),ma&&(Ge("perf").textContent=(vn?"CPU \xB7 ":"")+["Low","Medium","High","Ultra"][it]+" \xB7 "+Math.round(zc)+" FPS \xB7 "+Math.round(sn.info.render.triangles/1e3)+"k tris"),Ge("err").dataset.lost||(Ge("err").textContent=""),requestAnimationFrame(zs))}zs(qi);await a0;var{arrived:p_}=window.neeram;await Promise.all([Hc.warm?.(it,p_,20),Promise.race([Iu(it).catch(()=>{}),new Promise(i=>setTimeout(i,4e3))])]);u0=!0;Si=Nn=si=oi=0;qi=performance.now();zs(qi);window.neeram.load&&Ge("saveButton").click();delete window.neeram;
