var ja="171";var id=0,$c=1,rd=2;var cs=1,Ja=2,ri=3,bi=0,Ot=1,it=2,Jn=0,ur=1,Ki=2,eh=3,th=4,sd=5,Wi=100,od=101,ad=102,ld=103,cd=104,hd=200,ud=201,dd=202,fd=203,ya=204,_a=205,pd=206,md=207,gd=208,xd=209,vd=210,yd=211,_d=212,Md=213,bd=214,Qa=0,$a=1,el=2,dr=3,tl=4,nl=5,il=6,rl=7,nh=0,Sd=1,wd=2,Ti=0,Td=1,Ad=2,Ed=3,sl=4,Cd=5,Rd=6,Id=7,Hc="attached",xo="detached",ih=300,Mr=301,br=302,ol=303,al=304,vo=306,Zn=1e3,$n=1001,Ma=1002,qt=1003,Pd=1004;var yo=1005;var yt=1006,ll=1007;var En=1008;var Fn=1009,rh=1010,sh=1011,hs=1012,cl=1013,si=1014,nn=1015,Ht=1016,hl=1017,ul=1018,Sr=1020,oh=35902,ah=1021,lh=1022,Zt=1023,ch=1024,hh=1025,hr=1026,fr=1027,dl=1028,fl=1029,uh=1030,pl=1031;var ml=1033,_o=33776,Mo=33777,bo=33778,So=33779,gl=35840,xl=35841,vl=35842,yl=35843,_l=36196,Ml=37492,bl=37496,Sl=37808,wl=37809,Tl=37810,Al=37811,El=37812,Cl=37813,Rl=37814,Il=37815,Pl=37816,Ll=37817,Dl=37818,Ul=37819,Nl=37820,Fl=37821,wo=36492,Bl=36494,Ol=36495,dh=36283,zl=36284,kl=36285,Vl=36286;var zs=2300,ba=2301,va=2302,Gc=2400,Wc=2401,Xc=2402;var Ld=3200,Dd=3201;var fh=0,Ud=1,Ai="",Et="srgb",Si="srgb-linear",ks="linear",ft="srgb";var cr=7680;var qc=519,Nd=512,Fd=513,Bd=514,ph=515,Od=516,zd=517,kd=518,Vd=519,Sa=35044,To=35048;var mh="300 es",ei=2e3,Vs=2001,wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yu=1234567,Ns=Math.PI/180,pr=180/Math.PI;function ti(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function gh(i,e){return(i%e+e)%e}function om(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function am(i,e,t){return i!==e?(t-i)/(e-i):0}function Fs(i,e,t){return(1-t)*i+t*e}function lm(i,e,t,n){return Fs(i,e,1-Math.exp(-t*n))}function cm(i,e=1){return e-Math.abs(gh(i,e*2)-e)}function hm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function um(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function dm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fm(i,e){return i+Math.random()*(e-i)}function pm(i){return i*(.5-Math.random())}function mm(i){i!==void 0&&(yu=i);let e=yu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gm(i){return i*Ns}function xm(i){return i*pr}function vm(i){return(i&i-1)===0&&i!==0}function ym(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _m(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mm(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Yn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var mt={DEG2RAD:Ns,RAD2DEG:pr,generateUUID:ti,clamp:Je,euclideanModulo:gh,mapLinear:om,inverseLerp:am,lerp:Fs,damp:lm,pingpong:cm,smoothstep:hm,smootherstep:um,randInt:dm,randFloat:fm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:xm,isPowerOfTwo:vm,ceilPowerOfTwo:ym,floorPowerOfTwo:_m,setQuaternionFromProperEuler:Mm,normalize:dt,denormalize:Yn},Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=r[0],m=r[3],f=r[6],_=r[1],b=r[4],v=r[7],E=r[2],C=r[5],R=r[8];return s[0]=o*x+a*_+l*E,s[3]=o*m+a*b+l*C,s[6]=o*f+a*v+l*R,s[1]=c*x+h*_+u*E,s[4]=c*m+h*b+u*C,s[7]=c*f+h*v+u*R,s[2]=d*x+p*_+g*E,s[5]=d*m+p*b+g*C,s[8]=d*f+p*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,p=c*s-o*l,g=t*u+n*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=d*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pc.makeScale(e,t)),this}rotate(e){return this.premultiply(pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pc=new Ze;function xh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){let i=Qr("canvas");return i.style.display="block",i}var _u={};function wr(i){i in _u||(_u[i]=!0,console.warn(i))}function Gd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Wd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Xd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Mu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bm(){let i={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ft&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(r.r=Jr(r.r),r.g=Jr(r.g),r.b=Jr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ai?ks:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Si]:{primaries:e,whitePoint:n,transfer:ks,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:Mu,fromXYZ:bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var nt=bm();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Jr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,wa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Or===void 0&&(Or=Qr("canvas")),Or.width=e.width,Or.height=e.height;let n=Or.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Or}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,Hs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=ti(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(mc(r[o].image)):s.push(mc(r[o]))}else s=mc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wm=0,bt=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,r=$n,s=yt,o=En,a=Zt,l=Fn,c=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ti(),this.name="",this.source=new Hs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zn:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zn:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bt.DEFAULT_IMAGE=null;bt.DEFAULT_MAPPING=ih;bt.DEFAULT_ANISOTROPY=1;var et=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,v=(p+1)/2,E=(f+1)/2,C=(h+d)/4,R=(u+x)/4,S=(g+m)/4;return b>v&&b>E?b<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(b),r=C/n,s=R/n):v>E?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=C/r,s=S/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=R/s,r=S/s),this.set(n,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new bt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Hs(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Ta{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gs=class extends bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $r=class extends bt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*x,_=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let E=Math.sqrt(b),C=Math.atan2(E,f*_);m=Math.sin(m*C)/E,a=Math.sin(a*C)/E}let v=a*_;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),d=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gc.copy(this).projectOnVector(e),this.sub(gc)}reflect(e){return this.sub(gc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new O,Su=new Kn,jn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Wn):Wn.fromBufferAttribute(s,o),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qo.copy(n.boundingBox)),qo.applyMatrix4(e.matrixWorld),this.union(qo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),Yo.subVectors(this.max,Es),zr.subVectors(e.a,Es),kr.subVectors(e.b,Es),Vr.subVectors(e.c,Es),Bi.subVectors(kr,zr),Oi.subVectors(Vr,kr),sr.subVectors(zr,Vr);let t=[0,-Bi.z,Bi.y,0,-Oi.z,Oi.y,0,-sr.z,sr.y,Bi.z,0,-Bi.x,Oi.z,0,-Oi.x,sr.z,0,-sr.x,-Bi.y,Bi.x,0,-Oi.y,Oi.x,0,-sr.y,sr.x,0];return!xc(t,zr,kr,Vr,Yo)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,zr,kr,Vr,Yo))?!1:(Zo.crossVectors(Bi,Oi),t=[Zo.x,Zo.y,Zo.z],xc(t,zr,kr,Vr,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},pi=[new O,new O,new O,new O,new O,new O,new O,new O],Wn=new O,qo=new jn,zr=new O,kr=new O,Vr=new O,Bi=new O,Oi=new O,sr=new O,Es=new O,Yo=new O,Zo=new O,or=new O;function xc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){or.fromArray(i,s);let a=r.x*Math.abs(or.x)+r.y*Math.abs(or.y)+r.z*Math.abs(or.z),l=e.dot(or),c=t.dot(or),h=n.dot(or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tm=new jn,Cs=new O,vc=new O,mn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cs.subVectors(e,this.center);let t=Cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Cs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cs.copy(e.center).add(vc)),this.expandByPoint(Cs.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},mi=new O,yc=new O,Ko=new O,zi=new O,_c=new O,jo=new O,Mc=new O,mr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yc.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(yc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ko),a=zi.dot(this.direction),l=-zi.dot(Ko),c=zi.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yc).addScaledVector(Ko,d),p}intersectSphere(e,t){mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),r=mi.dot(mi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,r,s){_c.subVectors(t,e),jo.subVectors(n,e),Mc.crossVectors(_c,jo);let o=this.direction.dot(Mc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,e);let l=a*this.direction.dot(jo.crossVectors(zi,jo));if(l<0)return null;let c=a*this.direction.dot(_c.cross(zi));if(c<0||l+c>o)return null;let h=-a*zi.dot(Mc);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,d,p,g,x,m)}set(e,t,n,r,s,o,a,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Hr.setFromMatrixColumn(e,0).length(),s=1/Hr.setFromMatrixColumn(e,1).length(),o=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Am,e,Em)}lookAt(e,t,n){let r=this.elements;return Sn.subVectors(e,t),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),ki.crossVectors(n,Sn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),ki.crossVectors(n,Sn)),ki.normalize(),Jo.crossVectors(Sn,ki),r[0]=ki.x,r[4]=Jo.x,r[8]=Sn.x,r[1]=ki.y,r[5]=Jo.y,r[9]=Sn.y,r[2]=ki.z,r[6]=Jo.z,r[10]=Sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],_=n[3],b=n[7],v=n[11],E=n[15],C=r[0],R=r[4],S=r[8],y=r[12],M=r[1],L=r[5],U=r[9],w=r[13],D=r[2],I=r[6],T=r[10],N=r[14],A=r[3],z=r[7],V=r[11],q=r[15];return s[0]=o*C+a*M+l*D+c*A,s[4]=o*R+a*L+l*I+c*z,s[8]=o*S+a*U+l*T+c*V,s[12]=o*y+a*w+l*N+c*q,s[1]=h*C+u*M+d*D+p*A,s[5]=h*R+u*L+d*I+p*z,s[9]=h*S+u*U+d*T+p*V,s[13]=h*y+u*w+d*N+p*q,s[2]=g*C+x*M+m*D+f*A,s[6]=g*R+x*L+m*I+f*z,s[10]=g*S+x*U+m*T+f*V,s[14]=g*y+x*w+m*N+f*q,s[3]=_*C+b*M+v*D+E*A,s[7]=_*R+b*L+v*I+E*z,s[11]=_*S+b*U+v*T+E*V,s[15]=_*y+b*w+v*N+E*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+s*l*u-r*c*u-s*a*d+n*c*d+r*a*p-n*l*p)+x*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+m*(+t*c*u-t*a*p-s*o*u+n*o*p+s*a*h-n*c*h)+f*(-r*a*h-t*l*u+t*a*d+r*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],_=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,b=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,v=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,E=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,C=t*_+n*b+r*v+s*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/C;return e[0]=_*R,e[1]=(x*d*s-u*m*s-x*r*p+n*m*p+u*r*f-n*d*f)*R,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*f+n*l*f)*R,e[3]=(u*l*s-a*d*s-u*r*c+n*d*c+a*r*p-n*l*p)*R,e[4]=b*R,e[5]=(h*m*s-g*d*s+g*r*p-t*m*p-h*r*f+t*d*f)*R,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*f-t*l*f)*R,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*p+t*l*p)*R,e[8]=v*R,e[9]=(g*u*s-h*x*s-g*n*p+t*x*p+h*n*f-t*u*f)*R,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*f+t*a*f)*R,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*p-t*a*p)*R,e[12]=E*R,e[13]=(h*x*r-g*u*r+g*n*d-t*x*d-h*n*m+t*u*m)*R,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*R,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,p=s*h,g=s*u,x=o*h,m=o*u,f=a*u,_=l*c,b=l*h,v=l*u,E=n.x,C=n.y,R=n.z;return r[0]=(1-(x+f))*E,r[1]=(p+v)*E,r[2]=(g-b)*E,r[3]=0,r[4]=(p-v)*C,r[5]=(1-(d+f))*C,r[6]=(m+_)*C,r[7]=0,r[8]=(g+b)*R,r[9]=(m-_)*R,r[10]=(1-(d+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Hr.set(r[0],r[1],r[2]).length(),o=Hr.set(r[4],r[5],r[6]).length(),a=Hr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Xn.copy(this);let c=1/s,h=1/o,u=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,t.setFromRotationMatrix(Xn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ei){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,g;if(a===ei)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===Vs)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ei){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(o-s),d=(t+e)*c,p=(n+r)*h,g,x;if(a===ei)g=(o+s)*u,x=-2*u;else if(a===Vs)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hr=new O,Xn=new Re,Am=new O(0,0,0),Em=new O(1,1,1),ki=new O,Jo=new O,Sn=new O,wu=new Re,Tu=new Kn,Tn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tu.setFromEuler(this),this.setFromQuaternion(Tu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cm=0,Au=new O,Gr=new Kn,gi=new Re,Qo=new O,Rs=new O,Rm=new O,Im=new Kn,Eu=new O(1,0,0),Cu=new O(0,1,0),Ru=new O(0,0,1),Iu={type:"added"},Pm={type:"removed"},Wr={type:"childadded",child:null},bc={type:"childremoved",child:null},_t=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new Tn,n=new Kn,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Re},normalMatrix:{value:new Ze}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Cu,e)}rotateZ(e){return this.rotateOnAxis(Ru,e)}translateOnAxis(e,t){return Au.copy(e).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Cu,e)}translateZ(e){return this.translateOnAxis(Ru,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qo.copy(e):Qo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Rs,Qo,this.up):gi.lookAt(Qo,Rs,this.up),this.quaternion.setFromRotationMatrix(gi),r&&(gi.extractRotation(r.matrixWorld),Gr.setFromRotationMatrix(gi),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Iu),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pm),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Iu),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Rm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};_t.DEFAULT_UP=new O(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new O,xi=new O,Sc=new O,vi=new O,Xr=new O,qr=new O,Pu=new O,wc=new O,Tc=new O,Ac=new O,Ec=new et,Cc=new et,Rc=new et,Gi=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),qn.subVectors(e,t),r.cross(qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){qn.subVectors(r,t),xi.subVectors(n,t),Sc.subVectors(e,t);let o=qn.dot(qn),a=qn.dot(xi),l=qn.dot(Sc),c=xi.dot(xi),h=xi.dot(Sc),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ec.setScalar(0),Cc.setScalar(0),Rc.setScalar(0),Ec.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,n),Rc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ec,s.x),o.addScaledVector(Cc,s.y),o.addScaledVector(Rc,s.z),o}static isFrontFacing(e,t,n,r){return qn.subVectors(n,t),xi.subVectors(e,t),qn.cross(xi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),qn.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Xr.subVectors(r,n),qr.subVectors(s,n),wc.subVectors(e,n);let l=Xr.dot(wc),c=qr.dot(wc);if(l<=0&&c<=0)return t.copy(n);Tc.subVectors(e,r);let h=Xr.dot(Tc),u=qr.dot(Tc);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Xr,o);Ac.subVectors(e,s);let p=Xr.dot(Ac),g=qr.dot(Ac);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(qr,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Pu.subVectors(s,r),a=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(Pu,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(Xr,o).addScaledVector(qr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},$o={h:0,s:0,l:0};function Ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=gh(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ic(o,s,e+1/3),this.g=Ic(o,s,e),this.b=Ic(o,s,e-1/3)}return nt.toWorkingColorSpace(this,r),this}setStyle(e,t=Et){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return nt.fromWorkingColorSpace(tn.copy(this),e),Math.round(Je(tn.r*255,0,255))*65536+Math.round(Je(tn.g*255,0,255))*256+Math.round(Je(tn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(tn.copy(this),t);let n=tn.r,r=tn.g,s=tn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Et){nt.fromWorkingColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,r=tn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL($o);let n=Fs(Vi.h,$o.h,t),r=Fs(Vi.s,$o.s,t),s=Fs(Vi.l,$o.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ie;Ie.NAMES=qd;var Lm=0,ni=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lm++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=ur,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ya,this.blendDst=_a,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ya&&(n.blendSrc=this.blendSrc),this.blendDst!==_a&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==dr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},An=class extends ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_i=Dm();function Dm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(c&8388608);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Um(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Je(i,-65504,65504),_i.floatView[0]=i;let e=_i.uint32View[0],t=e>>23&511;return _i.baseTable[t]+((e&8388607)>>_i.shiftTable[t])}function Nm(i){let e=i>>10;return _i.uint32View[0]=_i.mantissaTable[_i.offsetTable[e]+(i&1023)]+_i.exponentTable[e],_i.floatView[0]}var us={toHalfFloat:Um,fromHalfFloat:Nm},Dt=new O,ea=new Te,at=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sa,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ea.fromBufferAttribute(this,t),ea.applyMatrix3(e),this.setXY(t,ea.x,ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Yn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Yn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Yn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Yn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sa&&(e.usage=this.usage),e}};var Xs=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qs=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ke=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fm=0,Dn=new Re,Pc=new _t,Yr=new O,wn=new jn,Is=new jn,Vt=new O,Qe=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xh(e)?qs:Xs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];wn.setFromBufferAttribute(s),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,wn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Is.setFromBufferAttribute(a),this.morphTargetsRelative?(Vt.addVectors(wn.min,Is.min),wn.expandByPoint(Vt),Vt.addVectors(wn.max,Is.max),wn.expandByPoint(Vt)):(wn.expandByPoint(Is.min),wn.expandByPoint(Is.max))}wn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Vt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Vt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Vt.fromBufferAttribute(a,c),l&&(Yr.fromBufferAttribute(e,c),Vt.add(Yr)),r=Math.max(r,n.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new O,l[S]=new O;let c=new O,h=new O,u=new O,d=new Te,p=new Te,g=new Te,x=new O,m=new O;function f(S,y,M){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,M),d.fromBufferAttribute(s,S),p.fromBufferAttribute(s,y),g.fromBufferAttribute(s,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[S].add(x),a[y].add(x),a[M].add(x),l[S].add(m),l[y].add(m),l[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let S=0,y=_.length;S<y;++S){let M=_[S],L=M.start,U=M.count;for(let w=L,D=L+U;w<D;w+=3)f(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let b=new O,v=new O,E=new O,C=new O;function R(S){E.fromBufferAttribute(r,S),C.copy(E);let y=a[S];b.copy(y),b.sub(E.multiplyScalar(E.dot(y))).normalize(),v.crossVectors(C,y);let L=v.dot(l[S])<0?-1:1;o.setXYZW(S,b.x,b.y,b.z,L)}for(let S=0,y=_.length;S<y;++S){let M=_[S],L=M.start,U=M.count;for(let w=L,D=L+U;w<D;w+=3)R(e.getX(w+0)),R(e.getX(w+1)),R(e.getX(w+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new at(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lu=new Re,ar=new mr,ta=new mn,Du=new O,na=new O,ia=new O,ra=new O,Lc=new O,sa=new O,Uu=new O,oa=new O,je=class extends _t{constructor(e=new Qe,t=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){sa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Lc.fromBufferAttribute(u,e),o?sa.addScaledVector(Lc,h):sa.addScaledVector(Lc.sub(t),h))}t.add(sa)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ar.copy(e.ray).recast(e.near),!(ta.containsPoint(ar.origin)===!1&&(ar.intersectSphere(ta,Du)===null||ar.origin.distanceToSquared(Du)>(e.far-e.near)**2))&&(Lu.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Lu),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,E=b;v<E;v+=3){let C=a.getX(v),R=a.getX(v+1),S=a.getX(v+2);r=aa(this,f,e,n,c,h,u,C,R,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let _=a.getX(m),b=a.getX(m+1),v=a.getX(m+2);r=aa(this,o,e,n,c,h,u,_,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,E=b;v<E;v+=3){let C=v,R=v+1,S=v+2;r=aa(this,f,e,n,c,h,u,C,R,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let _=m,b=m+1,v=m+2;r=aa(this,o,e,n,c,h,u,_,b,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Bm(i,e,t,n,r,s,o,a){let l;if(e.side===Ot?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===bi,a),l===null)return null;oa.copy(a),oa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:i}}function aa(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,na),i.getVertexPosition(l,ia),i.getVertexPosition(c,ra);let h=Bm(i,e,t,n,na,ia,ra,Uu);if(h){let u=new O;Gi.getBarycoord(Uu,na,ia,ra,u),r&&(h.uv=Gi.getInterpolatedAttribute(r,a,l,c,u,new Te)),s&&(h.uv1=Gi.getInterpolatedAttribute(s,a,l,c,u,new Te)),o&&(h.normal=Gi.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};Gi.getNormal(na,ia,ra,d.normal),h.face=d,h.barycoord=u}return h}var ln=class i extends Qe{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(u,2));function g(x,m,f,_,b,v,E,C,R,S,y){let M=v/R,L=E/S,U=v/2,w=E/2,D=C/2,I=R+1,T=S+1,N=0,A=0,z=new O;for(let V=0;V<T;V++){let q=V*L-w;for(let Z=0;Z<I;Z++){let ce=Z*M-U;z[x]=ce*_,z[m]=q*b,z[f]=D,c.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[f]=C>0?1:-1,h.push(z.x,z.y,z.z),u.push(Z/R),u.push(1-V/S),N+=1}}for(let V=0;V<S;V++)for(let q=0;q<R;q++){let Z=d+q+I*V,ce=d+q+I*(V+1),J=d+(q+1)+I*(V+1),Y=d+(q+1)+I*V;l.push(Z,ce,Y),l.push(ce,J,Y),A+=6}a.addGroup(p,A,y),p+=A,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Tr(i[t]);for(let r in n)e[r]=n[r]}return e}function Om(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var ji={clone:Tr,merge:rn},zm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zm,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=Om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ys=class extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hi=new O,Nu=new Te,Fu=new Te,Ut=class extends Ys{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ns*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(Ns*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Nu,Fu),t.subVectors(Fu,Nu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ns*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zr=-90,Kr=1,Aa=class extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ut(Zr,Kr,e,t);r.layers=this.layers,this.add(r);let s=new Ut(Zr,Kr,e,t);s.layers=this.layers,this.add(s);let o=new Ut(Zr,Kr,e,t);o.layers=this.layers,this.add(o);let a=new Ut(Zr,Kr,e,t);a.layers=this.layers,this.add(a);let l=new Ut(Zr,Kr,e,t);l.layers=this.layers,this.add(l);let c=new Ut(Zr,Kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zs=class extends bt{constructor(e,t,n,r,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Mr,super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ea=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Zs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ln(5,5,5),s=new lt({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:Jn});s.uniforms.tEquirect.value=t;let o=new je(r,s),a=t.minFilter;return t.minFilter===En&&(t.minFilter=yt),new Aa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Ks=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var js=class extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},es=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Sa,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new O,ts=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Yn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Yn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Yn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Yn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Yn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var la=new O,Bu=new O,Js=class extends _t{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,r=t.length;n<r;n++){let s=t[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let r=this.levels,s;for(s=0;s<r.length&&!(t<r[s].distance);s++);return r.splice(s,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let r=t.splice(n,1);return this.remove(r[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,r;for(n=1,r=t.length;n<r;n++){let s=t[n].distance;if(t[n].object.visible&&(s-=s*t[n].hysteresis),e<s)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){la.setFromMatrixPosition(this.matrixWorld);let r=e.ray.origin.distanceTo(la);this.getObjectForDistance(r).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){la.setFromMatrixPosition(e.matrixWorld),Bu.setFromMatrixPosition(this.matrixWorld);let n=la.distanceTo(Bu)/e.zoom;t[0].object.visible=!0;let r,s;for(r=1,s=t.length;r<s;r++){let o=t[r].distance;if(t[r].object.visible&&(o-=o*t[r].hysteresis),n>=o)t[r-1].object.visible=!1,t[r].object.visible=!0;else break}for(this._currentLevel=r-1;r<s;r++)t[r].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let r=0,s=n.length;r<s;r++){let o=n[r];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}},Ou=new O,zu=new et,ku=new et,Vm=new O,Vu=new Re,ca=new O,Dc=new mn,Hu=new Re,Uc=new mr,ns=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Hc,this.bindMatrix=new Re,this.bindMatrixInverse=new Re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ca),this.boundingBox.expandByPoint(ca)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ca),this.boundingSphere.expandByPoint(ca)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Dc.copy(this.boundingSphere),Dc.applyMatrix4(r),e.ray.intersectsSphere(Dc)!==!1&&(Hu.copy(r).invert(),Uc.copy(e.ray).applyMatrix4(Hu),!(this.boundingBox!==null&&Uc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Hc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xo?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;zu.fromBufferAttribute(r.attributes.skinIndex,e),ku.fromBufferAttribute(r.attributes.skinWeight,e),Ou.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=ku.getComponent(s);if(o!==0){let a=zu.getComponent(s);Vu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Vm.copy(Ou).applyMatrix4(Vu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},is=class extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}},ii=class extends bt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=qt,h=qt,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gu=new Re,Hm=new Re,Qs=class i{constructor(e=[],t=[]){this.uuid=ti(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Re)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Re;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Hm;Gu.multiplyMatrices(a,t[s]),Gu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ii(t,e,e,Zt,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new is),this.bones.push(o),this.boneInverses.push(new Re().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},rs=class extends at{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new Re,Wu=new Re,ha=[],Xu=new jn,Gm=new Re,Ps=new je,Ls=new mn,gn=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Gm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),Xu.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(Xu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jr),Ls.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),e.ray.intersectsSphere(Ls)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,jr),Wu.multiplyMatrices(n,jr),Ps.matrixWorld=Wu,Ps.raycast(e,ha);for(let o=0,a=ha.length;o<a;o++){let l=ha[o];l.instanceId=s,l.object=this,t.push(l)}ha.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ii(new Float32Array(r*this.count),r,this.count,dl,nn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Nc=new O,Wm=new O,Xm=new Ze,Qn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Nc.subVectors(n,t).cross(Wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Nc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xm.getNormalMatrix(e),r=this.coplanarPoint(Nc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},lr=new mn,ua=new O,Xi=class{constructor(e=new Qn,t=new Qn,n=new Qn,r=new Qn,s=new Qn,o=new Qn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],g=r[9],x=r[10],m=r[11],f=r[12],_=r[13],b=r[14],v=r[15];if(n[0].setComponents(l-s,d-c,m-p,v-f).normalize(),n[1].setComponents(l+s,d+c,m+p,v+f).normalize(),n[2].setComponents(l+o,d+h,m+g,v+_).normalize(),n[3].setComponents(l-o,d-h,m-g,v-_).normalize(),n[4].setComponents(l-a,d-u,m-x,v-b).normalize(),t===ei)n[5].setComponents(l+a,d+u,m+x,v+b).normalize();else if(t===Vs)n[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){return lr.center.set(0,0,0),lr.radius=.7071067811865476,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ua.x=r.normal.x>0?e.max.x:e.min.x,ua.y=r.normal.y>0?e.max.y:e.min.y,ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ss=class extends ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ca=new O,Ra=new O,qu=new Re,Ds=new mr,da=new mn,Fc=new O,Yu=new O,os=class extends _t{constructor(e=new Qe,t=new ss){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ca.fromBufferAttribute(t,r-1),Ra.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ca.distanceTo(Ra);e.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),da.radius+=s,e.ray.intersectsSphere(da)===!1)return;qu.copy(r).invert(),Ds.copy(e.ray).applyMatrix4(qu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=h.getX(x),_=h.getX(x+1),b=fa(this,e,Ds,l,f,_);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=fa(this,e,Ds,l,x,m);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=fa(this,e,Ds,l,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=fa(this,e,Ds,l,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function fa(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Ca.fromBufferAttribute(o,r),Ra.fromBufferAttribute(o,s),t.distanceSqToSegment(Ca,Ra,Fc,Yu)>n)return;Fc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Fc);if(!(l<e.near||l>e.far))return{distance:l,point:Yu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var Zu=new O,Ku=new O,$s=class extends os{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Zu.fromBufferAttribute(t,r),Ku.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Zu.distanceTo(Ku);e.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ia=class extends ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ju=new Re,Yc=new mr,pa=new mn,ma=new O,eo=class extends _t{constructor(e=new Qe,t=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),pa.radius+=s,e.ray.intersectsSphere(pa)===!1)return;ju.copy(r).invert(),Yc.copy(e.ray).applyMatrix4(ju);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=c.getX(g);ma.fromBufferAttribute(u,m),Ju(ma,m,l,r,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)ma.fromBufferAttribute(u,g),Ju(ma,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ju(i,e,t,n,r,s,o){let a=Yc.distanceSqToPoint(i);if(a<t){let l=new O;Yc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wt=class extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}};var qi=class extends bt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gr=class extends bt{constructor(e,t,n,r,s,o,a,l,c,h=hr){if(h!==hr&&h!==fr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===hr&&(n=si),n===void 0&&h===fr&&(n=Sr),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:qt,this.minFilter=l!==void 0?l:qt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],d=n[r+1]-h,p=(o-h)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Te:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new O,r=[],s=[],o=[],a=new O,l=new Re;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new O)}s[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Je(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Je(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},to=class extends Un{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pa=class extends to{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var ga=new O,Bc=new yh,Oc=new yh,zc=new yh,as=class extends Un{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new O){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(ga.subVectors(r[0],r[1]).add(r[0]),c=ga);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ga.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ga),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Bc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Oc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),zc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Oc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),zc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Bc.calc(l),Oc.calc(l),zc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new O().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Qu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function qm(i,e){let t=1-i;return t*t*e}function Ym(i,e){return 2*(1-i)*i*e}function Zm(i,e){return i*i*e}function Bs(i,e,t,n){return qm(i,e)+Ym(i,t)+Zm(i,n)}function Km(i,e){let t=1-i;return t*t*t*e}function jm(i,e){let t=1-i;return 3*t*t*i*e}function Jm(i,e){return 3*(1-i)*i*i*e}function Qm(i,e){return i*i*i*e}function Os(i,e,t,n,r){return Km(i,e)+jm(i,t)+Jm(i,n)+Qm(i,r)}var La=class extends Un{constructor(e=new Te,t=new Te,n=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Te){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,r.x,s.x,o.x,a.x),Os(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends Un{constructor(e=new O,t=new O,n=new O,r=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Os(e,r.x,s.x,o.x,a.x),Os(e,r.y,s.y,o.y,a.y),Os(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends Un{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends Un{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Un{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Bs(e,r.x,s.x,o.x),Bs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends Un{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Bs(e,r.x,s.x,o.x),Bs(e,r.y,s.y,o.y),Bs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Qu(a,l.x,c.x,h.x,u.x),Qu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Te().fromArray(r))}return this}},$m=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:as,CubicBezierCurve:La,CubicBezierCurve3:Da,EllipseCurve:to,LineCurve:Ua,LineCurve3:Na,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:no,SplineCurve:Ba});var cn=class i extends Qe{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(p,2));function _(){let v=new O,E=new O,C=0,R=(t-e)/n;for(let S=0;S<=s;S++){let y=[],M=S/s,L=M*(t-e)+e;for(let U=0;U<=r;U++){let w=U/r,D=w*l+a,I=Math.sin(D),T=Math.cos(D);E.x=L*I,E.y=-M*n+m,E.z=L*T,u.push(E.x,E.y,E.z),v.set(I,R,T).normalize(),d.push(v.x,v.y,v.z),p.push(w,1-M),y.push(g++)}x.push(y)}for(let S=0;S<r;S++)for(let y=0;y<s;y++){let M=x[y][S],L=x[y+1][S],U=x[y+1][S+1],w=x[y][S+1];(e>0||y!==0)&&(h.push(M,L,w),C+=3),(t>0||y!==s-1)&&(h.push(L,U,w),C+=3)}c.addGroup(f,C,0),f+=C}function b(v){let E=g,C=new Te,R=new O,S=0,y=v===!0?e:t,M=v===!0?1:-1;for(let U=1;U<=r;U++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;let L=g;for(let U=0;U<=r;U++){let D=U/r*l+a,I=Math.cos(D),T=Math.sin(D);R.x=y*T,R.y=m*M,R.z=y*I,u.push(R.x,R.y,R.z),d.push(0,M,0),C.x=I*.5+.5,C.y=T*.5*M+.5,p.push(C.x,C.y),g++}for(let U=0;U<r;U++){let w=E+U,D=L+U;v===!0?h.push(D,D+1,w):h.push(D+1,D,w),S+=3}c.addGroup(f,S,v===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var io=class i extends Qe{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),h(),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(s.slice(),3)),this.setAttribute("uv",new ke(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new O,v=new O,E=new O;for(let C=0;C<t.length;C+=3)p(t[C+0],b),p(t[C+1],v),p(t[C+2],E),l(b,v,E,_)}function l(_,b,v,E){let C=E+1,R=[];for(let S=0;S<=C;S++){R[S]=[];let y=_.clone().lerp(v,S/C),M=b.clone().lerp(v,S/C),L=C-S;for(let U=0;U<=L;U++)U===0&&S===C?R[S][U]=y:R[S][U]=y.clone().lerp(M,U/L)}for(let S=0;S<C;S++)for(let y=0;y<2*(C-S)-1;y++){let M=Math.floor(y/2);y%2===0?(d(R[S][M+1]),d(R[S+1][M]),d(R[S][M])):(d(R[S][M+1]),d(R[S+1][M+1]),d(R[S+1][M]))}}function c(_){let b=new O;for(let v=0;v<s.length;v+=3)b.x=s[v+0],b.y=s[v+1],b.z=s[v+2],b.normalize().multiplyScalar(_),s[v+0]=b.x,s[v+1]=b.y,s[v+2]=b.z}function h(){let _=new O;for(let b=0;b<s.length;b+=3){_.x=s[b+0],_.y=s[b+1],_.z=s[b+2];let v=m(_)/2/Math.PI+.5,E=f(_)/Math.PI+.5;o.push(v,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let b=o[_+0],v=o[_+2],E=o[_+4],C=Math.max(b,v,E),R=Math.min(b,v,E);C>.9&&R<.1&&(b<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function p(_,b){let v=_*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function g(){let _=new O,b=new O,v=new O,E=new O,C=new Te,R=new Te,S=new Te;for(let y=0,M=0;y<s.length;y+=9,M+=6){_.set(s[y+0],s[y+1],s[y+2]),b.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),C.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),E.copy(_).add(b).add(v).divideScalar(3);let L=m(E);x(C,M+0,_,L),x(R,M+2,b,L),x(S,M+4,v,L)}}function x(_,b,v,E){E<0&&_.x===1&&(o[b]=_.x-1),v.x===0&&v.z===0&&(o[b]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ro=class i extends io{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},so=class i extends io{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},hn=class i extends Qe{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let _=f*d-o;for(let b=0;b<c;b++){let v=b*u-s;g.push(v,-_,0),x.push(0,0,1),m.push(b/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){let b=_+c*f,v=_+c*(f+1),E=_+1+c*(f+1),C=_+1+c*f;p.push(b,v,C),p.push(v,E,C)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yt=class i extends Qe{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,d=new O,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let _=[],b=f/n,v=0;f===0&&o===0?v=.5/t:f===n&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let C=E/t;u.x=-e*Math.cos(r+C*s)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(r+C*s)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+v,1-b),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let b=h[f][_+1],v=h[f][_],E=h[f+1][_],C=h[f+1][_+1];(f!==0||o>0)&&p.push(b,v,C),(f!==n-1||l<Math.PI)&&p.push(v,E,C)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Pt=class i extends Qe{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new O,u=new O,d=new O;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,_=(r+1)*p+g;o.push(x,m,_),o.push(m,f,_)}this.setIndex(o),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var oo=class i extends Qe{constructor(e=new no(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new Te,h=new O,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(p,2));function x(){for(let b=0;b<t;b++)m(b);m(s===!1?t:0),_(),f()}function m(b){h=e.getPointAt(b/t,h);let v=o.normals[b],E=o.binormals[b];for(let C=0;C<=r;C++){let R=C/r*Math.PI*2,S=Math.sin(R),y=-Math.cos(R);l.x=y*v.x+S*E.x,l.y=y*v.y+S*E.y,l.z=y*v.z+S*E.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let b=1;b<=t;b++)for(let v=1;v<=r;v++){let E=(r+1)*(b-1)+(v-1),C=(r+1)*b+(v-1),R=(r+1)*b+v,S=(r+1)*(b-1)+v;g.push(E,C,S),g.push(C,R,S)}}function _(){for(let b=0;b<=t;b++)for(let v=0;v<=r;v++)c.x=b/t,c.y=v/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new $m[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var xn=class extends ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vn=class extends xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Oa=class extends ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},za=class extends ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function e0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ka=class extends xr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wc:s=e,a=2*t-n;break;case Xc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:o=e,l=2*n-t;break;case Xc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let E=0;E!==a;++E)s[E]=f*o[h+E]+_*o[c+E]+b*o[l+E]+v*o[u+E];return s}},Va=class extends xr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Ha=class extends xr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Nn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xa(t,this.TimeBufferType),this.values=xa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xa(e.times,Array),values:xa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ka(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case va:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return va}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&e0(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===va,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=ba;var Yi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=zs;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Nn{};Ga.prototype.ValueTypeName="color";var Wa=class extends Nn{};Wa.prototype.ValueTypeName="number";var Xa=class extends xr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Kn.slerpFlat(s,0,o,c-a,o,c,l);return s}},ao=class extends Nn{InterpolantFactoryMethodLinear(e){return new Xa(this.times,this.values,this.getValueSize(),e)}};ao.prototype.ValueTypeName="quaternion";ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Nn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=zs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends Nn{};qa.prototype.ValueTypeName="vector";var lo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ya=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Yd=new Ya,vr=class{constructor(e){this.manager=e!==void 0?e:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vr.DEFAULT_MATERIAL_NAME="__DEFAULT";var yi={},Zc=class extends Error{constructor(e,t){super(e),this.response=t}},Za=class extends vr{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=lo.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(yi[e]!==void 0){yi[e].push({onLoad:t,onProgress:n,onError:r});return}yi[e]=[],yi[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=yi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){_();function _(){u.read().then(({done:b,value:v})=>{if(b)f.close();else{x+=v.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let C=0,R=h.length;C<R;C++){let S=h[C];S.onProgress&&S.onProgress(E)}f.enqueue(v),_()}},b=>{f.error(b)})}}});return new Response(m)}else throw new Zc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{lo.add(e,c);let h=yi[e];delete yi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=yi[e];if(h===void 0)throw this.manager.itemError(e),c;delete yi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var co=class extends vr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=lo.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Qr("img");function l(){h(),lo.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var ho=class extends vr{constructor(e){super(e)}load(e,t,n,r){let s=this,o=new ii,a=new Za(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(l){let c;try{c=s.parse(l)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}c.image!==void 0?o.image=c.image:c.data!==void 0&&(o.image.width=c.width,o.image.height=c.height,o.image.data=c.data),o.wrapS=c.wrapS!==void 0?c.wrapS:$n,o.wrapT=c.wrapT!==void 0?c.wrapT:$n,o.magFilter=c.magFilter!==void 0?c.magFilter:yt,o.minFilter=c.minFilter!==void 0?c.minFilter:yt,o.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(o.colorSpace=c.colorSpace),c.flipY!==void 0&&(o.flipY=c.flipY),c.format!==void 0&&(o.format=c.format),c.type!==void 0&&(o.type=c.type),c.mipmaps!==void 0&&(o.mipmaps=c.mipmaps,o.minFilter=En),c.mipmapCount===1&&(o.minFilter=yt),c.generateMipmaps!==void 0&&(o.generateMipmaps=c.generateMipmaps),o.needsUpdate=!0,t&&t(o,c)},n,r),o}};var yr=class extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},uo=class extends yr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},kc=new Re,$u=new O,ed=new O,fo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$u.setFromMatrixPosition(e.matrixWorld),t.position.copy($u),ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ed),t.updateMatrixWorld(),kc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kc=class extends fo{constructor(){super(new Ut(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=pr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},po=class extends yr{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Kc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},td=new Re,Us=new O,Vc=new O,jc=class extends fo{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Us.setFromMatrixPosition(e.matrixWorld),n.position.copy(Us),Vc.copy(n.position),Vc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vc),n.updateMatrixWorld(),r.makeTranslation(-Us.x,-Us.y,-Us.z),td.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td)}},ls=class extends yr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new jc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},_r=class extends Ys{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Jc=class extends fo{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mo=class extends yr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new Jc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ka=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},go=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=nd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function nd(){return performance.now()}var _h="\\[\\]\\.:\\/",t0=new RegExp("["+_h+"]","g"),Mh="[^"+_h+"]",n0="[^"+_h.replace("\\.","")+"]",i0=/((?:WC+[\/:])*)/.source.replace("WC",Mh),r0=/(WCOD+)?/.source.replace("WCOD",n0),s0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mh),o0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mh),a0=new RegExp("^"+i0+r0+s0+o0+"$"),l0=["material","materials","bones","map"],Qc=class{constructor(e,t,n){let r=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t0,"")}static parseTrackName(e){let t=a0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);l0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=Qc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cy=new Float32Array(1);function bh(i,e,t,n){let r=c0(n);switch(t){case ah:return i*e;case ch:return i*e;case hh:return i*e*2;case dl:return i*e/r.components*r.byteLength;case fl:return i*e/r.components*r.byteLength;case uh:return i*e*2/r.components*r.byteLength;case pl:return i*e*2/r.components*r.byteLength;case lh:return i*e*3/r.components*r.byteLength;case Zt:return i*e*4/r.components*r.byteLength;case ml:return i*e*4/r.components*r.byteLength;case _o:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:case yl:return Math.max(i,16)*Math.max(e,8)/4;case gl:case vl:return Math.max(i,8)*Math.max(e,8)/2;case _l:case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case wo:case Bl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dh:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c0(i){switch(i){case Fn:case rh:return{byteLength:1,components:1};case hs:case sh:case Ht:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case si:case cl:case nn:return{byteLength:4,components:1};case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ja}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ja);function vf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function f0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,x0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,C0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,B0=`#define PI 3.141592653589793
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
} // validated`,O0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z0=`vec3 transformedNormal = objectNormal;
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
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,K0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ig=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ug=`PhysicalMaterial material;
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
#endif`,dg=`struct PhysicalMaterial {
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
}`,fg=`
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qg=`float getShadowMask() {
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
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nx=`#ifdef USE_SKINNING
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
#endif`,ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ox=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ax=`#ifdef USE_TRANSMISSION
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
#endif`,lx=`#ifdef USE_TRANSMISSION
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,px=`uniform sampler2D t2D;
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yx=`#include <common>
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
}`,_x=`#if DEPTH_PACKING == 3200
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
}`,Mx=`#define DISTANCE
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
}`,bx=`#define DISTANCE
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`uniform float scale;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Cx=`uniform vec3 diffuse;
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
}`,Rx=`#define LAMBERT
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
}`,Ix=`#define LAMBERT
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
}`,Px=`#define MATCAP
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
}`,Lx=`#define MATCAP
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
}`,Dx=`#define NORMAL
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
}`,Ux=`#define NORMAL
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
}`,Nx=`#define PHONG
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
}`,Fx=`#define PHONG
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
}`,Bx=`#define STANDARD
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
}`,Ox=`#define STANDARD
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
}`,zx=`#define TOON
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
}`,kx=`#define TOON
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
}`,Vx=`uniform float size;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Wx=`uniform vec3 color;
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
}`,Xx=`uniform float rotation;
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
}`,qx=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:x0,alphatest_fragment:v0,alphatest_pars_fragment:y0,aomap_fragment:_0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:S0,begin_vertex:w0,beginnormal_vertex:T0,bsdfs:A0,iridescence_fragment:E0,bumpmap_pars_fragment:C0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:I0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:L0,color_fragment:D0,color_pars_fragment:U0,color_pars_vertex:N0,color_vertex:F0,common:B0,cube_uv_reflection_fragment:O0,defaultnormal_vertex:z0,displacementmap_pars_vertex:k0,displacementmap_vertex:V0,emissivemap_fragment:H0,emissivemap_pars_fragment:G0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:Z0,envmap_pars_vertex:K0,envmap_physical_pars_fragment:og,envmap_vertex:j0,fog_vertex:J0,fog_pars_vertex:Q0,fog_fragment:$0,fog_pars_fragment:eg,gradientmap_pars_fragment:tg,lightmap_pars_fragment:ng,lights_lambert_fragment:ig,lights_lambert_pars_fragment:rg,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:lg,lights_phong_fragment:cg,lights_phong_pars_fragment:hg,lights_physical_fragment:ug,lights_physical_pars_fragment:dg,lights_fragment_begin:fg,lights_fragment_maps:pg,lights_fragment_end:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:yg,map_fragment:_g,map_pars_fragment:Mg,map_particle_fragment:bg,map_particle_pars_fragment:Sg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:Ag,morphcolor_vertex:Eg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Ig,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ug,normal_vertex:Ng,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Bg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:zg,iridescence_pars_fragment:kg,opaque_fragment:Vg,packing:Hg,premultiplied_alpha_fragment:Gg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:jg,shadowmap_vertex:Jg,shadowmask_pars_fragment:Qg,skinbase_vertex:$g,skinning_pars_vertex:ex,skinning_vertex:tx,skinnormal_vertex:nx,specularmap_fragment:ix,specularmap_pars_fragment:rx,tonemapping_fragment:sx,tonemapping_pars_fragment:ox,transmission_fragment:ax,transmission_pars_fragment:lx,uv_pars_fragment:cx,uv_pars_vertex:hx,uv_vertex:ux,worldpos_vertex:dx,background_vert:fx,background_frag:px,backgroundCube_vert:mx,backgroundCube_frag:gx,cube_vert:xx,cube_frag:vx,depth_vert:yx,depth_frag:_x,distanceRGBA_vert:Mx,distanceRGBA_frag:bx,equirect_vert:Sx,equirect_frag:wx,linedashed_vert:Tx,linedashed_frag:Ax,meshbasic_vert:Ex,meshbasic_frag:Cx,meshlambert_vert:Rx,meshlambert_frag:Ix,meshmatcap_vert:Px,meshmatcap_frag:Lx,meshnormal_vert:Dx,meshnormal_frag:Ux,meshphong_vert:Nx,meshphong_frag:Fx,meshphysical_vert:Bx,meshphysical_frag:Ox,meshtoon_vert:zx,meshtoon_frag:kx,points_vert:Vx,points_frag:Hx,shadow_vert:Gx,shadow_frag:Wx,sprite_vert:Xx,sprite_frag:qx},ye={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},oi={basic:{uniforms:rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ie(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:rn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:rn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ie(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:rn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:rn([ye.points,ye.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:rn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:rn([ye.common,ye.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:rn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:rn([ye.sprite,ye.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:rn([ye.common,ye.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:rn([ye.lights,ye.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};oi.physical={uniforms:rn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Hl={r:0,b:0,g:0},Ar=new Tn,Yx=new Re;function Zx(i,e,t,n,r,s,o){let a=new Ie(0),l=s===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let v=b.isScene===!0?b.background:null;return v&&v.isTexture&&(v=(b.backgroundBlurriness>0?t:e).get(v)),v}function x(b){let v=!1,E=g(b);E===null?f(a,l):E&&E.isColor&&(f(E,1),v=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,v){let E=g(v);E&&(E.isCubeTexture||E.mapping===vo)?(h===void 0&&(h=new je(new ln(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:Tr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ar.copy(v.backgroundRotation),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(Ar)),h.material.toneMapped=nt.getTransfer(E.colorSpace)!==ft,(u!==E||d!==E.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new je(new hn(2,2),new lt({name:"BackgroundMaterial",uniforms:Tr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=nt.getTransfer(E.colorSpace)!==ft,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,v){b.getRGB(Hl,vh(i)),n.buffers.color.setClear(Hl.r,Hl.g,Hl.b,v,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(b,v=1){a.set(b),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:x,addToRenderList:m,dispose:_}}function Kx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(M,L,U,w,D){let I=!1,T=u(w,U,L);s!==T&&(s=T,c(s.object)),I=p(M,w,U,D),I&&g(M,w,U,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(I||o)&&(o=!1,v(M,L,U,w),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,U){let w=U.wireframe===!0,D=n[M.id];D===void 0&&(D={},n[M.id]=D);let I=D[L.id];I===void 0&&(I={},D[L.id]=I);let T=I[w];return T===void 0&&(T=d(l()),I[w]=T),T}function d(M){let L=[],U=[],w=[];for(let D=0;D<t;D++)L[D]=0,U[D]=0,w[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:w,object:M,attributes:{},index:null}}function p(M,L,U,w){let D=s.attributes,I=L.attributes,T=0,N=U.getAttributes();for(let A in N)if(N[A].location>=0){let V=D[A],q=I[A];if(q===void 0&&(A==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),A==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),V===void 0||V.attribute!==q||q&&V.data!==q.data)return!0;T++}return s.attributesNum!==T||s.index!==w}function g(M,L,U,w){let D={},I=L.attributes,T=0,N=U.getAttributes();for(let A in N)if(N[A].location>=0){let V=I[A];V===void 0&&(A==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),A==="instanceColor"&&M.instanceColor&&(V=M.instanceColor));let q={};q.attribute=V,V&&V.data&&(q.data=V.data),D[A]=q,T++}s.attributes=D,s.attributesNum=T,s.index=w}function x(){let M=s.newAttributes;for(let L=0,U=M.length;L<U;L++)M[L]=0}function m(M){f(M,0)}function f(M,L){let U=s.newAttributes,w=s.enabledAttributes,D=s.attributeDivisors;U[M]=1,w[M]===0&&(i.enableVertexAttribArray(M),w[M]=1),D[M]!==L&&(i.vertexAttribDivisor(M,L),D[M]=L)}function _(){let M=s.newAttributes,L=s.enabledAttributes;for(let U=0,w=L.length;U<w;U++)L[U]!==M[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function b(M,L,U,w,D,I,T){T===!0?i.vertexAttribIPointer(M,L,U,D,I):i.vertexAttribPointer(M,L,U,w,D,I)}function v(M,L,U,w){x();let D=w.attributes,I=U.getAttributes(),T=L.defaultAttributeValues;for(let N in I){let A=I[N];if(A.location>=0){let z=D[N];if(z===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(z=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(z=M.instanceColor)),z!==void 0){let V=z.normalized,q=z.itemSize,Z=e.get(z);if(Z===void 0)continue;let ce=Z.buffer,J=Z.type,Y=Z.bytesPerElement,le=J===i.INT||J===i.UNSIGNED_INT||z.gpuType===cl;if(z.isInterleavedBufferAttribute){let G=z.data,j=G.stride,H=z.offset;if(G.isInstancedInterleavedBuffer){for(let $=0;$<A.locationSize;$++)f(A.location+$,G.meshPerAttribute);M.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let $=0;$<A.locationSize;$++)m(A.location+$);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let $=0;$<A.locationSize;$++)b(A.location+$,q/A.locationSize,J,V,j*Y,(H+q/A.locationSize*$)*Y,le)}else{if(z.isInstancedBufferAttribute){for(let G=0;G<A.locationSize;G++)f(A.location+G,z.meshPerAttribute);M.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let G=0;G<A.locationSize;G++)m(A.location+G);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let G=0;G<A.locationSize;G++)b(A.location+G,q/A.locationSize,J,V,q*Y,q/A.locationSize*G*Y,le)}}else if(T!==void 0){let V=T[N];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(A.location,V);break;case 3:i.vertexAttrib3fv(A.location,V);break;case 4:i.vertexAttrib4fv(A.location,V);break;default:i.vertexAttrib1fv(A.location,V)}}}}_()}function E(){S();for(let M in n){let L=n[M];for(let U in L){let w=L[U];for(let D in w)h(w[D].object),delete w[D];delete L[U]}delete n[M]}}function C(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let U in L){let w=L[U];for(let D in w)h(w[D].object),delete w[D];delete L[U]}delete n[M.id]}function R(M){for(let L in n){let U=n[L];if(U[M.id]===void 0)continue;let w=U[M.id];for(let D in w)h(w[D].object),delete w[D];delete U[M.id]}}function S(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:S,resetDefaultState:y,dispose:E,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function jx(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Zt&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let S=R===Ht&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Fn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==nn&&!S)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:E,maxSamples:C}}function Qx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Qn,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||r;return r=d,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let _=s?0:n,b=_*4,v=f.clippingState||null;l.value=v,v=h(g,d,b,p);for(let E=0;E!==b;++E)v[E]=t[E];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,v=p;b!==x;++b,v+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function $x(i){let e=new WeakMap;function t(o,a){return a===ol?o.mapping=Mr:a===al&&(o.mapping=br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ol||a===al)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ea(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var fs=4,Zd=[.125,.215,.35,.446,.526,.582],Rr=20,Sh=new _r,Kd=new Ie,wh=null,Th=0,Ah=0,Eh=!1,Cr=(1+Math.sqrt(5))/2,ds=1/Cr,jd=[new O(-Cr,ds,0),new O(Cr,ds,0),new O(-ds,0,Cr),new O(ds,0,Cr),new O(0,Cr,-ds),new O(0,Cr,ds),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ms=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){wh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wh,Th,Ah),this._renderer.xr.enabled=Eh,e.scissorTest=!1,Gl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yt,minFilter:yt,generateMipmaps:!1,type:Ht,format:Zt,colorSpace:Si,depthBuffer:!1},r=Jd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=e1(s)),this._blurMaterial=t1(s,e,t)}return r}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Sh)}_sceneToCubeUV(e,t,n,r){let a=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Kd),h.toneMapping=Ti,h.autoClear=!1;let p=new An({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),g=new je(new ln,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Kd),x=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):_===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let b=this._cubeSize;Gl(r,_*b,f>2?b:0,b,b),h.setRenderTarget(r),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Mr||e.mapping===br;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Gl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Sh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=jd[(r-s-1)%jd.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new je(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Rr-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Rr;m>Rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Rr}`);let f=[],_=0;for(let R=0;R<Rr;++R){let S=R/x,y=Math.exp(-S*S/2);f.push(y),R===0?_+=y:R<m&&(_+=2*y)}for(let R=0;R<f.length;R++)f[R]=f[R]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let v=this._sizeLods[r],E=3*v*(r>b-fs?r-b+fs:0),C=4*(this._cubeSize-v);Gl(t,E,C,3*v,2*v),l.setRenderTarget(t),l.render(u,Sh)}};function e1(i){let e=[],t=[],n=[],r=i,s=i-fs+1+Zd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-fs?l=Zd[o-i+fs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,_=new Float32Array(x*g*p),b=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let C=0;C<p;C++){let R=C%3*2/3-1,S=C>2?0:-1,y=[R,S,0,R+2/3,S,0,R+2/3,S+1,0,R,S,0,R+2/3,S+1,0,R,S+1,0];_.set(y,x*g*C),b.set(d,m*g*C);let M=[C,C,C,C,C,C];v.set(M,f*g*C)}let E=new Qe;E.setAttribute("position",new at(_,x)),E.setAttribute("uv",new at(b,m)),E.setAttribute("faceIndex",new at(v,f)),e.push(E),r>fs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jd(i,e,t){let n=new Bt(i,e,t);return n.texture.mapping=vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function t1(i,e,t){let n=new Float32Array(Rr),r=new O(0,1,0);return new lt({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Qd(){return new lt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function $d(){return new lt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}function n1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ol||l===al,h=l===Mr||l===br;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ms(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new ms(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function i1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function r1(i,e,t,n){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let b=0,v=_.length;b<v;b+=3){let E=_[b+0],C=_[b+1],R=_[b+2];d.push(E,C,C,R,R,E)}}else if(g!==void 0){let _=g.array;x=g.version;for(let b=0,v=_.length/3-1;b<v;b+=3){let E=b+0,C=b+1,R=b+2;d.push(E,C,C,R,R,E)}}else return;let m=new(xh(d)?qs:Xs)(d,1);m.version=x;let f=s.get(u);f&&e.remove(f),s.set(u,m)}function h(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function s1(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,x,0,g);let f=0;for(let _=0;_<g;_++)f+=p[_]*x[_];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function o1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function a1(i,e,t){let n=new WeakMap,r=new et;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let v=a.attributes.position.count*b,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let C=new Float32Array(v*E*4*u),R=new Gs(C,v,E,u);R.type=nn,R.needsUpdate=!0;let S=b*4;for(let M=0;M<u;M++){let L=m[M],U=f[M],w=_[M],D=v*E*4*M;for(let I=0;I<L.count;I++){let T=I*S;p===!0&&(r.fromBufferAttribute(L,I),C[D+T+0]=r.x,C[D+T+1]=r.y,C[D+T+2]=r.z,C[D+T+3]=0),g===!0&&(r.fromBufferAttribute(U,I),C[D+T+4]=r.x,C[D+T+5]=r.y,C[D+T+6]=r.z,C[D+T+7]=0),x===!0&&(r.fromBufferAttribute(w,I),C[D+T+8]=r.x,C[D+T+9]=r.y,C[D+T+10]=r.z,C[D+T+11]=w.itemSize===4?r.w:1)}}d={count:u,texture:R,size:new Te(v,E)},n.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function l1(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var yf=new bt,ef=new gr(1,1),_f=new Gs,Mf=new $r,bf=new Zs,tf=[],nf=[],rf=new Float32Array(16),sf=new Float32Array(9),of=new Float32Array(4);function gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=tf[r];if(s===void 0&&(s=new Float32Array(r),tf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ql(i,e){let t=nf[e];t===void 0&&(t=new Int32Array(e),nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function c1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function h1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function u1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function d1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function f1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;of.set(n),i.uniformMatrix2fv(this.addr,!1,of),kt(t,n)}}function p1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;sf.set(n),i.uniformMatrix3fv(this.addr,!1,sf),kt(t,n)}}function m1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(zt(t,n))return;rf.set(n),i.uniformMatrix4fv(this.addr,!1,rf),kt(t,n)}}function g1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function _1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function M1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function w1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(ef.compareFunction=ph,s=ef):s=yf,t.setTexture2D(e||s,r)}function T1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Mf,r)}function A1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||bf,r)}function E1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||_f,r)}function C1(i){switch(i){case 5126:return c1;case 35664:return h1;case 35665:return u1;case 35666:return d1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return v1;case 35669:case 35673:return y1;case 5125:return _1;case 36294:return M1;case 36295:return b1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return E1}}function R1(i,e){i.uniform1fv(this.addr,e)}function I1(i,e){let t=gs(e,this.size,2);i.uniform2fv(this.addr,t)}function P1(i,e){let t=gs(e,this.size,3);i.uniform3fv(this.addr,t)}function L1(i,e){let t=gs(e,this.size,4);i.uniform4fv(this.addr,t)}function D1(i,e){let t=gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function U1(i,e){let t=gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function N1(i,e){let t=gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function F1(i,e){i.uniform1iv(this.addr,e)}function B1(i,e){i.uniform2iv(this.addr,e)}function O1(i,e){i.uniform3iv(this.addr,e)}function z1(i,e){i.uniform4iv(this.addr,e)}function k1(i,e){i.uniform1uiv(this.addr,e)}function V1(i,e){i.uniform2uiv(this.addr,e)}function H1(i,e){i.uniform3uiv(this.addr,e)}function G1(i,e){i.uniform4uiv(this.addr,e)}function W1(i,e,t){let n=this.cache,r=e.length,s=ql(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||yf,s[o])}function X1(i,e,t){let n=this.cache,r=e.length,s=ql(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Mf,s[o])}function q1(i,e,t){let n=this.cache,r=e.length,s=ql(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||bf,s[o])}function Y1(i,e,t){let n=this.cache,r=e.length,s=ql(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_f,s[o])}function Z1(i){switch(i){case 5126:return R1;case 35664:return I1;case 35665:return P1;case 35666:return L1;case 35674:return D1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return F1;case 35667:case 35671:return B1;case 35668:case 35672:return O1;case 35669:case 35673:return z1;case 5125:return k1;case 36294:return V1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return Y1}}var Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=C1(t.type)}},Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Z1(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function af(i,e){i.seq.push(e),i.map[e.id]=e}function K1(i,e,t){let n=i.name,r=n.length;for(Ch.lastIndex=0;;){let s=Ch.exec(n),o=Ch.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){af(t,c===void 0?new Rh(a,i,e):new Ih(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Ph(a),af(t,u)),t=u}}}var ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);K1(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function lf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var j1=37297,J1=0;function Q1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var cf=new Ze;function $1(i){nt._getMatrix(cf,nt.workingColorSpace,i);let e=`mat3( ${cf.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case ks:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Q1(i.getShaderSource(e),o)}else return r}function ev(i,e){let t=$1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function tv(i,e){let t;switch(e){case Td:t="Linear";break;case Ad:t="Reinhard";break;case Ed:t="Cineon";break;case sl:t="ACESFilmic";break;case Rd:t="AgX";break;case Id:t="Neutral";break;case Cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wl=new O;function nv(){nt.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function rv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ao(i){return i!==""}function uf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function df(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(ov,lv)}var av=new Map;function lv(i,e){let t=He[e];if(t===void 0){let n=av.get(e);if(n!==void 0)t=He[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lh(t)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(i){return i.replace(cv,hv)}function hv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function pf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function uv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cs?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ja?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ri&&(e="SHADOWMAP_TYPE_VSM"),e}function dv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Mr:case br:e="ENVMAP_TYPE_CUBE";break;case vo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case br:e="ENVMAP_MODE_REFRACTION";break}return e}function pv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nh:e="ENVMAP_BLENDING_MULTIPLY";break;case Sd:e="ENVMAP_BLENDING_MIX";break;case wd:e="ENVMAP_BLENDING_ADD";break}return e}function mv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function gv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=uv(t),c=dv(t),h=fv(t),u=pv(t),d=mv(t),p=iv(t),g=rv(s),x=r.createProgram(),m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ao).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ao).join(`
`),f.length>0&&(f+=`
`)):(m=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),f=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?He.tonemapping_pars_fragment:"",t.toneMapping!==Ti?tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,ev("linearToOutputTexel",t.outputColorSpace),nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ao).join(`
`)),o=Lh(o),o=uf(o,t),o=df(o,t),a=Lh(a),a=uf(a,t),a=df(a,t),o=ff(o),a=ff(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=_+m+o,v=_+f+a,E=lf(r,r.VERTEX_SHADER,b),C=lf(r,r.FRAGMENT_SHADER,v);r.attachShader(x,E),r.attachShader(x,C),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(L){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(x).trim(),w=r.getShaderInfoLog(E).trim(),D=r.getShaderInfoLog(C).trim(),I=!0,T=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,C);else{let N=hf(r,E,"vertex"),A=hf(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+N+`
`+A)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(w===""||D==="")&&(T=!1);T&&(L.diagnostics={runnable:I,programLog:U,vertexShader:{log:w,prefix:m},fragmentShader:{log:D,prefix:f}})}r.deleteShader(E),r.deleteShader(C),S=new ps(r,x),y=sv(r,x)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,j1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=C,this}var xv=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uh(e),t.set(e,n)),n}},Uh=class{constructor(e){this.id=xv++,this.code=e,this.usedTimes=0}};function vv(i,e,t,n,r,s,o){let a=new Ws,l=new Dh,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,M,L,U,w){let D=U.fog,I=w.geometry,T=y.isMeshStandardMaterial?U.environment:null,N=(y.isMeshStandardMaterial?t:e).get(y.envMap||T),A=N&&N.mapping===vo?N.image.height:null,z=g[y.type];y.precision!==null&&(p=r.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=V!==void 0?V.length:0,Z=0;I.morphAttributes.position!==void 0&&(Z=1),I.morphAttributes.normal!==void 0&&(Z=2),I.morphAttributes.color!==void 0&&(Z=3);let ce,J,Y,le;if(z){let ut=oi[z];ce=ut.vertexShader,J=ut.fragmentShader}else ce=y.vertexShader,J=y.fragmentShader,l.update(y),Y=l.getVertexShaderID(y),le=l.getFragmentShaderID(y);let G=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),H=w.isInstancedMesh===!0,$=w.isBatchedMesh===!0,pe=!!y.map,ee=!!y.matcap,oe=!!N,k=!!y.aoMap,Ye=!!y.lightMap,Pe=!!y.bumpMap,ge=!!y.normalMap,ve=!!y.displacementMap,De=!!y.emissiveMap,_e=!!y.metalnessMap,B=!!y.roughnessMap,P=y.anisotropy>0,Q=y.clearcoat>0,ae=y.dispersion>0,re=y.iridescence>0,ie=y.sheen>0,de=y.transmission>0,me=P&&!!y.anisotropyMap,Me=Q&&!!y.clearcoatMap,Oe=Q&&!!y.clearcoatNormalMap,ue=Q&&!!y.clearcoatRoughnessMap,be=re&&!!y.iridescenceMap,Ue=re&&!!y.iridescenceThicknessMap,Fe=ie&&!!y.sheenColorMap,Se=ie&&!!y.sheenRoughnessMap,$e=!!y.specularMap,We=!!y.specularColorMap,ht=!!y.specularIntensityMap,W=de&&!!y.transmissionMap,xe=de&&!!y.thicknessMap,se=!!y.gradientMap,he=!!y.alphaMap,Ee=y.alphaTest>0,Ae=!!y.alphaHash,Ke=!!y.extensions,Tt=Ti;y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let $t={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:ce,fragmentShader:J,defines:y.defines,customVertexShaderID:Y,customFragmentShaderID:le,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:$,batchingColor:$&&w._colorsTexture!==null,instancing:H,instancingColor:H&&w.instanceColor!==null,instancingMorph:H&&w.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Si,alphaToCoverage:!!y.alphaToCoverage,map:pe,matcap:ee,envMap:oe,envMapMode:oe&&N.mapping,envMapCubeUVHeight:A,aoMap:k,lightMap:Ye,bumpMap:Pe,normalMap:ge,displacementMap:d&&ve,emissiveMap:De,normalMapObjectSpace:ge&&y.normalMapType===Ud,normalMapTangentSpace:ge&&y.normalMapType===fh,metalnessMap:_e,roughnessMap:B,anisotropy:P,anisotropyMap:me,clearcoat:Q,clearcoatMap:Me,clearcoatNormalMap:Oe,clearcoatRoughnessMap:ue,dispersion:ae,iridescence:re,iridescenceMap:be,iridescenceThicknessMap:Ue,sheen:ie,sheenColorMap:Fe,sheenRoughnessMap:Se,specularMap:$e,specularColorMap:We,specularIntensityMap:ht,transmission:de,transmissionMap:W,thicknessMap:xe,gradientMap:se,opaque:y.transparent===!1&&y.blending===ur&&y.alphaToCoverage===!1,alphaMap:he,alphaTest:Ee,alphaHash:Ae,combine:y.combine,mapUv:pe&&x(y.map.channel),aoMapUv:k&&x(y.aoMap.channel),lightMapUv:Ye&&x(y.lightMap.channel),bumpMapUv:Pe&&x(y.bumpMap.channel),normalMapUv:ge&&x(y.normalMap.channel),displacementMapUv:ve&&x(y.displacementMap.channel),emissiveMapUv:De&&x(y.emissiveMap.channel),metalnessMapUv:_e&&x(y.metalnessMap.channel),roughnessMapUv:B&&x(y.roughnessMap.channel),anisotropyMapUv:me&&x(y.anisotropyMap.channel),clearcoatMapUv:Me&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(y.sheenRoughnessMap.channel),specularMapUv:$e&&x(y.specularMap.channel),specularColorMapUv:We&&x(y.specularColorMap.channel),specularIntensityMapUv:ht&&x(y.specularIntensityMap.channel),transmissionMapUv:W&&x(y.transmissionMap.channel),thicknessMapUv:xe&&x(y.thicknessMap.channel),alphaMapUv:he&&x(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ge||P),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!I.attributes.uv&&(pe||he),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:j,skinning:w.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Z,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:pe&&y.map.isVideoTexture===!0&&nt.getTransfer(y.map.colorSpace)===ft,decodeVideoTextureEmissive:De&&y.emissiveMap.isVideoTexture===!0&&nt.getTransfer(y.emissiveMap.colorSpace)===ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===it,flipSided:y.side===Ot,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ke&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&y.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function f(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let L in y.defines)M.push(L),M.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(_(M,y),b(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function _(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function b(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let M=g[y.type],L;if(M){let U=oi[M];L=ji.clone(U.uniforms)}else L=y.uniforms;return L}function E(y,M){let L;for(let U=0,w=h.length;U<w;U++){let D=h[U];if(D.cacheKey===M){L=D,++L.usedTimes;break}}return L===void 0&&(L=new gv(i,M,y,s),h.push(L)),L}function C(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function R(y){l.remove(y)}function S(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:E,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:S}}function yv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function _v(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||_v),n.length>1&&n.sort(d||mf),r.length>1&&r.sort(d||mf)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function Mv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new gf,i.set(n,[o])):r>=s.length?(o=new gf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Ie};break;case"SpotLight":t={position:new O,direction:new O,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var wv=0;function Tv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Av(i){let e=new bv,t=Sv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let r=new O,s=new Re,o=new Re;function a(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,_=0,b=0,v=0,E=0,C=0,R=0;c.sort(Tv);for(let y=0,M=c.length;y<M;y++){let L=c[y],U=L.color,w=L.intensity,D=L.distance,I=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*w,u+=U.g*w,d+=U.b*w;else if(L.isLightProbe){for(let T=0;T<9;T++)n.probe[T].addScaledVector(L.sh.coefficients[T],w);R++}else if(L.isDirectionalLight){let T=e.get(L);if(T.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let N=L.shadow,A=t.get(L);A.shadowIntensity=N.intensity,A.shadowBias=N.bias,A.shadowNormalBias=N.normalBias,A.shadowRadius=N.radius,A.shadowMapSize=N.mapSize,n.directionalShadow[p]=A,n.directionalShadowMap[p]=I,n.directionalShadowMatrix[p]=L.shadow.matrix,_++}n.directional[p]=T,p++}else if(L.isSpotLight){let T=e.get(L);T.position.setFromMatrixPosition(L.matrixWorld),T.color.copy(U).multiplyScalar(w),T.distance=D,T.coneCos=Math.cos(L.angle),T.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),T.decay=L.decay,n.spot[x]=T;let N=L.shadow;if(L.map&&(n.spotLightMap[E]=L.map,E++,N.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[x]=N.matrix,L.castShadow){let A=t.get(L);A.shadowIntensity=N.intensity,A.shadowBias=N.bias,A.shadowNormalBias=N.normalBias,A.shadowRadius=N.radius,A.shadowMapSize=N.mapSize,n.spotShadow[x]=A,n.spotShadowMap[x]=I,v++}x++}else if(L.isRectAreaLight){let T=e.get(L);T.color.copy(U).multiplyScalar(w),T.halfWidth.set(L.width*.5,0,0),T.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=T,m++}else if(L.isPointLight){let T=e.get(L);if(T.color.copy(L.color).multiplyScalar(L.intensity),T.distance=L.distance,T.decay=L.decay,L.castShadow){let N=L.shadow,A=t.get(L);A.shadowIntensity=N.intensity,A.shadowBias=N.bias,A.shadowNormalBias=N.normalBias,A.shadowRadius=N.radius,A.shadowMapSize=N.mapSize,A.shadowCameraNear=N.camera.near,A.shadowCameraFar=N.camera.far,n.pointShadow[g]=A,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=L.shadow.matrix,b++}n.point[g]=T,g++}else if(L.isHemisphereLight){let T=e.get(L);T.skyColor.copy(L.color).multiplyScalar(w),T.groundColor.copy(L.groundColor).multiplyScalar(w),n.hemi[f]=T,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let S=n.hash;(S.directionalLength!==p||S.pointLength!==g||S.spotLength!==x||S.rectAreaLength!==m||S.hemiLength!==f||S.numDirectionalShadows!==_||S.numPointShadows!==b||S.numSpotShadows!==v||S.numSpotMaps!==E||S.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+E-C,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,S.directionalLength=p,S.pointLength=g,S.spotLength=x,S.rectAreaLength=m,S.hemiLength=f,S.numDirectionalShadows=_,S.numPointShadows=b,S.numSpotShadows=v,S.numSpotMaps=E,S.numLightProbes=R,n.version=wv++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let b=c[f];if(b.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(b.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function xf(i){let e=new Av(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Ev(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new xf(i),e.set(r,[a])):s>=o.length?(a=new xf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rv=`uniform sampler2D shadow_pass;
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
}`;function Iv(i,e,t){let n=new Xi,r=new Te,s=new Te,o=new et,a=new Oa({depthPacking:Dd}),l=new za,c={},h=t.maxTextureSize,u={[bi]:Ot,[Ot]:bi,[it]:it},d=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Cv,fragmentShader:Rv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cs;let f=this.type;this.render=function(C,R,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Jn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let w=f!==ri&&this.type===ri,D=f===ri&&this.type!==ri;for(let I=0,T=C.length;I<T;I++){let N=C[I],A=N.shadow;if(A===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;r.copy(A.mapSize);let z=A.getFrameExtents();if(r.multiply(z),s.copy(A.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/z.x),r.x=s.x*z.x,A.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/z.y),r.y=s.y*z.y,A.mapSize.y=s.y)),A.map===null||w===!0||D===!0){let q=this.type!==ri?{minFilter:qt,magFilter:qt}:{};A.map!==null&&A.map.dispose(),A.map=new Bt(r.x,r.y,q),A.map.texture.name=N.name+".shadowMap",A.camera.updateProjectionMatrix()}i.setRenderTarget(A.map),i.clear();let V=A.getViewportCount();for(let q=0;q<V;q++){let Z=A.getViewport(q);o.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),U.viewport(o),A.updateMatrices(N,q),n=A.getFrustum(),v(R,S,A.camera,N,this.type)}A.isPointLightShadow!==!0&&this.type===ri&&_(A,S),A.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,L)};function _(C,R){let S=e.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Bt(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,S,d,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,S,p,x,null)}function b(C,R,S,y){let M=null,L=S.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)M=L;else if(M=S.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let U=M.uuid,w=R.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let I=D[w];I===void 0&&(I=M.clone(),D[w]=I,R.addEventListener("dispose",E)),M=I}if(M.visible=R.visible,M.wireframe=R.wireframe,y===ri?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=i.properties.get(M);U.light=S}return M}function v(C,R,S,y,M){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&M===ri)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,C.matrixWorld);let w=e.update(C),D=C.material;if(Array.isArray(D)){let I=w.groups;for(let T=0,N=I.length;T<N;T++){let A=I[T],z=D[A.materialIndex];if(z&&z.visible){let V=b(C,z,y,M);C.onBeforeShadow(i,C,R,S,w,V,A),i.renderBufferDirect(S,null,w,V,C,A),C.onAfterShadow(i,C,R,S,w,V,A)}}}else if(D.visible){let I=b(C,D,y,M);C.onBeforeShadow(i,C,R,S,w,I,null),i.renderBufferDirect(S,null,w,I,C,null),C.onAfterShadow(i,C,R,S,w,I,null)}}let U=C.children;for(let w=0,D=U.length;w<D;w++)v(U[w],R,S,y,M)}function E(C){C.target.removeEventListener("dispose",E);for(let S in c){let y=c[S],M=C.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var Pv={[Qa]:$a,[el]:il,[tl]:rl,[dr]:nl,[$a]:Qa,[il]:el,[rl]:tl,[nl]:dr};function Lv(i,e){function t(){let W=!1,xe=new et,se=null,he=new et(0,0,0,0);return{setMask:function(Ee){se!==Ee&&!W&&(i.colorMask(Ee,Ee,Ee,Ee),se=Ee)},setLocked:function(Ee){W=Ee},setClear:function(Ee,Ae,Ke,Tt,$t){$t===!0&&(Ee*=Tt,Ae*=Tt,Ke*=Tt),xe.set(Ee,Ae,Ke,Tt),he.equals(xe)===!1&&(i.clearColor(Ee,Ae,Ke,Tt),he.copy(xe))},reset:function(){W=!1,se=null,he.set(-1,0,0,0)}}}function n(){let W=!1,xe=!1,se=null,he=null,Ee=null;return{setReversed:function(Ae){if(xe!==Ae){let Ke=e.get("EXT_clip_control");xe?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);let Tt=Ee;Ee=null,this.setClear(Tt)}xe=Ae},getReversed:function(){return xe},setTest:function(Ae){Ae?G(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Ae){se!==Ae&&!W&&(i.depthMask(Ae),se=Ae)},setFunc:function(Ae){if(xe&&(Ae=Pv[Ae]),he!==Ae){switch(Ae){case Qa:i.depthFunc(i.NEVER);break;case $a:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case dr:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Ae}},setLocked:function(Ae){W=Ae},setClear:function(Ae){Ee!==Ae&&(xe&&(Ae=1-Ae),i.clearDepth(Ae),Ee=Ae)},reset:function(){W=!1,se=null,he=null,Ee=null,xe=!1}}}function r(){let W=!1,xe=null,se=null,he=null,Ee=null,Ae=null,Ke=null,Tt=null,$t=null;return{setTest:function(ut){W||(ut?G(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(ut){xe!==ut&&!W&&(i.stencilMask(ut),xe=ut)},setFunc:function(ut,Hn,fi){(se!==ut||he!==Hn||Ee!==fi)&&(i.stencilFunc(ut,Hn,fi),se=ut,he=Hn,Ee=fi)},setOp:function(ut,Hn,fi){(Ae!==ut||Ke!==Hn||Tt!==fi)&&(i.stencilOp(ut,Hn,fi),Ae=ut,Ke=Hn,Tt=fi)},setLocked:function(ut){W=ut},setClear:function(ut){$t!==ut&&(i.clearStencil(ut),$t=ut)},reset:function(){W=!1,xe=null,se=null,he=null,Ee=null,Ae=null,Ke=null,Tt=null,$t=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,_=null,b=null,v=null,E=null,C=null,R=new Ie(0,0,0),S=0,y=!1,M=null,L=null,U=null,w=null,D=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),T=!1,N=0,A=i.getParameter(i.VERSION);A.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(A)[1]),T=N>=1):A.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),T=N>=2);let z=null,V={},q=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),ce=new et().fromArray(q),J=new et().fromArray(Z);function Y(W,xe,se,he){let Ee=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(W,Ae),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<se;Ke++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(xe+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ae}let le={};le[i.TEXTURE_2D]=Y(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Y(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Y(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Y(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(dr),Pe(!1),ge($c),G(i.CULL_FACE),k(Jn);function G(W){h[W]!==!0&&(i.enable(W),h[W]=!0)}function j(W){h[W]!==!1&&(i.disable(W),h[W]=!1)}function H(W,xe){return u[W]!==xe?(i.bindFramebuffer(W,xe),u[W]=xe,W===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=xe),W===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function $(W,xe){let se=p,he=!1;if(W){se=d.get(xe),se===void 0&&(se=[],d.set(xe,se));let Ee=W.textures;if(se.length!==Ee.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ke=Ee.length;Ae<Ke;Ae++)se[Ae]=i.COLOR_ATTACHMENT0+Ae;se.length=Ee.length,he=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,he=!0);he&&i.drawBuffers(se)}function pe(W){return g!==W?(i.useProgram(W),g=W,!0):!1}let ee={[Wi]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};ee[ld]=i.MIN,ee[cd]=i.MAX;let oe={[hd]:i.ZERO,[ud]:i.ONE,[dd]:i.SRC_COLOR,[ya]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[fd]:i.ONE_MINUS_SRC_COLOR,[_a]:i.ONE_MINUS_SRC_ALPHA,[xd]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[yd]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[bd]:i.ONE_MINUS_CONSTANT_ALPHA};function k(W,xe,se,he,Ee,Ae,Ke,Tt,$t,ut){if(W===Jn){x===!0&&(j(i.BLEND),x=!1);return}if(x===!1&&(G(i.BLEND),x=!0),W!==sd){if(W!==m||ut!==y){if((f!==Wi||v!==Wi)&&(i.blendEquation(i.FUNC_ADD),f=Wi,v=Wi),ut)switch(W){case ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ki:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case th:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,b=null,E=null,C=null,R.set(0,0,0),S=0,m=W,y=ut}return}Ee=Ee||xe,Ae=Ae||se,Ke=Ke||he,(xe!==f||Ee!==v)&&(i.blendEquationSeparate(ee[xe],ee[Ee]),f=xe,v=Ee),(se!==_||he!==b||Ae!==E||Ke!==C)&&(i.blendFuncSeparate(oe[se],oe[he],oe[Ae],oe[Ke]),_=se,b=he,E=Ae,C=Ke),(Tt.equals(R)===!1||$t!==S)&&(i.blendColor(Tt.r,Tt.g,Tt.b,$t),R.copy(Tt),S=$t),m=W,y=!1}function Ye(W,xe){W.side===it?j(i.CULL_FACE):G(i.CULL_FACE);let se=W.side===Ot;xe&&(se=!se),Pe(se),W.blending===ur&&W.transparent===!1?k(Jn):k(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);let he=W.stencilWrite;a.setTest(he),he&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),De(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(W){M!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),M=W)}function ge(W){W!==id?(G(i.CULL_FACE),W!==L&&(W===$c?i.cullFace(i.BACK):W===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),L=W}function ve(W){W!==U&&(T&&i.lineWidth(W),U=W)}function De(W,xe,se){W?(G(i.POLYGON_OFFSET_FILL),(w!==xe||D!==se)&&(i.polygonOffset(xe,se),w=xe,D=se)):j(i.POLYGON_OFFSET_FILL)}function _e(W){W?G(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function B(W){W===void 0&&(W=i.TEXTURE0+I-1),z!==W&&(i.activeTexture(W),z=W)}function P(W,xe,se){se===void 0&&(z===null?se=i.TEXTURE0+I-1:se=z);let he=V[se];he===void 0&&(he={type:void 0,texture:void 0},V[se]=he),(he.type!==W||he.texture!==xe)&&(z!==se&&(i.activeTexture(se),z=se),i.bindTexture(W,xe||le[W]),he.type=W,he.texture=xe)}function Q(){let W=V[z];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function re(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function de(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Oe(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Fe(W){ce.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ce.copy(W))}function Se(W){J.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),J.copy(W))}function $e(W,xe){let se=c.get(xe);se===void 0&&(se=new WeakMap,c.set(xe,se));let he=se.get(W);he===void 0&&(he=i.getUniformBlockIndex(xe,W.name),se.set(W,he))}function We(W,xe){let he=c.get(xe).get(W);l.get(xe)!==he&&(i.uniformBlockBinding(xe,he,W.__bindingPointIndex),l.set(xe,he))}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},z=null,V={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,_=null,b=null,v=null,E=null,C=null,R=new Ie(0,0,0),S=0,y=!1,M=null,L=null,U=null,w=null,D=null,ce.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:j,bindFramebuffer:H,drawBuffers:$,useProgram:pe,setBlending:k,setMaterial:Ye,setFlipSided:Pe,setCullFace:ge,setLineWidth:ve,setPolygonOffset:De,setScissorTest:_e,activeTexture:B,bindTexture:P,unbindTexture:Q,compressedTexImage2D:ae,compressedTexImage3D:re,texImage2D:be,texImage3D:Ue,updateUBOMapping:$e,uniformBlockBinding:We,texStorage2D:Oe,texStorage3D:ue,texSubImage2D:ie,texSubImage3D:de,compressedTexSubImage2D:me,compressedTexSubImage3D:Me,scissor:Fe,viewport:Se,reset:ht}}function Dv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,P){return p?new OffscreenCanvas(B,P):Qr("canvas")}function x(B,P,Q){let ae=1,re=_e(B);if((re.width>Q||re.height>Q)&&(ae=Q/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ie=Math.floor(ae*re.width),de=Math.floor(ae*re.height);u===void 0&&(u=g(ie,de));let me=P?g(ie,de):u;return me.width=ie,me.height=de,me.getContext("2d").drawImage(B,0,0,ie,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ie+"x"+de+")."),me}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),B;return B}function m(B){return B.generateMipmaps}function f(B){i.generateMipmap(B)}function _(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(B,P,Q,ae,re=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ie=P;if(P===i.RED&&(Q===i.FLOAT&&(ie=i.R32F),Q===i.HALF_FLOAT&&(ie=i.R16F),Q===i.UNSIGNED_BYTE&&(ie=i.R8)),P===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ie=i.R8UI),Q===i.UNSIGNED_SHORT&&(ie=i.R16UI),Q===i.UNSIGNED_INT&&(ie=i.R32UI),Q===i.BYTE&&(ie=i.R8I),Q===i.SHORT&&(ie=i.R16I),Q===i.INT&&(ie=i.R32I)),P===i.RG&&(Q===i.FLOAT&&(ie=i.RG32F),Q===i.HALF_FLOAT&&(ie=i.RG16F),Q===i.UNSIGNED_BYTE&&(ie=i.RG8)),P===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Q===i.UNSIGNED_INT&&(ie=i.RG32UI),Q===i.BYTE&&(ie=i.RG8I),Q===i.SHORT&&(ie=i.RG16I),Q===i.INT&&(ie=i.RG32I)),P===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Q===i.UNSIGNED_INT&&(ie=i.RGB32UI),Q===i.BYTE&&(ie=i.RGB8I),Q===i.SHORT&&(ie=i.RGB16I),Q===i.INT&&(ie=i.RGB32I)),P===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Q===i.BYTE&&(ie=i.RGBA8I),Q===i.SHORT&&(ie=i.RGBA16I),Q===i.INT&&(ie=i.RGBA32I)),P===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),P===i.RGBA){let de=re?ks:nt.getTransfer(ae);Q===i.FLOAT&&(ie=i.RGBA32F),Q===i.HALF_FLOAT&&(ie=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ie=de===ft?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function v(B,P){let Q;return B?P===null||P===si||P===Sr?Q=i.DEPTH24_STENCIL8:P===nn?Q=i.DEPTH32F_STENCIL8:P===hs&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===si||P===Sr?Q=i.DEPTH_COMPONENT24:P===nn?Q=i.DEPTH_COMPONENT32F:P===hs&&(Q=i.DEPTH_COMPONENT16),Q}function E(B,P){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==qt&&B.minFilter!==yt?Math.log2(Math.max(P.width,P.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?P.mipmaps.length:1}function C(B){let P=B.target;P.removeEventListener("dispose",C),S(P),P.isVideoTexture&&h.delete(P)}function R(B){let P=B.target;P.removeEventListener("dispose",R),M(P)}function S(B){let P=n.get(B);if(P.__webglInit===void 0)return;let Q=B.source,ae=d.get(Q);if(ae){let re=ae[P.__cacheKey];re.usedTimes--,re.usedTimes===0&&y(B),Object.keys(ae).length===0&&d.delete(Q)}n.remove(B)}function y(B){let P=n.get(B);i.deleteTexture(P.__webglTexture);let Q=B.source,ae=d.get(Q);delete ae[P.__cacheKey],o.memory.textures--}function M(B){let P=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(P.__webglFramebuffer[ae]))for(let re=0;re<P.__webglFramebuffer[ae].length;re++)i.deleteFramebuffer(P.__webglFramebuffer[ae][re]);else i.deleteFramebuffer(P.__webglFramebuffer[ae]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ae])}else{if(Array.isArray(P.__webglFramebuffer))for(let ae=0;ae<P.__webglFramebuffer.length;ae++)i.deleteFramebuffer(P.__webglFramebuffer[ae]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ae=0;ae<P.__webglColorRenderbuffer.length;ae++)P.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ae]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let Q=B.textures;for(let ae=0,re=Q.length;ae<re;ae++){let ie=n.get(Q[ae]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(Q[ae])}n.remove(B)}let L=0;function U(){L=0}function w(){let B=L;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),L+=1,B}function D(B){let P=[];return P.push(B.wrapS),P.push(B.wrapT),P.push(B.wrapR||0),P.push(B.magFilter),P.push(B.minFilter),P.push(B.anisotropy),P.push(B.internalFormat),P.push(B.format),P.push(B.type),P.push(B.generateMipmaps),P.push(B.premultiplyAlpha),P.push(B.flipY),P.push(B.unpackAlignment),P.push(B.colorSpace),P.join()}function I(B,P){let Q=n.get(B);if(B.isVideoTexture&&ve(B),B.isRenderTargetTexture===!1&&B.version>0&&Q.__version!==B.version){let ae=B.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(Q,B,P);return}}t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+P)}function T(B,P){let Q=n.get(B);if(B.version>0&&Q.__version!==B.version){J(Q,B,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+P)}function N(B,P){let Q=n.get(B);if(B.version>0&&Q.__version!==B.version){J(Q,B,P);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+P)}function A(B,P){let Q=n.get(B);if(B.version>0&&Q.__version!==B.version){Y(Q,B,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+P)}let z={[Zn]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},V={[qt]:i.NEAREST,[Pd]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[yt]:i.LINEAR,[ll]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},q={[Nd]:i.NEVER,[Vd]:i.ALWAYS,[Fd]:i.LESS,[ph]:i.LEQUAL,[Bd]:i.EQUAL,[kd]:i.GEQUAL,[Od]:i.GREATER,[zd]:i.NOTEQUAL};function Z(B,P){if(P.type===nn&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===yt||P.magFilter===ll||P.magFilter===yo||P.magFilter===En||P.minFilter===yt||P.minFilter===ll||P.minFilter===yo||P.minFilter===En)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,z[P.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,z[P.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,z[P.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,V[P.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,V[P.minFilter]),P.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,q[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===qt||P.minFilter!==yo&&P.minFilter!==En||P.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function ce(B,P){let Q=!1;B.__webglInit===void 0&&(B.__webglInit=!0,P.addEventListener("dispose",C));let ae=P.source,re=d.get(ae);re===void 0&&(re={},d.set(ae,re));let ie=D(P);if(ie!==B.__cacheKey){re[ie]===void 0&&(re[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),re[ie].usedTimes++;let de=re[B.__cacheKey];de!==void 0&&(re[B.__cacheKey].usedTimes--,de.usedTimes===0&&y(P)),B.__cacheKey=ie,B.__webglTexture=re[ie].texture}return Q}function J(B,P,Q){let ae=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ae=i.TEXTURE_3D);let re=ce(B,P),ie=P.source;t.bindTexture(ae,B.__webglTexture,i.TEXTURE0+Q);let de=n.get(ie);if(ie.version!==de.__version||re===!0){t.activeTexture(i.TEXTURE0+Q);let me=nt.getPrimaries(nt.workingColorSpace),Me=P.colorSpace===Ai?null:nt.getPrimaries(P.colorSpace),Oe=P.colorSpace===Ai||me===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let ue=x(P.image,!1,r.maxTextureSize);ue=De(P,ue);let be=s.convert(P.format,P.colorSpace),Ue=s.convert(P.type),Fe=b(P.internalFormat,be,Ue,P.colorSpace,P.isVideoTexture);Z(ae,P);let Se,$e=P.mipmaps,We=P.isVideoTexture!==!0,ht=de.__version===void 0||re===!0,W=ie.dataReady,xe=E(P,ue);if(P.isDepthTexture)Fe=v(P.format===fr,P.type),ht&&(We?t.texStorage2D(i.TEXTURE_2D,1,Fe,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Fe,ue.width,ue.height,0,be,Ue,null));else if(P.isDataTexture)if($e.length>0){We&&ht&&t.texStorage2D(i.TEXTURE_2D,xe,Fe,$e[0].width,$e[0].height);for(let se=0,he=$e.length;se<he;se++)Se=$e[se],We?W&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Se.width,Se.height,be,Ue,Se.data):t.texImage2D(i.TEXTURE_2D,se,Fe,Se.width,Se.height,0,be,Ue,Se.data);P.generateMipmaps=!1}else We?(ht&&t.texStorage2D(i.TEXTURE_2D,xe,Fe,ue.width,ue.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,be,Ue,ue.data)):t.texImage2D(i.TEXTURE_2D,0,Fe,ue.width,ue.height,0,be,Ue,ue.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){We&&ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Fe,$e[0].width,$e[0].height,ue.depth);for(let se=0,he=$e.length;se<he;se++)if(Se=$e[se],P.format!==Zt)if(be!==null)if(We){if(W)if(P.layerUpdates.size>0){let Ee=bh(Se.width,Se.height,P.format,P.type);for(let Ae of P.layerUpdates){let Ke=Se.data.subarray(Ae*Ee/Se.data.BYTES_PER_ELEMENT,(Ae+1)*Ee/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ae,Se.width,Se.height,1,be,Ke)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Se.width,Se.height,ue.depth,be,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Fe,Se.width,Se.height,ue.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Se.width,Se.height,ue.depth,be,Ue,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Fe,Se.width,Se.height,ue.depth,0,be,Ue,Se.data)}else{We&&ht&&t.texStorage2D(i.TEXTURE_2D,xe,Fe,$e[0].width,$e[0].height);for(let se=0,he=$e.length;se<he;se++)Se=$e[se],P.format!==Zt?be!==null?We?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Fe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?W&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Se.width,Se.height,be,Ue,Se.data):t.texImage2D(i.TEXTURE_2D,se,Fe,Se.width,Se.height,0,be,Ue,Se.data)}else if(P.isDataArrayTexture)if(We){if(ht&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,Fe,ue.width,ue.height,ue.depth),W)if(P.layerUpdates.size>0){let se=bh(ue.width,ue.height,P.format,P.type);for(let he of P.layerUpdates){let Ee=ue.data.subarray(he*se/ue.data.BYTES_PER_ELEMENT,(he+1)*se/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ue.width,ue.height,1,be,Ue,Ee)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,be,Ue,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,ue.width,ue.height,ue.depth,0,be,Ue,ue.data);else if(P.isData3DTexture)We?(ht&&t.texStorage3D(i.TEXTURE_3D,xe,Fe,ue.width,ue.height,ue.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,be,Ue,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,ue.width,ue.height,ue.depth,0,be,Ue,ue.data);else if(P.isFramebufferTexture){if(ht)if(We)t.texStorage2D(i.TEXTURE_2D,xe,Fe,ue.width,ue.height);else{let se=ue.width,he=ue.height;for(let Ee=0;Ee<xe;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,Fe,se,he,0,be,Ue,null),se>>=1,he>>=1}}else if($e.length>0){if(We&&ht){let se=_e($e[0]);t.texStorage2D(i.TEXTURE_2D,xe,Fe,se.width,se.height)}for(let se=0,he=$e.length;se<he;se++)Se=$e[se],We?W&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,be,Ue,Se):t.texImage2D(i.TEXTURE_2D,se,Fe,be,Ue,Se);P.generateMipmaps=!1}else if(We){if(ht){let se=_e(ue);t.texStorage2D(i.TEXTURE_2D,xe,Fe,se.width,se.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ue,ue)}else t.texImage2D(i.TEXTURE_2D,0,Fe,be,Ue,ue);m(P)&&f(ae),de.__version=ie.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function Y(B,P,Q){if(P.image.length!==6)return;let ae=ce(B,P),re=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+Q);let ie=n.get(re);if(re.version!==ie.__version||ae===!0){t.activeTexture(i.TEXTURE0+Q);let de=nt.getPrimaries(nt.workingColorSpace),me=P.colorSpace===Ai?null:nt.getPrimaries(P.colorSpace),Me=P.colorSpace===Ai||de===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Oe=P.isCompressedTexture||P.image[0].isCompressedTexture,ue=P.image[0]&&P.image[0].isDataTexture,be=[];for(let he=0;he<6;he++)!Oe&&!ue?be[he]=x(P.image[he],!0,r.maxCubemapSize):be[he]=ue?P.image[he].image:P.image[he],be[he]=De(P,be[he]);let Ue=be[0],Fe=s.convert(P.format,P.colorSpace),Se=s.convert(P.type),$e=b(P.internalFormat,Fe,Se,P.colorSpace),We=P.isVideoTexture!==!0,ht=ie.__version===void 0||ae===!0,W=re.dataReady,xe=E(P,Ue);Z(i.TEXTURE_CUBE_MAP,P);let se;if(Oe){We&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,$e,Ue.width,Ue.height);for(let he=0;he<6;he++){se=be[he].mipmaps;for(let Ee=0;Ee<se.length;Ee++){let Ae=se[Ee];P.format!==Zt?Fe!==null?We?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,0,0,Ae.width,Ae.height,Fe,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,$e,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,0,0,Ae.width,Ae.height,Fe,Se,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee,$e,Ae.width,Ae.height,0,Fe,Se,Ae.data)}}}else{if(se=P.mipmaps,We&&ht){se.length>0&&xe++;let he=_e(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xe,$e,he.width,he.height)}for(let he=0;he<6;he++)if(ue){We?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,be[he].width,be[he].height,Fe,Se,be[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,$e,be[he].width,be[he].height,0,Fe,Se,be[he].data);for(let Ee=0;Ee<se.length;Ee++){let Ke=se[Ee].image[he].image;We?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,0,0,Ke.width,Ke.height,Fe,Se,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,$e,Ke.width,Ke.height,0,Fe,Se,Ke.data)}}else{We?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Fe,Se,be[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,$e,Fe,Se,be[he]);for(let Ee=0;Ee<se.length;Ee++){let Ae=se[Ee];We?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,0,0,Fe,Se,Ae.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee+1,$e,Fe,Se,Ae.image[he])}}}m(P)&&f(i.TEXTURE_CUBE_MAP),ie.__version=re.version,P.onUpdate&&P.onUpdate(P)}B.__version=P.version}function le(B,P,Q,ae,re,ie){let de=s.convert(Q.format,Q.colorSpace),me=s.convert(Q.type),Me=b(Q.internalFormat,de,me,Q.colorSpace),Oe=n.get(P),ue=n.get(Q);if(ue.__renderTarget=P,!Oe.__hasExternalTextures){let be=Math.max(1,P.width>>ie),Ue=Math.max(1,P.height>>ie);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ie,Me,be,Ue,P.depth,0,de,me,null):t.texImage2D(re,ie,Me,be,Ue,0,de,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),ge(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,re,ue.__webglTexture,0,Pe(P)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,re,ue.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function G(B,P,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,B),P.depthBuffer){let ae=P.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,ie=v(P.stencilBuffer,re),de=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=Pe(P);ge(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,ie,P.width,P.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ie,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ie,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,B)}else{let ae=P.textures;for(let re=0;re<ae.length;re++){let ie=ae[re],de=s.convert(ie.format,ie.colorSpace),me=s.convert(ie.type),Me=b(ie.internalFormat,de,me,ie.colorSpace),Oe=Pe(P);Q&&ge(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Me,P.width,P.height):ge(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,Me,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Me,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function j(B,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(P.depthTexture);ae.__renderTarget=P,(!ae.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),I(P.depthTexture,0);let re=ae.__webglTexture,ie=Pe(P);if(P.depthTexture.format===hr)ge(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(P.depthTexture.format===fr)ge(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function H(B){let P=n.get(B),Q=B.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==B.depthTexture){let ae=B.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ae){let re=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),P.__depthDisposeCallback=re}P.__boundDepthTexture=ae}if(B.depthTexture&&!P.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");j(P.__webglFramebuffer,B)}else if(Q){P.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[ae]),P.__webglDepthbuffer[ae]===void 0)P.__webglDepthbuffer[ae]=i.createRenderbuffer(),G(P.__webglDepthbuffer[ae],B,!1);else{let re=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=P.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),G(P.__webglDepthbuffer,B,!1);else{let ae=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function $(B,P,Q){let ae=n.get(B);P!==void 0&&le(ae.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&H(B)}function pe(B){let P=B.texture,Q=n.get(B),ae=n.get(P);B.addEventListener("dispose",R);let re=B.textures,ie=B.isWebGLCubeRenderTarget===!0,de=re.length>1;if(de||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=P.version,o.memory.textures++),ie){Q.__webglFramebuffer=[];for(let me=0;me<6;me++)if(P.mipmaps&&P.mipmaps.length>0){Q.__webglFramebuffer[me]=[];for(let Me=0;Me<P.mipmaps.length;Me++)Q.__webglFramebuffer[me][Me]=i.createFramebuffer()}else Q.__webglFramebuffer[me]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){Q.__webglFramebuffer=[];for(let me=0;me<P.mipmaps.length;me++)Q.__webglFramebuffer[me]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(de)for(let me=0,Me=re.length;me<Me;me++){let Oe=n.get(re[me]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&ge(B)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let me=0;me<re.length;me++){let Me=re[me];Q.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[me]);let Oe=s.convert(Me.format,Me.colorSpace),ue=s.convert(Me.type),be=b(Me.internalFormat,Oe,ue,Me.colorSpace,B.isXRRenderTarget===!0),Ue=Pe(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,be,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,Q.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),G(Q.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Z(i.TEXTURE_CUBE_MAP,P);for(let me=0;me<6;me++)if(P.mipmaps&&P.mipmaps.length>0)for(let Me=0;Me<P.mipmaps.length;Me++)le(Q.__webglFramebuffer[me][Me],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Me);else le(Q.__webglFramebuffer[me],B,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(P)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let me=0,Me=re.length;me<Me;me++){let Oe=re[me],ue=n.get(Oe);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture),Z(i.TEXTURE_2D,Oe),le(Q.__webglFramebuffer,B,Oe,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,0),m(Oe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(me=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ae.__webglTexture),Z(me,P),P.mipmaps&&P.mipmaps.length>0)for(let Me=0;Me<P.mipmaps.length;Me++)le(Q.__webglFramebuffer[Me],B,P,i.COLOR_ATTACHMENT0,me,Me);else le(Q.__webglFramebuffer,B,P,i.COLOR_ATTACHMENT0,me,0);m(P)&&f(me),t.unbindTexture()}B.depthBuffer&&H(B)}function ee(B){let P=B.textures;for(let Q=0,ae=P.length;Q<ae;Q++){let re=P[Q];if(m(re)){let ie=_(B),de=n.get(re).__webglTexture;t.bindTexture(ie,de),f(ie),t.unbindTexture()}}}let oe=[],k=[];function Ye(B){if(B.samples>0){if(ge(B)===!1){let P=B.textures,Q=B.width,ae=B.height,re=i.COLOR_BUFFER_BIT,ie=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=n.get(B),me=P.length>1;if(me)for(let Me=0;Me<P.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Me=0;Me<P.length;Me++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,de.__webglColorRenderbuffer[Me]);let Oe=n.get(P[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,Q,ae,0,0,Q,ae,re,i.NEAREST),l===!0&&(oe.length=0,k.length=0,oe.push(i.COLOR_ATTACHMENT0+Me),B.depthBuffer&&B.resolveDepthBuffer===!1&&(oe.push(ie),k.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Me=0;Me<P.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,de.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,de.__webglColorRenderbuffer[Me]);let Oe=n.get(P[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,de.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let P=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Pe(B){return Math.min(r.maxSamples,B.samples)}function ge(B){let P=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ve(B){let P=o.render.frame;h.get(B)!==P&&(h.set(B,P),B.update())}function De(B,P){let Q=B.colorSpace,ae=B.format,re=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Q!==Si&&Q!==Ai&&(nt.getTransfer(Q)===ft?(ae!==Zt||re!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),P}function _e(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=U,this.setTexture2D=I,this.setTexture2DArray=T,this.setTexture3D=N,this.setTextureCube=A,this.rebindTextures=$,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ge}function Uv(i,e){function t(n,r=Ai){let s,o=nt.getTransfer(r);if(n===Fn)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.BYTE;if(n===sh)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===nn)return i.FLOAT;if(n===Ht)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===lh)return i.RGB;if(n===Zt)return i.RGBA;if(n===ch)return i.LUMINANCE;if(n===hh)return i.LUMINANCE_ALPHA;if(n===hr)return i.DEPTH_COMPONENT;if(n===fr)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===uh)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===_o||n===Mo||n===bo||n===So)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_o)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===So)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_o)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===So)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gl||n===xl||n===vl||n===yl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===gl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===Ml||n===bl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_l||n===Ml)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===bl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Sl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ul)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wo||n===Bl||n===Ol)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===wo)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dh||n===zl||n===kl||n===Vl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===wo)return s.COMPRESSED_RED_RGTC1_EXT;if(n===zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Nv={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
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

}`,Nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new bt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:Fv,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fh=class extends wi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=new Nh,m=t.getContextAttributes(),f=null,_=null,b=[],v=[],E=new Te,C=null,R=new Ut;R.viewport=new et;let S=new Ut;S.viewport=new et;let y=[R,S],M=new Ka,L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Y=b[J];return Y===void 0&&(Y=new Eo,b[J]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(J){let Y=b[J];return Y===void 0&&(Y=new Eo,b[J]=Y),Y.getGripSpace()},this.getHand=function(J){let Y=b[J];return Y===void 0&&(Y=new Eo,b[J]=Y),Y.getHandSpace()};function w(J){let Y=v.indexOf(J.inputSource);if(Y===-1)return;let le=b[Y];le!==void 0&&(le.update(J.inputSource,J.frame,c||o),le.dispatchEvent({type:J.type,data:J.inputSource}))}function D(){r.removeEventListener("select",w),r.removeEventListener("selectstart",w),r.removeEventListener("selectend",w),r.removeEventListener("squeeze",w),r.removeEventListener("squeezestart",w),r.removeEventListener("squeezeend",w),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",I);for(let J=0;J<b.length;J++){let Y=v[J];Y!==null&&(v[J]=null,b[J].disconnect(Y))}L=null,U=null,x.reset(),e.setRenderTarget(f),p=null,d=null,u=null,r=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",w),r.addEventListener("selectstart",w),r.addEventListener("selectend",w),r.addEventListener("squeeze",w),r.addEventListener("squeezestart",w),r.addEventListener("squeezeend",w),r.addEventListener("end",D),r.addEventListener("inputsourceschange",I),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),r.renderState.layers===void 0){let Y={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Y),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Bt(p.framebufferWidth,p.framebufferHeight,{format:Zt,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Y=null,le=null,G=null;m.depth&&(G=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=m.stencil?fr:hr,le=m.stencil?Sr:si);let j={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(j),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Bt(d.textureWidth,d.textureHeight,{format:Zt,type:Fn,depthTexture:new gr(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function I(J){for(let Y=0;Y<J.removed.length;Y++){let le=J.removed[Y],G=v.indexOf(le);G>=0&&(v[G]=null,b[G].disconnect(le))}for(let Y=0;Y<J.added.length;Y++){let le=J.added[Y],G=v.indexOf(le);if(G===-1){for(let H=0;H<b.length;H++)if(H>=v.length){v.push(le),G=H;break}else if(v[H]===null){v[H]=le,G=H;break}if(G===-1)break}let j=b[G];j&&j.connect(le)}}let T=new O,N=new O;function A(J,Y,le){T.setFromMatrixPosition(Y.matrixWorld),N.setFromMatrixPosition(le.matrixWorld);let G=T.distanceTo(N),j=Y.projectionMatrix.elements,H=le.projectionMatrix.elements,$=j[14]/(j[10]-1),pe=j[14]/(j[10]+1),ee=(j[9]+1)/j[5],oe=(j[9]-1)/j[5],k=(j[8]-1)/j[0],Ye=(H[8]+1)/H[0],Pe=$*k,ge=$*Ye,ve=G/(-k+Ye),De=ve*-k;if(Y.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(De),J.translateZ(ve),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),j[10]===-1)J.projectionMatrix.copy(Y.projectionMatrix),J.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let _e=$+ve,B=pe+ve,P=Pe-De,Q=ge+(G-De),ae=ee*pe/B*_e,re=oe*pe/B*_e;J.projectionMatrix.makePerspective(P,Q,ae,re,_e,B),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function z(J,Y){Y===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Y.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let Y=J.near,le=J.far;x.texture!==null&&(x.depthNear>0&&(Y=x.depthNear),x.depthFar>0&&(le=x.depthFar)),M.near=S.near=R.near=Y,M.far=S.far=R.far=le,(L!==M.near||U!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,U=M.far),R.layers.mask=J.layers.mask|2,S.layers.mask=J.layers.mask|4,M.layers.mask=R.layers.mask|S.layers.mask;let G=J.parent,j=M.cameras;z(M,G);for(let H=0;H<j.length;H++)z(j[H],G);j.length===2?A(M,R,S):M.projectionMatrix.copy(R.projectionMatrix),V(J,M,G)};function V(J,Y,le){le===null?J.matrix.copy(Y.matrixWorld):(J.matrix.copy(le.matrixWorld),J.matrix.invert(),J.matrix.multiply(Y.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Y.projectionMatrix),J.projectionMatrixInverse.copy(Y.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=pr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let q=null;function Z(J,Y){if(h=Y.getViewerPose(c||o),g=Y,h!==null){let le=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let G=!1;le.length!==M.cameras.length&&(M.cameras.length=0,G=!0);for(let H=0;H<le.length;H++){let $=le[H],pe=null;if(p!==null)pe=p.getViewport($);else{let oe=u.getViewSubImage(d,$);pe=oe.viewport,H===0&&(e.setRenderTargetTextures(_,oe.colorTexture,d.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(_))}let ee=y[H];ee===void 0&&(ee=new Ut,ee.layers.enable(H),ee.viewport=new et,y[H]=ee),ee.matrix.fromArray($.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray($.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(pe.x,pe.y,pe.width,pe.height),H===0&&(M.matrix.copy(ee.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),G===!0&&M.cameras.push(ee)}let j=r.enabledFeatures;if(j&&j.includes("depth-sensing")){let H=u.getDepthInformation(le[0]);H&&H.isValid&&H.texture&&x.init(e,H,r.renderState)}}for(let le=0;le<b.length;le++){let G=v[le],j=b[le];G!==null&&j!==void 0&&j.update(G,Y,c||o)}q&&q(J,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let ce=new vf;ce.setAnimationLoop(Z),this.setAnimationLoop=function(J){q=J},this.dispose=function(){}}},Er=new Tn,Ov=new Re;function zv(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,vh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,_,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,_,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ot&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ot&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f),b=_.envMap,v=_.envMapRotation;b&&(m.envMap.value=b,Er.copy(v),Er.x*=-1,Er.y*=-1,Er.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),m.envMapRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(Er)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,_,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=b*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ot&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function kv(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let v=b.program;n.uniformBlockBinding(_,v)}function c(_,b){let v=r[_.id];v===void 0&&(g(_),v=h(_),r[_.id]=v,_.addEventListener("dispose",m));let E=b.program;n.updateUBOMapping(_,E);let C=e.render.frame;s[_.id]!==C&&(d(_),s[_.id]=C)}function h(_){let b=u();_.__bindingPointIndex=b;let v=i.createBuffer(),E=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let b=r[_.id],v=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,R=v.length;C<R;C++){let S=Array.isArray(v[C])?v[C]:[v[C]];for(let y=0,M=S.length;y<M;y++){let L=S[y];if(p(L,C,y,E)===!0){let U=L.__offset,w=Array.isArray(L.value)?L.value:[L.value],D=0;for(let I=0;I<w.length;I++){let T=w[I],N=x(T);typeof T=="number"||typeof T=="boolean"?(L.__data[0]=T,i.bufferSubData(i.UNIFORM_BUFFER,U+D,L.__data)):T.isMatrix3?(L.__data[0]=T.elements[0],L.__data[1]=T.elements[1],L.__data[2]=T.elements[2],L.__data[3]=0,L.__data[4]=T.elements[3],L.__data[5]=T.elements[4],L.__data[6]=T.elements[5],L.__data[7]=0,L.__data[8]=T.elements[6],L.__data[9]=T.elements[7],L.__data[10]=T.elements[8],L.__data[11]=0):(T.toArray(L.__data,D),D+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,b,v,E){let C=_.value,R=b+"_"+v;if(E[R]===void 0)return typeof C=="number"||typeof C=="boolean"?E[R]=C:E[R]=C.clone(),!0;{let S=E[R];if(typeof C=="number"||typeof C=="boolean"){if(S!==C)return E[R]=C,!0}else if(S.equals(C)===!1)return S.copy(C),!0}return!1}function g(_){let b=_.uniforms,v=0,E=16;for(let R=0,S=b.length;R<S;R++){let y=Array.isArray(b[R])?b[R]:[b[R]];for(let M=0,L=y.length;M<L;M++){let U=y[M],w=Array.isArray(U.value)?U.value:[U.value];for(let D=0,I=w.length;D<I;D++){let T=w[D],N=x(T),A=v%E,z=A%N.boundary,V=A+z;v+=z,V!==0&&E-V<N.storage&&(v+=E-V),U.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=N.storage}}}let C=v%E;return C>0&&(v+=E-C),_.__size=v,_.__cache={},this}function x(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){let b=_.target;b.removeEventListener("dispose",m);let v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function f(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var Xl=class{constructor(e={}){let{canvas:t=Hd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this.toneMapping=Ti,this.toneMappingExposure=1;let v=this,E=!1,C=0,R=0,S=null,y=-1,M=null,L=new et,U=new et,w=null,D=new Ie(0),I=0,T=t.width,N=t.height,A=1,z=null,V=null,q=new et(0,0,T,N),Z=new et(0,0,T,N),ce=!1,J=new Xi,Y=!1,le=!1,G=new Re,j=new Re,H=new O,$=new et,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function oe(){return S===null?A:1}let k=n;function Ye(F,X){return t.getContext(F,X)}try{let F={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ja}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),k===null){let X="webgl2";if(k=Ye(X,F),k===null)throw Ye(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Pe,ge,ve,De,_e,B,P,Q,ae,re,ie,de,me,Me,Oe,ue,be,Ue,Fe,Se,$e,We,ht,W;function xe(){Pe=new i1(k),Pe.init(),We=new Uv(k,Pe),ge=new Jx(k,Pe,e,We),ve=new Lv(k,Pe),ge.reverseDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),De=new o1(k),_e=new yv,B=new Dv(k,Pe,ve,_e,ge,We,De),P=new $x(v),Q=new n1(v),ae=new f0(k),ht=new Kx(k,ae),re=new r1(k,ae,De,ht),ie=new l1(k,re,ae,De),Fe=new a1(k,ge,B),ue=new Qx(_e),de=new vv(v,P,Q,Pe,ge,ht,ue),me=new zv(v,_e),Me=new Mv,Oe=new Ev(Pe),Ue=new Zx(v,P,Q,ve,ie,p,l),be=new Iv(v,ie,ge),W=new kv(k,De,ge,ve),Se=new jx(k,Pe,De),$e=new s1(k,Pe,De),De.programs=de.programs,v.capabilities=ge,v.extensions=Pe,v.properties=_e,v.renderLists=Me,v.shadowMap=be,v.state=ve,v.info=De}xe();let se=new Fh(v,k);this.xr=se,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let F=Pe.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Pe.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(F){F!==void 0&&(A=F,this.setSize(T,N,!1))},this.getSize=function(F){return F.set(T,N)},this.setSize=function(F,X,te=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}T=F,N=X,t.width=Math.floor(F*A),t.height=Math.floor(X*A),te===!0&&(t.style.width=F+"px",t.style.height=X+"px"),this.setViewport(0,0,F,X)},this.getDrawingBufferSize=function(F){return F.set(T*A,N*A).floor()},this.setDrawingBufferSize=function(F,X,te){T=F,N=X,A=te,t.width=Math.floor(F*te),t.height=Math.floor(X*te),this.setViewport(0,0,F,X)},this.getCurrentViewport=function(F){return F.copy(L)},this.getViewport=function(F){return F.copy(q)},this.setViewport=function(F,X,te,ne){F.isVector4?q.set(F.x,F.y,F.z,F.w):q.set(F,X,te,ne),ve.viewport(L.copy(q).multiplyScalar(A).round())},this.getScissor=function(F){return F.copy(Z)},this.setScissor=function(F,X,te,ne){F.isVector4?Z.set(F.x,F.y,F.z,F.w):Z.set(F,X,te,ne),ve.scissor(U.copy(Z).multiplyScalar(A).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(F){ve.setScissorTest(ce=F)},this.setOpaqueSort=function(F){z=F},this.setTransparentSort=function(F){V=F},this.getClearColor=function(F){return F.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(F=!0,X=!0,te=!0){let ne=0;if(F){let K=!1;if(S!==null){let fe=S.texture.format;K=fe===ml||fe===pl||fe===fl}if(K){let fe=S.texture.type,we=fe===Fn||fe===si||fe===hs||fe===Sr||fe===hl||fe===ul,Ce=Ue.getClearColor(),Le=Ue.getClearAlpha(),Ge=Ce.r,Xe=Ce.g,Be=Ce.b;we?(g[0]=Ge,g[1]=Xe,g[2]=Be,g[3]=Le,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=Ge,x[1]=Xe,x[2]=Be,x[3]=Le,k.clearBufferiv(k.COLOR,0,x))}else ne|=k.COLOR_BUFFER_BIT}X&&(ne|=k.DEPTH_BUFFER_BIT),te&&(ne|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ue.dispose(),Me.dispose(),Oe.dispose(),_e.dispose(),P.dispose(),Q.dispose(),ie.dispose(),ht.dispose(),W.dispose(),de.dispose(),se.dispose(),se.removeEventListener("sessionstart",du),se.removeEventListener("sessionend",fu),ir.stop()};function he(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let F=De.autoReset,X=be.enabled,te=be.autoUpdate,ne=be.needsUpdate,K=be.type;xe(),De.autoReset=F,be.enabled=X,be.autoUpdate=te,be.needsUpdate=ne,be.type=K}function Ae(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Ke(F){let X=F.target;X.removeEventListener("dispose",Ke),Tt(X)}function Tt(F){$t(F),_e.remove(F)}function $t(F){let X=_e.get(F).programs;X!==void 0&&(X.forEach(function(te){de.releaseProgram(te)}),F.isShaderMaterial&&de.releaseShaderCache(F))}this.renderBufferDirect=function(F,X,te,ne,K,fe){X===null&&(X=pe);let we=K.isMesh&&K.matrixWorld.determinant()<0,Ce=tm(F,X,te,ne,K);ve.setMaterial(ne,we);let Le=te.index,Ge=1;if(ne.wireframe===!0){if(Le=re.getWireframeAttribute(te),Le===void 0)return;Ge=2}let Xe=te.drawRange,Be=te.attributes.position,tt=Xe.start*Ge,st=(Xe.start+Xe.count)*Ge;fe!==null&&(tt=Math.max(tt,fe.start*Ge),st=Math.min(st,(fe.start+fe.count)*Ge)),Le!==null?(tt=Math.max(tt,0),st=Math.min(st,Le.count)):Be!=null&&(tt=Math.max(tt,0),st=Math.min(st,Be.count));let Lt=st-tt;if(Lt<0||Lt===1/0)return;ht.setup(K,ne,Ce,te,Le);let At,rt=Se;if(Le!==null&&(At=ae.get(Le),rt=$e,rt.setIndex(At)),K.isMesh)ne.wireframe===!0?(ve.setLineWidth(ne.wireframeLinewidth*oe()),rt.setMode(k.LINES)):rt.setMode(k.TRIANGLES);else if(K.isLine){let ze=ne.linewidth;ze===void 0&&(ze=1),ve.setLineWidth(ze*oe()),K.isLineSegments?rt.setMode(k.LINES):K.isLineLoop?rt.setMode(k.LINE_LOOP):rt.setMode(k.LINE_STRIP)}else K.isPoints?rt.setMode(k.POINTS):K.isSprite&&rt.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)rt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))rt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let ze=K._multiDrawStarts,Xt=K._multiDrawCounts,ot=K._multiDrawCount,Gn=Le?ae.get(Le).bytesPerElement:1,Br=_e.get(ne).currentProgram.getUniforms();for(let bn=0;bn<ot;bn++)Br.setValue(k,"_gl_DrawID",bn),rt.render(ze[bn]/Gn,Xt[bn])}else if(K.isInstancedMesh)rt.renderInstances(tt,Lt,K.count);else if(te.isInstancedBufferGeometry){let ze=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Xt=Math.min(te.instanceCount,ze);rt.renderInstances(tt,Lt,Xt)}else rt.render(tt,Lt)};function ut(F,X,te){F.transparent===!0&&F.side===it&&F.forceSinglePass===!1?(F.side=Ot,F.needsUpdate=!0,Xo(F,X,te),F.side=bi,F.needsUpdate=!0,Xo(F,X,te),F.side=it):Xo(F,X,te)}this.compile=function(F,X,te=null){te===null&&(te=F),f=Oe.get(te),f.init(X),b.push(f),te.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),F!==te&&F.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(f.pushLight(K),K.castShadow&&f.pushShadow(K))}),f.setupLights();let ne=new Set;return F.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let fe=K.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){let Ce=fe[we];ut(Ce,te,K),ne.add(Ce)}else ut(fe,te,K),ne.add(fe)}),b.pop(),f=null,ne},this.compileAsync=function(F,X,te=null){let ne=this.compile(F,X,te);return new Promise(K=>{function fe(){if(ne.forEach(function(we){_e.get(we).currentProgram.isReady()&&ne.delete(we)}),ne.size===0){K(F);return}setTimeout(fe,10)}Pe.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Hn=null;function fi(F){Hn&&Hn(F)}function du(){ir.stop()}function fu(){ir.start()}let ir=new vf;ir.setAnimationLoop(fi),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(F){Hn=F,se.setAnimationLoop(F),F===null?ir.stop():ir.start()},se.addEventListener("sessionstart",du),se.addEventListener("sessionend",fu),this.render=function(F,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(X),X=se.getCamera()),F.isScene===!0&&F.onBeforeRender(v,F,X,S),f=Oe.get(F,b.length),f.init(X),b.push(f),j.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.setFromProjectionMatrix(j),le=this.localClippingEnabled,Y=ue.init(this.clippingPlanes,le),m=Me.get(F,_.length),m.init(),_.push(m),se.enabled===!0&&se.isPresenting===!0){let fe=v.xr.getDepthSensingMesh();fe!==null&&dc(fe,X,-1/0,v.sortObjects)}dc(F,X,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(z,V),ee=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,ee&&Ue.addToRenderList(m,F),this.info.render.frame++,Y===!0&&ue.beginShadows();let te=f.state.shadowsArray;be.render(te,F,X),Y===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,K=m.transmissive;if(f.setupLights(),X.isArrayCamera){let fe=X.cameras;if(K.length>0)for(let we=0,Ce=fe.length;we<Ce;we++){let Le=fe[we];mu(ne,K,F,Le)}ee&&Ue.render(F);for(let we=0,Ce=fe.length;we<Ce;we++){let Le=fe[we];pu(m,F,Le,Le.viewport)}}else K.length>0&&mu(ne,K,F,X),ee&&Ue.render(F),pu(m,F,X);S!==null&&(B.updateMultisampleRenderTarget(S),B.updateRenderTargetMipmap(S)),F.isScene===!0&&F.onAfterRender(v,F,X),ht.resetDefaultState(),y=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],Y===!0&&ue.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function dc(F,X,te,ne){if(F.visible===!1)return;if(F.layers.test(X.layers)){if(F.isGroup)te=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(X);else if(F.isLight)f.pushLight(F),F.castShadow&&f.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||J.intersectsSprite(F)){ne&&$.setFromMatrixPosition(F.matrixWorld).applyMatrix4(j);let we=ie.update(F),Ce=F.material;Ce.visible&&m.push(F,we,Ce,te,$.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||J.intersectsObject(F))){let we=ie.update(F),Ce=F.material;if(ne&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),$.copy(F.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),$.copy(we.boundingSphere.center)),$.applyMatrix4(F.matrixWorld).applyMatrix4(j)),Array.isArray(Ce)){let Le=we.groups;for(let Ge=0,Xe=Le.length;Ge<Xe;Ge++){let Be=Le[Ge],tt=Ce[Be.materialIndex];tt&&tt.visible&&m.push(F,we,tt,te,$.z,Be)}}else Ce.visible&&m.push(F,we,Ce,te,$.z,null)}}let fe=F.children;for(let we=0,Ce=fe.length;we<Ce;we++)dc(fe[we],X,te,ne)}function pu(F,X,te,ne){let K=F.opaque,fe=F.transmissive,we=F.transparent;f.setupLightsView(te),Y===!0&&ue.setGlobalState(v.clippingPlanes,te),ne&&ve.viewport(L.copy(ne)),K.length>0&&Wo(K,X,te),fe.length>0&&Wo(fe,X,te),we.length>0&&Wo(we,X,te),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function mu(F,X,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ne.id]===void 0&&(f.state.transmissionRenderTarget[ne.id]=new Bt(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Ht:Fn,minFilter:En,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let fe=f.state.transmissionRenderTarget[ne.id],we=ne.viewport||L;fe.setSize(we.z,we.w);let Ce=v.getRenderTarget();v.setRenderTarget(fe),v.getClearColor(D),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear(),ee&&Ue.render(te);let Le=v.toneMapping;v.toneMapping=Ti;let Ge=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),f.setupLightsView(ne),Y===!0&&ue.setGlobalState(v.clippingPlanes,ne),Wo(F,te,ne),B.updateMultisampleRenderTarget(fe),B.updateRenderTargetMipmap(fe),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Be=0,tt=X.length;Be<tt;Be++){let st=X[Be],Lt=st.object,At=st.geometry,rt=st.material,ze=st.group;if(rt.side===it&&Lt.layers.test(ne.layers)){let Xt=rt.side;rt.side=Ot,rt.needsUpdate=!0,gu(Lt,te,ne,At,rt,ze),rt.side=Xt,rt.needsUpdate=!0,Xe=!0}}Xe===!0&&(B.updateMultisampleRenderTarget(fe),B.updateRenderTargetMipmap(fe))}v.setRenderTarget(Ce),v.setClearColor(D,I),Ge!==void 0&&(ne.viewport=Ge),v.toneMapping=Le}function Wo(F,X,te){let ne=X.isScene===!0?X.overrideMaterial:null;for(let K=0,fe=F.length;K<fe;K++){let we=F[K],Ce=we.object,Le=we.geometry,Ge=ne===null?we.material:ne,Xe=we.group;Ce.layers.test(te.layers)&&gu(Ce,X,te,Le,Ge,Xe)}}function gu(F,X,te,ne,K,fe){F.onBeforeRender(v,X,te,ne,K,fe),F.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),K.onBeforeRender(v,X,te,ne,F,fe),K.transparent===!0&&K.side===it&&K.forceSinglePass===!1?(K.side=Ot,K.needsUpdate=!0,v.renderBufferDirect(te,X,ne,K,F,fe),K.side=bi,K.needsUpdate=!0,v.renderBufferDirect(te,X,ne,K,F,fe),K.side=it):v.renderBufferDirect(te,X,ne,K,F,fe),F.onAfterRender(v,X,te,ne,K,fe)}function Xo(F,X,te){X.isScene!==!0&&(X=pe);let ne=_e.get(F),K=f.state.lights,fe=f.state.shadowsArray,we=K.state.version,Ce=de.getParameters(F,K.state,fe,X,te),Le=de.getProgramCacheKey(Ce),Ge=ne.programs;ne.environment=F.isMeshStandardMaterial?X.environment:null,ne.fog=X.fog,ne.envMap=(F.isMeshStandardMaterial?Q:P).get(F.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&F.envMap===null?X.environmentRotation:F.envMapRotation,Ge===void 0&&(F.addEventListener("dispose",Ke),Ge=new Map,ne.programs=Ge);let Xe=Ge.get(Le);if(Xe!==void 0){if(ne.currentProgram===Xe&&ne.lightsStateVersion===we)return vu(F,Ce),Xe}else Ce.uniforms=de.getUniforms(F),F.onBeforeCompile(Ce,v),Xe=de.acquireProgram(Ce,Le),Ge.set(Le,Xe),ne.uniforms=Ce.uniforms;let Be=ne.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Be.clippingPlanes=ue.uniform),vu(F,Ce),ne.needsLights=im(F),ne.lightsStateVersion=we,ne.needsLights&&(Be.ambientLightColor.value=K.state.ambient,Be.lightProbe.value=K.state.probe,Be.directionalLights.value=K.state.directional,Be.directionalLightShadows.value=K.state.directionalShadow,Be.spotLights.value=K.state.spot,Be.spotLightShadows.value=K.state.spotShadow,Be.rectAreaLights.value=K.state.rectArea,Be.ltc_1.value=K.state.rectAreaLTC1,Be.ltc_2.value=K.state.rectAreaLTC2,Be.pointLights.value=K.state.point,Be.pointLightShadows.value=K.state.pointShadow,Be.hemisphereLights.value=K.state.hemi,Be.directionalShadowMap.value=K.state.directionalShadowMap,Be.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Be.spotShadowMap.value=K.state.spotShadowMap,Be.spotLightMatrix.value=K.state.spotLightMatrix,Be.spotLightMap.value=K.state.spotLightMap,Be.pointShadowMap.value=K.state.pointShadowMap,Be.pointShadowMatrix.value=K.state.pointShadowMatrix),ne.currentProgram=Xe,ne.uniformsList=null,Xe}function xu(F){if(F.uniformsList===null){let X=F.currentProgram.getUniforms();F.uniformsList=ps.seqWithValue(X.seq,F.uniforms)}return F.uniformsList}function vu(F,X){let te=_e.get(F);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function tm(F,X,te,ne,K){X.isScene!==!0&&(X=pe),B.resetTextureUnits();let fe=X.fog,we=ne.isMeshStandardMaterial?X.environment:null,Ce=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Si,Le=(ne.isMeshStandardMaterial?Q:P).get(ne.envMap||we),Ge=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Xe=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Be=!!te.morphAttributes.position,tt=!!te.morphAttributes.normal,st=!!te.morphAttributes.color,Lt=Ti;ne.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Lt=v.toneMapping);let At=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,rt=At!==void 0?At.length:0,ze=_e.get(ne),Xt=f.state.lights;if(Y===!0&&(le===!0||F!==M)){let on=F===M&&ne.id===y;ue.setState(ne,F,on)}let ot=!1;ne.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Xt.state.version||ze.outputColorSpace!==Ce||K.isBatchedMesh&&ze.batching===!1||!K.isBatchedMesh&&ze.batching===!0||K.isBatchedMesh&&ze.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&ze.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&ze.instancing===!1||!K.isInstancedMesh&&ze.instancing===!0||K.isSkinnedMesh&&ze.skinning===!1||!K.isSkinnedMesh&&ze.skinning===!0||K.isInstancedMesh&&ze.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&ze.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&ze.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&ze.instancingMorph===!1&&K.morphTexture!==null||ze.envMap!==Le||ne.fog===!0&&ze.fog!==fe||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ue.numPlanes||ze.numIntersection!==ue.numIntersection)||ze.vertexAlphas!==Ge||ze.vertexTangents!==Xe||ze.morphTargets!==Be||ze.morphNormals!==tt||ze.morphColors!==st||ze.toneMapping!==Lt||ze.morphTargetsCount!==rt)&&(ot=!0):(ot=!0,ze.__version=ne.version);let Gn=ze.currentProgram;ot===!0&&(Gn=Xo(ne,X,K));let Br=!1,bn=!1,As=!1,Mt=Gn.getUniforms(),Pn=ze.uniforms;if(ve.useProgram(Gn.program)&&(Br=!0,bn=!0,As=!0),ne.id!==y&&(y=ne.id,bn=!0),Br||M!==F){ve.buffers.depth.getReversed()?(G.copy(F.projectionMatrix),Wd(G),Xd(G),Mt.setValue(k,"projectionMatrix",G)):Mt.setValue(k,"projectionMatrix",F.projectionMatrix),Mt.setValue(k,"viewMatrix",F.matrixWorldInverse);let pn=Mt.map.cameraPosition;pn!==void 0&&pn.setValue(k,H.setFromMatrixPosition(F.matrixWorld)),ge.logarithmicDepthBuffer&&Mt.setValue(k,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Mt.setValue(k,"isOrthographic",F.isOrthographicCamera===!0),M!==F&&(M=F,bn=!0,As=!0)}if(K.isSkinnedMesh){Mt.setOptional(k,K,"bindMatrix"),Mt.setOptional(k,K,"bindMatrixInverse");let on=K.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Mt.setValue(k,"boneTexture",on.boneTexture,B))}K.isBatchedMesh&&(Mt.setOptional(k,K,"batchingTexture"),Mt.setValue(k,"batchingTexture",K._matricesTexture,B),Mt.setOptional(k,K,"batchingIdTexture"),Mt.setValue(k,"batchingIdTexture",K._indirectTexture,B),Mt.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&Mt.setValue(k,"batchingColorTexture",K._colorsTexture,B));let Ln=te.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&Fe.update(K,te,Gn),(bn||ze.receiveShadow!==K.receiveShadow)&&(ze.receiveShadow=K.receiveShadow,Mt.setValue(k,"receiveShadow",K.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Pn.envMap.value=Le,Pn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&X.environment!==null&&(Pn.envMapIntensity.value=X.environmentIntensity),bn&&(Mt.setValue(k,"toneMappingExposure",v.toneMappingExposure),ze.needsLights&&nm(Pn,As),fe&&ne.fog===!0&&me.refreshFogUniforms(Pn,fe),me.refreshMaterialUniforms(Pn,ne,A,N,f.state.transmissionRenderTarget[F.id]),ps.upload(k,xu(ze),Pn,B)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(ps.upload(k,xu(ze),Pn,B),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Mt.setValue(k,"center",K.center),Mt.setValue(k,"modelViewMatrix",K.modelViewMatrix),Mt.setValue(k,"normalMatrix",K.normalMatrix),Mt.setValue(k,"modelMatrix",K.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let on=ne.uniformsGroups;for(let pn=0,fc=on.length;pn<fc;pn++){let rr=on[pn];W.update(rr,Gn),W.bind(rr,Gn)}}return Gn}function nm(F,X){F.ambientLightColor.needsUpdate=X,F.lightProbe.needsUpdate=X,F.directionalLights.needsUpdate=X,F.directionalLightShadows.needsUpdate=X,F.pointLights.needsUpdate=X,F.pointLightShadows.needsUpdate=X,F.spotLights.needsUpdate=X,F.spotLightShadows.needsUpdate=X,F.rectAreaLights.needsUpdate=X,F.hemisphereLights.needsUpdate=X}function im(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(F,X,te){_e.get(F.texture).__webglTexture=X,_e.get(F.depthTexture).__webglTexture=te;let ne=_e.get(F);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(F,X){let te=_e.get(F);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(F,X=0,te=0){S=F,C=X,R=te;let ne=!0,K=null,fe=!1,we=!1;if(F){let Le=_e.get(F);if(Le.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(k.FRAMEBUFFER,null),ne=!1;else if(Le.__webglFramebuffer===void 0)B.setupRenderTarget(F);else if(Le.__hasExternalTextures)B.rebindTextures(F,_e.get(F.texture).__webglTexture,_e.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Be=F.depthTexture;if(Le.__boundDepthTexture!==Be){if(Be!==null&&_e.has(Be)&&(F.width!==Be.image.width||F.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(F)}}let Ge=F.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(we=!0);let Xe=_e.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Xe[X])?K=Xe[X][te]:K=Xe[X],fe=!0):F.samples>0&&B.useMultisampledRTT(F)===!1?K=_e.get(F).__webglMultisampledFramebuffer:Array.isArray(Xe)?K=Xe[te]:K=Xe,L.copy(F.viewport),U.copy(F.scissor),w=F.scissorTest}else L.copy(q).multiplyScalar(A).floor(),U.copy(Z).multiplyScalar(A).floor(),w=ce;if(ve.bindFramebuffer(k.FRAMEBUFFER,K)&&ne&&ve.drawBuffers(F,K),ve.viewport(L),ve.scissor(U),ve.setScissorTest(w),fe){let Le=_e.get(F.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+X,Le.__webglTexture,te)}else if(we){let Le=_e.get(F.texture),Ge=X||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.__webglTexture,te||0,Ge)}y=-1},this.readRenderTargetPixels=function(F,X,te,ne,K,fe,we){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=_e.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){ve.bindFramebuffer(k.FRAMEBUFFER,Ce);try{let Le=F.texture,Ge=Le.format,Xe=Le.type;if(!ge.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ge.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=F.width-ne&&te>=0&&te<=F.height-K&&k.readPixels(X,te,ne,K,We.convert(Ge),We.convert(Xe),fe)}finally{let Le=S!==null?_e.get(S).__webglFramebuffer:null;ve.bindFramebuffer(k.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(F,X,te,ne,K,fe,we){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=_e.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&we!==void 0&&(Ce=Ce[we]),Ce){let Le=F.texture,Ge=Le.format,Xe=Le.type;if(!ge.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ge.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=F.width-ne&&te>=0&&te<=F.height-K){ve.bindFramebuffer(k.FRAMEBUFFER,Ce);let Be=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Be),k.bufferData(k.PIXEL_PACK_BUFFER,fe.byteLength,k.STREAM_READ),k.readPixels(X,te,ne,K,We.convert(Ge),We.convert(Xe),0);let tt=S!==null?_e.get(S).__webglFramebuffer:null;ve.bindFramebuffer(k.FRAMEBUFFER,tt);let st=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Gd(k,st,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Be),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,fe),k.deleteBuffer(Be),k.deleteSync(st),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(F,X=null,te=0){F.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,F=arguments[1]);let ne=Math.pow(2,-te),K=Math.floor(F.image.width*ne),fe=Math.floor(F.image.height*ne),we=X!==null?X.x:0,Ce=X!==null?X.y:0;B.setTexture2D(F,0),k.copyTexSubImage2D(k.TEXTURE_2D,te,0,0,we,Ce,K,fe),ve.unbindTexture()};let rm=k.createFramebuffer(),sm=k.createFramebuffer();this.copyTextureToTexture=function(F,X,te=null,ne=null,K=0,fe=null){F.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,F=arguments[1],X=arguments[2],fe=arguments[3]||0,te=null),fe===null&&(K!==0?(wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=K,K=0):fe=0);let we,Ce,Le,Ge,Xe,Be,tt,st,Lt,At=F.isCompressedTexture?F.mipmaps[fe]:F.image;if(te!==null)we=te.max.x-te.min.x,Ce=te.max.y-te.min.y,Le=te.isBox3?te.max.z-te.min.z:1,Ge=te.min.x,Xe=te.min.y,Be=te.isBox3?te.min.z:0;else{let Ln=Math.pow(2,-K);we=Math.floor(At.width*Ln),Ce=Math.floor(At.height*Ln),F.isDataArrayTexture?Le=At.depth:F.isData3DTexture?Le=Math.floor(At.depth*Ln):Le=1,Ge=0,Xe=0,Be=0}ne!==null?(tt=ne.x,st=ne.y,Lt=ne.z):(tt=0,st=0,Lt=0);let rt=We.convert(X.format),ze=We.convert(X.type),Xt;X.isData3DTexture?(B.setTexture3D(X,0),Xt=k.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(B.setTexture2DArray(X,0),Xt=k.TEXTURE_2D_ARRAY):(B.setTexture2D(X,0),Xt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,X.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,X.unpackAlignment);let ot=k.getParameter(k.UNPACK_ROW_LENGTH),Gn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Br=k.getParameter(k.UNPACK_SKIP_PIXELS),bn=k.getParameter(k.UNPACK_SKIP_ROWS),As=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,At.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,At.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ge),k.pixelStorei(k.UNPACK_SKIP_ROWS,Xe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Be);let Mt=F.isDataArrayTexture||F.isData3DTexture,Pn=X.isDataArrayTexture||X.isData3DTexture;if(F.isDepthTexture){let Ln=_e.get(F),on=_e.get(X),pn=_e.get(Ln.__renderTarget),fc=_e.get(on.__renderTarget);ve.bindFramebuffer(k.READ_FRAMEBUFFER,pn.__webglFramebuffer),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,fc.__webglFramebuffer);for(let rr=0;rr<Le;rr++)Mt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.get(F).__webglTexture,K,Be+rr),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,_e.get(X).__webglTexture,fe,Lt+rr)),k.blitFramebuffer(Ge,Xe,we,Ce,tt,st,we,Ce,k.DEPTH_BUFFER_BIT,k.NEAREST);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||F.isRenderTargetTexture||_e.has(F)){let Ln=_e.get(F),on=_e.get(X);ve.bindFramebuffer(k.READ_FRAMEBUFFER,rm),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,sm);for(let pn=0;pn<Le;pn++)Mt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ln.__webglTexture,K,Be+pn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ln.__webglTexture,K),Pn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,on.__webglTexture,fe,Lt+pn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,on.__webglTexture,fe),K!==0?k.blitFramebuffer(Ge,Xe,we,Ce,tt,st,we,Ce,k.COLOR_BUFFER_BIT,k.NEAREST):Pn?k.copyTexSubImage3D(Xt,fe,tt,st,Lt+pn,Ge,Xe,we,Ce):k.copyTexSubImage2D(Xt,fe,tt,st,Ge,Xe,we,Ce);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Pn?F.isDataTexture||F.isData3DTexture?k.texSubImage3D(Xt,fe,tt,st,Lt,we,Ce,Le,rt,ze,At.data):X.isCompressedArrayTexture?k.compressedTexSubImage3D(Xt,fe,tt,st,Lt,we,Ce,Le,rt,At.data):k.texSubImage3D(Xt,fe,tt,st,Lt,we,Ce,Le,rt,ze,At):F.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,fe,tt,st,we,Ce,rt,ze,At.data):F.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,fe,tt,st,At.width,At.height,rt,At.data):k.texSubImage2D(k.TEXTURE_2D,fe,tt,st,we,Ce,rt,ze,At);k.pixelStorei(k.UNPACK_ROW_LENGTH,ot),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Gn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Br),k.pixelStorei(k.UNPACK_SKIP_ROWS,bn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,As),fe===0&&X.generateMipmaps&&k.generateMipmap(Xt),ve.unbindTexture()},this.copyTextureToTexture3D=function(F,X,te=null,ne=null,K=0){return F.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,F=arguments[2],X=arguments[3],K=arguments[4]||0),wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(F,X,te,ne,K)},this.initRenderTarget=function(F){_e.get(F).__webglFramebuffer===void 0&&B.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?B.setTextureCube(F,0):F.isData3DTexture?B.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?B.setTexture2DArray(F,0):B.setTexture2D(F,0),ve.unbindTexture()},this.resetState=function(){C=0,R=0,S=null,ve.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};async function Sf(i){let e=new WebAssembly.Instance(new WebAssembly.Module(await window.gameBytes("software.wasm"))).exports,t=i.getContext("2d",{alpha:!1});if(!t)throw Error("Canvas is unavailable");let n=e.memory;n.grow(2048);let r=e.__heap_base.value,s=new WeakMap,o=new WeakMap,a,l=r,c=n.buffer,h=new Float32Array(c,e.matrices(),16*19),u=U=>{let w=r;if(r+=U+7&-8,r>c.byteLength)throw Error("Scene too large for software mode");return w},d=u(24*55e4),p=r,g=document.createElement("canvas"),x=g.getContext("2d",{willReadFrequently:!0});function m(U){if(!U?.width)return[0,1,1];if(o.has(U))return o.get(U);let w=Math.min(1,512/Math.max(U.width,U.height)),D=g.width=Math.max(1,Math.round(U.width*w)),I=g.height=Math.max(1,Math.round(U.height*w));x.drawImage(U,0,0,D,I);let T=u(D*I*4);new Uint8Array(c,T,D*I*4).set(x.getImageData(0,0,D,I).data);let N=[T,D,I];return o.set(U,N),N}function f(U){if(s.has(U))return s.get(U);let{position:w,normal:D,uv:I,skinIndex:T,skinWeight:N}=U.attributes,A=U.index?.array,z=A&&T?Array.from(new Set(A)):null,V=z?z.length:w.count;if(V>55e4)return null;let q=u(V*32),Z=new Float32Array(c,q,V*8),ce=T?u(V*32):0,J=T&&new Float32Array(c,ce,V*8),Y=A?u(A.length*4):0,le=z?new Uint32Array(w.count):null;for(let j=0;j<V;j++){let H=z?z[j]:j,$=j*8;if(z&&(le[H]=j),Z[$]=w.getX(H),Z[$+1]=w.getY(H),Z[$+2]=w.getZ(H),D&&(Z[$+3]=D.getX(H),Z[$+4]=D.getY(H),Z[$+5]=D.getZ(H)),I&&(Z[$+6]=I.getX(H),Z[$+7]=I.getY(H)),T)for(let pe=0;pe<4;pe++)J[$+pe]=T.getComponent(H,pe),J[$+4+pe]=N.getComponent(H,pe)}if(A){let j=new Uint32Array(c,Y,A.length);if(z)for(let H=0;H<A.length;H++)j[H]=le[A[H]];else j.set(A)}let G={ptr:q,count:V,bones:ce,ip:Y,len:A?A.length:V};return s.set(U,G),G}let _=new Xi,b=new Re,v=new Re,E=new Ie,C=new mn,R=new O,S=U=>U>>16|U&65280|(U&255)<<16,y={render:{triangles:0}};function M(U,w,D,I){let T=Math.min(1,1280/U,800/w,Math.sqrt([205e3,325e3,515e3,855e3][D]/(U*w)))*I;i.width=Math.max(1,Math.floor(U*T)),i.height=Math.max(1,Math.floor(w*T)),i.style.width=U+"px",i.style.height=w+"px",a=new ImageData(new Uint8ClampedArray(c,e.screen(),i.width*i.height*4),i.width,i.height)}function L(U,w,D){let I=i.width,T=i.height,N=D.uniforms;w.updateMatrixWorld(),U.updateMatrixWorld(),b.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),_.setFromProjectionMatrix(b),h.set(w.matrixWorldInverse.elements),R.set(3330,1352,585).transformDirection(w.matrixWorldInverse);let A=I*.5*w.projectionMatrix.elements[0],z=T*.5*w.projectionMatrix.elements[5];e.begin(I,T,A,z,S(U.fog.color.getHex()),N.night.value,N.rain.value,R.z<0?I/2-A*R.x/R.z:-9e3,T/2+z*R.y/R.z,N.time.value),y.render.triangles=0;let V=[],q=[];function Z(Y){if(Y.isLOD&&Y.update(w),Y.isSkinnedMesh&&Y.name==="Skin"&&q.push(Y.parent.position),!Y.isMesh||!Y.visible)return;let le=Y.geometry,G=Y.material;if(!(!G?.color||!G.visible||G.opacity<.09)){if(G.transparent&&G.opacity<.99){V.push(Y);return}ce(Y,le,G)}}function ce(Y,le,G){let j=D.surfaces.indexOf(G)+1;le.boundingSphere||le.computeBoundingSphere();let H=Y.isInstancedMesh?Y.count:1,$,pe;for(let ee=0;ee<H;ee++){if(H>1||Y.isInstancedMesh?(Y.getMatrixAt(ee,v),v.premultiply(Y.matrixWorld)):v.copy(Y.matrixWorld),C.copy(le.boundingSphere).applyMatrix4(v),Y.isSkinnedMesh&&(C.radius+=115),!_.intersectsSphere(C))continue;let oe=C.center.distanceTo(w.position);if(oe-C.radius>11400||C.radius*z<oe*1.1||(r>c.byteLength-32e6&&(r=p,s=new WeakMap,o=new WeakMap,$=null,pe=null),$??=f(le),!$))continue;if(pe||(pe=m(G.map?.image)),h.set(v.elements,16),Y.isSkinnedMesh)for(let Ye=0;Ye<17;Ye++)h.set(Y.skeleton.bones[Ye].matrixWorld.elements,32+Ye*16);E.copy(G.color),Y.instanceColor?Y.getColorAt(ee,E):G.vertexColors&&E.setHex(4481851);let k=G.emissive?.getHex()?Math.min(1.4,G.emissiveIntensity*.55):0;e.draw($.ptr,$.count,d,$.bones,j),e.paint($.ip,$.len,d,S(E.getHex()),pe[0],pe[1],pe[2],k,G.opacity,j),y.render.triangles+=$.len/3}}U.traverseVisible(Z);for(let Y of V)ce(Y,Y.geometry,Y.material);for(let Y of q)if(!(Y.z<0)){for(let le=1;le<=4;le++)e.shade(Y.x-le*37,Y.y-le*14,Y.z,45,.18*(1-N.night.value));e.shade(Y.x,Y.y,Y.z,52,.56)}let J=N.wheel.value;if(e.shade(J.x,J.y,J.z,89,.31),t.putImageData(a,0,0),N.rain.value){t.strokeStyle="#d9eef261",t.beginPath();for(let Y=0;Y<500;Y++){let le=(Y*37.7+N.time.value*117)%I,G=(Y*Y*1.71+N.time.value*641)%T;t.moveTo(le,G),t.lineTo(le+2,G+10)}t.stroke()}}return{domElement:i,info:y,setSize:M,render:L,shadowMap:{}}}var wf=["Home","At work","Market run","Going home"],Vv="Leela Devika Ashraf Sarita Roshan Kiran Mariam Faisal Tara Nandu Malu Vivek Anju Cyrus Jeena Amala Arvind Shyla Dinesh Subin Farah Jaya Manu Asha Veena Jomon Zoya Rekha Hari Aparna Joseph Farida Joy Geetha Ameen Sanjay Nitya Pavan Anoop Sandra Usha Rafi Lakshmi Basil Minu Renuka Ramesh Noor Akhil Roshni Vijay Hema Arathi Suresh".split(" "),Hv=[["Shopkeeper","Do you still sell batteries?","Just the big torch cells. Somebody bought all the little ones before the power cut.","Who keeps the keys?","My aunt has one. There\u2019s another on a string around the cat\u2019s neck.","How late are you open?","Until the bus comes. Some evenings that means I sleep here."],["Fisher","How was the catch?","Silver bellies. Enough to feed six families if the ice holds.","Is the channel safe?","Watch the brown water past the landing. That\u2019s where the river pushes back.","Who goes out first?","The sisters in the green boat. They read the surf better than any of us."],["Coast guard","How do I read the light?","Two short turns and a pause. If it stays still, call the pier.","Did you see Arun?","I saw a jacket like his drying on the rail. By morning it was gone.","What\u2019s in the log?","A line of wet ink halfway down an otherwise dry page."],["Driver","What\u2019s the fastest route?","Take Clinic Road before school lets out. After that, walk.","Do you drive at night?","Only with a passenger. The meter ticks when I\u2019m standing still.","Can I get a lift?","I\u2019m off duty. Flag down a car on the avenue."],["Nurse","Why is this wing closed?","The pipes burst years ago. We still hear the call bells.","Who kept the records?","A clerk with a red bicycle. She copied every name twice.","Are you getting any rest?","An hour on the bench between rounds. I count every minute of it."],["Student","What are you studying?","Acoustics. My project is a map of sounds that vanished from this town.","What\u2019s that recorder for?","My grandmother wants to hear the last steam whistle again.","How do you get home?","The late train. I know the stops from the smell of the food."],["Deck officer","When does the ferry sail?","After the second bell. The first is for our dog to come aboard.","Where does it go?","Across the inlet to the old rope works. My father used to swim it.","What\u2019s in the hold?","Empty crates. One rattles even when you turn it upside down."],["Market porter","What\u2019s in the blue sacks?","Cardamom from the hills. You can tell which road I took by the scent.","Are you hiring?","Ask the traders early, before the first baskets hit the scales.","What does a day pay?","Enough for rent if my shoulder holds up. Tea comes free."],["Patrol officer","How is the night watch?","Quiet until the dogs start barking. Then every phone rings at once.","What happens after a report?","We check the last place a witness saw someone. A clear sighting changes the search.","Where is your post?","Under the banyan. The shade is good and the tea is better."]],Gv=["My mother says I waved at her from a train. I\u2019ve never left Neeram.","The lamp was hot before I plugged it in.","There was a wet umbrella by my bed this morning. Mine is still on the bus.","I keep finding a second lunch wrapped in banana leaf.","I marked my wrist in ink. Someone had added a question mark.","The clock stopped, but the tide kept coming in."],Tf=Vv.map((i,e)=>{let[t,...n]=Hv[e%9];return[i,t,["Meera, a word before you go?","Did your radio pick up that whistle?","I was hoping I\u2019d run into you.","Look, the clock\u2019s lost a minute again.","Meera, I\u2019ve been meaning to tell you something.","Do you remember last night?"][Math.floor(e/9)],...n,"Anything strange lately?",Gv[(e+Math.floor(e/9))%6]]}),Af=["I\u2019m making a cradle from the last good plank in my father\u2019s boat.","Jasmine for the weddings, marigolds for the boats. My sister does the weaving.","I want to be skipper before my little boy finishes school.","I salt what\u2019s left for the families who can\u2019t get here before dawn.","I keep a kettle going for the night crews. No one should have to wait in the dark.","I punch a ticket for every empty seat at midnight. It helps me count who\u2019s missing.","I put a flower inside the first block every morning. It tells me how fast the ice melts.","Every week I put the same red mark on the rocks. The sea keeps rubbing it out.","There\u2019s a blanket in the cab that smells of eucalyptus. It calms the children.","I walk the old ward at dusk. It\u2019s how I remember the people we lost.","I collect the tickets that nobody claims. One day I\u2019ll take that train myself.","I can tell which bolt is loose from the deck above. I learned that from my father.","I write the prices in chalk so the rain can have the last word.","I planted two palms when my daughters were born. The taller one is the younger child."];function Ef(i,e){let t=i.trim().toLowerCase();if(/sorry|thank|help you|apolog/.test(t))return 5;if(/lying|liar|shut up|hate/.test(t))return 6;if(/rain|weather|going|work|where are|home|shift/.test(t))return 4;if(/hour|memory|strange|night|forgot|remember/.test(t))return e.length>9?3:2;let n=0,r=-1;for(let s=3;s<e.length;s+=2){let o=(e[s]+" "+e[s+1]).toLowerCase().split(/\W+/).filter(a=>a.length>3&&!["have","what","from","that","this","your","with","about","they","where","does","were"].includes(a)&&t.includes(a)).length;o>n&&(n=o,r=(s-3)/2)}return r}var Wv=[["Radio Works",0,-40500],["Fish landing",-15500,-40500],["Lighthouse",15900,-40500],["Clinic",6500,-21100],["Hospital",29e3,-5700],["Railway halt",6500,22700],["Ferry pier",-33400,-40500],["Spice market",-15500,-23e3],["Coconut grove",-33400,32900],["Cape Road grid",50800,-40500],["North bend",68200,-40500],["Slipway",-15500,-43300],["Back counter",-710,-40500]],Oh=[["Ice run","A trawler needs new relay coils.",[[0,"Load the coils"],[1,"Deliver to the boat crew"]]],["Late fare","A porter missed his bus. Bring a car or an auto.",[[5,"Pick up Ajith","cab"],[6,"Drop off at the ferry","cab"]]],["Salt sprint","Take a supercar to Cape Road. Race two rivals over 174 m. Accept from inside a GT to go straight to the grid.",[[9,"Start in a supercar","gt"],[10,"Finish","finish"]]],["Evening catch","Watch the float and strike on the tug.",[[11,"Cast from the jetty","fish"]]],["Valve service","A receiver whistles at the top of the dial.",[[12,"Tune the receiver","tune"]]],["The brass token","A passenger left an unclaimed locker key.",[[6,"Collect a key"],[5,"Open the locker"],[1,"Return the net weights"]]],["A song for Babu","The children want to play a get-well song.",[[3,"Take Babu\u2019s request"],[0,"Record the chorus","tune"],[4,"Play the song"]]],["Ink in the tide","A dye stain on the nets threatens the catch.",[[1,"Collect a stained float","fish"],[7,"Trace the indigo"],[3,"Hand over the sample"]]],["Four empty chairs","A school reunion is missing its photograph.",[[8,"Check the old class bench"],[5,"Claim the photo envelope"],[7,"Give the print to the tea stall"]]],["False sunrise","A stray lamp is turning the boats inland.",[[2,"Read the keeper\u2019s log"],[6,"Retune the berth light","tune"],[2,"Confirm the bearing"]]],["The last matinee","Save a travelling cinema\u2019s final screening.",[[7,"Find a drive belt"],[5,"Collect the projectionist","cab"],[8,"Start the projector","tune"]]]];function Co(i){let e=Oh[i[18]-1],t=e?.[2][i[19]];if(!t)return null;let[n,r,s]=t,[o,a,l]=Wv[n];return{title:e[0],place:o,x:a,y:l,text:r,mode:s}}function Yl(i,e){return e<0||e>6?null:i[18]===2&&i[19]===1?"Ajith":i[18]===11&&i[19]===2?"Projectionist":null}function zh(i,e){return i==="gt"||i==="finish"?e[97]>=0&&e[100]>=1&&e[100]<=3:i==="cab"?e[97]>=0&&e[100]<=6:!0}function Cf(i,e){return 1+ +(e[8+12*42]>i)+ +(e[8+12*43]>i)}function Rf(i){return i<3e3?"Get ready\u3000"+Math.ceil((3e3-i)/1e3):"Go\u3000"+((i-3e3)/1e3).toFixed(1)+" s"}var Ir=[["Radio Works garage",-480,-40500],["Inlet Motors",2410,-40500],["Harbour Arms",-2100,-40500],["Marigold Tailors",3740,-40500],["Kaveri Meals",-3400,-40500],["Fish landing boat",-14070,-44120],["Cape Road Fuels",55600,-39600],["Coir mill",64200,-39050]],If=[["Manoj \xB7 Conductor","A porter at the railway halt needs a lift to the ferry. Any car or auto will do.",[6500,22700]],["Leela \xB7 Landing","Bring coils from Radio Works. Try the slipway for fish and walk along the north edge for the launch.",[-15500,-40500]],["Nandu \xB7 Parts","My delivery went missing by the spice market. Check the road just east of the crossing.",[-15500,-23e3]],["Ambika \xB7 Garage","Buy at Inlet Motors, then collect just south of your workshop. Return here to store your vehicle.",[-480,-40500]]];function kh(i){let e=Math.floor(i)%1440;return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")}function Pf({menu:i,close:e,book:t,work:n,notice:r}){function s(l){t[22]=l+1,e(),r("Pinned \xB7 "+o(l)[0])}function o(l){if(l<0)return null;if(l<Ir.length)return Ir[l];let c=If[l-Ir.length];return c&&[c[0],...c[2]]}function a(l){i("Meera\u2019s phone",[["Work board",()=>n.list()],["Local stories",()=>n.list(!0)],["Contacts",()=>i("Contacts",If.map(([c,h],u)=>[c,()=>i(c,[["Pin meeting point",()=>s(u+Ir.length)],["Work board",()=>n.list()]],h)]))],["Waypoints",()=>i("Where to?",Ir.map(([c],h)=>[c,()=>s(h)]).concat([["Clear pin",()=>{t[22]=0,e()}]]))],["Save or load",()=>{e(),document.getElementById("saveButton").click()}],["Blood effects \xB7 "+(t[17]?"On":"Off"),()=>{t[17]^=1,a(l)}]],kh(l[880])+"\u3000\xB7\u3000"+(l[881]?"Monsoon":"Neeram coast"))}return{open:a,target:()=>o(t[22]-1)}}function Lf({book:i,a:e,w:t,menu:n,close:r,pane:s,notice:o}){let a=0;function l(d=!1){let p=Oh.flatMap(([g,x],m)=>{if(d!==m>=5)return[];let f=i[20]&1<<m+1;return[[g+(f?"\u3000\u2713":""),()=>n(g,f?[]:[["Take job",()=>{if(r(),t.order(3,m+1),a=0,m===2&&zh("gt",e)&&t.order(7,0)){o("");return}o(g+" \xB7 Job accepted")}]],x+(f?"\u3000Completed.":""))]]});d||p.push(["Local stories\u3000\u2192",()=>l(!0)]),i[18]&&p.push(["Cancel current job",()=>{t.order(3,0),r()}]),n(d?"Local stories":"Work board",p,"Accepting a job replaces your current route.")}function c(){let d=t.order(4,0);o(d>1?"Paid\u3000+ \u20B9 "+d:d?"Checkpoint complete":"Time expired")}function h(){let d=Co(i);if(!d||Math.hypot(d.x-e[12],d.y-e[13])>610)return!1;if(!zh(d.mode,e))return o(d.mode==="cab"?"Bring a car or an auto":"Bring a supercar"),!0;if(d.mode==="gt")return t.order(7,0)?o(""):o("Clear the grid and lose any pursuit"),!0;if(d.mode==="finish")return!0;if(d.mode==="fish"){let p=e[14];if(!a||p<a||p>a+3)return a=p+1.2,o("Line out \xB7 Wait for the tug"),!0;p-a<1.25?(a=0,c()):(a=0,o("It got away \xB7 Cast again"))}else if(d.mode==="tune"){let p=87+i[18]*7%18,g=x=>n("Shortwave bench",[["\u2212 1 MHz",()=>g(x-1)],["+ 1 MHz",()=>g(x+1)],["Lock frequency",()=>{x===p?(r(),c()):g(x)}]],x+" MHz\u3000 /\u3000 Signal "+Math.max(0,100-15*Math.abs(x-p))+"% \xB7 Lock at 100%");g(p+(i[18]%2?3:-4))}else c();return!0}function u(){let d=Co(i);if(d?.mode==="finish")return i[23]===2?(t.order(3,3),o("Sprint lost \xB7 Select Salt sprint to retry"),""):i[23]===1?(c(),""):Rf(i[21])+"\u3000\xB7\u3000"+Math.max(0,Math.round((d.x-e[12])/100))+" m to finish";if(d?.mode==="fish"&&e[14]>=a&&a&&e[14]-a<1.25&&o("Tug!\u3000F\u3000Reel in now"),!d)return"";let p=Math.hypot(d.x-e[12],d.y-e[13])/100,g=Yl(i,e[97]>=0?e[100]:-1);return(g?g+" aboard \xB7 ":"")+(p<6.1&&d.mode!=="finish"?"F\u3000":"")+d.text+" \xB7 "+d.place+"\u3000"+Math.round(p)+" m"}return{list:l,tick:u,interact:h}}function Uf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Qe,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=Df(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);let g=Df(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Df(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new at(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<t;g++){let x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var Ro=new O;function Bn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ro.copy(e),Ro[n]=0,Ro.normalize();let c=.5*o/(o+a),h=1-Ro.angleTo(i)/l;return Math.sign(Ro[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ji=class extends ln{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new O,l=new O,c=new O(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new O,x=.5/r;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=Bn(g,l,"z","y",s,n),d[f+1]=1-Bn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),d[f+0]=1-Bn(g,l,"z","y",s,n),d[f+1]=1-Bn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),d[f+0]=1-Bn(g,l,"x","z",s,e),d[f+1]=Bn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),d[f+0]=1-Bn(g,l,"x","z",s,e),d[f+1]=1-Bn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),d[f+0]=1-Bn(g,l,"x","y",s,e),d[f+1]=1-Bn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),d[f+0]=Bn(g,l,"x","y",s,e),d[f+1]=1-Bn(g,l,"y","x",s,t);break}}};var Zl=class extends ho{constructor(e){super(e),this.type=Ht}parse(e){let o=function(S,y){switch(S){case 1:throw new Error("THREE.RGBELoader: Read Error: "+(y||""));case 2:throw new Error("THREE.RGBELoader: Write Error: "+(y||""));case 3:throw new Error("THREE.RGBELoader: Bad File Format: "+(y||""));default:case 4:throw new Error("THREE.RGBELoader: Memory Error: "+(y||""))}},h=`
`,u=function(S,y,M){y=y||1024;let U=S.pos,w=-1,D=0,I="",T=String.fromCharCode.apply(null,new Uint16Array(S.subarray(U,U+128)));for(;0>(w=T.indexOf(h))&&D<y&&U<S.byteLength;)I+=T,D+=T.length,U+=128,T+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(U,U+128)));return-1<w?(M!==!1&&(S.pos+=D+w+1),I+T.slice(0,w)):!1},d=function(S){let y=/^#\?(\S+)/,M=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,L=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,U=/^\s*FORMAT=(\S+)\s*$/,w=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,D={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},I,T;for((S.pos>=S.byteLength||!(I=u(S)))&&o(1,"no header found"),(T=I.match(y))||o(3,"bad initial token"),D.valid|=1,D.programtype=T[1],D.string+=I+`
`;I=u(S),I!==!1;){if(D.string+=I+`
`,I.charAt(0)==="#"){D.comments+=I+`
`;continue}if((T=I.match(M))&&(D.gamma=parseFloat(T[1])),(T=I.match(L))&&(D.exposure=parseFloat(T[1])),(T=I.match(U))&&(D.valid|=2,D.format=T[1]),(T=I.match(w))&&(D.valid|=4,D.height=parseInt(T[1],10),D.width=parseInt(T[2],10)),D.valid&2&&D.valid&4)break}return D.valid&2||o(3,"missing format specifier"),D.valid&4||o(3,"missing image size specifier"),D},p=function(S,y,M){let L=y;if(L<8||L>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);L!==(S[2]<<8|S[3])&&o(3,"wrong scanline width");let U=new Uint8Array(4*y*M);U.length||o(4,"unable to allocate buffer space");let w=0,D=0,I=4*L,T=new Uint8Array(4),N=new Uint8Array(I),A=M;for(;A>0&&D<S.byteLength;){D+4>S.byteLength&&o(1),T[0]=S[D++],T[1]=S[D++],T[2]=S[D++],T[3]=S[D++],(T[0]!=2||T[1]!=2||(T[2]<<8|T[3])!=L)&&o(3,"bad rgbe scanline format");let z=0,V;for(;z<I&&D<S.byteLength;){V=S[D++];let Z=V>128;if(Z&&(V-=128),(V===0||z+V>I)&&o(3,"bad scanline data"),Z){let ce=S[D++];for(let J=0;J<V;J++)N[z++]=ce}else N.set(S.subarray(D,D+V),z),z+=V,D+=V}let q=L;for(let Z=0;Z<q;Z++){let ce=0;U[w]=N[Z+ce],ce+=L,U[w+1]=N[Z+ce],ce+=L,U[w+2]=N[Z+ce],ce+=L,U[w+3]=N[Z+ce],w+=4}A--}return U},g=function(S,y,M,L){let U=S[y+3],w=Math.pow(2,U-128)/255;M[L+0]=S[y+0]*w,M[L+1]=S[y+1]*w,M[L+2]=S[y+2]*w,M[L+3]=1},x=function(S,y,M,L){let U=S[y+3],w=Math.pow(2,U-128)/255;M[L+0]=us.toHalfFloat(Math.min(S[y+0]*w,65504)),M[L+1]=us.toHalfFloat(Math.min(S[y+1]*w,65504)),M[L+2]=us.toHalfFloat(Math.min(S[y+2]*w,65504)),M[L+3]=us.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;let f=d(m),_=f.width,b=f.height,v=p(m.subarray(m.pos),_,b),E,C,R;switch(this.type){case nn:R=v.length/4;let S=new Float32Array(R*4);for(let M=0;M<R;M++)g(v,M*4,S,M*4);E=S,C=nn;break;case Ht:R=v.length/4;let y=new Uint16Array(R*4);for(let M=0;M<R;M++)x(v,M*4,y,M*4);E=y,C=Ht;break;default:throw new Error("THREE.RGBELoader: Unsupported type: "+this.type)}return{width:_,height:b,data:E,header:f.string,gamma:f.gamma,exposure:f.exposure,type:C}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(o,a){switch(o.type){case nn:case Ht:o.colorSpace=Si,o.minFilter=yt,o.magFilter=yt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,n,r)}};var Xv={road:"asphalt_02",stone:"concrete_pavement_02",lime:"plastered_wall_03",paint:"peeling_painted_wall",iron:"rusty_metal_02",hide:"brown_leather",weave:"cotton_jersey",denim:"denim_fabric"},Nf=new Set(["road","hide","weave","denim"]),jl={},qv=new co,Kl=0,Ff=-1;function yn(i,e=1,t=.72){let[n,r,s]=jl[i];return{map:n,normalMap:r,normalScale:new Te(e,e),roughnessMap:s,aoMap:s,metalnessMap:s,aoMapIntensity:t}}async function Jl(i){let e=Math.max(i-1,0);if(e===Ff)return;Ff=e;let t=++Kl;document.body.dataset.stock="loading";let n=[];for(let[s,o]of Object.entries(Xv)){if(jl[s]&&!Nf.has(s))continue;let a=Nf.has(s)?["small_","mid_",""][e]:"";jl[s]??=["Diffuse","nor_gl","arm"].map((l,c)=>{let h=new bt;return c||(h.colorSpace=Et),h.wrapS=h.wrapT=Zn,h}),["Diffuse","nor_gl","arm"].forEach((l,c)=>n.push(async()=>{let h=jl[s][c],u=await qv.loadAsync(window.assetURL(a+o+"_"+l+".jpg"));t===Kl&&(h.image&&h.dispose(),h.image=u,h.anisotropy=[2,2,4,8][i],h.needsUpdate=!0)}))}async function r(){for(;n.length&&t===Kl;)await n.shift()()}await Promise.all(Array.from({length:4},r)),t===Kl&&(document.body.dataset.stock="ready")}async function Bf(i,e,t){let n=new ms(i);n.compileEquirectangularShader();let[r]=await Promise.all([new Zl().loadAsync(window.assetURL("sunset.hdr")),Jl(t)]),s=n.fromEquirectangular(r);e.environment=s.texture,e.environmentRotation.set(Math.PI/2,0,-.34,"ZXY"),e.environmentIntensity=.52,r.dispose(),n.dispose()}function Io(i){let e=He.shadowmap_pars_fragment;i.fragmentShader=i.fragmentShader.replace("#include <shadowmap_pars_fragment>",e.replace("float dx0 = - texelSize.x * shadowRadius;",`
    float reach=0.,hits=0.;
    for(int i=0;i<4;i++){
      vec2 axis=vec2((i==0||i==3)?1.:-1.,i<2?1.:-1.);
      float block=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+axis*texelSize*2.25));
      float gap=shadowCoord.z-block;
      reach+=max(gap,0.);hits+=step(.0001,gap);
    }
    shadowRadius=clamp(.95+95.*reach/max(hits,1.),1.,4.2);
    float dx0 = - texelSize.x * shadowRadius;
 `))}var Po=(...i)=>new O(...i),Ne=(i,e=.64,t=.03,n={})=>new vn({color:i,roughness:e,metalness:t,...n});function jt(){let i=new Map;function e(o,a,l=0,c=0,h=0){i.has(o)||i.set(o,[]),i.get(o).push(a.translate(l,c,h))}function t(o,a,l,c=0,h=[0,0,0]){let u=c?new Ji(...l,1,c):new ln(...l);e(o,u.applyMatrix4(new Re().makeRotationFromEuler(new Tn(...h))),...a)}function n(o,a,l,c,h=10,u=c){let d=Po(...l).sub(Po(...a)),p=Po(...a).addScaledVector(d,.5),g=new cn(u,c,d.length(),h);g.applyQuaternion(new Kn().setFromUnitVectors(Po(0,1,0),d.normalize())),e(o,g,...p.toArray())}function r(o,a,l,c=12,h=6){e(o,new oo(new as(a.map(u=>Po(...u))),c,l,h,!1))}function s(){let o=new wt;for(let[a,l]of i){let c=Uf(l.map(u=>u.index?u.toNonIndexed():u)),h=new je(c,a);h.castShadow=h.receiveShadow=!0,o.add(h)}return i.clear(),o}return{add:e,box:t,pipe:n,cable:r,group:s}}function Of(i){let e=[],t=[],n=[];for(let o=0;o<i.length;o++){let[a,l,c,h]=i[o];for(let u=0;u<=32;u++){let d=Math.PI*2*u/32;e.push(a,c*Math.sin(d),l-h*Math.cos(d)),t.push(o/(i.length-1),u/32);let p=o*33+u;o&&u&&n.push(p-1,p-32-2,p,p,p-32-2,p-32-1)}}let s=new Qe;return s.setIndex(n),s.setAttribute("position",new ke(e,3)),s.setAttribute("uv",new ke(t,2)),s.computeVertexNormals(),s}function zf(i){let e=Ne(14539986,.17,.96,{envMapIntensity:1.45}),t=Ne(9801339,.35,.81),n=Ne(2302756,.75,0),r=Ne(1579546,.82,0),s=Ne(2631721,.29,.63),o=Ne(6299158,.26,.39,{clearcoat:.88,clearcoatRoughness:.12}),a=Ne(12751446,.31,.74),l=Ne(9466475,.84,0,{...yn("hide",.45),sheen:.33,sheenColor:new Ie(8349782)}),c=Ne(9048331,.21,.24,{emissive:7803653,clearcoat:1}),h=Ne(15302946,.27,.1,{emissive:4727048}),u=Ne(16772304,.21,.35,{emissive:16767640}),d=new Js,p=[];for(let m of[!0,!1]){let{box:f,pipe:_,cable:b,add:v,group:E}=jt(),C=m?44:18,R=(w,D,I,T,N,A,z=C)=>v(w,new Pt(N,A,m?12:7,z).rotateX(Math.PI/2),D,I,T);R(n,0,0,0,25.9,5.17,C*2);for(let w of[-1,1])if(R(e,0,w*2.45,0,21.12,.88),R(n,0,w*4.85,0,25.1,.46),m){R(t,0,w*4.58,0,11.5,1.5);for(let D=0;D<64;D++){let I=D*Math.PI/32;f(r,[Math.sin(I)*30.66,w*2.34,Math.cos(I)*30.66],[1.83,4.45,1.14],0,[0,I,.38*w,"YXZ"])}}for(let w=0;w<(m?36:16);w++){let D=w*Math.PI*2/(m?36:16);_(e,[Math.sin(D-.6)*5.4,w%2?3:-3,Math.cos(D-.6)*5.4],[Math.sin(D)*21,0,Math.cos(D)*21],.3,5)}_(s,[0,-6,0],[0,6,0],7,C),_(e,[0,-7,0],[0,7,0],5.9,C);let S=E(),y=S.clone();S.position.set(-66,0,31.6),y.position.set(66,0,31.6),p.push(S,y);for(let w of[-1,1]){let D=new Pt(33.65,7.1,10,C,.94*Math.PI),I=D.attributes.position;for(let N=0;N<I.count;N++){let A=I.getX(N),z=I.getY(N),V=Math.hypot(A,z);I.setXYZ(N,A*(34+(V-33.65)*.26)/V,z*(34+(V-33.65)*.26)/V,I.getZ(N))}D.computeVertexNormals(),v(o,D.rotateZ(w>0?.31:-.23).rotateX(Math.PI/2),w*66,0,31.6);let T=w*9;if(_(s,[66,T,31],[53,T,63],3.25),_(e,[54,T,59],[36,T,104],2.2),_(e,[66,T,31],[82,T,62],.73),_(e,[66,T,31],[48,T,59],.73),_(s,[-66,T,31],[-4,T,39],2.45),_(e,[-66,T,31],[-48,T,72],2.52),m){let N=[];for(let A=0;A<=66;A++){let z=A/66;N.push([-62+11*z+3*Math.cos(z*17*Math.PI),T+3*Math.sin(z*17*Math.PI),40+25*z])}b(s,N,.82,100,5)}if(_(s,[-68,T,69],[34,T,72],2.52),b(s,[[35,T,83],[30,T,49],[12,T,25],[-23,T,27],[-45,T,70]],2.35),b(e,[[34,0,104],[37,w*13,107],[32,w*24,109],[29,w*37,109]],1.45),_(n,[32,w*24,109],[29,w*37,109],2.2),_(e,[31,w*22,110],[35,w*36,108],.83),b(e,[[32,w*21,110],[33,w*23,120],[33,w*31,126]],.72),v(s,new Yt(1,16,10).scale(1.95,6.4,5.55),33,31*w,126),_(e,[31.7,w*31,126],[30.98,w*31,126],5.26,22),m)for(let N=0;N<2;N++)b(n,[[32,w*(21+N),109],[48,w*(21+N),99],[45,w*10,75],[24,w*12,53+N]],.36);_(s,[-80,0,63],[-80,w*18,63],1.23),_(e,[-77,w*18,63],[-82,w*18,63],3.42,16),_(h,[-82,w*18,63],[-84,w*18,63],3,16),_(n,[1,12*w,31],[1,26*w,31],2.3),_(e,[-68,0,31],[-68,w*12,31],1.88)}let M=[[-10,80,.1,.1],[-8,80,6,7],[-1,81,12,10],[10,83,17,14],[20,84,18,15],[29,85,16,14],[36,85,11,11],[39,85,6,6],[40,85,.1,.1]];v(o,Of(M));for(let w of[-1,1])b(a,M.map(([D,I,T])=>[D,T*w,I]),.39,24),b(a,M.slice(1,-1).map(([D,I,T])=>[D,(T-.18)*w,I-1.7]),.22,16);_(e,[20,0,97],[20,0,100],4.5,24);let L=[[-83,78,0,0],[-81,78,10,4],[-76,78,15,6],[-58,78,16,7],[-47,77,16,7],[-38,75,16,6],[-28,74,16,6],[-16,75,13,6],[-7,77,10,5],[0,78,0,0]];v(l,Of(L));for(let w of[-1,1])b(n,L.map(([D,I,T])=>[D,w*T,I]),.5,26);if(m)for(let w=0;w<11;w++){let D=-75+w*5.9,I=D<-46?84.7:80.3;b(l,[[D,-13,I-3],[D,-6,I-.44],[D,0,I],[D,6,I-.44],[D,13,I-3]],.56,8)}f(s,[-3,0,46],[43,25,34],5);for(let w=0;w<(m?10:4);w++)f(t,[9,0,50+w*(m?2.1:5)],[21,32,1.17],.48);_(e,[-4,-18,41],[-4,18,41],11,28),_(s,[-4,-18.4,41],[-4,18.4,41],7.5,28),_(e,[-4,-19,41],[-4,19,41],5.6,28),b(e,[[16,12,60],[25,16,52],[25,18,34],[14,18,26],[-12,18,26],[-37,18,28]],2.7),_(e,[-22,18,26],[-87,18,36],3,24,5.5),_(r,[-86.8,18,36],[-88,18,36.25],4.32,24),_(e,[44,0,93],[57,0,93],11.3,C),_(u,[57,0,93],[58,0,93],10,C),_(s,[36,0,101],[36,0,109],6,20),_(e,[36,0,109],[36,0,110],6,20),f(s,[-93,0,55],[3,22,14],1.2,[0,-.24,0]),f(c,[-91,0,65],[7,16,6],2),f(t,[-95,0,55],[1,20,11],.5,[0,-.24,0]);for(let w=0;w<6;w++)f(r,[-95.7,-7.2+w*2.9,55],[.5,1.22,5],0,[0,-.24,0]);let U=E();U.add(S,y),d.addLevel(U,m?0:1390,.12)}i.add(d);let g,x;return m=>{let f=m[19],_=-m[20],b=-m[93];d.visible=!m[79]&&Math.hypot(m[0]-f,-m[1]-_)<12500,d.rotation.order="ZXY",d.rotation.set(m[10]&&m[97]<0?m[95]*.25:0,0,b,"ZXY"),d.position.set(f,_,0);let v=((f-g)*Math.cos(b)+(_-x)*Math.sin(b))/31.6;if(Math.abs(v)<6)for(let E of p)E.rotation.y+=v;g=f,x=_}}var Pr=["Saloon","Varuna GT","Agni R","Tara S","Cove hatch","Range SUV","Auto-rickshaw","Kite scooter","Parcel truck","Fishing launch"],Yv=[0,27081,15940884,14804452],Zv=[0,596271,2104866,1062705],kf=i=>Ne(i,.19,.42,{side:it,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.42}),gt=Ne(1317150,.38,.38,{side:it}),Qi=Ne(329740,.55,.07,{side:it}),ai=Ne(11846599,.19,.86,{side:it}),Vh=Ne(13142347,.25,.67),Vf=Ne(1381913,.82),Kv=Ne(5527127,.47,.71),Hf=Ne(2432801,.76),Gf=Ne(15203071,.14,.21,{emissive:11134719,emissiveIntensity:2.4}),Wf=Ne(1582386,.13,.25,{side:it,transparent:!0,opacity:.69,depthWrite:!1,envMapIntensity:1.75});function Cn(i){let e=[],t=[],n=[],r=i[0].length;i.forEach((o,a)=>o.forEach((l,c)=>{e.push(...l),t.push(a/(i.length-1),c/(r-1));let h=a*r+c;a&&c&&n.push(h-r-1,h-r,h,h-r-1,h,h-1)}));let s=new Qe;return s.setIndex(n),s.setAttribute("position",new ke(e,3)),s.setAttribute("uv",new ke(t,2)),s.computeVertexNormals(),s}function jv(i,e){let t=Math.min(i.length-2,Math.floor(e)),n=e-t;return i[t].map((r,s)=>{let o=i[Math.max(0,t-1)][s],a=i[t+1][s],l=i[Math.min(i.length-1,t+2)][s];return r+.5*n*(a-o+n*(2*o-5*r+4*a-l+n*(3*(r-a)+l-o)))})}function Xf(i,e){return Array.from({length:(i.length-1)*e+1},(t,n)=>jv(i,n/e))}function qf(i,e,t){let{add:n,box:r,cable:s,pipe:o,group:a}=jt(),l=i===1,c=i===2,h=i===3,u=kf(Yv[i]),d=kf(Zv[i]),p=h?Vh:l?ai:u,g=l?128:c?121:119,x=[[-216,73,67,69],[-213,85,70,71],[-201,93,73,73],[-174,97,79,75],[-141,98,83,78],[-105,95,80,79],[-73,91,76,77],[-32,88,71,75],[11,87,69,73],[60,90,69,72],[102,95,76,71],[134,96,78,66],[163,94,72,60],[190,89,60,54],[207,80,52,48],[215,64,45,45]];if(c)for(let S of x)S[1]+=S[0]<0?1:0,S[3]-=S[0]>70?5:2;let m=Xf(x,e?6:3),f=S=>{let y=m.findIndex(w=>w[0]>=S);if(y<=0)return m[0];let M=m[y-1],L=m[y],U=(S-M[0])/(L[0]-M[0]);return M.map((w,D)=>w+(L[D]-w)*U)},_=m.map(S=>S[0]);for(let S of[-134,132])for(let y=0;y<=20;y++)_.push(S-38*Math.cos(Math.PI*y/20));_.sort((S,y)=>S-y);let b=[],v=[];for(let S of _){let[,y,M,L]=f(S),U=Math.min(Math.abs(S+134),Math.abs(S-132)),w=U>38.01?12:34+Math.sqrt(Math.max(0,1444-U*U)),D=Math.max(w+3,M),I=Math.max(0,1-Math.abs(S)/98),N=[[y-7,w],[y-3,w+.11*(D-w)],[y-1-5*I,w+.44*(D-w)],[y+.2,D-7],[y,D-3],[y-1,D],[y-4,D+1.3],[y-12,D+1.8]].map(([z,V])=>[S,z,V]);b.push(N);let A=[[y-12,D+1.8],[y-20,D*.57+L*.43],[y-28,L+1],[y-38,L],[0,L+.65]];v.push(A.map(([z,V])=>[S,z,V]))}for(let S of[1,-1]){let y=T=>T.map(N=>N.map(([A,z,V])=>[A,z*S,V])),M=y(b),L=y(v);if(l){let T=_.findIndex(N=>N>=-91);n(d,Cn(M.slice(0,T+1))),n(u,Cn(M.slice(T)))}else n(u,Cn(M));let U=_.findIndex(T=>T>=-69),w=_.findIndex(T=>T>=87);n(l?d:u,Cn(L.slice(0,U+1))),n(u,Cn(L.slice(w))),n(u,Cn(L.slice(U,w+1).map(T=>T.slice(0,2))));let D=(T,N,A,z=14)=>s(T,N.map(([V,q,Z])=>[V,q*S,Z]),A,e?z:Math.max(5,z>>1));for(let T of[-134,132]){let N=Array.from({length:19},(A,z)=>{let V=T-38*Math.cos(z*Math.PI/18);return[V,f(V)[1]-3,34+38*Math.sin(z*Math.PI/18)]});D(T<0&&l?d:u,N,1.65,24),o(Qi,[T,S*61,34],[T,S*71,34],36.3,24)}D(gt,[[-99,90,13],[-67,91,12],[6,87,11],[70,89,12],[94,90,14]],3.2),D(p,[[-95,93,14],[-55,91,13],[56,88,13],[92,91,14]],.95);let I=l?[[[-94,96,68],[-89,96,24]],[[-73,94,76],[-66,93,19]],[[-50,92,72],[-37,90,33]],[[-33,90,67],[-30,89,60]]]:[[[-94,98,66],[-92,96,22]],[[-72,96,61],[-70,94,17]],[[-37,92,55],[-39,89,35]],[[14,89,56],[12,88,53]]];if(n(Qi,Cn(y(I))),D(d,I.map(T=>T[0]),2),l?D(ai,[[-85,92,90],[-101,97,80],[-96,98,48],[-82,97,25],[-57,93,17],[-12,90,15],[69,89,16]],1.7,30):D(u,[[-97,96,19],[-69,96,22],[-33,92,38],[23,89,57]],2.3),e){D(gt,[[68,91,70],[77,92,62],[73,89,29],[60,88,18],[7,87,17],[-41,89,18]],.47),r(ai,[-29,S*88,66],[12,1.5,2],.6);for(let T=0;T<4;T++)D(gt,[[-82+T*5,95-T*.6,59],[-78+T*5,94-T*.56,34+T]],.65,4)}D(gt,[[57,81,77],[53,94,84],[53,99,85]],2),r(d,[53,S*99,86],[15,15,7],3.2,[0,.1,S*-.16]),r(ai,[46,S*99,86],[1,12,4],.45)}r(Qi,[0,0,22],[400,133,21],6);let E=c?[[-104,75,81,-52,59,g-5],[-38,78,76,-28,63,g],[20,78,74,15,62,g],[96,71,72,40,57,g-6]]:[[-87,75,80,-53,57,g-8],[-52,79,76,-39,62,g-2],[-3,79,74,-9,63,g],[52,78,73,22,62,g-1],[95,69,73,42,57,g-8]],C=Xf(E,e?5:2);h||n(l?d:u,Cn(C.map(([S,y,M,L,U,w])=>[[L,U,w],[L,U-6,w+2.2],[L,0,w+3.8],[L,6-U,w+2.2],[L,-U,w]])));for(let S of[1,-1]){let y=C.map(([U,w,D,I,T,N])=>[[U,S*w,D],[I,S*T,N]]),M=C.map(([U,w,D])=>{let[,I,T]=f(U);return[[U,S*w,D],[U,S*(I-13),T+1.6],[U,S*(I-4),T]]});n(u,Cn(M)),s(gt,y.map(U=>U[0]),1.7),h?(o(gt,...y[y.length-1],3.1),s(d,[[-64,37*S,77],[-62,37*S,104],[-50,37*S,108],[-27,37*S,93]],9,16),s(ai,[[-31,S*20,78],[-30,S*23,108],[-30,S*38,113],[-30,S*53,108],[-31,S*56,78]],2.8,14)):(n(Wf,Cn(y)),s(l?ai:d,y.map(U=>U[1]),2.1,18),o(gt,...y[0],3),o(gt,...y[y.length-1],2.8),n(l?d:u,Cn([[y[0][1],y[0][0]],[[-110,S*48,87],[-120,S*80,82]],[[-158,S*50,78],[-163,S*74,80]]])));let L=h?Vh:Hf;r(L,[-6,S*36,67],[13,43,63],6,[0,-.2,0]),r(L,[-12,S*36,91],[12,24,23],5),r(gt,[6,S*71,52],[149,6,44],2)}let R=(S,y)=>{let[M,L,U,w,D,I]=S,T=Array.from({length:13},(N,A)=>{let z=(A-6)/6,V=1-z*z;return[[M+V*(y?-12:9),z*L,U-V],[w+V*(y?-9:7),z*D,I+2*V]]});n(Wf,Cn(T)),s(gt,T.map(N=>N[0]),1.6),s(h?ai:d,T.map(N=>N[1]),2.1),h||n(d,Cn(T.map((N,A)=>[N[1],[w,N[1][1],I+3*(1-Math.abs(A-6)/6)]])))};R(E.at(-1),!1),h||R(E[0],!0),r(gt,[65,0,71],[45,137,13],6),r(Hf,[-60,0,57],[20,138,43],4),n(gt,new Pt(15,1.9,6,26).rotateY(1.25),49,-36,74),r(Qi,[48,-36,74],[6,19,6],2),r(gt,[-147,0,77],[90,93,4],2,[0,.064,0]);for(let S=0;S<8;S++)r(S%2?gt:d,[-108-S*10,0,82-S*.64],[7,81,2.3],1,[0,-.23,0]);for(let S of[-1,1])o(p,[-102,43*S,82],[-188,43*S,76],1);if(c){for(let S of[-1,1])r(gt,[-187,S*47,88],[8,3,35],1,[0,-.47,0]),r(u,[-193,S*91,104],[32,3,13],1,[0,.15,0]);r(gt,[-193,0,104],[30,184,4],1.6,[0,-.1,0]),r(u,[-206,0,105],[4,183,3],1)}else s(d,[[-198,-83,73],[-211,-52,75],[-212,0,74],[-211,52,75],[-198,83,73]],2.2,28);r(l?d:u,[-203,0,48],[24,169,46],8),r(gt,[-211,0,56],[10,163,26],4),r(Qi,[-213,0,31],[9,162,24],3),r(gt,[-200,0,16],[40,168,8],3),l&&s(t,[[-197,-86,63],[-215,-76,64],[-217,0,64],[-215,76,64],[-197,86,63]],1.7,38);for(let S=-4;S<=4;S++)r(gt,[-202,17*S,16],[34,2.4,18],1,[0,.27,0]);for(let S of[-1,1]){if(h)for(let y of[54,70])n(t,new Pt(5.8,1.65,7,26).rotateY(Math.PI/2),-217,y*S,57);if(c)for(let y of[0,6])s(t,[[-217,S*24,57+y],[-218,S*61,50+y],[-214,S*80,58+y]],1.35,9);for(let y=0;y<2;y++){let M=S*((l?33:58)+y*12);o(ai,[-220,M,31],[-208,M,31],5.4,18),o(Qi,[-221,M,31],[-219,M,31],4.5,18)}if(e)for(let y=0;y<4;y++)r(gt,[-216.5,S*54,42+y*3],[1,52,1])}r(u,[202,0,31],[24,154,29],7),r(gt,[207,0,22],[15,167,18],4),r(Qi,[215,0,31],[4,l?52:81,30],2),r(gt,[201,0,11],[35,171,5],2);for(let S of[-1,1]){let y=(M,L,U)=>s(M,L.map(([w,D,I])=>[w,D*S,I]),U,15);if(r(Qi,[208,60*S,28],[15,42,24],6),y(gt,[[215,36,42],[208,59,47],[195,81,52],[181,89,60]],5.8),y(Gf,[[218,36,44],[213,58,50],[200,82,55],[182,92,63]],1.38),h||y(Gf,[[217,45,39],[212,64,43],[201,80,47]],.9),l&&y(ai,[[218,22,16],[218,27,37],[216,18,48],[216,0,49]],1.55),c&&y(u,[[219,45,11],[215,56,26],[209,80,39]],2.5),e)for(let M=0;M<5;M++)r(gt,[217,S*(45+M*7),28],[1,1.25,17]);y(d,[[104,54,71],[137,51,65],[168,45,58],[197,34,52]],1.2)}return a()}function Yf(i,e){let{group:t,box:n,pipe:r,add:s}=jt(),o=i===1?8:i===2?5:10,a=i===3?Vh:ai;r(Vf,[0,-12,0],[0,12,0],34,e?48:22);for(let l of[-1,1]){let c=l*13.3;r(gt,[0,l*11,0],[0,l*12.3,0],26.7,36),r(Kv,[0,l*12.4,0],[0,l*12.7,0],20,28),e&&(s(a,new Pt(25,1.1,7,48).rotateX(Math.PI/2),0,c,0),s(Vf,new Pt(29,3.1,8,42).rotateX(Math.PI/2),0,l*10.2,0));for(let h=0;h<o;h++){let u=2*Math.PI*h/o;for(let d of i===3?[0]:[-1,1]){let p=Math.cos(u)*13,g=Math.sin(u)*13;n(a,[p-d*1.5*Math.sin(u),c,g+d*1.5*Math.cos(u)],[25,1.65,i===2?2.5:1.6],.65,[0,-u-d*.13,0])}}r(gt,[0,l*13.5,0],[0,l*15,0],5.9,18),r(a,[0,l*15,0],[0,l*15.4,0],3.4,16)}return t()}var sn=i=>document.getElementById(i),Lo=["Fists","Pistol","Carbine","SMG","Shotgun","Lathi"],Jv=[[-33400,33320,5],[6500,23100,3],[-15500,-22400,4]],Qv=[1800,8400,9600,7200,1300,3300,900,620,2600],xs=[["Radio Works \xB7 Garage",-480,-40500],["Inlet Motors",2410,-40500],["Harbour Arms",-2100,-40500],["Marigold Tailors",3740,-40500],["Kaveri Meals",-3400,-40500]];function Zf(i,e,t,n,r){let s=new Uint32Array(i.memory.buffer,i.wallet(),32);document.body.insertAdjacentHTML("beforeend",'<aside id="pocket" hidden></aside>'),sn("hud").insertAdjacentHTML("beforeend",'<div id="localTip" hidden></div>');let o=sn("pocket"),a=sn("localTip"),l,c,h=-1,u=[],d="",p=0,g=z=>{d=z,p=z?performance.now()+3800:0},x=!1,m=0;function f(){x=!1,o.classList.remove("wheel"),o.hidden=!0,r()}function _(z,V,q=""){r(),o.hidden=!1,u=V.map(Z=>Z[1]),o.innerHTML="<small>NEERAM\u3000 /\u3000 \u20B9 "+s[0].toLocaleString("en-IN")+"</small><h2>"+z+"</h2><p>"+q+"</p>"+V.map(([Z],ce)=>"<button><b>"+(ce+1)+"</b>"+Z+"</button>").join("")+'<button class="back">Esc\u3000 Close</button>',o.querySelectorAll("button").forEach((Z,ce)=>Z.onclick=u[ce]||f)}function b(){i.order(6,0),x=!0,m=l[0],o.classList.add("wheel"),_("Equipment",Lo.map((z,V)=>[z+"<small>"+(s[2]&1<<V?V&&V<5?"\u3000"+(V===l[0]?l[1]:s[V+2])+" / "+s[6+V]:"":"\u3000Locked")+"</small>",()=>{m=V,E()}]),"Point or press 1\u20136 \xB7 Release Tab"),o.querySelectorAll("button").forEach((z,V)=>{V<6&&(z.style.setProperty("--i",V),z.onpointerenter=()=>v(V))}),v(m)}function v(z){m=z,o.querySelectorAll("button").forEach((V,q)=>V.classList.toggle("picked",q===z))}function E(){x&&(f(),i.order(2,m)||g("Locked \xB7 Visit Harbour Arms"))}addEventListener("keyup",z=>{z.code==="Tab"&&E()},!0),addEventListener("blur",()=>{x&&f()});function C(){let z=Lo.slice(1).map((V,q)=>{let Z=q+1,ce=s[2]&1<<Z,J=ce?Z===5?0:100:[450,1700,950,1200,180][q];return[V+(ce?Z===5?" \xB7 Owned":" \xB7 Reserve":"")+"\u3000\u20B9 "+J,()=>{if(f(),s[0]<J)return g("Insufficient cash");s[0]-=J,s[2]|=1<<Z,Z!==5&&(s[6+Z]+=[18,48,48,12][q]),g(V+" \xB7 Equipment updated")}]});z.push(["Armour \xB7 100\u3000\u20B9 450",()=>R(1)]),_(xs[2][0],z,"Licensed sporting goods \xB7 Neeram district")}function R(z){f(),g(i.order(5,z)?"Purchase complete":"Insufficient cash")}function S(){if(h===2)return C();if(h===3)return _(xs[3][0],["Ochre","Indigo","Pine","Rose"].map((z,V)=>[z+"\u3000\u20B9 200",()=>R(V+2)]));if(h===4)return _(xs[4][0],[["Fish curry and rice\u3000\u20B9 60",()=>R(0)]],"Restores 50 health");w()}let y=Lf({book:s,a:e,w:i,menu:_,close:f,pane:o,notice:g}),M=Pf({menu:_,close:f,book:s,work:y,notice:g}),L=n.group.getObjectByName("Jacket"),U=-1;function w(){let z=h===1,V=Qv.flatMap((q,Z)=>{let ce=s[1]&1<<Z;return!z&&!ce?[]:[[Pr[Z]+(z?ce?"\u3000Owned":"\u3000\u20B9 "+q:c[8+34*12+11]===Z&&Math.hypot(c[416]-e[12],c[417]-e[13])<780?"\u3000Store":"\u3000Retrieve"),()=>{if(f(),z){if(ce||s[0]<q)return g(ce?"Already in garage":"Insufficient cash");s[1]|=1<<Z,s[0]-=q,g("Keys received \xB7 Collect at Radio Works")}else g(i.order(1,Z)?"Garage updated \xB7 "+Pr[Z]:"Parking space blocked")}]]});_(xs[h][0],V,z?"Collect at the Radio Works garage.":"One vehicle out at a time. Buy at Inlet Motors, 29 m north.")}let D,I=0,T=0,N=["Off","Palm Court","Jetty FM","Night Freight"];setInterval(()=>{if(sn("soundSwitch").getAttribute("aria-pressed")==="true"||!I||e[97]<0||e[25]||o.hidden===!1)return;let z=[[0,4,7,11,12,7,4,2],[0,7,10,12,14,10,7,3],[0,0,5,3,7,8,5,3]][I-1],V=D.createOscillator(),q=D.createGain(),Z=D.currentTime;V.type=I===2?"sine":"triangle",V.frequency.value=(I===3?82.41:164.81)*2**((z[T++%8]+[0,5,3,-2][(T>>3)%4])/12),q.gain.setValueAtTime(0,Z),q.gain.linearRampToValueAtTime(.034,Z+.021),q.gain.exponentialRampToValueAtTime(1e-4,Z+.48),V.connect(q).connect(D.destination),V.start(),V.stop(Z+.5)},228),addEventListener("keydown",z=>{if(z.ctrlKey||z.metaKey||z.altKey)return;let V=z.code;function q(){z.stopImmediatePropagation(),z.preventDefault()}if(!o.hidden){if(q(),z.repeat)return;V==="Escape"?f():x?+z.key>0&&+z.key<=6&&v(+z.key-1):u[+z.key-1]?.();return}if(!(!l||e[16]||e[25]||e[79]||l[10]>=0||l[6]||!sn("quality").hidden||!sn("saves").hidden||sn("photo")?.hidden===!1||sn("titleScreen")?.offsetWidth||sn("help")?.open||z.target.matches("input"))){if(V==="ArrowUp"){q(),z.repeat||M.open(l);return}if(V==="KeyF"&&!z.repeat&&y.interact()){q();return}if(V==="Tab"&&!e[10]&&!e[40]&&!e[41]){q(),z.repeat||b();return}if(V==="KeyN"&&e[97]>=0){q(),z.repeat||(D??=new AudioContext,D.resume(),I=(I+1)%4,g("Radio\u3000"+N[I]));return}V==="KeyF"&&h>=0&&!e[29]&&!e[10]&&(q(),z.repeat||S())}},!0);function A(z,V){l=z,c=V,Jv.forEach(([le,G,j],H)=>{!e[10]&&!(s[16]&1<<H)&&Math.hypot(e[12]-le,e[13]-G)<210&&(s[16]|=1<<H,s[2]|=1<<j,g("Recovered \xB7 "+Lo[j]))}),h=xs.findIndex(([,le,G])=>Math.hypot(le-e[12],G-e[13])<320),L&&U!==s[12]&&(U=s[12],L.material.color.setHex([16777215,6719215,5814132,16413555][U]??16777215));let q=M.target(),Z=sn("navRoute");if(Z.hidden=!q||!!e[25]||!!e[16]||!!e[79],q){let[le,G,j]=q,H=G-e[12],$=j-e[13];Z.firstChild.style.transform="rotate("+(Math.atan2($,H)-e[9])+"rad)",Z.lastChild.textContent=le+" \xB7 "+Math.round(Math.hypot(H,$)/100)+" m",Math.hypot(H,$)<210&&(s[22]=0,g("Arrived \xB7 "+le))}sn("balance").textContent="\u20B9 "+s[0].toLocaleString("en-IN"),sn("townClock").textContent=kh(z[880]),sn("vest").value=s[11],sn("protection").textContent=s[11],sn("stance").textContent=z[885]?"In cover":z[886]?"Crouched":"\u2191 Phone";let ce=y.tick(),J=s[18]===3&&s[19]===1;sn("hud").classList.toggle("sprint",J),J&&s[21]>=3e3&&(ce=Cf(e[12],c)+" / 3\u3000\xB7\u3000"+ce);let Y=performance.now()<p?d:ce||(h>=0&&!e[10]&&!e[29]?"F\u3000"+xs[h][0]:e[97]===33?"Return to the Fish landing mooring to exit":e[97]>=0?"N\u3000Radio \xB7 "+N[I]:"");a.hidden=!Y||e[25]||e[16]||z[10]>=0,a.textContent!==Y&&(a.textContent=Y)}return{tick:A,open:()=>!o.hidden}}var Lr=Ne(1580578),vs=Ne(11842723,.32,.7),Kf=Ne(6523288,.22,.2,{transparent:!0,opacity:.48}),jf=Ne(10049848),Do=Ne(14800310);function Qf(i,e,t){let{box:n,pipe:r,group:s}=jt(),o=Ne([14458923,3309177,12142117,1203316][i-6],.34,.22),a=e?7:0;if(i===9){for(let l=0;l<9;l++){let c=l*52-208,h=91-32*Math.pow(c/208,4);n(o,[c,0,1],[56,h*2,68],a),n(jf,[c,0,35],[54,h*2,5]);for(let u of[-1,1])n(Do,[c,u*h,51],[56,10,37],4),n(o,[c,u*h,65],[56,12,8])}for(let l of[-151,99])n(jf,[l,0,71],[34,175,9],a);n(Lr,[-239,0,50],[32,44,86],a);for(let l of[-1,1])r(vs,[68,l*68,52],[49,l*68,182],3);n(Do,[0,0,184],[129,152,7],a)}else if(i===8){n(Lr,[0,0,49],[438,173,22],a),n(Do,[-90,0,150],[272,195,189],a),n(o,[131,0,80],[161,192,86],a),n(Kf,[118,0,152],[133,177,64],a),n(o,[117,0,188],[147,192,12],a);for(let l of[-1,1])r(vs,[188,l*90,113],[182,l*90,185],5),n(o,[-90,l*98,135],[263,3,19]),n(vs,[-228,l*21,151],[5,5,174]),n(Do,[211,l*60,83],[6,40,19]),n(Lr,[218,0,56],[11,179,21],a);if(e)for(let l=0;l<13;l++)n(vs,[-210+l*20,0,200],[4,197,76])}else{let l=i===6;if(n(o,[-34,0,47],[l?201:135,l?135:47,36],a),n(Lr,[-41,0,73],[l?134:95,l?96:48,21],9),n(o,[70,0,78],[25,l?125:50,74],a,[0,-.17,0]),r(vs,[80,0,24],[57,0,119],5),r(Lr,[57,-37,118],[57,37,118],4),r(Do,[82,0,92],[94,0,92],11,14),l){n(Lr,[-23,0,174],[213,151,20],9),n(Kf,[60,0,140],[6,129,55],2,[0,-.22,0]),n(Lr,[-125,0,121],[12,135,90],5),n(o,[-123,0,87],[21,140,46],5);for(let c of[-1,1])for(let h of[-106,67])r(vs,[h,c*65,60],[h-15,c*65,171],3)}}for(let l of[-1,1])n(t,[-[135,102,230,236][i-6],l*[46,14,72,45][i-6],66],[9,15,10],2);return s()}var Jf=Ne(2235675),$v=Ne(15759644,.6,0,{emissive:16728582,emissiveIntensity:3});function $f(i,e,t){let n=Math.floor(e/25);if(n!==i.stage){i.stage=n;for(let r of i.layers)for(let s of r.model.children){if(!n&&!s.userData.original)continue;let o=s.userData.original??=s.geometry;s.geometry!==o&&s.geometry.dispose(),s.geometry=n?o.clone():o;let a=s.geometry.attributes.position;if(n)for(let l=0;l<a.count;l++){let c=a.getX(l),h=a.getY(l),u=a.getZ(l),d=Math.max(0,c-76)*Math.max(0,1-Math.hypot(h-48,u-65)/106)*n;a.setXYZ(l,c-d*.12,h,u+d*.055)}}}n>=2&&!i.plume&&(i.plume=Array.from({length:9},()=>{let r=new je(new ro(1,1),Jf);return i.body.add(r),r})),i.plume?.forEach((r,s)=>{r.visible=n>=2;let o=(t*.77+s/9)%1;r.material=n===4&&o<.52?$v:Jf,r.position.set(i.kind===7?53:119+Math.sin(8*o)*12,28+14*Math.cos(s),87+o*157),r.scale.setScalar(8+20*Math.sin(o*Math.PI))})}var $i={value:0},Ct=(i,e,t)=>{let n=Math.min(1,Math.max(0,(i-e)/(t-e)));return n*n*(3-2*n)},ep=new Set;function un(i,e,t){return i.includes(e)?i.replace(e,t):(ep.has(e)||(ep.add(e),console.warn("Flesh: shader hook missing",e.slice(0,48))),i)}var Hh=new Map;function tp(i,e){if(Hh.has(e))return Hh.get(e);let t=new DataView(i.buffer,i.byteOffset,i.byteLength),n=new TextDecoder,r=t.getUint32(4,!0),s=8,o=null;for(let a=0;a<r&&!o;a++){let l=n.decode(i.subarray(s,s+16)).split("\0")[0];s+=16;let c=t.getUint32(s,!0),h=t.getUint32(s+4,!0);if(s+=8,l==="Iris"){let u=[0,1].map(()=>({lo:1e9,hi:-1e9,front:-1e9,y:0,x:0,z:0,c:0}));for(let g=0;g<c;g++){let x=s+g*64,m=t.getFloat32(x,!0),f=t.getFloat32(x+4,!0),_=t.getFloat32(x+8,!0),b=u[f>0?0:1];b.lo=Math.min(b.lo,_),b.hi=Math.max(b.hi,_),b.front=Math.max(b.front,m),b.x+=m,b.y+=f,b.z+=_,b.c++}let d=u.map(g=>{let x=(g.hi-g.lo)/2;return{r:x,center:new O(g.front-x*.96,g.y/g.c,(g.hi+g.lo)/2)}}),p=new O((u[0].x+u[1].x)/(u[0].c+u[1].c),0,(u[0].z+u[1].z)/(u[0].c+u[1].c));o={eyes:d,mid:p,radius:(d[0].r+d[1].r)/2,between:d[0].center.clone().add(d[1].center).multiplyScalar(.5)}}s+=c*64+h*2}return o??={eyes:[{r:1.5,center:new O(9.6,3,155)},{r:1.5,center:new O(9.6,-3,155)}],mid:new O(10.5,0,155),radius:1.5,between:new O(9.6,0,155)},Hh.set(e,o),o}var On=null;function np(){if(On)return On;let i=512,e=new Float32Array(i*i),t=new Float32Array(i*i),n=91731,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,s=l=>(l%i+i)%i;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=c/i*6.2831853,u=l/i*6.2831853;e[l*i+c]=.22*Math.sin(3*h+1.3)*Math.sin(2*u+.4)+.14*Math.sin(5*h+2*u+.7)+.11*Math.sin(7*u-3*h+2.1)+.06*Math.sin(11*h-9*u+.3)}for(let l=0;l<1700;l++){let c=l%2,h=(c?.72:-.64)+(r()-.5)*.5,u=8+r()*30,d=.16+r()*.22,p=r()*i,g=r()*i,x=(r()-.5)*.05,m=h;for(let f=0;f<u;f+=.7){m+=x,p+=Math.cos(m)*.7,g+=Math.sin(m)*.7;let _=Math.sin(Math.PI*f/u);for(let b=-2;b<=2;b++)for(let v=-2;v<=2;v++){let E=Math.round(p)+v,C=Math.round(g)+b,R=E-p,S=C-g,y=-R*Math.sin(m)+S*Math.cos(m),M=Math.exp(-y*y*1.6)*_*d*(Math.abs(R)+Math.abs(S)<3.2?1:0)*.35,L=s(C)*i+s(E);e[L]-=M,t[L]+=M*1.4}}}for(let l=0;l<6800;l++){let c=r()*i,h=r()*i,u=.8+r()*1.5,d=.45+r()*.75,p=Math.ceil(u*2.6);for(let g=-p;g<=p;g++)for(let x=-p;x<=p;x++){let m=Math.floor(c)+x,f=Math.floor(h)+g,_=m-c,b=f-h,v=(_*_+b*b)/(u*u),E=Math.exp(-v*1.3)*d,C=Math.exp(-((Math.sqrt(v)-1.45)**2)*3)*.025*d,R=s(f)*i+s(m);e[R]+=C-E,t[R]+=E}}let o=new Uint8Array(i*i*4),a=.9;for(let l=0;l<i;l++)for(let c=0;c<i;c++){let h=(e[l*i+s(c+1)]-e[l*i+s(c-1)])*a,u=(e[s(l+1)*i+c]-e[s(l-1)*i+c])*a,d=Math.hypot(h,u,1),p=(l*i+c)*4;o[p]=Math.round((-h/d*.5+.5)*255),o[p+1]=Math.round((-u/d*.5+.5)*255),o[p+2]=Math.round((1/d*.5+.5)*255),o[p+3]=Math.round(Math.min(1,t[l*i+c]*.75)*255)}return On=new ii(o,i,i,Zt),On.wrapS=On.wrapT=Zn,On.magFilter=yt,On.minFilter=En,On.generateMipmaps=!0,On.anisotropy=4,On.repeat.set(16,16),On.needsUpdate=!0,On}function ip(i,e){let t=i.attributes.position,n=t.count,r=new Float32Array(n*4),s=new Float32Array(n*2),o=e.mid,a=(l,c,h,u)=>Ct(l,c-u,c+u)*(1-Ct(l,h-u,h+u));for(let l=0;l<n;l++){let c=t.getX(l)-o.x,h=Math.abs(t.getY(l)),u=t.getZ(l)-o.z,d=Ct(h,6.3,7.6)*a(c,-13.5,-4.5,1.2)*a(u,-7.5,2.8,1.2)*(h<11.5?1:0),p=Math.exp(-((c-3)**2/3.4+h*h/2.8+(u+3.6)**2/2.6)),g=Ct(h,36,41)*(u<-40?1:0),x=a(u,1.6,8.5,1.2)*a(h,0,4.6,1.4)*Ct(c,-6.5,-3.5),m=a(u,-4.6,1.8,.8)*a(h,0,1.9,.6)*Ct(c,.3,1.3),f=a(u,-11.4,-8.7,.7)*a(h,0,2.7,.8)*Ct(c,-1.2,.4),_=a(u,-8.4,-5.8,.35)*a(h,0,2.55,.5)*Ct(c,.5,1.6),b=Math.exp(-((c-.4)**2/5+(h-3.9)**2/4.4+(u+2.6)**2/4.4));r[l*4]=Math.min(1,d+.7*p+.5*g),r[l*4+1]=Math.min(1,x+m+.6*f)*(1-_),r[l*4+2]=_,r[l*4+3]=Math.min(1,.85*b+.7*p+.55*d);let v=a(u,-14.5,-6.4,1)*Ct(c,-8.5,-5.5)*(1-Ct(h,6.2,7.2)),E=a(u,-6.8,-3.4,.9)*a(h,3.1,6.4,.7)*Ct(c,-7,-4.5),C=a(u,-6.1,-4.6,.45)*a(h,0,3.1,.45)*Ct(c,.4,1.3);s[l*2]=Math.min(1,v+E)*(1-_),s[l*2+1]=C*(1-_*.8)}i.setAttribute("flesh",new at(r,4)),i.setAttribute("stubble",new at(s,2))}function rp(i,e){let t=i.attributes.position,n=i.attributes.normal,r=t.count,s=new Float32Array(r*4),o=e.mid,a=new O(o.x-6.5,0,o.z+10.5),l=new O,c=new O,h=new O(-.22,0,-1).normalize();for(let u=0;u<r;u++){l.set(t.getX(u),t.getY(u),t.getZ(u)).sub(a).normalize();let d=Ct(t.getZ(u)-o.z,-5,-10)*Ct(t.getX(u)-o.x,-11,-15);l.lerp(h,d).normalize(),c.set(n.getX(u),n.getY(u),n.getZ(u)),l.addScaledVector(c,-l.dot(c)),l.lengthSq()<1e-6&&l.set(0,0,1).cross(c),l.normalize(),s.set([l.x,l.y,l.z,1],u*4)}i.setAttribute("tangent",new at(s,4))}function sp(i,e){let t=i.attributes.position,n=i.attributes.normal,r=t.count,s=new Float32Array(r*3),o=e.mid,a=!1;for(let l=0;l<r;l++){let c=t.getZ(l)-o.z,h=Math.abs(t.getY(l)),u=n.getX(l),d=Ct(c,-50,-38)*Ct(c,-15,-26)*Ct(h,17,10)*Ct(u,.02,.55);d<=0||(a=!0,s[l*3]=n.getX(l)*.42*d,s[l*3+1]=n.getY(l)*.42*d,s[l*3+2]=n.getZ(l)*.42*d+.14*d)}return a?(i.morphAttributes.position??=[],i.morphAttributes.position.push(new at(s,3)),i.morphTargetsRelative=!0,i.morphAttributes.position.length-1):-1}function op(i,e){let t=He.lights_physical_pars_fragment,n=t.indexOf("void RE_Direct_Physical("),r=t.indexOf("void RE_IndirectDiffuse_Physical(");if(n<0||r<0){console.warn("Flesh: skin lighting hook missing");return}let o=t.slice(0,n)+`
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
`+t.slice(r),a=He.lights_fragment_begin;for(let l of["Point","Spot","Directional"]){let c=`get${l}LightInfo( ${l.toLowerCase()}Light, `,h=a.indexOf(c);if(h<0)continue;let u=a.indexOf(";",h)+1;a=a.slice(0,u)+" skinLit = directLight.color;"+a.slice(u)}a=un(a,"directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;",`
		if ( directLight.visible && receiveShadow ) {
			float skinShadow = getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] );
			float skinOuter = skinShadow;
			if ( vFlesh.x > .01 || dot( geometryNormal, directLight.direction ) < .32 ) skinOuter = getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias - .0009, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] );
			directLight.color *= pow( vec3( skinShadow ), vec3( .6, 1., 1.22 ) );
			skinLit *= skinOuter;
		}`),i.uniforms.beard={value:e},i.uniforms.wet=$i,i.vertexShader=`attribute vec4 flesh;attribute vec2 stubble;
varying vec4 vFlesh;varying vec2 vStubble;
`+un(i.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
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
   `)}function ap(i,e,t,n){Object.assign(i.uniforms,{gaze:t,eyeA:{value:e.eyes[0].center},eyeB:{value:e.eyes[1].center},eyeR:{value:e.radius},irisInner:{value:n[0]},irisOuter:{value:n[1]}});let r=`
   uniform vec4 gaze;uniform vec3 eyeA,eyeB;varying vec3 vEye;
   vec3 eyeTurn(vec3 d,vec2 g){
     float cy=cos(g.x),sy=sin(g.x),cp=cos(g.y),sp=sin(g.y);
     d=vec3(d.x*cp-d.z*sp,d.y,d.x*sp+d.z*cp);
     return vec3(d.x*cy-d.y*sy,d.x*sy+d.y*cy,d.z);
   }
 `;i.vertexShader=r+un(un(i.vertexShader,"#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=eyeTurn(objectNormal,position.y>0.?gaze.xy:gaze.zw);`),"#include <begin_vertex>",`#include <begin_vertex>
   vec3 eyeC=transformed.y>0.?eyeA:eyeB;
   transformed=eyeC+eyeTurn(transformed-eyeC,transformed.y>0.?gaze.xy:gaze.zw);
   vEye=transformed-eyeC;`),i.fragmentShader=`uniform vec3 irisInner,irisOuter;uniform float eyeR;varying vec3 vEye;
`+un(un(i.fragmentShader,"#include <map_fragment>",`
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
  `)}function Gh(i,e,t){i.uniforms.hairCrown={value:new O(e.mid.x-6.5,0,e.mid.z+10.5)},i.uniforms.hairNape={value:e.mid.z},i.uniforms.wet=$i,i.vertexShader=`varying vec3 vHairP;
`+un(i.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
vHairP=position;`),i.fragmentShader=`uniform vec3 hairCrown;uniform float hairNape,wet;varying vec3 vHairP;
`+un(un(i.fragmentShader,"#include <map_fragment>",`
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
  `),t&&(i.fragmentShader=un(i.fragmentShader,"#include <alphatest_fragment>","if(diffuseColor.a>=.5||diffuseColor.a<.035)discard;"))}function lp(i){let e=Math.imul(i+7,2654435761)>>>0||1,t=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,n=-1,r=-9,s=.6+t()*2.4,o=0,a=0,l=0,c=0,h=0,u=0,d=0,p=t()*6.283,g=.24+t()*.05,x=!1,m=0,f=1+t()*3,_=0,b={blink:0,eyeYaw:0,eyePitch:0,headYaw:0,headPitch:0,breath:0,brow:0};return function(v,E,C=!1,R=0,S=0){let y=n<0?0:Math.min(.1,Math.max(0,v-n));n=v,v>=s&&(r=v,s=v+(t()<.14?.3:1.9+t()*4.3));let M=v-r,L=M<.065?M/.065:M<.1?1:M<.23?1-(M-.1)/.13:0;L=L*L*(3-2*L),E&&(C||v>=f)&&(C?(x=!0,m=v+1):(x=t()<.6,m=v+1.1+t()*2.9,f=m+1.4+t()*4.5)),(!E||v>m)&&(x=!1);let U=x?E[0]:0,w=x?E[1]:0,D=R*mt.clamp(U*.62,-.5,.5),I=R*mt.clamp(w*.4,-.22,.22);if(u+=(D-u)*Math.min(1,y*3.6),d+=(I-d)*Math.min(1,y*3.6),v>=o){let z=(t()-.5)*(C?.07:.16),V=(t()-.5)*(C?.04:.08);Math.hypot(z-a,V-l)>.11&&t()<.3&&(s=Math.min(s,v+.02)),a=z,l=V,o=v+(C?.35+t()*1.1:.5+t()*2.4)}let T=mt.clamp(U-u+a,-.42,.42),N=mt.clamp(w-d+l,-.24,.22);c+=(T-c)*Math.min(1,y*26),h+=(N-h)*Math.min(1,y*26),_+=(S*1.35-_)*Math.min(1,y*(S*1.35>_?9:2.4)),p+=y*6.2832*g;let A=.5+.5*Math.sin(p);return b.blink=.09+.91*L,b.eyeYaw=c,b.eyePitch=h-L*.05,b.headYaw=u,b.headPitch=d-(C?Math.min(.06,_*.05):0),b.breath=A*A*(3-2*A),b.brow=C?Math.min(.85,_):0,b}}function cp(i,e=.2){i.uniforms.drape={value:e},i.uniforms.wet=$i,i.vertexShader=`varying vec3 vClothP;
`+un(i.vertexShader,"#include <begin_vertex>",`#include <begin_vertex>
vClothP=position;`);let t=un(He.lights_physical_pars_fragment,"reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += saturate( ( dot( geometryNormal, directLight.direction ) + .26 ) / 1.26 ) * directLight.color * BRDF_Lambert( material.diffuseColor );");i.fragmentShader=`uniform float drape,wet;varying vec3 vClothP;
float clothHash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float clothNoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(clothHash(i),clothHash(i+vec3(1.,0.,0.)),f.x),mix(clothHash(i+vec3(0.,1.,0.)),clothHash(i+vec3(1.,1.,0.)),f.x),f.y),
            mix(mix(clothHash(i+vec3(0.,0.,1.)),clothHash(i+vec3(1.,0.,1.)),f.x),mix(clothHash(i+vec3(0.,1.,1.)),clothHash(i+vec3(1.,1.,1.)),f.x),f.y),f.z);
}
`+un(un(un(i.fragmentShader.replace("#include <lights_physical_pars_fragment>",t),"#include <map_fragment>",`#include <map_fragment>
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
 #include <clearcoat_normal_fragment_begin>`)}var Uo={value:new et(.92,.373,.076,1)},Ql=new WeakMap;function hp(i,e,t,n,r){let s=Ql.get(i)?.get(t);if(!s){let l=i.attributes.position,c=i.attributes.normal,h=i.attributes.tangent,u=i.attributes.skinIndex,d=i.attributes.skinWeight,p=e.mid,g=new O(p.x-6,0,p.z+1),x=[];for(let D=0;D<l.count;D++){let I=0;for(let T=0;T<4;T++)u.getComponent(D,T)===2&&(I+=d.getComponent(D,T));I<.95||l.getZ(D)<p.z-4||l.getX(D)>p.x-5.5||(l.getX(D)-g.x)*c.getX(D)+(l.getY(D)-g.y)*c.getY(D)+(l.getZ(D)-g.z)*c.getZ(D)<=0||x.push(D)}let m=Math.imul(n+11,2654435761)>>>0||3,f=()=>(m=Math.imul(m,1664525)+1013904223>>>0)/4294967296,_=6,b=[],v=[],E=[],C=[],R=t*4,S=new O,y=new O,M=new O,L=new O,U=new O,w=new O;for(let D=0;D<t&&x.length;D++){let I=x[Math.floor(f()*x.length)];S.set(l.getX(I),l.getY(I),l.getZ(I)),y.set(c.getX(I),c.getY(I),c.getZ(I)).normalize(),M.set(h.getX(I),h.getY(I),h.getZ(I)).normalize(),L.crossVectors(y,M);let T=1.6+f()*4.4,N=.45+f()*1.9,A=(f()-.5)*1.4,z=(f()-.5)*1.1,V=b.length/3,q=[];for(let Z=0;Z<=_;Z++){let ce=Z/_;q.push(U.copy(S).addScaledVector(y,.05+N*ce*ce).addScaledVector(M,T*ce).addScaledVector(L,A*ce*ce+z*Math.sin(ce*3.1)*.35).add(w.set(0,0,-.25*ce*ce*T*.3)).clone())}if(q.some(Z=>Z.x>p.x-3.5&&Z.z<p.z+9)){if(D--,--R<0)break;continue}for(let Z=0;Z<=_;Z++){let ce=q[Math.max(0,Z-1)],J=q[Math.min(_,Z+1)];U.subVectors(J,ce).normalize();for(let Y of[-1,1])b.push(q[Z].x,q[Z].y,q[Z].z),v.push(U.x,U.y,U.z),E.push(Z/_,Y);if(Z<_){let Y=V+Z*2;C.push(Y,Y+1,Y+2,Y+1,Y+3,Y+2)}}}s=new Qe,s.setAttribute("position",new ke(b,3)),s.setAttribute("dir",new ke(v,3)),s.setAttribute("strand",new ke(E,2)),s.setIndex(C),Ql.has(i)||Ql.set(i,new Map),Ql.get(i).set(t,s)}let o=new lt({transparent:!0,depthWrite:!1,side:it,uniforms:{tint:{value:new Ie(r)},sunlight:Uo,wet:$i,fade:{value:1},width:{value:.017}},vertexShader:`attribute vec3 dir;attribute vec2 strand;uniform float width;varying vec2 vStrand;varying vec3 vWorld;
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
   }`}),a=new je(s,o);return a.name="Flyaways",a.matrixAutoUpdate=!1,a.frustumCulled=!1,a}function up(i,e,t){let n=i.attributes.position,r=n.count,s=new Float32Array(r*3),o=e.mid;for(let a=0;a<r;a++){let l=n.getX(a)-o.x,c=Math.abs(n.getY(a)),h=n.getZ(a)-o.z,u=t==="Brow"?1:Ct(h,.3,1.6)*(1-Ct(h,3.6,6.8))*Ct(l,-4.2,-1.6)*(1-Ct(c,4.6,6));s[a*3+2]=.3*u,s[a*3]=-.04*u}return i.morphAttributes.position??=[],i.morphAttributes.position.push(new at(s,3)),i.morphTargetsRelative=!0,i.morphAttributes.position.length-1}var ey=window.neeram.cast,dp=new Map,Wh=new WeakMap,fp=()=>document.body.dataset.renderer==="cpu",pp=[[7226402,3021581],[6240796,2496268],[8016936,3811348],[5124121,2036490],[6965802,3878690],[8477228,4008470],[5583904,2299145]].map(i=>i.map(e=>new Ie(e)));function ty(i,e){return["Iris","Brow","Lash"].includes(e)?null:(Wh.has(i)||Wh.set(i,ny(i,e==="Jacket"?4.4:2.35)),Wh.get(i))}function li(i,e,t=-1,n=t+1,r=!1){let s=t<0?-1:[0,1,2,3,4,5,0,3,4,5,0,3,0,5,4,1][t],o=ey[s+1],a=new DataView(o.buffer),l=0;function c(){let ee=a.getUint32(l,!0);return l+=4,ee}if(c()!==309)throw Error("Wrong player mesh");let h=c(),u=new wt;e.add(u),u.scale.set(1,-1,1);let d=Array.from({length:17},()=>new is),p=new Qs(d,d.map(()=>new Re)),g=[],x=[],m=[],f=[],_=null,b=tp(o,s),v=lp(t+2),E={value:new et},C=1e9,R=pp[(t+1)%pp.length],S=new et;if([1,2,3,5].includes(s)){let ee=Math.imul(n+31,2654435761)>>>0,oe=ee%5;S.set([.16,.55,.28,.85,.5][oe],[.2,.45,.95,.8,.9][oe],s===3?.72:(ee>>>8)%7*.025,oe>=2?.65:0)}let y=new TextDecoder,M={Skin:9794660,Braid:11638408,Iris:16775156,Brow:9396556,Lash:2955538,Boots:9791831,Gold:16761185,Vermilion:10423315,Hide:9389608,Copper:14853970,Strap:4269596,Radio:2306871,Thread:16435072};t>=0&&(M.Skin=[10122341,8279624,9529433,9992039,11765361,11174513][s],M.Braid=t===3?16777215:5981248,u.scale.multiplyScalar([.986,1.03,1.071,1.016,.977,1.04,.94,1.06,1,1.08,1.013,1,.97,1.05,.98,1.04][t]));for(let ee=0;ee<h;ee++){let oe=y.decode(o.subarray(l,l+16)).split("\0")[0];l+=16;let k=c(),Ye=c(),Pe=s+":"+ee+":"+(n>=12&&!r),ge=dp.get(Pe);if(ge)l+=k*64+Ye*2;else{ge=new Qe;let de=new es(new Float32Array(o.buffer.slice(l,l+k*64)),16);l+=k*64;for(let[Me,Oe,ue]of[["position",3,0],["normal",3,3],["uv",2,6],["skinIndex",4,8],["skinWeight",4,12]])ge.setAttribute(Me,new ts(de,Oe,ue));ge.setIndex(new at(new Uint16Array(o.buffer,l,Ye).slice(),1)),l+=Ye*2;let me={lid:-1,jaw:-1,curl:-1,breath:-1,brow:-1};if(oe==="Skin"||oe==="Lash"){let Me=new Float32Array(k*3);for(let Oe=0;Oe<k;Oe++){let[ue,be,Ue]=de.array.subarray(Oe*16,Oe*16+3),Fe=Math.abs(be)-2.97;if(ue<9.9||Math.abs(Fe)>1.52||Ue<155.01||Ue>156.6)continue;let Se=Math.max(0,1-Fe*Fe*.47)*Math.min(1,(156.6-Ue)/1.04);Me[3*Oe]=.34*Se,Me[3*Oe+2]=-.92*Se}if(ge.morphAttributes.position=[new at(Me,3)],me.lid=0,n>=12&&oe==="Skin"&&!r){let Oe=new Float32Array(k*3);for(let ue=0;ue<k;ue++){let be=de.array[ue*16],Ue=de.array[ue*16+1],Fe=de.array[ue*16+2],Se=mt.smoothstep(be,6,12)*(1-mt.smoothstep(Math.abs(Ue),2,7))*mt.smoothstep(Fe,140,146)*(1-mt.smoothstep(Fe,147.1,148.8));Oe[3*ue]=-.23*Se,Oe[3*ue+2]=-.67*Se}ge.morphAttributes.position.push(new at(Oe,3)),me.jaw=ge.morphAttributes.position.length-1}if(t<0&&oe==="Skin"){let Oe=new Float32Array(k*3);for(let ue=0;ue<k;ue++){let be=ue*16,Ue=de.array[be+1]>0?1:-1,Fe=de.array[be]-14.79,Se=Ue*de.array[be+1]-43.83,$e=de.array[be+2]-101.38;if(Math.abs(Se)>16||Math.abs(Fe)>17||Math.abs($e)>16)continue;let We=.663*Fe+.398*Se-.635*$e;if(We<=8.5)continue;let ht=(We-8.5)*.34,W=Math.sin(ht)/.34-(We-8.5),xe=(1-Math.cos(ht))/.34;Oe[ue*3]=W*.663+xe*.29,Oe[ue*3+1]=Ue*(W*.398-xe*.916),Oe[ue*3+2]=-W*.635-xe*.276}ge.morphAttributes.position.push(new at(Oe,3)),me.curl=ge.morphAttributes.position.length-1}ge.morphTargetsRelative=!0}["Skin","Jacket","Strap"].includes(oe)&&(me.breath=sp(ge,b)),t>=0&&(oe==="Skin"||oe==="Brow")&&(me.brow=up(ge,b,oe)),oe==="Skin"&&ip(ge,b),oe==="Braid"&&rp(ge,b),ge.userData.morph=me,dp.set(Pe,ge)}let ve=document.getElementById("part"+(s+1)+oe),De=iy(ve),_e=["Braid","Lash","Brow"].includes(oe),B=oe==="Jacket",P=oe==="Skin",Q=oe==="Braid",ae=B?yn("weave",.46,.55):["Hide","Strap","Boots"].includes(oe)?yn("hide",.48,.43):{},re=new vn({...ae,map:De,color:M[oe]||16777215,side:it,metalness:["Copper","Gold"].includes(oe)?.55:0,roughness:oe==="Iris"?.28:oe==="Braid"?.56:.83,alphaTest:_e?Q&&!fp()?.5:.18:0,transparent:oe==="Lash"||oe==="Brow"});(P||Q||B)&&(re.sheen=P?.24:Q?.25:.21,re.sheenRoughness=P?.8:.56,re.sheenColor.setHex(P?11822411:Q?8809050:6907732)),Q&&(re.anisotropy=.9,re.anisotropyRotation=Math.PI*.5,re.roughness=.44),P&&(re.roughness=.5,re.ior=1.4,re.sheen=.12,re.normalMap=np(),re.normalScale=new Te(.32,.32)),oe==="Iris"&&(re.clearcoat=1,re.clearcoatRoughness=.035,re.roughness=.32,re.specularIntensity=.55),re.customProgramCacheKey=()=>oe+(t>=0&&B?t:"")+(r?"uniform":""),re.onBeforeCompile=de=>{Io(de),P&&op(de,S),oe==="Iris"&&ap(de,b,E,R),Q&&Gh(de,b,!1),B&&cp(de),B&&(de.uniforms.denim={value:yn("denim").normalMap},de.vertexShader=de.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        vNormalMapUv*=5.;vRoughnessMapUv*=5.;vAoMapUv*=5.;vMetalnessMapUv*=5.;
       `),de.fragmentShader=`uniform sampler2D denim;
`+de.fragmentShader.replace("#include <normal_fragment_maps>",`
         vec3 knit=texture2D(normalMap,vNormalMapUv).xyz;
         vec3 twill=texture2D(denim,vNormalMapUv*.57).xyz;
         vec3 fiberN=mix(knit,twill,smoothstep(.0,.09,diffuseColor.b-diffuseColor.r))*2.-1.;
         fiberN.xy*=normalScale;
         normal=normalize(tbn*normalize(fiberN));
       `)),oe==="Jacket"&&r?de.fragmentShader=de.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       float l=dot(diffuseColor.rgb,vec3(.21,.72,.07));
       diffuseColor.rgb=vec3(.63,.48,.26)*(.11+1.42*sqrt(l));
    `):oe==="Jacket"&&t>=0?de.fragmentShader=de.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       vec3 rgb=diffuseColor.rgb;
       float grey=dot(rgb,vec3(.32,.55,.13));
       vec3 tone=vec3(${["1.,.33,.15",".18,.91,.95",".88,.72,.48",".9,.65,.37",".61,.95,.85","1.,.21,.08","1.,.74,.34",".18,.37,.89",".97,.32,.25",".38,.72,.39",".74,.32,.8",".95,.64,.39",".99,.19,.15",".32,.61,.68","1.,.68,.12",".66,.74,.92"][t]});
       diffuseColor.rgb=mix(rgb,grey*tone*${[1.1,1.34,1.55,1.18,4.5,2.07,1.55,2.9,2.35,1.78,1.85,2.76,2.1,1.8,3.2,1.95][t].toFixed(2)},.89);
    `):oe==="Jacket"&&(de.fragmentShader=de.fragmentShader.replace("#include <map_fragment>",`
       #include <map_fragment>
       vec3 old=diffuseColor.rgb;
       float l=dot(old,vec3(.21,.72,.07));
       float cloth=smoothstep(-.011,.002,old.g-old.b)*(1.-smoothstep(.006,.026,old.r-old.g));
       diffuseColor.rgb=mix(old*vec3(.5,.58,.66),vec3(.86,.435,.098)*l*5.5,cloth);
    `)),(oe==="Jacket"||oe==="Hide")&&(de.fragmentShader=de.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
        float edge=pow(1.-clamp(normal.z,0.,1.),3.);
        float keylight=max(0.,dot(nWorld,normalize(vec3(.55,.72,.48))));
        outgoingLight+=edge*keylight*vec3(.48,.19,.06)+diffuseColor.rgb*.088;
        #include <opaque_fragment>
    `))};let ie=new ns(ge,re);if(ie.userData.morph=ge.userData.morph,ge.userData.morph.lid>=0&&x.push(ie),(ge.userData.morph.breath>=0||ge.userData.morph.brow>=0)&&m.push(ie),ie.name=oe,ie.bindMode=xo,ie.bind(p,new Re),ie.frustumCulled=!1,ie.castShadow=!["Iris","Lash","Brow"].includes(oe),ie.receiveShadow=!0,u.add(ie),t>=0&&g.push({mesh:ie,g:ge,simple:ty(ge,oe)}),Q&&!fp()){let de=new vn({map:De,color:re.color,side:it,roughness:re.roughness,transparent:!0,depthWrite:!1,sheen:re.sheen,sheenRoughness:re.sheenRoughness,sheenColor:re.sheenColor,anisotropy:re.anisotropy,anisotropyRotation:re.anisotropyRotation});de.customProgramCacheKey=()=>"BraidVeil",de.onBeforeCompile=Me=>{Io(Me),Gh(Me,b,!0)};let me=new ns(ge,de);me.name="BraidVeil",me.bindMode=xo,me.bind(p,new Re),me.frustumCulled=!1,me.receiveShadow=!0,u.add(me),f.push(me),_=hp(ge,b,t<0?260:80,n,t<0?2759956:2037778),u.add(_)}}let L=new Float32Array(i.memory.buffer,i.joints(),17*16+4),U=new Re,w=new Re,D=new O,I=[0,0],T=new O,N=new O,A=new Re,z=new Re,V=new Re;function q(ee){return C=1e9,!ee||(u.updateMatrixWorld(),U.multiplyMatrices(u.matrixWorld,d[2].matrixWorld),D.copy(ee).applyMatrix4(w.copy(U).invert()).sub(b.between),D.x<2)?null:(I[0]=Math.atan2(D.y,D.x),I[1]=Math.atan2(D.z,Math.hypot(D.x,D.y)),C=D.length(),Math.abs(I[0])<1.3?I:null)}function Z(ee,oe){if(Math.abs(ee)+Math.abs(oe)<2e-4)return;let k=d[2].matrixWorld;T.set(.1,0,144.1).applyMatrix4(k),A.makeRotationAxis(N.setFromMatrixColumn(k,2).normalize(),ee),A.multiply(z.makeRotationAxis(N.setFromMatrixColumn(k,1).normalize(),-oe)),V.makeTranslation(T.x,T.y,T.z).multiply(A).multiply(z.makeTranslation(-T.x,-T.y,-T.z)),k.premultiply(V),d[15].matrixWorld.premultiply(V)}function ce(ee,oe,k=0,Ye=-1){for(let ge of x){let ve=ge.userData.morph,De=ge.morphTargetInfluences;De[ve.lid]=ee.blink,ve.jaw>=0&&(De[ve.jaw]=k),ve.curl>=0&&Ye>=0&&(De[ve.curl]=Ye)}for(let ge of m){let ve=ge.userData.morph,De=ge.morphTargetInfluences;ve.breath>=0&&(De[ve.breath]=oe?ee.breath:0),ve.brow>=0&&(De[ve.brow]=oe?ee.brow:0)}let Pe=oe?Math.atan(b.eyes[0].center.y/Math.max(35,C)):0;oe?E.value.set(ee.eyeYaw-Pe,ee.eyePitch,ee.eyeYaw+Pe,ee.eyePitch):E.value.set(0,0,0,0)}if(t>=0)return{group:u,idle(ee,oe=0,k=0,Ye=null,Pe=!1){let ge=oe>820,ve=oe<1700;for(let{mesh:_e,g:B,simple:P}of g)_e.visible=!ge||!!P,_e.geometry=ge&&P?P:B;for(let _e of f)_e.visible=oe<1500;i.joints(n,ee);for(let _e=0;_e<17;_e++)d[_e].matrixWorld.fromArray(L,16*_e);let De=v(performance.now()*.001,ve&&Ye?q(Ye):null,Pe,ve?1:0,k);ve&&Z(De.headYaw,De.headPitch),ce(De,ve,k),_&&(_.visible=oe<330,_.matrix.copy(d[2].matrixWorld),_.material.uniforms.fade.value=1-mt.smoothstep(oe,190,330))}};let J=!1,Y=0,le=55,G=.045,j=new O,H=new O;function $(ee){ee[16]||ee[25]||!u.visible||(J=!J,Y=-.28,le=55,G=.045)}function pe(ee,oe,k=0){i.joints(),u.visible=!!L[272],(!u.visible||ee[16]||ee[25]||ee[7]>2)&&(J=!1),u.position.set(ee[12],-ee[13],ee[11]),u.rotation.z=-ee[8];for(let Pe=0;Pe<17;Pe++)d[Pe].matrixWorld.fromArray(L,16*Pe);J&&(u.updateMatrixWorld(),j.set(L[273],L[274],L[275]-4).applyMatrix4(u.matrixWorld),H.set(Math.cos(Y-ee[8])*Math.cos(G),Math.sin(Y-ee[8])*Math.cos(G),Math.sin(G)),oe.position.copy(j).addScaledVector(H,le),oe.lookAt(j));let Ye=v(performance.now()*.001,J?q(oe.position):null,J,0);if(ce(Ye,!0,0,Math.min(1,k*14,(.46-k)*18)),_){let Pe=oe.position.distanceTo(u.position)-60;_.visible=u.visible&&Pe<330,_.matrix.copy(d[2].matrixWorld),_.material.uniforms.fade.value=1-mt.smoothstep(Pe,190,330)}document.getElementById("hud").classList.toggle("portrait",J)}return{group:u,pose:pe,toggle:$,active:()=>J,orbit:(ee,oe)=>{Y-=ee,G=mt.clamp(G+oe,-.45,.75)},zoom:ee=>{le=mt.clamp(le+ee*.067,35,220)}}}function ny(i,e){let t=new Map,n=[],r=i.getAttribute("position");for(let l=0;l<r.count;l++){let c=Math.round(r.getX(l)/e)+Math.round(r.getY(l)/e)*1024+Math.round(r.getZ(l)/e)*1048576;t.has(c)||t.set(c,l),n.push(t.get(c))}let s=[],o=i.index.array;for(let l=0;l<o.length;l+=3){let c=n[o[l]],h=n[o[l+1]],u=n[o[l+2]];c!==h&&h!==u&&u!==c&&s.push(c,h,u)}let a=new Qe;return a.attributes=i.attributes,a.morphAttributes=i.morphAttributes,a.morphTargetsRelative=!0,a.setIndex(s),a}var Xh=new WeakMap;function iy(i){if(!i)return null;if(Xh.has(i))return Xh.get(i);let e=new bt(i);return e.colorSpace=Et,e.anisotropy=4,i.complete?e.needsUpdate=!0:i.addEventListener("load",()=>e.needsUpdate=!0,{once:!0}),Xh.set(i,e),e}var Rt=Ne(1382684,.38,.13),mp=Ne(1579292,.87),$l=Ne(10398380,.26,.78),ci=Ne(11975610,.19,.89),gp=Ne(3425360,.16,.22,{transparent:!0,opacity:.69,depthWrite:!1,side:it,envMapIntensity:1.55}),qh=Ne(3485485,.85),Yh=Ne(16773852,.18,.13,{emissive:16768154,emissiveIntensity:1.72}),Ei=Ne(10162958,.21,.15,{emissive:15536905,emissiveIntensity:.48}),Jt=Ne(12042193,.22,.47,{side:it,clearcoat:.91,clearcoatRoughness:.17}),ry=[2248281,11709088,9514785,3425888,14998220,4340544,7562308,3630451],sy=ry.map(i=>{let e=Jt.clone();return e.color.setHex(i),e});function Dr(i){let e=new Qe,t=[],n=[],r=[],s=i[0].length;return i.forEach((o,a)=>o.forEach((l,c)=>{let h=t.length/3;t.push(...l),r.push(c/(s-1),a/(i.length-1)),a&&c&&n.push(h-s-1,h-s,h,h-s-1,h,h-1)})),e.setIndex(n),e.setAttribute("uv",new ke(r,2)),e.setAttribute("position",new ke(t,3)),e.computeVertexNormals(),e}function xp(i,e){let{box:t,cable:n,pipe:r,add:s,group:o}=jt(),a=[[-210,68,70,78],[-206,78,73,85],[-191,86,76,89],[-151,89,77,93],[-102,88,78,94],[-43,87,77,94],[42,87,76,92],[97,88,75,90],[147,89,74,85],[188,85,68,78],[205,79,65,73],[211,68,61,68]];function l(x){let m=1;for(;m<a.length-1&&x>a[m][0];)m++;let f=a[m-1],_=a[m],b=(x-f[0])/(_[0]-f[0]);return f.map((v,E)=>v+(_[E]-v)*b)}let c=a.map(([x])=>x);for(let x of[-131,130])for(let m=0;m<=16;m++)c.push(x-38*Math.cos(m*Math.PI/16));c.sort((x,m)=>x-m);let h=x=>{let m=Math.min(Math.abs(x+131),Math.abs(x-130));return m>38.01?19:32+Math.sqrt(Math.max(0,38*38-m*m))},u=c.map(x=>{let[,m,f,_]=l(x),b=h(x);f=Math.max(b+4,f);let v=[[m-6,b],[m-1,b+(f-b)*.19],[m+1,f-2],[m,f+1],[m-3,f+4],[m-9,_-3],[m-24,_-1]];return[...v,[0,_],...v.slice().reverse().map(([E,C])=>[-E,C])].map(([E,C])=>[x,E,C])});s(Jt,Dr(u)),t(Rt,[0,0,37],[378,144,41],9);for(let x of[-1,1]){let m=x<0;if(t(Jt,[x*198,0,m?52:45],[26,155,m?62:50],9),t(Rt,[x*201,0,25],[19,155,16],6),t(Jt,[x*202,0,38],[22,161,15],6),t(Rt,[x*211,0,m?55:51],[3,m?61:98,17],2),t(ci,[x*211,0,m?68:62],[2,120,2],.8),t(Rt,[x*212,0,29],[2,130,8],1),e)for(let f=0;f<4;f++)t($l,[x*212.6,0,44+f*4],[1,90,1])}let d=i?155:146,p=[i?[-191,69,89,-165,59,d-9]:[-158,70,91,-91,60,d-8],i?[-164,77,89,-149,65,d-3]:[-133,76,89,-78,65,d-3],[-78,79,86,-62,67,d],[-24,80,85,-24,68,d+1],[54,79,84,21,66,d-2],[84,76,85,34,63,d-5],[103,69,86,46,59,d-9]],g=p.map(([x,m,f,_,b,v])=>[[_,b,v],[_,b-4,v+2],[_,0,v+4],[_,4-b,v+2],[_,-b,v]]);s(Jt,Dr(g));for(let x of[-1,1]){let m=p.map(([f,_,b,v,E,C])=>[[f,x*_,b],[v,x*E,C]]);s(gp,Dr(m.slice(1,-1)));for(let f of[0,1])n(f?Jt:$l,m.map(_=>_[f]),f?2.6:1.35,19);for(let f of[0,1,3,5,6])r(f===3?Rt:Jt,m[f][0],m[f][1],f===3?4.2:f===1?5.2:3.6,10);s(Jt,Dr(m.slice(0,2))),s(Jt,Dr(m.slice(-2))),s(Jt,Dr(p.map(([f,_,b])=>[[f,x*(l(f)[1]-2),l(f)[2]+1],[f,x*_,b+1]]).map(f=>x===1?f:f.reverse()))),i&&r(Rt,[-145,x*55,d+4],[25,x*55,d+3],2.3);for(let f of[-131,130]){let _=Array.from({length:21},(b,v)=>{let E=f-38*Math.cos(v*Math.PI/20);return[E,x*(l(E)[1]-1),32+38*Math.sin(v*Math.PI/20)]});n(i?Rt:Jt,_,i?3.4:2,25),r(Rt,[f,x*61,32],[f,x*76,32],36,22)}t(i?Rt:Jt,[0,x*83,20],[181,7,9],2),t(ci,[0,x*87,24],[178,1.5,1.6]);for(let f of[-83,-5])t(ci,[f,x*89,72],[15,3,3],1);if(e){for(let f of[-93,-24,80])n(Rt,[[f,x*82,85],[f,x*89,75],[f-1,x*88,50],[f-3,x*84,24]],.49);n(Jt,[[99,x*62,88],[143,x*61,84],[190,x*56,76]],1.4)}r(Rt,[60,x*74,88],[63,x*93,96],2.5),t(Jt,[62,x*96,98],[12,18,10],4),t(ci,[56,x*96,98],[1,14,7],.4);for(let f of[-1,1]){let _=f===1?62:70;t(Rt,[f*204,x*62,_],[15,41,15],4),t(f===1?Yh:Ei,[f*210,x*62,_],[6,37,10],2),t(f===1?Yh:Ei,[f*192,x*82,_+2],[30,5,7],2,[0,0,-f*x*.13]),t(f===1?ci:Yh,[f*213,x*64,_-2],[.8,18,1.4])}t(Ei,[-211,x*62,30],[2,19,3],1),r(ci,[-211,x*50,18],[-191,x*50,18],4.1,15),r(Rt,[-212,x*50,18],[-210,x*50,18],3.3,15),t(qh,[1,x*38,83],[15,45,48],6,[0,-.15,0]),t(qh,[-4,x*38,111],[12,25,18],4),t(qh,[-85,x*36,104],[14,25,18],5)}for(let x of[0,p.length-1]){let[m,f,_,b,v,E]=p[x];s(gp,Dr([[-f,-v],[0,0],[f,v]].map(([C,R])=>[[m,C,_],[b,R,E]]))),r(Rt,[m,-f,_],[m,f,_],1.8),r(Jt,[b,-v,E],[b,v,E],2.4),r(ci,[m,-f,_+2],[m,f,_+2],.82)}return t(Rt,[65,0,87],[31,143,9],4),t(Rt,[-55,0,72],[80,138,14],3),s(Rt,new Pt(16,1.8,6,26).rotateY(1.22),49,-36,93),t(Rt,[49,-36,93],[6,21,5]),t(Ei,[i?-179:-145,0,96],[4,27,2]),e&&(r(Rt,[-60,0,d+3],[-71,0,d+13],1.4),t(Jt,[-63,0,d+4],[11,5,4],1.4),r(ci,[-210,-71,79],[-210,71,79],.8),t(ci,[-212,0,73],[2,11,3],.7)),o()}function vp(i){let{pipe:e,box:t,group:n,add:r}=jt();e(mp,[0,-10,0],[0,10,0],31.8,i?40:18);for(let s of[-1,1]){e($l,[0,10*s,0],[0,10.5*s,0],21,28),e(Rt,[0,10.6*s,0],[0,10.9*s,0],19,26),e(ci,[0,11*s,0],[0,12*s,0],5,16),i&&r(mp,new Pt(26,4.3,8,40).rotateX(Math.PI/2),0,s*7,0);for(let o=0;o<9;o++){let a=o*Math.PI*2/9;t($l,[Math.cos(a)*11,s*11.4,Math.sin(a)*11],[17,1.3,3.6],.6,[0,-a,0])}}return n()}function oy(i){let e=document.createElement("canvas");e.width=384,e.height=88;let t=e.getContext("2d");t.fillStyle="#ebe9df",t.fillRect(0,0,384,88),t.fillStyle="#183461",t.fillRect(0,0,28,88),t.fillStyle="#161b21",t.font="bold 56px Arial",t.textAlign="center",t.fillText("NR  07  "+String(3028+i*173),206,66);let n=new qi(e);return n.colorSpace=Et,new je(new hn(50,11).rotateX(Math.PI/2).rotateZ(-Math.PI/2),new xn({map:n}))}function yp(i,e,t){let n=new Float32Array(i.memory.buffer,i.traffic(),580),r=[!1,!0].map(R=>[xp(R,!1),xp(R,!0)]),s=[vp(!1),vp(!0)],o=[],a=[],l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d"),h=c.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"#000b"),h.addColorStop(.62,"#0008"),h.addColorStop(1,"#0000"),c.fillStyle=h,c.fillRect(0,0,128,128);let u=new An({map:new qi(l),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),d=Ei.clone();d.emissiveIntensity=3.8;let p=[],g=[],x=[];function m(R,S){let y=S>0&&S<=3;y&&!p[S]&&(p[S]=[!1,!0].map(A=>qf(S,A,Ei)),g[S]=[!1,!0].map(A=>Yf(S,A)));let M=y?g[S]:s,L=new wt,U=new wt,w=[],D=[];L.add(U),e.add(L);for(let A=0;A<2;A++){let z=S>=6?Qf(S,A,Ei):(y?p[S]:r[+(S===4||S===5)])[A].clone();S===4&&z.scale.set(.84,.93,.98),S===5&&z.scale.set(1.06,1.09,1.24),U.add(z);let V=[];for(let q of z.children)q.material===Jt&&(q.material=sy[R%8]),q.material===Ei&&V.push(q),q.material.transparent&&(q.castShadow=!1);D.push({model:z,lamps:V})}let I=oy(R);I.position.set(S?-218:-213.5,0,S?45:54),S&&I.scale.setScalar(.79),U.add(I);for(let A of S?[-134,132]:[-131,130])for(let z of S?[-83,83]:[-81,81]){if(S===9||S===7&&z<0||S===6&&A>0&&z<0)continue;let V=new wt,q=M[1].clone();V.add(q),V.position.set(A,z,S?34:32),S===4&&(V.position.x*=.84),S===5&&V.scale.setScalar(1.13),(S===6||S===7)&&(V.scale.set(.78,.6,.78),V.position.set(A>0?80:-79,A>0||S===7?0:z*.69,25)),L.add(V),w.push({pivot:V,wheel:q})}let T=new je(new hn(593,283),u);T.position.z=1.4,L.add(T);let N=[];if(R>=38&&R<=41)for(let A of[-1,1]){let z=new je(new ln(23,48,12),new An({color:A===1?2647290:15282209}));U.add(z),z.position.set(-21,25*A,157),N.push(z)}return{root:L,body:U,layers:D,axles:w,tag:I,kind:S,rims:M,signals:N}}let f=new Map,_=new Uint32Array(i.memory.buffer,i.wallet(),32),b=new gn(new ln,Rt,44*3),v=new _t,E=new _t;b.frustumCulled=!1,e.add(b);function C(R,S){b.count=0;for(let M of f.values())M.group.visible=!1;let y=0;for(let M=0;M<n[5];M++){let L=8+M*12,U=n[L],w=-n[L+1],D=-n[L+2],I=Math.hypot(R[0]-U,-R[1]-w);if(!R[79]&&I>(document.body.dataset.renderer==="cpu"?3850:5350)&&I<14500&&n[L+11]<6&&M<38){o[M]&&(o[M].root.visible=!1),v.position.set(U,w,0),v.rotation.z=D,v.updateMatrix();for(let[G,j,H,$]of[[25,303,168,44],[64,411,182,61],[113,212,152,50]])E.position.z=G,E.scale.set(j,H,$),E.updateMatrix(),b.setMatrixAt(b.count++,E.matrix.premultiply(v.matrix));continue}if(R[79]||I>[5600,7800,9100,11200][S]){o[M]&&(o[M].root.visible=!1);continue}let T=n[L+11];if(o[M]?.kind!==T){o[M]&&(o[M].root.visible=!1);let G=x[M]??=[];o[M]=G[T]??=m(M,T)}let{root:N,body:A,layers:z,axles:V,tag:q,rims:Z}=o[M];o[M].signals.forEach((G,j)=>G.visible=Math.floor(R[14]*7)%2===j),N.visible=!0,N.position.set(U,w,0),N.rotation.z=D;let ce=+(I<(document.body.dataset.renderer==="cpu"?900:2500));A.rotation.set(-n[L+6],n[L+7],0),q.visible=!!ce&&T<6,T===9&&(N.position.z=-28+5*Math.sin(R[14]*2),A.rotation.x+=.035*Math.sin(R[14]*1.8));let J=n[8+12*n[5]+M];$f(o[M],J,R[14]),z[1-ce].model.visible=!1,z[ce].model.visible=!0,z[ce].lamps.forEach(G=>G.material=J>=25?Rt:n[L+8]?d:Ei);for(let{pivot:G,wheel:j}of V){G.position.x>0&&(G.rotation.z=-n[L+4]),j.rotation.y=n[L+5];for(let H=0;H<j.children.length;H++)j.children[H].geometry=Z[ce].children[H].geometry}let Y=null;if(n[0]===M)Y=t.group;else if((n[L+9]||M>=38)&&I<1760&&y<4){let G=a[y++]??=li(i,e,[1,4,0,5][M%4],101);Y=G.group,Y.visible=!0,G.idle(R[14],I)}let le=n[0]===M&&Yl(_,T);if(le){f.has(le)||f.set(le,li(i,e,le==="Ajith"?0:3,101));let G=f.get(le),j=G.group;G.idle(R[14],I),j.visible=!0;let H=T===6?-83:0,$=T===6?0:35;j.position.set(U+H*Math.cos(D)-$*Math.sin(D),w+H*Math.sin(D)+$*Math.cos(D),T===6?24:T===5?16:T>0&&T<4?-19:0),j.rotation.z=D}Y&&(Y.position.set(U+(T===8?120:0)*Math.cos(D)+(T>=6?0:36)*Math.sin(D),w+(T===8?120:0)*Math.sin(D)-(T>=6?0:36)*Math.cos(D),T>=6?[20,23,42,10][T-6]:T?T===1?-17:-23:M%2?5:0),Y.rotation.z=D)}b.instanceMatrix.needsUpdate=!0,b.visible=b.count>0;for(let M=y;M<a.length;M++)a[M].group.visible=!1}return{buffer:n,sync:C}}var Zh=[16763278,12446205,16101285,10341293,11643870,12836319,15788740,13209459];function _p(i,e){let t=new Map,n=new Re,r=new Ie,s=new O;function o(l){let c=new wt,h=li(e,c,l,12);h.idle(0,4e3);let u=[];for(let d of h.group.children){if(!d.visible)continue;let p=new xn({map:d.material.map,color:d.material.color,alphaTest:d.material.alphaTest,side:it});p.onBeforeCompile=m=>{m.vertexShader=`uniform float gait;
`+m.vertexShader.replace("#include <begin_vertex>",`
         #include <begin_vertex>
         float stride=sin(gait+instanceMatrix[3].x*.036+instanceMatrix[3].y*.026);
         transformed.x+=sign(position.y)*stride*max(0.,80.-position.z)*.27;
       `),m.uniforms.gait=a};let g=d.geometry.clone();g.morphAttributes={},g.scale(1,-1,1);let x=new gn(g,p,68);x.frustumCulled=!1,x.count=0,x.name=d.name,i.add(x),u.push(x)}return t.set(l,u),u}let a={value:0};return{clear(l){a.value=l;for(let c of t.values())for(let h of c)h.count=0},add(l,c,h,u,d){let p=.94+l%7*.018;n.makeRotationZ(d).scale(s.setScalar(p)).setPosition(h,u,0);for(let g of t.get(c)||o(c))g.setMatrixAt(g.count,n),g.name==="Jacket"&&g.setColorAt(g.count,r.setHex(Zh[l%8])),g.count++},flush(){for(let l of t.values())for(let c of l)c.visible=!!c.count,c.count&&(c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0))}}}var er=[["Thomas","Boat carpenter","Meera! Hear that knocking under the pier?","Is it a loose plank?","I\u2019ve nailed it down twice. It knocks three times when the light turns.","Did Arun hear it?","He used to knock back. Made a proper game of it."],["Latha","Florist","Meera, take some jasmine for the shop.","What do I owe you?","One song on that old radio. Something my mother would dance to.","Who ordered the rest?","Someone pays for a string every evening. In the morning it\u2019s still here."],["Ajeesh","Deckhand","Meera! I found another watch in the nets.","What time did it stop?","One minute to midnight. Same as the last one.","Can I see it?","I gave it to the harbour office. Ask for the tin marked \u201Ckeys\u201D."],["Rani","Fish seller","Meera, don\u2019t go out on the rocks alone.","Is the tide coming in?","Fast. Look at the steps. You could see four when I got here.","Have you seen my brother?","I keep thinking I do. Then the man turns round. I\u2019m sorry, mole."],["Saleem","Tea stall owner","Meera! Your tea is getting cold.","Did I order one?","Every night I pour two. Every morning I wash three glasses.","Any news from the boats?","The men are staying in. Something\u2019s answering them on the emergency band."],["Manoj","Night bus conductor","Meera! Your brother\u2019s stop bell rang again.","Was anyone on the bus?","Just me. Three rings at the lighthouse bend. That was how Arun used to say goodnight.","Do you still drive that route?","Last bus leaves at eleven. I keep his seat by the window free."],["Biju","Ice merchant","Meera, the boats came back with their lamps on.","In daylight?","Every one of them. Nobody remembers leaving the harbour.","Is Ravi all right?","He\u2019s by the ice shed. Go gently. He hasn\u2019t slept much."],["Deepa","Coast surveyor","Meera, did the beam skip a turn?","How can you tell?","I time it between the two palms. I had time to finish a cup of tea.","Where\u2019s the keeper?","Try the house beyond the tower. He leaves the porch light on."],["Anil","Clinic driver","Meera, give this road a miss after dark.","Why, what happened?","I took a call here and woke up in the ambulance at the railway halt.","Have you told the doctor?","She wrote down the time. Then she showed me yesterday\u2019s page. Same time."],["Mary","Retired nurse","Meera, I know that radio bag.","Have we met?","You brought us music in the ward the night the generator failed.","What do you miss about this place?","The night shift. We knew each other by the sound of our shoes."],["Vinod","Ticket clerk","Meera! I\u2019ve kept that ticket aside.","Where was it for?","Kochi. Two seats together. Your brother always wanted the window.","When does the train leave?","It\u2019s gone, I\u2019m afraid. I remember the whistle but I never saw it move."],["Ismail","Ferry mechanic","Meera! The loudspeaker\u2019s playing tricks.","What did you hear?","My own voice, calling the last ferry. I was still halfway across.","Should I bring my tools?","Bring your ears first. I\u2019d like someone else to hear it too."],["Nisha","Spice trader","Meera, smell that? The first rain\u2019s coming.","How do you know?","The pepper sacks give it away long before the clouds do.","Still open this late?","I\u2019m waiting for a delivery. The receipt says I signed for it an hour ago."],["Gopal","Coconut grower","Meera, mind the fallen fronds.","Was there a storm?","The trees say yes. Everyone in my house slept through it.","Can you see the sea from here?","Climb the hill on a clear night. The lighthouse shines right through the leaves."]];er.forEach((i,e)=>i.push("Tell me about your day.",Af[e]));er.push(...Tf);function Mp(i,e){let t=y=>document.getElementById(y),n=t("hud"),r=t("encounter"),s=t("callout"),o=-1,a=-1,l=-1,c=0,h=new Map,u=window.speechSynthesis,d=0;function p(y,M){if(d=performance.now()+y.length*62,!u||t("soundSwitch").getAttribute("aria-pressed")==="true")return;let L=u.getVoices().filter(w=>w.localService&&/^en/i.test(w.lang));if(!L.length||!window.SpeechSynthesisUtterance)return;let U=new SpeechSynthesisUtterance(y);U.voice=L.find(w=>w.lang==="en-IN")||L[M%L.length],U.rate=.98,U.pitch=.9+M%4*.07,u.cancel(),u.speak(U)}t("soundSwitch").addEventListener("click",()=>u?.cancel());let g=t("chatField"),x=t("chatChoices"),m=y=>i[608+4*y+1],f=y=>m(y)<0?"Keep your distance. I saw what happened.":i[881]?"Quickly, Meera. This rain is getting through my shirt.":er[y][2];function _(y,M,L,U=!1){let w=document.createElement("button"),D=document.createElement("b");D.textContent=y,w.append(D,document.createTextNode(M)),w.onclick=L,w.classList.toggle("asked",U),x.append(w)}function b(){let y=er[o],M=608+4*o;l=-1;let L=["Shaken","Wary","Listening","Friendly","Trusting"][2+m(o)];t("chatWho").textContent=y[0]+"   /   "+y[1]+"   \xB7   "+L+"   \xB7   "+wf[i[M]];let U=m(o)<0?f(o):h.has(o)?m(o)>0?"I was hoping you\u2019d come back, Meera.":"Still thinking about it, Meera? What else?":f(o);t("chatWords").textContent=U,t("chatReply").hidden=!0,t("again").hidden=!0,x.hidden=!1,x.replaceChildren();for(let w=0;w<3;w++)_(w+1,y[3+w*2],()=>v(w),!!(h.get(o)&1<<w));_(4,"Where are you headed?",()=>v(4)),y.length>9&&_(5,y[9],()=>v(3),!!(h.get(o)&8)),t("chatForm").hidden=!1,g.value="",p(U,o)}function v(y,M=""){if(o<0||l!==-1)return;let L=er[o],U=i[608+o*4];l=y===-1?7:y;let w=h.get(o)||0,D,I;y===4?(D="Where are you headed?",I=["I\u2019m home. I was just getting some air.","I\u2019m on shift. I\u2019ll stop at the market before I go home.","The market. I promised to bring something back for dinner.","Home, at last. I\u2019ve been on my feet all day."][U],i[881]&&(I+=" I should\u2019ve brought an umbrella.")):y===5?(D="I\u2019m sorry. Can I help?",I=m(o)<0?"Give me a little time. I appreciate you asking.":"Just keep an ear on that radio for us.",c|=1024):y===6?(D="You\u2019re hiding something.",I="You can believe what you like. Leave my family out of it.",c|=512):y<0?I="I don\u2019t know about that. Try asking about my work or the missing hour.":(D=L[3+y*2],I=L[4+y*2],w&1<<y&&(I="Like I said, Meera. "+I)),h.set(o,w|1<<l),t("chatReply").textContent="Meera   /   "+(M||D),t("chatReply").hidden=!1,t("chatWords").textContent=I,g.blur(),t("chatForm").hidden=!0,x.replaceChildren(),t("again").hidden=!1,x.hidden=y===5||y===6,x.hidden||(_(1,"Thank you. Can I help?",()=>E(5)),_(2,"I don\u2019t believe you.",()=>E(6))),p(I,o)}function E(y){l=-1,v(y)}function C(){u?.cancel(),c|=32,e()}s.onclick=()=>{c=16,e()},t("again").onclick=b,t("goodbye").onclick=C,t("chatForm").onsubmit=y=>{y.preventDefault();let M=g.value.trim();M&&v(Ef(M,er[o]),M)};function R(y){if(o<0)return!1;if(y.stopImmediatePropagation(),y.target===g&&y.code!=="Escape"||y.code==="Tab"||y.target.tagName==="BUTTON"&&["Enter","Space"].includes(y.code)||(y.preventDefault(),y.repeat))return!0;["Escape","KeyQ","KeyT"].includes(y.code)&&C();let M=Number(y.code.slice(5));return l===-1&&y.code==="Digit5"&&er[o].length>9&&v(3),y.code.startsWith("Digit")&&M>=1&&M<=4&&(l===-1?v(M===4?4:M-1):!x.hidden&&M<=2&&E(4+M)),y.code==="KeyF"&&l>=0&&b(),!0}function S(y){i[10]!==o&&(o=i[10],e(),r.hidden=o<0,n.classList.toggle("conversing",o>=0),o>=0&&(b(),t("goodbye").blur()));let M=!y[16]&&!y[25]&&!y[79]&&o<0&&!i[6]?i[8]:-1;if(s.hidden=M<0,M>=0){let L=er[M];t("localName").textContent=L[0]+"  \xB7  "+L[1],t("greet").textContent=i[9]===M?f(M):"Talk to "+L[0],i[9]===M&&a!==M&&p(f(M),M),s.classList.toggle("lifted",!!y[29]||!!y[6])}a>=0&&M<0&&o<0&&u?.cancel(),a=M}return{input:R,show:S,mouth(){let y=performance.now();return y<d?.42+.27*Math.sin(y*.031)+.18*Math.cos(y*.066):0},take(){let y=c;return c=0,y}}}var Gt=i=>document.getElementById(i),ys=new xn({color:4409419,roughness:.27,metalness:.84}),hi=new xn({color:1645345,roughness:.7}),bp=new xn({color:10389083,roughness:.87}),ec=new xn({color:16435306,metalness:.51,roughness:.32}),ay=new An({color:new Ie(6,2.7,.75)});function It(i,e,t,n,r,s,o,a){let l=new je(new Ji(s,o,a,1,Math.min(s,o,a)*.16),e);return l.position.set(t,n,r),i.add(l),l}function Sp(i,e,t=0){let n=new wt;if(i.add(n),It(n,ys,7,0,5,19,3.6,4.4),It(n,hi,1,0,-1,5.3,3.5,12).rotation.y=.23,It(n,hi,6,0,0,7,1,1),It(n,ys,9,0,1,1,1,3),It(n,hi,13,0,7.5,1,1,1),e){It(n,hi,-8,0,4,17,4.3,6),It(n,hi,-16,0,4,2,5,11),It(n,ys,12,0,-2,5,3,14).rotation.y=-.18,It(n,hi,24,0,4,20,4.8,5),It(n,ys,6,0,9,10,3,3);for(let a=0;a<5;a++)It(n,ys,22+a*2,0,4,.9,5,5.5)}t===3&&(n.scale.x=.74),t===4&&It(n,bp,29,0,2,23,6,5);let r=t===4?64:e?47:18,s=new je(new cn(1.1,1.1,r-11,12),ys);s.rotation.z=Math.PI/2,s.position.set((r+11)/2,0,5),n.add(s);let o=new je(new so(1),ay);return o.position.set(r+5,0,5),o.scale.set(9,3,4),n.add(o),(a,l,c,h,u)=>{n.visible=a,a&&(n.rotation.set(0,-c,l,"ZYX"),n.position.set(e?33:44,11,0).applyQuaternion(n.quaternion),n.position.z+=u?102:135,o.visible=h>0)}}function ly(i){let e=new je(new cn(10.9,10.4,6.5,20).rotateX(Math.PI/2),bp);e.position.set(0,0,164),i.add(e),It(i,hi,10,0,161,10,17,1.4),It(i,ec,11,0,164,1,3,3),It(i,hi,1,0,95,24,31,5),It(i,ec,13,0,95,1,6,4);for(let t of[-1,1])It(i,hi,2,t*13,138,9,7,2);return It(i,ec,13,-7,124,1.4,5,5),Sp(i,!1)}function wp(i,e,t,n,r,s,o){let a=new Float32Array(i.memory.buffer,i.walkers(),896),l=_p(e,i),c=document.body.dataset.renderer==="cpu",h=Mp(a,o),u=Gt("hud"),d=[],p=[1,2,3,4].map(H=>Sp(t.group,H!==1,H)),g=It(t.group,new xn({color:9000236}),29,21,85,4,4,98),x=new Uint32Array(i.memory.buffer,i.wallet(),32),m=It(e,new An({color:8200730}),0,0,0,6,6,7),f=!1,_=null,b=()=>a[0]&&!s[16]&&!s[25]&&!u.inert&&!t.active(),v=Gt("badges");v.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.12 6.53 7.2 1.02-5.2 5.1 1.23 7.15L12 18.43 5.65 21.8l1.23-7.15-5.2-5.1 7.2-1.02z"/></svg>'.repeat(5);let E=0,C=!1,R=!1,S=.5,y=.5,M=0,L=0,U=0,w=0,D=0,I=0,T=()=>{S=y=.5},N=()=>{_=null,f=C=R=!1,E=0,T()},A=H=>{S=H.clientX/innerWidth,y=H.clientY/innerHeight};addEventListener("blur",N),addEventListener("keyup",H=>{H.code==="Enter"&&(R=!1)},!0),addEventListener("keydown",H=>{if(!(H.metaKey||H.altKey||H.ctrlKey)&&!h.input(H)&&!(u.inert||s[16]||s[25]||s[79]||t.active())){if(a[6]){H.stopImmediatePropagation(),H.preventDefault();return}if(H.code==="KeyT"&&a[8]>=0&&s[44]<0){H.preventDefault(),H.stopImmediatePropagation(),H.repeat||(o(),E|=16);return}if(s[97]>=0&&H.code.startsWith("Shift")&&!H.repeat&&G("horn"),!(s[10]||s[40]||s[41])){if(["KeyQ","KeyC","KeyR","KeyY"].includes(H.code)){H.preventDefault(),H.stopImmediatePropagation(),H.repeat||(H.code==="KeyY"?x[17]^=1:E|=H.code==="KeyC"?2048:H.code==="KeyQ"?4096:8);return}if(H.code==="KeyU"&&(!a[0]||a[0]===5)){H.preventDefault(),H.stopImmediatePropagation(),H.repeat||(E|=64);return}if(H.code==="KeyX"||H.code==="KeyZ"||a[0]&&["Enter","KeyL","Escape"].includes(H.code)){if(H.preventDefault(),H.stopImmediatePropagation(),H.repeat)return;H.code==="Enter"?(T(),R=!0,E|=4):H.code==="KeyL"?E|=8:(N(),E|=H.code==="KeyZ"?2:1)}H.code.startsWith("Arrow")&&T()}}},!0),n.addEventListener("contextmenu",H=>{b()&&H.preventDefault()}),n.addEventListener("pointerdown",H=>{if(!b()){!s[10]&&!s[25]&&!s[16]&&!t.active()&&a[10]<0&&H.button===0&&(_=[H.clientX,H.clientY]);return}H.button===2&&(f=!0),H.button===0?(H.stopImmediatePropagation(),H.preventDefault(),n.setPointerCapture(H.pointerId),f||A(H),C=!0,E|=4):T()},!0),n.addEventListener("pointermove",H=>{b()&&!(H.buttons&6)&&!R&&A(H)},!0),addEventListener("pointerup",H=>{H.button===2&&(f=!1),H.button===0&&_&&(Math.hypot(H.clientX-_[0],H.clientY-_[1])<5&&(E|=64),_=null)});for(let H of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(H,()=>C=!1);function z(H){let $=Math.tan(r.fov*Math.PI/360),pe=E|(f?8192:0)|h.take()|(c?256:0)|(H===1?128:0)|(C||R?4:0);return E=0,[pe,(S*2-1)*r.aspect*$,(y*2-1)*$]}let V=new O,q=new O,Z=new O,ce=new O,J=Array.from({length:6},()=>{let H=new os(new Qe().setFromPoints([q,Z]),new ss({color:16764800,transparent:!0,opacity:.6,depthWrite:!1}));return H.frustumCulled=!1,H.visible=!1,e.add(H),H});function Y(H,$,pe,ee){let oe=J[H],k=oe.geometry.attributes.position;oe.visible=!0,oe.material.opacity=ee,k.setXYZ(0,$.x,$.y,$.z),k.setXYZ(1,pe.x,pe.y,pe.z),k.needsUpdate=!0}function le(H){for(let ee of J)ee.visible=!1;t.group.visible=t.group.visible&&a[10]<0,l.clear(s[14]*5);let $=[];for(let ee=0;ee<73;ee++){let oe=24+ee*8;if(d[ee]&&(d[ee].group.visible=!1),!a[oe+3]||s[79]||a[10]>=0&&a[10]!==ee)continue;let k=Math.hypot(a[oe]-r.position.x,-a[oe+1]-r.position.y);k<(c?2980:[3100,4500,6600,8200][H])&&$.push([ee,k])}$.sort((ee,oe)=>ee[1]-oe[1]);let pe=0;for(let[ee,oe]of $){let k=24+ee*8,Ye=a[k],Pe=-a[k+1],ge=ee>=68,ve=608+ee*4,De=ge?0:a[ve+3],_e=ge?2:ee<14?11+[0,1,2,3,4,2,4,1,2,3,4,0,1,0][ee]:[0,3,1,4,2,5][(ee*5+Math.floor(ee/9))%6];if(!ge&&ee!==a[10]&&ee!==a[8]){if(c&&pe>=6&&oe>700)continue;if(!c&&!De&&!a[k+4]&&oe>2150){l.add(ee,_e,Ye,Pe,-a[k+2]);continue}}if(pe++,!d[ee]){let ie=d[ee]=li(i,e,_e,12+ee,ge);if(ge)ie.sidearm=ly(ie.group);else{ie.group.scale.multiplyScalar(.94+ee%7*.018),ie.group.scale.y*=.91+ee*3%8*.025;let de=ie.group.getObjectByName("Jacket");de&&de.material.color.setHex(Zh[ee%8]),ie.phone=new wt,ie.group.add(ie.phone),It(ie.phone,hi,0,0,0,1.2,7.5,14),It(ie.phone,ec,-.7,0,0,.2,6.8,13),ie.phone.visible=!1}}let B=d[ee],P=B.group;P.visible=!0,ge||(B.phone.visible=(De===3||De===4)&&!a[k+4],B.phone.position.set(De===3?7:37,De===3?12:0,De===3?152:144),B.phone.rotation.z=De===3?1.57:0);let Q=a[k+4]?Math.min(1,((ge?9:32)-a[k+4])/.42):0;P.position.set(Ye,Pe,1+Q*10),P.rotation.set(Q*.24,-Q*1.575+(a[k+6]<0?-.19*Math.sin(-a[k+6]*3.65):0),-a[k+2],"ZYX"),De===2&&(P.rotation.y+=.33);let ae=ee===a[10]||ee===a[9],re=!ge&&!Q&&!De&&(ae||Math.hypot(Ye-s[12],Pe+s[13])<560)?ce.set(s[12],-s[13],s[11]+150):null;B.idle(ae?performance.now()/1e3:s[14],P.position.distanceTo(r.position),ae?h.mouth():0,re,ae),ge&&(B.sidearm(!Q,0,a[k+5]*.6,a[k+5]),!Q&&a[k+5]>.045&&(q.set(63,11,140).applyQuaternion(P.quaternion).add(P.position),Z.set(s[12],-s[13],s[11]+109),Y(ee-68+1,q,Z,.42*a[k+5]/.14)))}if(l.flush(),a[0]&&a[11]>.018){let ee=a[18]+s[8],oe=a[0]===1?62:80;q.set(s[12]+oe*Math.cos(ee)-11*Math.sin(ee),-s[13]-oe*Math.sin(ee)-11*Math.cos(ee),s[11]+140+oe*Math.sin(a[19])),Z.set(a[15],-a[16],a[17]),Y(0,q,Z,.58*a[11]/.095)}g.visible=a[0]===5,g.position.set(25+32*Math.sin(a[21]*6),17,85+30*Math.sin(a[21]*6)),g.rotation.y=-.3-1.4*Math.sin(a[21]*6),m.visible=!!x[17]&&!!a[12]&&!!a[11],m.position.set(a[15],-a[16],a[17]),p.forEach((ee,oe)=>ee(a[0]===oe+1,a[18],a[19]+a[11]-a[2]*.37,a[11],a[886]))}function G(H){Gt("soundSwitch").getAttribute("aria-pressed")==="true"||document.hidden||window.dispatchEvent(new CustomEvent("streetSound",{detail:H}))}function j(){let H=a[0],$=a[3],pe=a[4];if(H||(f=C=R=!1),h.show(s),u.classList.toggle("armed",!!H),a[6]){let k=Gt("detained");k.querySelector("strong").textContent=pe?"Detained":"Emergency ward",k.querySelector("small").textContent=pe?"NEERAM POLICE":"OLD HOSPITAL",k.querySelector("span").textContent=pe?"Fine \u20B9 "+Math.min(350,x[0])+" \xB7 Returning to Radio Works":"Treatment \xB7 Mission progress retained"}u.classList.toggle("caught",!!a[6]),u.classList.toggle("pursuit",!!$),n.style.cursor=H?"none":"",Gt("reticle").hidden=!H||H===5;let ee=a[893],oe=f&&ee>=0&&H>0&&H<5;if(oe){let k=24+ee*8;V.set(a[k],-a[k+1],108).project(r)}if(Gt("reticle").classList.toggle("following",oe),Gt("reticle").style.left=(oe?(V.x+1)/2:S)*100+"%",Gt("reticle").style.top=(oe?(1-V.y)/2:y)*100+"%",Gt("reticle").classList.toggle("strike",!!a[12]),Gt("injury").style.opacity=a[5]*1.75,Gt("incident").hidden=!!s[79]||!!s[25],Gt("dispatch").hidden=!$,$){let k=Array.from({length:5},(Ye,Pe)=>24+(68+Pe)*8).filter(Ye=>a[Ye+3]&&!a[Ye+4]).length;Gt("policeState").textContent=a[892]?"Move to avoid arrest":a[7]?"Searching  \xB7  "+Math.ceil(5.5-a[20])+" s":k?"In pursuit  /  "+k+" on foot":"Police alerted",v.setAttribute("aria-label",$+" of 5 wanted stars"),Array.from(v.children).forEach((Ye,Pe)=>Ye.classList.toggle("lit",Pe<$))}Gt("health").value=pe,Gt("strength").textContent=pe,Gt("arsenal").hidden=!1,Gt("ammo").textContent=Lo[H],Gt("rounds").textContent=H?H===5?"Melee":a[2]?"Loading\u2026":a[1]+" / "+a[888]:"Unarmed",a[22]>w&&G("swing"),a[23]>D&&G("hit"),s[99]>I&&G("bump"),I=s[99],w=a[22],D=a[23],a[13]>M&&G(H===2?"rapid":"shot"),a[14]>L&&G("patrol"),!U&&$&&G("alarm"),M=a[13],L=a[14],U=$}return{people:le,draw:j,args:z,s:a,stop:N}}var Ri=Math.PI;function Tp(i){let e=Ne(9203801,.93,.54,yn("iron",.65)),t=Ne(5724502,.39,.74),n=Ne(2435112,.58,.18),r=Ne(11699274,.38,.69),s=Ne(1394499,.58,.32),o=Ne(12692618,.81),a=Ne(2371895,.14,.46,{clearcoat:.74}),l=Ne(16179645,.92,0,yn("weave",.28)),c=Ne(8464668,.9,.01,yn("weave",.24)),h=Ne(3155232,.82,.06),u=Ne(6309170,.76,.02),d=Ne(9910310,.71,.07),p=Ne(16772540,.36,0,{emissive:16762493,emissiveIntensity:2.2}),g=Ne(15391418,.9,0,yn("lime",.63)),x=Ne(9578519,.79,0,yn("lime",.56)),m=jt();for(let I=0;I<9;I++){let T=470-I*26,N=I*380;m.pipe(I%2?x:g,[0,0,N],[0,0,N+380],T,64,T-26),m.pipe(I%2?d:o,[0,0,N],[0,0,N+10],T+4,64);for(let A=0;A<4;A++){let z=A*Ri*.5+(I%2?Ri/4:0),V=Math.cos(z),q=Math.sin(z);m.box(n,[(T-11)*V,(T-11)*q,N+199],[13,75,135],4,[0,0,z]);for(let Z of[-1,1])m.box(o,[(T-5)*V,(T-5)*q,N+199+Z*65],[27,93,10],1,[0,0,z])}}m.pipe(n,[0,0,3330],[0,0,3438],245,64,397),m.pipe(t,[0,0,3438],[0,0,3475],426,64),m.pipe(a,[0,0,3475],[0,0,3850],230,32),m.pipe(p,[0,0,3570],[0,0,3760],232,32);for(let I=0;I<32;I++){let T=Math.cos(I*Ri/16),N=Math.sin(I*Ri/16);m.pipe(t,[408*T,408*N,3470],[408*T,408*N,3590],5,7),I%2===0&&(m.pipe(n,[237*T,237*N,3471],[237*T,237*N,3860],9,8),m.pipe(n,[257*T,257*N,3270],[403*T,403*N,3438],10,7))}for(let I of[3520,3590])m.add(t,new Pt(408,5,5,64),0,0,I);for(let I of[3540,3610,3690,3810])m.add(t,new Pt(235,5,6,48),0,0,I);m.pipe(t,[0,0,3850],[0,0,3886],341,42),m.add(e,new Yt(1,44,20).scale(331,331,193),0,0,3880),m.pipe(t,[0,0,4020],[0,0,4350],16,12,6),m.add(r,new Yt(37,18,10),0,0,4100);let f=m.group();f.position.set(15900,45300,0),i.add(f);function _(I,T,N,A,z,V){let q=2*T/z;for(let Z=0;Z<z;Z++){let ce=new hn(q,1,8,10),J=ce.attributes.position;for(let Y=0;Y<J.count;Y++){let le=J.getX(Y)/q,G=.5-J.getY(Y),j=Math.min(1,G/.8),H=1-le*le*4;J.setXYZ(Y,J.getX(Y),j*A+Math.sin(4*le)*j*1.6,N-j*32-Math.sin(j*Ri)*5-H*3-Math.max(0,G-.8)*(85+H*45))}ce.computeVertexNormals(),I.add(Z%2?l:V,ce,-T+q*(Z+.5),0,0)}}l.side=c.side=it;function b(I,T,N,A,z){let V=jt(),{pipe:q,box:Z,cable:ce,add:J}=V,Y=T>490,le=N===11?123:0,G=Math.min(I*1.85,N===11?860:932)*.5;for(let j of[-1,1]){Z(n,[le,62,288+j*43],[G*2+12,13,6],1.6),q(r,[le-G,69,288+j*41],[le+G,69,288+j*41],1.2,6),Z(e,[le+j*(G+3),63,288],[6,13,91],1.5);for(let H=0;H<4;H++)Z(t,[j*(I-19),31,61+H*148],[15,14,4]);ce(e,[[j*(I-19),31,7],[j*(I-19),31,T-88],[j*(I-19),60,T-45],[j*(I-19),60,T-17]],5,11,9)}q(e,[-I-42,61,T-23],[I+42,61,T-23],9,10);for(let j=0;j<(Y?2:1);j++)for(let H=-1;H<=1;H++){let $=H*I*.59,pe=335*j;if(j===0&&H===0)continue;let ee=j?58:I*.235;for(let oe of[-1,1])if(Z(t,[$+oe*ee*.53,26,pe+151],[4,7,139],.6),Z(u,[$,30,pe+151+oe*33],[ee*2,6,4],.6),z)for(let k=0;k<12;k++)Z(s,[$+oe*(ee+35),34,pe+91+k*11],[41,6,6],0,[.34,0,0])}if(Y){for(let j=-1;j<=1;j++)Z(u,[j*I*.84,108,479],[10,11,290],1);q(e,[-I,107,400],[I,107,400],2,6)}if(z){let j=N===11||A%2===0?s:c;j.side=it,_(V,I,264,194,20,j),q(e,[-I,192,231],[I,192,231],3.8);for(let $ of[-1,1]){q(t,[$*(I-8),12,326],[$*(I-8),191,231],1.25),Z(n,[$*I*.82,48,179],[22,24,42],2);for(let pe=0;pe<4;pe++)Z(r,[$*I*.82,61,165+pe*8],[15,3,2])}let H=(A%2?-1:1)*I*.34;Z(o,[H,45,T-121],[93,42,57],4),q(n,[H-12,66,T-121],[H-12,69,T-121],23,22);for(let $=-4;$<5;$++)Z(t,[H-12,70,T-121+$*5],[2*Math.sqrt(530-25*$*$),2,1.7]);ce(n,[[H+44,40,T-111],[H+84,40,T-137],[H+108,40,T-121],[H+113,21,T-153]],2,12);for(let $=0;$<3;$++)ce(n,[[-I-80,114,T-52+$*9],[-I*.58,150,T-90-$*6],[I*.4,138,T-97-$*7],[I+45,92,T-65+$*12]],1.1,17,4);for(let $=0;$<3;$++){let pe=-I*.69+$*37,ee=77;q(t,[pe,ee,7],[pe,ee,55],15,14),q(t,[pe,ee,55],[pe,ee,64],15,14,9),q(n,[pe,ee,64],[pe,ee,67],10,16),J(r,new Pt(15,1,5,16),pe,ee,12)}for(let $=0;$<4;$++)J(n,new Pt(22,1.56,6,20).rotateX(Ri/2),I*.69,46+$*3,136)}return V.group()}function v(){let I=jt();for(let N of[-1,1]){I.pipe(t,[-141,N*70,214],[141,N*70,214],2,6);for(let A=0;A<12;A++)I.box(u,[-111+20*A,N*56,73],[18,4,40],1);for(let A of[-1,1])I.pipe(t,[A*127,N*64,104],[A*127,N*64,217],2.2),I.add(h,new Pt(27,3,8,32).rotateX(Ri/2),A*104,N*53,29)}for(let N=-2;N<=2;N++)I.pipe(n,[N*47,62,214],[N*47,62,184],.65,5),I.pipe(r,[N*47,62,184],[N*47,62,176],4,8,8),I.add(p,new Yt(4.2,10,8),N*47,62,174);I.cable(t,[[-90,0,163],[-110,0,159],[-110,0,135],[-90,0,130]],2,14);let T=I.group();for(let N of[0,Ri]){let A=jt();_(A,149,247,95,12,c);let z=A.group();z.rotation.z=N,T.add(z)}return T}let E=jt(),C=14928,R=()=>(C=Math.imul(C,1664525)+1013904223>>>0)/4294967296;for(let I=-37;I<=67;I++){let T=126*I;if(E.box(I%3===1?e:t,[T,40969,5.6],[124,36,4.5],1),E.box(n,[T,41999,36],[2,2,85]),E.box(I%3===1?u:e,[T,42046,86],[124,109,7],2),I%12===0){E.box(n,[T,40927,.35],[76,41,1.8]);for(let N=0;N<14;N++)E.box(t,[T-34+N*5.2,40927,1.6],[2.4,40,2])}for(let N of[-1,1])for(let A=0;A<3;A++){let z=T+R()*126,V=40500+N*(404+R()*37);Math.abs(z+4800)<480||Math.abs(z-6500)<480||E.add(R()<.4?h:u,new Yt(1,5,3).scale(4+R()*6,2.2,.56).rotateZ(R()*6),z,V,.26)}}let S=jt();S.box(u,[0,0,86],[186,65,13],1),S.box(n,[0,0,21],[179,65,5],1);for(let I of[-44,44]){S.box(e,[I,34,78],[85,4,13],.7),S.box(r,[I,38,77],[12,5,2],.7);for(let T of[12,71,86])S.pipe(t,[I*2,36,T],[I*2,37,T],2,6)}for(let I=0;I<3;I++)S.box(h,[0,0,25+9*I],[80-I*3,60,8],1),S.box(o,[0,31,25+9*I],[72-I*3,1.3,6]);S.box(h,[0,27.5,121],[72,4,42],1.8),S.box(a,[0,30,132],[67,2,13],.8);for(let I=0;I<36;I++)S.box(I===13?p:o,[-31+I*1.76,31.1,132],[.48,.3,I%5===0?7:4]);for(let I=0;I<15;I++)S.box(u,[-30+I*2.2,31,113],[1.4,2,19]);for(let I of[12,26])S.pipe(r,[I,29,113],[I,34,113],6.5,24),S.pipe(n,[I,34,113],[I,36,113],5,18);S.cable(h,[[-24,8,143],[-21,8,151],[20,8,151],[24,8,143]],1.6),S.cable(n,[[36,2,111],[61,-36,102],[98,-22,98],[107,-24,33],[92,-23,19]],.95);for(let I=0;I<4;I++)S.add(n,new Pt(15,1.25,6,18),-61,6,100+I*2);let y=S.group();y.position.set(650,39955,0);let M=E.group();i.add(M,y);let L=jt();for(let I=-2;I<=4;I++){let T=2300*I+570,N=890+(I+21)%4*133,A=(I+20)*.69;if(Math.abs(T+4800)<650||Math.abs(T-6500)<650)continue;let z=Math.cos(A)*N*.083,V=-Math.sin(A)*N*.083;for(let q=0;q<N/19;q++){let Z=q*19/N;L.pipe(q%4===2?u:h,[T+z*Z,41670+V*Z,Z*N],[T+z*Z,41670+V*Z,Z*N+2+R()*4],21+R()*1.9,9,20)}for(let q=0;q<16;q++){let Z=R()*6.28;L.add(q%3===1?h:s,new Yt(1,7,5).scale(11,12,17),T+z+Math.cos(Z)*22,41670+V+Math.sin(Z)*23,N-12-R()*54)}}let U=L.group();i.add(U);let w=new Map;function D(I,T,N){let A=!!T[79];f.visible=!A,y.visible=!A&&Math.hypot(T[12]-650,T[13]+39955)<4600,U.visible=M.visible=!A&&Math.abs(T[13]+40500)<6800&&Math.abs(T[12])<14200;let z=new Set;if(!A)for(let[V,q,Z,ce,J,Y,le]of I){if(![3,11,12,22].includes(V))continue;let G=Math.hypot(q-T[12],Z-T[13]);if(G>[3400,5300,7e3,9e3][N])continue;let j=G<Math.min(5390,[2480,3600,4530,5300][N]),H=q+"/"+Z+"/"+j;if(z.add(H),w.has(H))continue;let $=V===22?v():b(ce,Y,V,le,j),pe=le>=8||V===12;$.position.set(q,-Z+(V===22?0:pe?-J:J),0),$.rotation.z=pe?Ri:0,w.set(H,$),i.add($)}for(let[V,q]of w)z.has(V)||(i.remove(q),q.traverse(Z=>Z.geometry?.dispose()),w.delete(V))}return D}function Ap(){let i=l=>document.getElementById(l),e=Array.from({length:31},(l,c)=>{let h=c*8-120,u=c%5===0;return'<g transform="rotate('+h+')"><path stroke="'+(c>=25?"#fe936a":"#fff3cf")+'" stroke-width="'+(u?1.7:.8)+'" d="M0 -54v'+(u?10:5)+'"/>'+(u?'<text transform="translate(0 -36) rotate('+-h+')" y="3.4">'+c*2+"</text>":"")+"</g>"}).join("");i("dash").insertAdjacentHTML("afterbegin",'<svg viewBox="-60 -60 120 120" aria-hidden="true" font-family="Arial" font-size="10" text-anchor="middle" fill="#fff3cf">'+e+'<path id="pointer" d="M-1.7 10 -.6 -49 .6 -49 1.7 10Z" fill="#ff7142"/><circle r="5" stroke="#b39f76" fill="#27241c" stroke-width="2"/></svg>');let t={openPhoto:["Photo mode  \xB7  O",'<path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="4"/>'],weather:["Weather  \xB7  P",'<path d="M5 15a4.8 4.8 0 0 1 .7-9.5A6.2 6.2 0 0 1 17.5 8a3.6 3.6 0 0 1 .7 7H5zM8 18l-1 2m5-2-1 3m5-3-1 2"/>'],boardKey:["Missions  \xB7  B",'<path d="M5 21V4m0 1c5-5 8 4 15-1v10c-6 5-10-4-15 1"/>'],journal:["Field notes  \xB7  J",'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M3 7h4m-4 5h4m-4 5h4m5-9h5"/>'],saveButton:["Save & load  \xB7  K",'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2.1"/><circle cx="16" cy="11" r="2.1"/><path d="M8 13h8m-11 6 2-3h10l2 3"/>'],soundSwitch:["Mute sound",'<path d="M3 9h4l5-5v16l-5-5H3z"/><path class="waves" d="M16 8q4 4 0 8m3-11q7 7 0 14"/><path class="muted" d="m16 9 6 6m0-6-6 6"/>'],hints:["Controls  \xB7  ?",'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .45-1 2M12 17v-.2"/>']};for(let[l,[c,h]]of Object.entries(t)){let u=i(l);u.setAttribute("aria-label",c),u.innerHTML='<svg viewBox="0 0 24 24" fill="none" width="21" height="21" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+h+"</svg>"}let n=i("hints"),r=i("hud"),s=!0,o=l=>{r.classList.toggle("quiet",!l),n.setAttribute("aria-pressed",String(l))};function a(){n.dataset.manual="yes",s=!1,o(r.classList.contains("quiet"))}n.onclick=a,addEventListener("keydown",l=>{if(!(l.repeat||l.ctrlKey||l.altKey||l.metaKey||r.hidden||r.inert||r.classList.contains("busy"))){if(l.code==="Slash"){a();return}s&&["KeyW","KeyS","KeyD","KeyA","KeyE"].includes(l.code)&&(s=!1,setTimeout(()=>{n.dataset.manual!=="yes"&&o(!1)},4300))}})}function Ep(i,e,t,n,r,s){let o=U=>document.getElementById(U),a=o("photo"),l=o("hud"),c=new O,h=new O,u=!1,d=!0,p=0,g=0,x=0,m=!1,f=!1,_,b=()=>a.classList.toggle("clean"),v=["height","length","iris","ev"].map(U=>o("cam-"+U));function E(){for(let U of v)U.nextElementSibling.textContent=U.value+U.dataset.unit;d=!0}function C(){p=_.yaw,g=_.pitch,x=_.distance;for(let U of v)U.value=U.defaultValue;o("cam-height").value=_.aim,E()}for(let U of v)U.oninput=E;function R(){!u&&!n()||(u?(r(),i.fov=57,i.updateProjectionMatrix()):(_=r(),C(),a.classList.remove("clean")),u=!u,m=f=!1,a.hidden=!u,document.body.classList.toggle("shooting",u),l.inert=u,o("openPhoto").blur())}function S(){f=d=!0}function y(){f=!1,e.toBlob(U=>{if(!U){o("photoStatus").textContent="Capture failed";return}let w=URL.createObjectURL(U),D=document.createElement("a");D.href=w,D.download="Neeram-"+new Date().toISOString().replaceAll(":","-")+".png",D.click(),setTimeout(()=>URL.revokeObjectURL(w),1e4),o("photoStatus").textContent="PNG ready",setTimeout(()=>o("photoStatus").textContent="",1600)},"image/png")}function M(){s(),d=!0}o("openPhoto").onclick=o("leavePhoto").onclick=R,o("resetPhoto").onclick=C,o("takePhoto").onclick=S,o("skyPhoto").onclick=M,o("grid").onclick=()=>{a.classList.toggle("thirds"),o("grid").setAttribute("aria-pressed",String(a.classList.contains("thirds")))},addEventListener("keydown",U=>{U.ctrlKey||U.metaKey||U.altKey||!u&&U.code!=="KeyO"||(U.stopImmediatePropagation(),!["Tab","ArrowRight","ArrowLeft","ArrowDown","ArrowUp"].includes(U.code)&&(U.code==="Enter"&&U.target.tagName==="BUTTON"||(U.preventDefault(),!U.repeat&&((U.code==="KeyO"||U.code==="Escape")&&R(),U.code==="KeyH"&&b(),U.code==="KeyP"&&M(),U.code==="KeyR"&&C(),(U.code==="Space"||U.code==="Enter")&&S()))))},!0),e.addEventListener("pointerdown",U=>{u&&(m=!0,e.setPointerCapture(U.pointerId),U.stopImmediatePropagation())},!0),e.addEventListener("pointermove",U=>{u&&(U.stopImmediatePropagation(),m&&(p+=U.movementX*.006,g=mt.clamp(g+U.movementY*.005,-.53,1.36),d=!0))},!0);for(let U of["pointerup","pointercancel","lostpointercapture"])e.addEventListener(U,()=>m=!1);e.addEventListener("wheel",U=>{u&&(U.stopImmediatePropagation(),U.preventDefault(),x=mt.clamp(x*Math.exp(.001*U.deltaY),50,1040),d=!0)},{capture:!0,passive:!1}),addEventListener("resize",()=>d=!0);function L(U,w){if(!d)return;d=!1,c.set(U[12],-U[13],U[11]+Number(v[0].value)),h.set(-Math.cos(p)*Math.cos(g),Math.sin(p)*Math.cos(g),Math.sin(g));let D=t(+v[0].value,h.x,-h.y,h.z,x);i.position.copy(c).addScaledVector(h,D),i.lookAt(c),i.fov=2*180/Math.PI*Math.atan(12/+v[1].value),i.updateProjectionMatrix(),i.updateMatrixWorld(),w(D,+v[2].value,Math.pow(2,+v[3].value)),f&&y()}return{active:()=>u,show:L}}var Cp={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ii=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cy=new _r(-1,1,1,-1,0,1),jh=class extends Qe{constructor(){super(),this.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ke([0,2,0,0,2,0],2))}},hy=new jh,_s=class{constructor(e){this._mesh=new je(hy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ms=class extends Ii{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof lt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ji.clone(e.uniforms),this.material=new lt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new _s(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Fo=class extends Ii{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},tc=class extends Ii{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var nc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Te);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ht}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ms(Cp),this.copyPass.material.blending=Jn,this.clock=new go}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Fo!==void 0&&(o instanceof Fo?n=!0:o instanceof tc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Bo={name:"SMAAEdgesShader",defines:{SMAA_THRESHOLD:"0.1"},uniforms:{tDiffuse:{value:null},resolution:{value:new Te(1/1024,1/512)}},vertexShader:`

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

		}`},Oo={name:"SMAAWeightsShader",defines:{SMAA_MAX_SEARCH_STEPS:"8",SMAA_AREATEX_MAX_DISTANCE:"16",SMAA_AREATEX_PIXEL_SIZE:"( 1.0 / vec2( 160.0, 560.0 ) )",SMAA_AREATEX_SUBTEX_SIZE:"( 1.0 / 7.0 )"},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new Te(1/1024,1/512)}},vertexShader:`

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

		}`},ic={name:"SMAABlendShader",uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new Te(1/1024,1/512)}},vertexShader:`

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

		}`};var rc=class extends Ii{constructor(e,t){super(),this.edgesRT=new Bt(e,t,{depthBuffer:!1,type:Ht}),this.edgesRT.texture.name="SMAAPass.edges",this.weightsRT=new Bt(e,t,{depthBuffer:!1,type:Ht}),this.weightsRT.texture.name="SMAAPass.weights";let n=this,r=new Image;r.src=this.getAreaTexture(),r.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new bt,this.areaTexture.name="SMAAPass.area",this.areaTexture.image=r,this.areaTexture.minFilter=yt,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let s=new Image;s.src=this.getSearchTexture(),s.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new bt,this.searchTexture.name="SMAAPass.search",this.searchTexture.image=s,this.searchTexture.magFilter=qt,this.searchTexture.minFilter=qt,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=ji.clone(Bo.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new lt({defines:Object.assign({},Bo.defines),uniforms:this.uniformsEdges,vertexShader:Bo.vertexShader,fragmentShader:Bo.fragmentShader}),this.uniformsWeights=ji.clone(Oo.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new lt({defines:Object.assign({},Oo.defines),uniforms:this.uniformsWeights,vertexShader:Oo.vertexShader,fragmentShader:Oo.fragmentShader}),this.uniformsBlend=ji.clone(ic.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new lt({uniforms:this.uniformsBlend,vertexShader:ic.vertexShader,fragmentShader:ic.fragmentShader}),this.fsQuad=new _s(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return"data:image/png;base64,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"}getSearchTexture(){return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII="}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}};function uy(){let e=new Uint8Array(55296),t=0;for(let r=0;r<24;r++)for(let s=0;s<24;s++)for(let o=0;o<24;o++){let a=new Ie(o/23,s/23,r/23),l=a.r*.24+a.g*.66+a.b*.1;a.lerp(new Ie(l,l,l),.106);let c=.005*(1-l),h=[a.r*(.955+.085*l)+c*.43,a.g+c,a.b*(1.044-.102*l)+c*1.46];for(let u of h)e[t++]=Math.round(255*mt.clamp(u,0,1));e[t++]=255}let n=new $r(e,24,24,24);return n.magFilter=n.minFilter=yt,n.needsUpdate=!0,n}function Rp(i,e,t,n){let s=i.extensions.has("EXT_color_buffer_float")?Ht:Fn,o=new Bt(1,1,{type:s,depthTexture:new gr(1,1,si)}),a=new Bt(1,1,{type:s}),l=new Ut,c=new O,h=new O,u=new Te,d={stock:{value:uy()},wet:n.uniforms.rain,clockTime:n.uniforms.time,camWorld:{value:t.matrixWorld},clip:{value:new Re},invProj:{value:t.projectionMatrixInverse},origin:{value:t.position},toneMappingExposure:{value:1},film:{value:o.texture},zbuf:{value:o.depthTexture},tap:{value:new Te},custom:{value:new O(0,0,1)},sun:{value:h},focus:{value:0},quality:{value:1}},p=new lt({uniforms:d,toneMapped:!1,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
   }`}),g=new nc(i,new Bt(1,1,{depthBuffer:!1}));g.setPixelRatio(1);let x=new Ms(p),m=new rc(1,1);g.addPass(x),g.addPass(m),i.info.autoReset=!1;let f="",_=(b,v,E,C=0,R=0,S=1)=>{d.custom.value.set(C,R,S),i.info.reset(),i.getDrawingBufferSize(u),o.setSize(u.x,u.y),d.tap.value.set(1/u.x,1/u.y),d.focus.value=+v,d.quality.value=b;let y=n.uniforms;if(h.set(1,.406,.083).multiplyScalar(8e4).add(t.position).project(t),h.set(h.x*.5+.5,h.y*.5+.5,h.z<1&&!E&&!v?(1-y.night.value)*(1-y.rain.value):0),y.mirrorTex.value=null,y.mirrorOn.value=0,b>0&&!v&&!E&&t.position.z<850){let U=[0,.28,.385,.5][b];a.setSize(Math.floor(u.x*U),Math.floor(u.y*U)),l.copy(t),l.position.z*=-1,t.getWorldDirection(c),c.z*=-1,l.up.set(0,0,-1),l.lookAt(c.add(l.position)),l.updateMatrixWorld(),y.reflectionVP.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),i.setRenderTarget(a),i.render(e,l),y.mirrorTex.value=a.texture,y.mirrorOn.value=1,i.shadowMap.autoUpdate=!1}i.setRenderTarget(o),i.render(e,t),i.shadowMap.autoUpdate=!0,i.setRenderTarget(null),d.clip.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),m.enabled=b>0&&m.areaTexture.image.complete&&m.searchTexture.image.complete;let L=u.x+"x"+u.y;L!==f&&(f=L,g.setSize(u.x,u.y)),g.render(0)};return _.ready=Promise.all([m.areaTexture.image.decode(),m.searchTexture.image.decode()]),_}var{sin:bs,cos:sc,PI:Ip}=Math;function dy(i){let e=[],t=[],n=new Ie;function r(c,h){e.push(...c),t.push(h.r,h.g,h.b)}function s(c,h,u,d){r(c,d),r(h,d),r(u,d)}let o=48333;function a(){return o=1664525*o+1013904223>>>0,o/4294967296}for(let c=0;c<(i?21:14);c++){let h=2.39996*c,u=c/(i?20:13),d=160-456*u,p=257+115*bs(Ip*u)+a()*55,g=(f,_=0,b=0)=>{let v=p*f,E=d*f+(520-160*u)*f*(1-f);return[v*sc(h)-_*bs(h),v*bs(h)+_*sc(h),E+b]},x=i?26:6,m=new Ie(c%4===0?5141547:c%4===1?1857334:c%4===2?4355131:3366947);u>.93&&m.setHex(8152108);for(let f=0;f<x;f++){let _=f/x,b=(f+1)/x,v=4*(1-_)+1;i&&(n.setHex(8292669),s(g(_,-v),g(_,v),g(b,v),n),s(g(_,-v),g(b,v),g(b,-v),n));for(let E of[-1,1]){let C=R=>E*(6+58*Math.pow(Math.max(0,bs(Ip*R)),.6));if(n.copy(m).multiplyScalar(.53+a()*.72),!i)s(g(_),g(b),g(b,C(b),-39),n),s(g(_),g(b,C(b),-39),g(_,C(_),-39),n);else{let R=C(_)*(.7+.33*a()),S=g(_+.13,R,-48-27*u-a()*27),y=g(_+.065,R*.72,-17),M=g(b+.042,R*.68,-19);s(g(_),g(b+.008),y,n),s(g(b+.008),M,y,n),s(y,M,S,n)}}}}let l=new Qe;return l.setAttribute("position",new ke(e,3)),l.setAttribute("color",new ke(t,3)),l.computeVertexNormals(),l}function Pp(i,e){let t=new vn({roughness:.86,side:it,vertexColors:!0});t.onBeforeCompile=_=>{Object.assign(_.uniforms,e),_.vertexShader=`uniform float time,rain;
`+_.vertexShader.replace("#include <begin_vertex>",`
     #include <begin_vertex>
     float wind=time*1.74+instanceMatrix[3].x*.002+dot(position.xy,vec2(.009,.007));
     float amp=smoothstep(44.,398.,length(position.xy));
     transformed+=vec3(17.,9.,12.)*amp*(.64+rain*1.28)*(sin(wind)+.34*sin(2.62*wind));
   `)};let n=[!1,!0].map(_=>{let b=new gn(dy(_),t,_?82:360);return b.frustumCulled=!1,b.count=0,b.castShadow=_,i.add(b),b}),r=new Re;function s(_,b,v){for(let E of n)E.count=0;for(let[E,C,R,S,y,M,L]of _){if(E!==2)continue;let U=Math.hypot(C-b[3],R-b[4]);if(U>13900)continue;let w=U<[2400,4150,5700,7900][v],D=n[+w];D.count>=D.instanceMatrix.count||(r.makeRotationZ(L*.57),r.scale(new O().setScalar(.9+M*14e-5)),r.setPosition(C+sc(L*.69)*M*.083,-R-bs(L*.69)*M*.083,M-14),D.setMatrixAt(D.count++,r))}for(let E of n)E.instanceMatrix.needsUpdate=!0}let o=new Qe,a=[],l=6142;function c(){return l=1664525*l+1013904223>>>0,l/4294967296}for(let _=0;_<8500;_++){let b=c(),v=c(),E=c();a.push(b,v,E,b,v,E+2)}o.setAttribute("position",new ke(a,3));let h=new $s(o,new lt({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`uniform float time;varying float alpha; varying float glint;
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
    }`,fragmentShader:"varying float alpha;varying float glint;void main(){gl_FragColor=vec4(mix(vec3(.46,.63,.76),vec3(1.45,1.11,.77),glint),alpha*(.66+glint*.63));}"}));h.frustumCulled=!1,h.renderOrder=3,i.add(h);let u=new Qe,d=[];for(let _=0;_<1200;_++)d.push(c(),c(),c());u.setAttribute("position",new ke(d,3));let p=new eo(u,new lt({uniforms:e,transparent:!0,depthWrite:!1,blending:Ki,vertexShader:`uniform float time; varying float alpha;
    void main(){
      float t=fract(position.z*43.+time*2.8);
      vec2 tile=mod(position.xy*1440.-cameraPosition.xy+720.,1440.)-720.;
      vec3 w=vec3(tile+cameraPosition.xy+t*vec2(cos(position.z*33.),sin(position.z*33.))*7.,1.+28.*t*(1.-t));
      vec4 vp=viewMatrix*vec4(w,1.);
      alpha=(1.-t)*.49*(1.-smoothstep(420.,730.,length(tile)))*step(0.,cameraPosition.z);
      if(w.y>39800.&&w.y<40052.)alpha=0.;
      gl_Position=projectionMatrix*vp;gl_PointSize=clamp(684./max(1.,-vp.z),1.,6.);
    }`,fragmentShader:"varying float alpha;void main(){gl_FragColor=vec4(.61,.71,.77,alpha*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));}"}));p.frustumCulled=!1,i.add(p);let g=new cn(2090,65,27200,26,1,!0).translate(0,13600,0),x=new je(g,new lt({uniforms:e,side:Ot,transparent:!0,depthWrite:!1,blending:Ki,vertexShader:`varying float x;varying float edge;void main(){
      vec4 view=modelViewMatrix*vec4(position,1.);
      x=uv.y;edge=abs(dot(normalize(view.xyz),normalize(normalMatrix*normal)));
      gl_Position=projectionMatrix*view;
    }`,fragmentShader:`uniform float night,rain;varying float x;varying float edge;
      void main(){
       float power=(.21+night+rain*.43)*pow(1.-x,2.4)*smoothstep(.0,.72,edge);
       gl_FragColor=vec4(1.,.82,.48,power*.34);
      }`}));x.position.set(15900,45300,3660),i.add(x);let m=new po(16767893,0,2310,.37,.62,2);i.add(m,m.target);function f(_,b,v){n.forEach(U=>U.visible=!v),x.visible=!v,h.visible=!v&&e.rain.value>.1,p.visible=h.visible&&b>0,o.setDrawRange(0,[4800,11300,15400,17e3][b]);let E=2.27+e.time.value*.419;x.rotation.order="ZXY",x.rotation.z=E,x.rotation.x=-.093;let C=_[97]>=0,R=C?_[12]:_[19],S=C?_[13]:_[20],y=C?_[8]:_[93],M=sc(y),L=-bs(y);m.position.set(R+(C?217:72)*M,-S+(C?217:72)*L,C?69:96),m.target.position.set(R+940*M,-S+940*L,-46),m.intensity=_[10]&&!v?C?254e4:145e4:0}return{plant:s,update:f}}function Lp(i){let e=new Qe,t=new at(new Float32Array(9*10*9),3);t.setUsage(To),e.setAttribute("position",t);let n=new je(e,new An({color:3680563,side:it}));return n.frustumCulled=!1,i.add(n),(r,s)=>{if(!(n.visible=s))return;let o=0;for(let a=0;a<9;a++){let g=function(x,m,f){t.setXYZ(o++,c+x*Math.cos(l)+m*Math.sin(l),h+m*Math.cos(l)-x*Math.sin(l),u+f+m*d)},l=.092*r+.23*a,c=4940+Math.sin(l)*2260+a*220,h=44070+Math.cos(l)*1920-a*53,u=1190+Math.sin(a*13.1+r*.37)*305+a*22,d=-.16+.14*Math.sin(r*.92+a),p=.19+.53*Math.sin(9.2*r+4.6*a)*Math.max(0,Math.sin(r*2.24+a));for(let x of[-1,1])g(25,0,1),g(-25,x*7,1),g(0,0,-6),g(11,0,0),g(-14,0,0),g(9,x*34,p*37),g(-14,0,0),g(-6,x*31,p*34),g(9,x*34,p*37),g(-6,x*31,p*34),g(9,x*34,p*37),g(-19,x*69,p*61-13),g(8,0,0),g(14,x*5,1),g(27,0,2)}t.needsUpdate=!0}}function fy(){let i=5643;function e(){return i=Math.imul(1664525,i)+1013904223>>>0,(i>>>8)/16777216}let t=256,n=new Uint8Array(t*t*4);for(let s=0;s<n.length;s+=4)n[s]=e()*256,n[s+1]=e()*256,n[s+2]=e()*256,n[s+3]=255;let r=new ii(n,t,t,Zt);return r.wrapT=r.wrapS=Zn,r.magFilter=yt,r.minFilter=En,r.generateMipmaps=!0,r.needsUpdate=!0,r}var Jh=`
uniform sampler2D field;
uniform float time,night,rain;
float noise2(vec2 p){return texture2D(field,(p+.5)/256.).r;}
float mist(vec2 p){
 return .54*noise2(p)+.27*noise2(p*2.12)+.13*noise2(p*4.31)+.06*noise2(p*9.2);
}
vec3 lightDir(){return normalize(vec3(1.,.406,.083+night*.21));}
`;function Dp(i){let e=Lp(i),t={rain:{value:0},axle:{value:new Te},reflectionVP:{value:new Re},mirrorTex:{value:null},mirrorOn:{value:0},field:{value:fy()},night:{value:0},time:{value:0},foot:{value:new O},wheel:{value:new O},low:{value:0}},n=Pp(i,t);for(let _ of["sunset"]){let b=document.getElementById(_),v=new bt(b);v.wrapS=v.wrapT=Zn,v.anisotropy=4,b.complete?v.needsUpdate=!0:b.addEventListener("load",()=>v.needsUpdate=!0,{once:!0}),t[_+"Scan"]={value:v}}let r=new je(new Yt(125e3,36,24),new lt({side:Ot,depthWrite:!1,uniforms:t,vertexShader:"varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:Jh+`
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
   }`}));i.add(r);let s=new je(new hn(26e4,26e4),new lt({uniforms:t,vertexShader:`varying vec3 wp;
    void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:Jh+`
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
    }`}));s.position.set(0,50600,-144),i.add(s);function o(_,b,v){let E=new vn({...yn(_,v),roughness:.94,metalness:_==="iron"?.68:0});return E.customProgramCacheKey=()=>_,E.onBeforeCompile=C=>{Object.assign(C.uniforms,t),Io(C),C.vertexShader=`varying vec3 groundPos;varying float lamp;varying float surfaceType;
`+C.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    groundPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
    vec3 an=abs(normalize(mat3(instanceMatrix)*normal));
    vec2 plane=an.z>.66?groundPos.xy:vec2(an.y>an.x?groundPos.x:groundPos.y,groundPos.z);
    surfaceType=${{road:"1.",stone:"2.",lime:"4.",paint:"5.",iron:"6."}[_]||"0."};
    vMapUv=plane/${b.toFixed(2)};
    vNormalMapUv=vMapUv;vRoughnessMapUv=vMapUv;vMetalnessMapUv=vMapUv;vAoMapUv=vMapUv;
    lamp=distance(instanceColor,vec3(1.,.73791,.26225))<.003?1.:
      distance(instanceColor,vec3(.76815,.45641,.17465))<.004?.36:0.;
  `),C.fragmentShader=Jh+`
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
  `)},E}let a=[o("lime",360,.32),o("road",507,.32),o("stone",342,.54),o("paint",258,.48),o("iron",240,.3)],l=a[0],c=new gn(new hn(1,1),new lt({uniforms:t,transparent:!0,blending:Ki,depthWrite:!1,vertexShader:`varying vec2 st;varying float strength;void main(){
   vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   v.xy+=position.xy*instanceMatrix[0][0];v.z+=8.;
   st=uv-.5;strength=smoothstep(0.,120.,-v.z);
   gl_Position=projectionMatrix*v;}`,fragmentShader:`uniform float night;varying vec2 st;varying float strength;
   void main(){float r=length(st);float a=(exp(-r*10.)*.47+exp(-r*38.))*strength;
    gl_FragColor=vec4(1.,.54,.185,a*(.56+night*.92));}`}),256);c.count=0,c.frustumCulled=!1,i.add(c);let h=new Re;function u(_,b){c.count=0;for(let v=0;v<17*b&&c.count<256;v+=17){if(_[v+1]!==16768908)continue;let E=_[v+5]>20?192:110;h.makeScale(E,E,E),h.setPosition(_[v+2],-_[v+3],_[v+4]),c.setMatrixAt(c.count++,h)}c.instanceMatrix.needsUpdate=!0}let d=new uo(16774633,15118497,1.75);d.position.set(0,0,1),i.add(d);let p=new ls(16752711,118e3,860,2);i.add(p);let g=new ls(16766096,44e4,1500,2);g.position.set(15900,44150,281),i.add(g);let x=new mo(16769177,2.16);x.castShadow=!0,x.shadow.mapSize.set(1536,1536),Object.assign(x.shadow.camera,{left:-1830,right:1830,top:1830,bottom:-1830,near:5,far:8400}),x.shadow.normalBias=.7,x.shadow.bias=-85e-6,i.add(x,x.target);let m=new Ie(2506080);i.fog=new Ks(16367e3,47e-6);function f(_,b,v,E=0,C=1e3,R=!1){let S=_[79]&&_[92]<0,y=_[92]<0&&_[24]>=8&&(_[24]<15||_[78]===2),M=Math.cos((C-720)*Math.PI/720),L=1-mt.smoothstep(M,-.21,.14),U=S||E===2||y?1:L,w=U>.68,D=!S&&E===1;t.rain.value=+D,t.axle.value.set(Math.cos(_[93]),-Math.sin(_[93])),e(_[14],!S&&!w),t.time.value=_[14],t.night.value=Math.max(U,D?.61:0),n.update(_,v,S),i.environmentIntensity=S?.085:mt.lerp(D?.29:.49,.11,U),i.fog.density=D?89e-6:w?56e-6:43e-6,t.foot.value.set(_[12],-_[13],_[11]),t.wheel.value.set(_[19],-_[20],S?-999:0),s.visible=r.visible=!S,r.position.copy(b.position);let I=Math.round(_[3]/12)*12,T=-Math.round(_[4]/12)*12,N=_[25]===5||_[25]===8,A=R?820:N?660:v===0?1170:1720,z=x.shadow.camera;z.right!==A&&(Object.assign(z,{left:-A,right:A,bottom:-A,top:A}),z.updateProjectionMatrix()),x.target.position.set(I,T,0),x.position.set(I+3330,T+1352,585+2100*Math.max(0,M-.32)),x.color.setHex(w?12046335:D?13691647:16764560),x.intensity=S?0:mt.lerp(D?.72:5.4,.94,U),i.fog.color.setHex(D?8689821:14792857).lerp(m,U),d.color.setHex(w?10470632:D?11852778:12703984),d.groundColor.setHex(w?7889536:D?10063252:16430479),d.intensity=S?1.63:w?1.21:D?1.3:1.19,g.intensity=S?433e3:0;let V=_[24]===9?[-16150,44580]:_[24]===10||_[24]===11?[16750,43840]:[655,40105];p.position.set(V[0],V[1],211),p.intensity=S?0:w?241e3:D?193e3:68e3}return{material:l,surfaces:a,lamps:u,update:f,sun:x,uniforms:t,plant:n.plant}}function Up(i){let e=2166136261;for(let t of i.subarray(0,212))e=Math.imul(e^t,16777619);return e>>>0}function Np(i,e){let t=new Uint8Array(216),n=new DataView(t.buffer);return t.set(i),t.set([78,83,48,49],80),e.forEach((r,s)=>n.setUint32(84+s*4,r,!0)),n.setUint32(212,Up(t),!0),t}function Fp(i){let e=new DataView(i.buffer,i.byteOffset,i.byteLength);return Array.from({length:32},(t,n)=>e.getUint32(84+n*4,!0))}function Bp(i){if(i.length===80)return!0;if(i.length!==216)return!1;let e=new DataView(i.buffer,i.byteOffset,i.length);return e.getUint32(80)===1314074673&&e.getUint32(212,!0)===Up(i)}var _n=i=>document.getElementById(i);function Op(i,e,t){let n=new Uint8Array(i.memory.buffer),r=new Uint8Array(i.memory.buffer,i.tapeData(),i.tapeSize()),s=new TextDecoder,o=N=>{let A=i.message(N);return s.decode(n.subarray(A,n.indexOf(0,A)))},a=_n("saves"),l=_n("slots"),c=_n("saveNote"),h=_n("writeSlot"),u=_n("readSlot"),d=_n("pickFile"),p=0,g=[],x="",m=null,f,_=0,b=(N,A)=>"last-signal.v1."+(N+1)+"."+A;function v(N){if(!N||!Bp(N)||(r.set(N.subarray(0,80)),i.inspect(0)<0))return null;let z=new DataView(N.buffer,N.byteOffset,N.byteLength),V=z.getUint32(8,!0),q=new Date(z.getUint32(12,!0)*1e3),Z=o(100+i.inspect(1)),ce=i.inspect(2),J=o(140);return{bytes:N,revision:V,title:J,where:Z,clues:ce,ride:i.inspect(3),date:q.toLocaleString(void 0,{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}}function E(N){try{return!N||N.length>320?null:v(Uint8Array.from(atob(N),A=>A.charCodeAt(0)))}catch{return null}}function C(N){try{let A=[0,1].map(Z=>localStorage.getItem(b(N,Z))),z=A.map(E),V=(z[1]?.revision||0)>(z[0]?.revision||0)?1:0,q=A.some((Z,ce)=>Z!==null&&!z[ce]);return{raw:A,active:V,damaged:q,best:z[V]}}catch{return{blocked:!0}}}function R(N){return N.where+"  \xB7  "+N.clues+(N.clues===1?" clue":" clues")+(N.ride?"  \xB7  On bike":"")}function S(N=""){g=[0,1,2].map(C),l.replaceChildren(),g.forEach((z,V)=>{let q=document.createElement("button"),Z=z.best;q.setAttribute("aria-pressed",String(V===p)),q.innerHTML="<b>0"+(V+1)+"</b><span><strong></strong><span></span></span><time></time>",q.querySelector("strong").textContent=Z?Z.title:z.blocked?"Storage unavailable":z.damaged?"Unreadable save":"Empty slot",q.querySelector("span span").textContent=Z?R(Z):z.blocked?"Use a backup file below":z.damaged?"Both copies unavailable":"Ready to record",q.querySelector("time").textContent=Z?(z.damaged?"Recovered \xB7 ":"")+Z.date:"",q.onclick=()=>y(V),l.append(q)});let A=g[p];h.disabled=!!A.blocked,u.disabled=!A.best&&!m,h.textContent=x==="write"?"S   Confirm overwrite":"S   Save game",u.textContent=m?"L   Load backup":x==="read"?"L   Confirm load":"L   Load game",c.textContent=N||(A.blocked?"Browser storage unavailable. Download a backup to keep playing later.":A.damaged&&A.best?"A damaged copy was skipped. The last good save is available.":"Choose a slot with 1\u20133. Loading replaces your current progress.")}function y(N){p=N,x="",m=null,_++,S()}function M(N){let A=_n("saveToast");A.textContent=N,A.hidden=!1,clearTimeout(f),f=setTimeout(()=>A.hidden=!0,3100)}function L(){a.hidden=!0,t(),_++,x="",m=null,_n("hud").inert=!1}function U(){if(!a.hidden){L();return}if(!(e[16]||e[25])){if(e[40]||e[41]){M("Wait until you land to save or load.");return}t(),_n("hud").inert=!0,_n("saveToast").hidden=!0,a.hidden=!1,y(p)}}function w(N){return N>4294967295||!i.record(N,Math.floor(Date.now()/1e3))?null:Np(r,new Uint32Array(i.memory.buffer,i.wallet(),32))}function D(){let N=C(p);if(N.blocked){S();return}if((N.best||N.damaged)&&(x!=="write"||JSON.stringify(g[p].raw)!==JSON.stringify(N.raw))){m=null,x="write",S("Replace slot "+(p+1)+"? Press S again to confirm.");return}x="",m=null;let A=w((N.best?.revision||0)+1);if(!A){S("Could not save here. Move to open ground and try again.");return}let z=b(p,N.best?1-N.active:0),V=btoa(String.fromCharCode(...A));try{if(localStorage.setItem(z,V),localStorage.getItem(z)!==V||!E(V))throw Error();S("Saved in slot "+(p+1)+". Press K to return to Neeram.")}catch{S("Write failed. Download a backup to keep this progress.")}}function I(){if(!m){let z=C(p);if(!z.best){x="",S("No valid save in this slot.");return}if(x!=="read"||JSON.stringify(g[p].raw)!==JSON.stringify(z.raw)){x="read",S("Load slot "+(p+1)+"? Unsaved progress will be lost. Press L to confirm.");return}}let N=m||g[p].best;if(r.set(N.bytes.subarray(0,80)),!i.restore()){y(p),c.textContent="Cannot read this save.";return}N.bytes.length>80&&new Uint32Array(i.memory.buffer,i.wallet(),32).set(Fp(N.bytes)),i.order(0,0);let A=m?"backup":"slot "+(p+1);L(),M("Loaded "+A+" \xB7 "+N.title)}function T(){x="",m=null;let N=w(1);if(!N){S("Move to open ground and try again.");return}let A=document.createElement("a");A.href=URL.createObjectURL(new Blob([N],{type:"application/octet-stream"})),A.download="Last-Signal-"+new Date().toISOString().slice(0,19).replace(/:/g,"-")+".tls",A.click(),setTimeout(()=>URL.revokeObjectURL(A.href),15e3),S("Backup requested. Check Downloads for your .tls file.")}return d.onchange=async()=>{let N=d.files[0];if(d.value="",!N)return;let A=++_;x="",m=null;let z=null;try{(N.size===80||N.size===216)&&(z=v(new Uint8Array(await N.arrayBuffer())))}catch{}if(!(A!==_||a.hidden)){if(!z){S("Invalid backup. Your game is unchanged.");return}m=z,S(z.title+" \xB7 "+R(z)+" \xB7 Press L to replace your current game.")}},_n("saveButton").onclick=U,_n("exitSave").onclick=L,h.onclick=D,u.onclick=I,_n("exportSave").onclick=T,_n("importSave").onclick=()=>{y(p),d.click()},addEventListener("keydown",N=>{N.metaKey||N.ctrlKey||N.altKey||a.hidden&&N.code!=="KeyK"||(N.stopImmediatePropagation(),!(N.code==="Tab"||N.code==="Enter"||N.code==="Space")&&(N.preventDefault(),!N.repeat&&(N.code==="KeyK"||N.code==="Escape"?U():/^Digit[123]$/.test(N.code)?y(+N.code.slice(-1)-1):N.code==="KeyS"?D():N.code==="KeyL"&&I())))},!0),()=>!a.hidden}function zp(i){let e=i.createGain(),t=i.createGain(),n=i.createGain();e.gain.value=t.gain.value=0,e.connect(n),t.connect(n),n.connect(i.destination);let r=1439;function s(){return r=Math.imul(r,1664525)+1013904223>>>0,r/2147483648-1}let o=i.createBuffer(2,24e3*14,24e3);for(let f=0;f<2;f++){let _=o.getChannelData(f),b=0,v=0;for(let E=0;E<_.length;E++){let C=E*2*Math.PI/_.length,R=Math.pow(.5+.5*Math.sin(C*2+.22*f+.61*Math.cos(C)),2),S=s();b+=.024*(S-b),v+=(.12+.19*R)*(S-v),_[E]=(.48+R)*(.68*b+.095*v)*Math.min(1,E/80,(_.length-E)/80)}}let a=i.createBufferSource();a.buffer=o,a.loop=!0,a.connect(e),a.start();let l=i.createGain(),c=i.createBiquadFilter();l.gain.value=0,c.type="highpass",c.frequency.value=1850,a.connect(c),c.connect(l),l.connect(n);let h=i.createOscillator();h.setPeriodicWave(i.createPeriodicWave(new Float32Array(10),Float32Array.from([0,.5,.9,.64,.29,.11,.32,.13,.22,.12])));let u=i.createBiquadFilter();u.frequency.value=310,h.connect(u),u.connect(t),h.start(),window.addEventListener("streetSound",({detail:f})=>{let _=f==="alarm",b=i.currentTime,v=i.createOscillator(),E=i.createGain();if(v.connect(E),E.connect(n),["hit","swing","horn","bump"].includes(f)){let C=f==="horn",R=f==="swing",S=C?382:f==="bump"?98:157;if(v.type=C?"triangle":"sine",v.frequency.setValueAtTime(S,b),v.frequency.exponentialRampToValueAtTime(C?378:41,b+.11),!C){let y=i.createBufferSource(),M=i.createGain();M.gain.value=R?5:1.5,y.buffer=o,y.playbackRate.value=R?1.75:.67,y.connect(M),M.connect(E),y.start(b,.55,.5)}E.gain.setValueAtTime(1e-4,b),E.gain.linearRampToValueAtTime(R?.044:C?.1:.23,b+.014),C&&E.gain.setValueAtTime(.1,b+.24),E.gain.exponentialRampToValueAtTime(1e-4,b+(C?.32:.19)),v.start(b),v.stop(b+.36);return}if(_){v.frequency.setValueAtTime(476,b);for(let C=1;C<=6;C++)v.frequency.linearRampToValueAtTime(C%2?840:476,b+.3*C);E.gain.setValueAtTime(.001,b),E.gain.linearRampToValueAtTime(.045,b+.3),E.gain.exponentialRampToValueAtTime(1e-4,b+1.94)}else{let C=f==="patrol"?.12:f==="rapid"?.21:.29,R=i.createBufferSource();R.buffer=o,R.playbackRate.value=3.7;let S=i.createGain();S.gain.value=4.5,R.connect(S),S.connect(E),R.start(b,1,.5),v.frequency.setValueAtTime(182,b),v.frequency.exponentialRampToValueAtTime(38,b+.115),E.gain.setValueAtTime(C,b),E.gain.exponentialRampToValueAtTime(1e-4,b+.31)}v.start(b),v.stop(b+(_?2:.36))});let d=i.createOscillator(),p=i.createGain(),g=i.createBiquadFilter();d.type="sawtooth",g.frequency.value=870,g.Q.value=.55,p.gain.value=0,d.connect(g),g.connect(p),p.connect(n),d.start();let x=()=>n.gain.setTargetAtTime(document.hidden||m?0:1,i.currentTime,.04),m=!1;return document.addEventListener("visibilitychange",x),{mute(f){m=f,x()},mix(f){let _=i.currentTime,b=Math.min(1,f[7]/1440),v=Math.exp(-Math.abs(f[13]+42e3)*26e-5);l.gain.setTargetAtTime(f[96]?.81:0,_,.32),e.gain.setTargetAtTime(f[79]?.006:(f[25]?.11:.28)*v,_,.48);let E=f[97]>=0,C=Math.min(3,Math.floor(f[7]/575)),R=f[100],S=f[7]/Math.max(1,f[102]),y=Math.min(5,Math.floor(S*6)),M=.19+Math.min(.8,(S*6-y)*.36+Math.min(.44,y*.22));p.gain.setTargetAtTime(R&&!f[25]?.009+M*.025:0,_,.065),d.frequency.setTargetAtTime([1,205,364,265,195,155,310,340,122,168][R]*M,_,.045),g.frequency.setTargetAtTime(420+M*[0,580,1260,890,470,410,810,960,275,320][R],_,.085),h.frequency.setTargetAtTime(R?[0,69,111,93,63,52,84,99,38,47][R]*M+13:E?29+f[7]/(1+C*.58)*.062:22+b*41+2*Math.sin(_*9),_,.13),t.gain.setTargetAtTime(f[10]&&!f[25]?.038+b*.056:0,_,.13)}}}var Ve=i=>document.getElementById(i);function kp(i,e){let t=new TextDecoder,n=new Uint8Array(i.memory.buffer),r=w=>{let D=i.message(w);return t.decode(n.subarray(D,n.indexOf(0,D)))},s=Ve("speaker"),o=Ve("line"),a=Ve("panelTitle"),l=Ve("actionsRow"),c=Ve("readback"),h=Ve("receiver"),u=Ve("target"),d=new O,p="",g=0,x,m,f,_=!1;function b(){window.AudioContext&&(x||(x=new AudioContext,f=zp(x),f.mute(_)),x.state==="suspended"&&x.resume().catch(()=>{}))}window.addEventListener("keydown",b,!0),window.addEventListener("pointerdown",b,!0),Ve("soundSwitch").onclick=()=>{_=!_,f?.mute(_),_&&m&&m.stop(),Ve("soundSwitch").setAttribute("aria-pressed",String(_)),Ve("soundSwitch").setAttribute("aria-label",_?"Turn sound on":"Mute sound")};function v(){if(_||!x)return;let w=i.soundCount();if(!w){m&&m.stop();return}let D=new Int16Array(i.memory.buffer,i.audioData(),w),I=x.createBuffer(1,w,24e3),T=I.getChannelData(0);for(let N=0;N<w;N++)T[N]=D[N]/32768;m&&m.stop(),m=x.createBufferSource(),m.buffer=I,m.connect(x.destination),m.start()}for(let w=0;w<11;w++){let D=document.createElement("em");D.textContent=88+w*2,D.style.left=w*10+"%",Ve("ruler").append(D)}let E=(w,D)=>"<span><b>"+w+"</b>"+D+"</span>",C=Ve("responses"),R=Ve("notebook"),S=Ve("talkPrompt");Ve("boardKey").onclick=()=>e(536870912),Ve("journal").onclick=()=>e(268435456),S.onclick=()=>e(134217728);for(let w of[R,C,l])w.onclick=D=>{let I=D.target.closest("button");I&&e(Number(I.dataset.bit))};let y=(w,D,I)=>'<button data-bit="'+w+'"><b>'+D+"</b>"+I+"</button>";function M(w){let D="";for(let I=0;I<5;I++){let T=50+5*I,N=[I<4?r(41+I):"",r(45+I),r(50+I)].filter(Boolean);D+='<button data-bit="'+(32768<<I)+'"><b>'+(I+1)+"</b><span><strong>"+r(60+I)+"</strong> &nbsp; "+r(80+I)+" \xB7 "+r(70+I)+"<br>"+(N.join(" ")||"No clues yet.")+"</span><em>"+(w[48]===I?"Tracking":w[T+3]?"Revisit":w[T+4]?"New lead":"Ask")+"</em></button>"}R.innerHTML="<small>Meera Radio Works &nbsp; / &nbsp; Field notes</small><h2>People of Neeram</h2>"+(r(40)?"<p>Arun &nbsp; / &nbsp; "+r(40)+"</p>":"")+D+"<nav>Choose a name to track \xB7 M then Enter to travel nearby"+y(16384,"C","Clear")+y(268435456,"J","Close")+"</nav>"}function L(w){let I=[w[24]<6?"Dead Frequency":w[24]<12?"The Missing Hour":"The Last Signal","Letters Never Sent","The Empty Ward"].map((T,N)=>{let A=w[75]===N,z=r(18+N),V=N===0||w[88+N],q=A?"Tracking":V?"Track":z.startsWith("Complete")?"Done":w[24]<6||w[24]===6&&N===2?"Locked":"Closed";return"<button "+(V?"":"disabled ")+'class="'+(A?"active":"")+'" data-bit="'+(32768<<N)+'"><b>'+(N+1)+"</b><span><strong>"+T+"</strong><br>"+z+"</span><em>"+q+"</em></button>"});R.innerHTML="<small>Neeram &nbsp; / &nbsp; "+r(13)+"</small><h2>Mission log</h2>"+I.join("")+"<nav>"+(w[24]<8?"Finish side missions before starting the recorder.":"The lost hour has begun. Side missions are closed.")+y(536870912,"B","Close")+"</nav>"}function U(w,D){f?.mix(w);let[I,T,N,A,z,V,q,Z,ce,J,Y,le,G,j,H,$]=w.subarray(24,40),pe=w[48],ee=pe>=0,oe=50+pe*5;ee&&(N=w[oe],A=w[oe+1],z=0,$=0),S.hidden=!!T||w[44]<0,Ve("hud").classList.toggle("indoors",!!w[79]),S.hidden||(S.style.bottom=V||w[6]===6?"21%":"12%",S.dataset.person!=w[44]&&(S.dataset.person=w[44],S.innerHTML="<b>T</b> Talk to "+r(60+w[44])));let k=N-w[12],Ye=A-w[13],Pe=Math.hypot(k,Ye)/100,ge=[I,T,q,$,w[45],w[46],w[47],pe,...w.subarray(75,82),w[84],w[85]].join();if(j!==g&&(g=j,v()),p!==ge){p=ge,Ve("hud").classList.toggle("busy",!!T),h.hidden=!T,h.classList.toggle("instrument",[2,3,9,10].includes(T)),h.classList.toggle("finale",T===4&&I===17),Ve("boardKey").setAttribute("aria-label",I===17?"Revisit switch  \xB7  B":"Missions  \xB7  B"),document.querySelector("header h1").textContent=r(12),Ve("objective").textContent=r($?18:0),Ve("tip").textContent=$?"B to revisit the switch \xB7 N to restart":r(1),Ve("missionLabel").textContent=r(13),Ve("recorder").hidden=T!==9,Ve("dial").hidden=T!==2&&T!==10,Ve("pattern").hidden=T!==3,c.hidden=![2,3,9,10].includes(T),a.hidden=T===1||T===8,o.hidden=[2,3,9,10].includes(T),Ve("panel").hidden=T===6||T===7,R.hidden=T!==6&&T!==7,C.hidden=T!==5||!!w[46],h.classList.toggle("reading",T===6||T===7),h.classList.toggle("talking",T===5||T===8),C.classList.toggle("selector",T===8&&!!w[87]),Ve("journal").hidden=!!T,ee&&(Ve("objective").textContent="Find "+r(60+pe),Ve("tip").textContent=r(70+pe)+" \xB7 M then "+(w[oe+2]+1)+" to select stop",Ve("missionLabel").textContent="FIELD NOTES  /  J TO CHANGE");let De=E("Q","Back");if(T===7)L(w);else if(T===8){s.textContent=r(14),o.textContent=r(15);let _e=r(16);C.hidden=!_e&&!w[87],w[87]?C.innerHTML=Array.from({length:6},(B,P)=>y(32768<<P,P+1,"")).join(""):_e&&(C.innerHTML=y(32768,1,_e)+y(65536,2,r(17))),l.innerHTML=(w[86]?"":y(33554432,"Q","Back"))+(C.hidden?y(16777216,"F","Continue"):'<span id="sceneHint"></span>')}else T===9?(s.textContent=r(13)+"   /   Splice "+(I-7)+" of 3",a.textContent=w[85]?"Hold through three knocks":w[84]?"You drifted off. Try again.":"Keep the tape moving",l.innerHTML=De+E("Space","Hold to wind")):T===6?M(w):T===5?(a.hidden=!0,s.textContent=r(6)+"  /  "+r(10),o.textContent=r(7),w[46]?l.innerHTML='<span class="clue">'+(w[47]?"Earlier":"Noted")+" &nbsp; / &nbsp; "+r(11)+"</span>"+y(16777216,"F","Continue"):(C.innerHTML=y(32768,1,r(8))+y(65536,2,r(9)),l.innerHTML=y(33554432,"Q","Leave")+"<span>Choose Meera\u2019s reply</span>")):T===1?(s.textContent=r(3),o.textContent=r(4),l.innerHTML=De+E("F",q===4?"Bridge contact":q===31?"Tune":q===39?"Keep reel":"Continue")):T===2||T===10?(s.textContent=T===10?r(13)+"  /  Recording":I===0?"Meera Radio Works  /  Receiver":"Lighthouse  /  Receiver",a.textContent="Find the carrier",l.innerHTML=De+E("A / D","Turn dial")+E("F","Lock signal"),Ve("notch").style.left=(ce-88)*5+"%"):T===3?(s.textContent="Ice shed  /  Return signal",a.textContent="Answer the knock",l.innerHTML=De+E("1","Short")+E("2","Long")+E("F","Tap or hold")):T===4&&(I===17?(s.textContent="The Last Signal   /   "+(w[78]===1?"Ending A":"Ending B"),a.textContent=r(18),o.textContent=w[78]===1?"The hours return. Arun is gone. At three, the town remembers.":"Arun lives. The lost hours are gone. Tonight, the town will remember.",l.innerHTML=E("N","New game")+E("B","Revisit switch")+E("F","Explore Neeram")):(s.textContent="Mission 01  /  Complete",a.textContent="Dead Frequency",o.textContent="The reel is in your handwriting. Take it to Dr. Nila or press B in town to help Ravi first.",l.innerHTML=E("F","Continue to The Missing Hour")))}if(T===8&&Ve("sceneHint")&&(Ve("sceneHint").textContent=G?w[87]?"Try the bed with the violin case.":"Wrong command. Try again.":w[87]?"Choose bed 1\u20136":"Choose 1 or 2"),T===9){Ve("track").firstElementChild.style.width=w[82]*100+"%";for(let De of Ve("recorder").querySelectorAll("i"))De.style.transform="rotate("+w[82]*800+"deg)";Ve("winding").innerHTML="<span>"+(w[85]?Math.floor(3*w[82])+" / 3 knocks":Math.round(100*w[82])+"% wound")+"</span><span>"+Math.ceil(w[83])+" s awake</span>",c.textContent=w[85]?"Keep holding Space through all three knocks.":"Hold Space to fill the stripe. Then tune the dial."}if(T===2||T===10){Ve("frequency").textContent=Z.toFixed(1)+" MHz",Ve("needle").style.left=(Z-88)*5+"%";for(let De of Ve("dialrow").querySelectorAll("u"))De.style.transform="rotate("+(Z-98)*13+"deg)";c.textContent=J?"Signal clear. Press F to lock.":G?"Only static. Align the needle with the three marks.":"Move the red needle to the three marks."}if(T===10&&(c.textContent=Math.ceil(w[83])+" s awake \xB7 "+c.textContent),T===3&&(Array.from(Ve("rhythm").children).forEach((De,_e)=>De.classList.toggle("matched",_e<Y)),Ve("held").firstElementChild.style.width=Math.min(100,le/.7*100)+"%",c.textContent=w[42]?le>=.35?"Long \u2022 release F":"Short \u2022 release or keep holding":G?"Try again. One short, two long.":"Tap F once, then hold past the line twice."),T)return;let ve=Math.atan2(Ye,k)-w[9];Ve("bearing").style.transform="rotate("+ve+"rad)",Ve("bearing").hidden=!!$,Ve("range").textContent=$?"FREE ROAM":(ee?r(80+pe):w[79]?"Relay room":r(5))+" \xB7 "+Math.round(Pe)+" m",d.set(N,-A,ee?211:z+w[88]).project(D),u.hidden=!!$||(ee?w[44]===pe:!!V)||d.z>1||d.z<0||Math.abs(d.x)>.92||Math.abs(d.y)>.82||d.x>.53&&d.y>.24,Ve("tracker").classList.toggle("onscreen",!u.hidden),u.hidden||(u.style.left=(d.x+1)*50+"%",u.style.top=(1-d.y)*50+"%",u.firstElementChild.textContent=Math.round(Pe)+" m"),V&&(Ve("prompt").innerHTML="<b>F</b> "+r(2),Ve("prompt").style.display="flex")}return U}var dn=i=>document.getElementById(i),Qh=["Meera Radio Works","Fish landing","Lighthouse","Dr. Nila\u2019s clinic","Old hospital","Railway halt","Ferry pier","Spice market","Coconut grove"],py=["Market Lane","Fish Landing","Lighthouse Point","Clinic Road","Old Hospital","Railway Halt","Ferry Pier","Spice Market","Coconut Grove"],$h="#ffca63",zn="#183637",Pi="#fff5d6",Vp="#507b80";function Hp(i,e){let t=new Uint32Array(i.memory.buffer,i.wallet(),32),n=new Float32Array(i.memory.buffer,i.atlas(),2e4*17).slice(),r=0,s=Qh.map(()=>[n[r++],n[r++]]),o=n.slice(r,r+=8),a=n.slice(r,r+=8),l=Array.from({length:3},()=>[n[r++],n[r++],n[r++]]),c=n[r++],h=[];for(let v=0;v<c;v++)h.push(n.slice(r,r+=7));let u=document.createElement("canvas");u.width=1500,u.height=1800;let d=u.getContext("2d");d.scale(.015,.015),d.translate(5e4,7e4),d.fillStyle=Vp,d.fillRect(-5e4,-7e4,1e5,12e4);for(let v=0;v<5;v++){d.strokeStyle="#e3f1dd52",d.lineWidth=v%2?42:75,d.beginPath();for(let E=-7e4;E<=5e4;E+=225)d.lineTo(-42300-1380*v+Math.sin(E/3300+v*.9)*318+Math.cos(E/827)*112,E);d.stroke()}d.fillStyle="#cec39e",d.fillRect(-42e3,-7e4,92e3,12e4);for(let[v,E,C]of l)d.fillRect(-42e3-C,-v-E,C+10,2*E);d.fillStyle="#e7d5ac",d.fillRect(-42e3,-7e4,2760,12e4);for(let[v,E,C,R,S]of h)(v===2||v===10)&&(d.fillStyle=v===2?"#8e9972":"#849370",d.beginPath(),d.arc(C,-E,v===2?360:570,0,7),d.fill());d.fillStyle="#9f9679";for(let v of o)d.fillRect(-41e3,-v-725,91e3,1450);for(let v of a)d.fillRect(v-732,-7e4,1464,12e4);d.fillStyle="#fff6d8";for(let v of o)d.fillRect(-40500,-v-399,90500,798);for(let v of a)d.fillRect(v-412,-7e4,824,12e4);for(let[v,E,C]of l)d.fillRect(-42e3-C,-v-360,C+1500,720);d.fillRect(-41225,-7e4,1450,2e4),d.fillRect(-40700,-60070,90700,1340),d.fillStyle="#594d44",d.fillRect(22624,-5e4,152,1e5);for(let v=-5e4;v<5e4;v+=520)d.fillRect(22414,v,572,95);for(let[v,E,C,R,S,y]of h)v!==2&&v!==10&&v!==0&&(d.fillStyle=y>300?v===1?"#988567":"#7c6952":"#898169",d.fillRect(C-S,-E-R,S*2,R*2));for(let v=1;v<=3;v++){let E=-5e4+v*25e3,C=d.createLinearGradient(E-1200,0,E+1300,0);C.addColorStop(0,"#43311800"),C.addColorStop(.47,"#4331182b"),C.addColorStop(.5,"#fff9e441"),C.addColorStop(1,"#fff9e400"),d.fillStyle=C,d.fillRect(E-1200,-5e4,2500,1e5)}let p=Qh.map((v,E)=>{let C=document.createElement("button");return C.innerHTML="<span><i>0"+(E+1)+"</i>"+v+"</span><em></em>",C.onclick=()=>e(32768<<E),dn("places").append(C),C}),g=dn("map"),x=dn("atlas"),m=dn("mini");dn("radar").onclick=dn("exit").onclick=()=>e(4096),dn("mark").onclick=()=>e(32),dn("go").onclick=()=>e(8192),dn("clear").onclick=()=>e(16384);let f=[];x.onclick=v=>{let E=x.getBoundingClientRect(),C=7e4-(v.clientY-E.top)/E.height*12e4,R=(v.clientX-E.left)/E.width*12e4-6e4,S=-1,y=4200;f.forEach(([M,L],U)=>{let w=Math.hypot(M-C,L-R);w<y&&(S=U,y=w)}),S>=0&&e(32768<<S)};let _="";function b(v,E,C){let R=!!v[16],S=v[17],y=v[18],M=v[12],L=v[13],U=v[21],w=G=>Math.round(Math.hypot(s[G][0]-M,s[G][1]-L)/100);if(R){let G=dn("go"),j=!!E[895];G.disabled!==j&&(G.disabled=j,G.innerHTML=j?E[3]?"Lose police first":"Finish the trip":"<b>Enter</b> Travel")}if(g.hidden=!R,dn("hud").hidden=R,dn("area").textContent=M>5e4?L<-39600?"Cape Road":M>60400?"Coir Mills":"North Neeram":w(U)<62?py[U]:L<-38600?"Coast Road":Math.abs(L-22700)<1300?"Railway Line":"Neeram",dn("pin").hidden=y<0,y>=0){let G=Math.atan2(s[y][1]-L,s[y][0]-M)-v[9];dn("pin").children[0].style.transform="rotate("+G+"rad)",dn("pin").children[1].textContent=Qh[y]+"  \xB7  "+(w(y)<6?"Here":w(y)+" m")}let I=[R,S,y,M,L,v[9],v[10],v[24],v[26],v[27]].join()+(R?"":Math.floor(v[14]*10)+"-"+E[3]);if(v[79]||I===_)return;_=I,R&&p.forEach((G,j)=>{G.className=(j===S?"active ":"")+(j===v[38]&&!v[39]?"current":""),G.lastChild.textContent=(j===y?"\u25C6 ":"")+w(j)+" m"});let T=R?x:m,N=T.width,A=T.getContext("2d"),z=N/(R?12e4:17500),V=([G,j])=>[N/2+(j-(R?0:L))*z,N/2-(G-(R?1e4:M))*z],[q,Z]=V([7e4,-5e4]);if(A.fillStyle=Vp,A.fillRect(0,0,N,N),A.drawImage(u,q,Z,1e5*z,12e4*z),A.textAlign="center",A.textBaseline="middle",R){A.strokeStyle="#33372927",A.lineWidth=1;for(let G=0;G<N;G+=N/10)A.beginPath(),A.moveTo(G,0),A.lineTo(G,N),A.moveTo(0,G),A.lineTo(N,G),A.stroke();A.save(),A.translate(40,N*.54),A.rotate(-Math.PI/2),A.fillStyle="#f9f1d8cf",A.font="italic 28px Georgia",A.fillText("A r a b i a n   S e a",0,0),A.restore(),A.fillStyle=zn,A.fillRect(N-225,N-54,195,40),A.fillStyle=Pi,A.fillRect(N-215,N-36,130,5),A.font="bold 18px monospace",A.fillText("100m",N-57,N-32)}function ce(G,j,H,$,pe){A.fillStyle=$,A.strokeStyle=pe,A.lineWidth=4,A.beginPath(),A.arc(G,j,H,0,7),A.fill(),A.stroke()}if(s.forEach((G,j)=>{let[H,$]=V(G),pe=R?S===j:j===y;!R&&w(j)<7||(R&&w(j)<42&&(A.strokeStyle=zn,A.lineWidth=4,A.beginPath(),A.moveTo(H,$),$-=65,A.lineTo(H,$),A.stroke()),R&&(f[j]=[7e4-$/z,H/z-6e4]),R&&j===S&&ce(H,$,45,"#ffbe4f70",Pi),(pe||y===j)&&ce(H,$,R?35:28,$h,zn),ce(H,$,R?25:19,pe?$h:zn,Pi),A.font="bold "+(R?30:24)+"px monospace",A.fillStyle=pe?zn:Pi,A.fillText(j+1,H,$+1))}),(!v[10]||v[97]>=0)&&Math.hypot(v[19]-M,v[20]-L)>(R?2200:840)){let[G,j]=V([v[19],v[20]]);A.save(),A.translate(G,j),A.rotate(Math.PI/4),A.fillStyle="#982c24",A.strokeStyle=Pi,A.lineWidth=4,A.fillRect(-11,-11,22,22),A.strokeRect(-11,-11,22,22),A.restore()}if(!v[39]){let[G,j]=V([v[26],v[27]]);A.save(),A.translate(G,j),A.rotate(Math.PI/4),A.fillStyle=$h,A.strokeStyle=zn,A.lineWidth=4,A.fillRect(-14,-14,28,28),A.strokeRect(-14,-14,28,28),A.restore()}if(E[3]){let[G,j]=V([E[889],E[890]]);A.beginPath(),A.arc(G,j,E[891]*z,0,2*Math.PI),A.fillStyle="#bd311e30",A.fill(),A.strokeStyle="#b73826",A.lineWidth=3,A.stroke()}if(!R)for(let G=0;G<C[5];G++){let j=8+G*12;if(G===C[0])continue;let[H,$]=V([C[j],C[j+1]]);A.save(),A.translate(H,$),A.rotate(C[j+2]),A.fillStyle=G>=42?"#bf53e5":G>=38?"#af231c":G===34?"#66ffbf":C[j+11]>=1&&C[j+11]<=3?"#e6a334":C[j+9]?"#28454d":"#226d76",A.strokeStyle=C[j+11]?"#443222":"#fff1cd",A.lineWidth=3,A.beginPath(),A.roundRect(-11,-18,22,36,5),A.fill(),A.stroke(),A.fillStyle="#fff1cd",A.fillRect(-7,-10,14,6),A.restore()}if(!R)for(let G=0;G<73;G++){let j=24+8*G;if(!E[j+3]||E[j+4])continue;let[H,$]=V([E[j],E[j+1]]);G>=68?ce(H,$,19,"#d53926","#ffefcb"):ce(H,$,10,"#fdf3d5","#274948")}Ir.forEach(([,G,j],H)=>{let[$,pe]=V([G,j]);R&&H<5&&t[22]!==H+1&&H!==1||(ce($,pe,R?23:16,t[22]===H+1?"#fac432":"#107063","#fff8da"),A.font="bold "+(R?26:22)+"px monospace",A.fillStyle="#fffbe0",A.fillText("GDAOFBPM"[H],$,pe+1))}),R&&(A.fillStyle=zn,A.font="bold 23px system-ui",A.fillText("CAPE ROAD",352,82),A.fillText("COIR MILLS",475,130));let J=Co(t);if(J){let[G,j]=V([J.x,J.y]),H=R?1:Math.min(1,N*.435/Math.max(.01,Math.hypot(G-N/2,j-N/2)));ce(N/2+(G-N/2)*H,N/2+(j-N/2)*H,R?25:17,"#c34097","#fff6dd")}let[Y,le]=V([M,L]);if(A.save(),A.translate(Y,le),A.rotate(v[9]),A.beginPath(),A.moveTo(0,-31),A.lineTo(21,23),A.lineTo(0,14),A.lineTo(-21,23),A.closePath(),A.fillStyle="#d44321",A.fill(),A.strokeStyle=zn,A.lineWidth=8,A.stroke(),A.strokeStyle=Pi,A.lineWidth=4,A.stroke(),A.restore(),R){A.save(),A.translate(N-85,92),ce(0,0,51,"#fff6d9c9",zn);for(let G=0;G<8;G++){A.rotate(Math.PI/4);let j=G%2?58:35;A.beginPath(),A.moveTo(-8,0),A.lineTo(0,-j),A.lineTo(8,0),A.closePath(),A.fillStyle=G===7?"#aa4124":zn,A.fill(),A.beginPath(),A.moveTo(0,0),A.lineTo(0,-j+4),A.lineTo(6,0),A.fillStyle=Pi,A.fill()}A.font="bold 23px Georgia",A.fillStyle=zn,A.fillText("N",0,-73),A.restore()}else ce(N/2,27,24,zn,Pi),A.fillStyle=Pi,A.font="bold 29px monospace",A.fillText("N",N/2,28)}return{show:b,lots:h}}var qe=i=>document.getElementById(i),Ft=new WebAssembly.Instance(new WebAssembly.Module(window.neeram.core),{env:{cosf:Math.cos,sinf:Math.sin,atan2f:Math.atan2,memset:(i,e,t)=>(new Uint8Array(Ft.memory.buffer).fill(e,i,i+t),i),memcpy:(i,e,t)=>(new Uint8Array(Ft.memory.buffer).copyWithin(i,e,e+t),i)}}).exports,Mn=new js,Nt=new Ut(57,1,7,155e3);Nt.up.set(0,0,1);var iu=document.createElement("canvas"),cu;try{window.neeram.compat||(cu=iu.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"}))}catch{}var In=!cu,fn=In?await Sf(iu):new Xl({canvas:iu,context:cu,antialias:!1,alpha:!1,powerPreference:"high-performance"});document.body.dataset.renderer=In?"cpu":"webgl2";In&&(document.getElementById("quality").querySelector("h2").textContent="Compatibility mode",document.querySelectorAll("#quality button[data-level] span").forEach((i,e)=>{i.textContent=["Low","Medium","High","Maximum"][e];let t=document.createElement("em");t.textContent="CPU rendering \xB7 up to "+["0.2","0.3","0.5","0.85"][e]+" megapixels",i.append(t)}));fn.shadowMap.enabled=!0;fn.shadowMap.type=cs;fn.toneMapping=sl;fn.outputColorSpace=Et;document.body.append(fn.domElement);var pt=0,zo=!1,oc=0;try{let i=localStorage.getItem("signal.graphics");["0","1","2","3"].includes(i)&&(pt=+i)}catch{}In?(pt=0,await Jl(0)):await Bf(fn,Mn,pt);var Di=1,Vo=0,Ho=0,Fr=!0;try{Fr=localStorage.getItem("signal.adaptive")!=="off"}catch{}function my(i){if(!Fr||document.hidden||i<=1||i>160||(Vo+=i,++Ho<75))return;let e=Vo/Ho,t=[16.7,16.7,16.7,34][pt];Ho=Vo=0;let n=e>t*1.17?Math.max(.62,Di-.075):e<t*.86?Math.min(1,Di+.04):Di;n!==Di&&(Di=n,hc())}function hc(){let i=innerWidth,e=innerHeight;In?fn.setSize(i,e,pt,Di):(fn.setPixelRatio(Di*Math.min(devicePixelRatio,[1,1.25,2,1/0][pt],3840/i,2160/e,Math.sqrt([65e4,135e4,37e5,8294400][pt]/(i*e)))),fn.setSize(i,e)),Nt.aspect=i/e,Nt.updateProjectionMatrix()}hc();addEventListener("resize",hc);var Wt=li(Ft,Mn),gy=new O,Qt=Dp(Mn),xy=Qt.material,ru=In?()=>fn.render(Mn,Nt,Qt):Rp(fn,Mn,Nt,Qt);await ru.ready;var su=[new Ji(1,1,1,1,.044),new Yt(.5,14,10),new cn(.5,.5,1,24).rotateX(Math.PI/2)],Qp=[new ln,new Yt(.5,7,5),new cn(.5,.5,1,8).rotateX(Math.PI/2)],vy=[Qp[0],new Yt(.5,5,3),new cn(.5,.5,1,6).rotateX(Math.PI/2)],cc=new Re,yy=new Ie,ct=new Float32Array(Ft.memory.buffer,Ft.parts(),2e4*17);function $p(i,e){let t=ct;cc.set(t[e+8]*t[e+5],-t[e+11]*t[e+6],t[e+14]*t[e+7],t[e+2],-t[e+9]*t[e+5],t[e+12]*t[e+6],-t[e+15]*t[e+7],-t[e+3],t[e+10]*t[e+5],-t[e+13]*t[e+6],t[e+16]*t[e+7],t[e+4],0,0,0,1),i.setMatrixAt(i.count,cc),i.setColorAt(i.count++,yy.setHex(t[e+1]))}var eu=[su[0],su[1],new cn(.5,.5,1,12).rotateX(Math.PI/2)].map(i=>{let e=new gn(i,xy,320);return e.frustumCulled=!1,e.castShadow=e.receiveShadow=!0,e.instanceMatrix.setUsage(To),Mn.add(e),e}),_y=zf(Mn);function My(i){for(let e of eu)e.count=0;for(let e=(i-4)*17;e<i*17;e+=17)$p(eu[ct[e]],e);for(let e of eu)e.visible=e.count>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}var ac=new wt;Mn.add(ac);var ou=[];function by(i){for(let o of ou)o&&(o.present=!1);let e=Ft.yardParts();for(let o of ac.children)o.dispose();ac.clear();let t=new Map,n=!1,r=i[3],s=i[4];for(let o=0;o<e*17;o+=17){let a=ct[o+1];if(a>=65792&&a<65803){let C=a-65792,R=ou[C]??=li(Ft,Mn,C);R.present=!0,R.group.position.set(ct[o+2],-ct[o+3],ct[o+4]),cc.set(ct[o+8],-ct[o+11],ct[o+14],0,-ct[o+9],ct[o+12],-ct[o+15],0,ct[o+10],-ct[o+13],ct[o+16],0,0,0,0,1),R.group.quaternion.setFromRotationMatrix(cc);continue}if(a===2649975)continue;let l=ct[o+2],c=ct[o+3],h=ct[o+4],u=ct[o];if(l===15900&&c===-45300&&u===2&&ct[o+5]===960&&(n=!0),n&&l===16373&&c===-45300&&h===146&&(n=!1),n||c<-39820&&c>-40090&&l>-3e3&&l<5340&&u===0&&Math.abs(l-r)<1700&&(ct[o+6]===183&&h===241||ct[o+6]===8&&h===218)||u===0&&ct[o+6]===94&&h===227&&c<-41600&&c>-41860&&Math.hypot(r-l,s-c)<3200)continue;let d=Math.hypot(r-l,s-c),p=Math.max(ct[o+5],ct[o+6],ct[o+7]),g=Math.min(ct[o+5],ct[o+6],ct[o+7]);if(d>3e3&&p/d<[.014,.007,.003,.0016][pt]||(In||pt===0)&&d>14500&&p<530)continue;let x=p>6400,m=u===1&&(a===3309655||a===1529924),f=a===5593440||a===6316388?1:a===13608058||a===13018234?2:(a===2307912||a===4543579||a===11714748)&&d<4200?4:(a===1273966||a===7947832||a===12010793||a===13255463)&&d<5100?3:0,_=In||x||m?0:u?d<850&&p<215&&pt>0?2:d>[1900,3450,6200,9700][pt]?0:1:d<[480,850,1260,1720][pt]&&g>3&&p<400?2:0,b=!x&&d<[2250,3750,5550,7600][pt]&&p>9&&h>1&&g>2,v=d<4300||x?0:1+(l>r?1:0)+(c>s?2:0),E=f*256+v*32+u*8+_*2+(b?1:0);t.has(E)||t.set(E,{layer:f,type:u,detail:_,shadow:b,ids:[]}),t.get(E).ids.push(o)}for(let{layer:o,type:a,detail:l,shadow:c,ids:h}of t.values()){let u=(l===2?su:l===1?Qp:vy)[a],d=new gn(u,Qt.surfaces[o],h.length);d.count=0,d.castShadow=c,d.receiveShadow=!0;for(let p of h)$p(d,p);d.computeBoundingSphere(),ac.add(d)}Qt.lamps(ct,e)}var au=-1,Gp=1e8,Wp=1e8,Xp=["KADAL STORES","COIR & CO.","MALABAR TEA","CASHEW HOUSE","SAGAR LODGE","CAFE MONSOON","SILK & SPICE","KUMAR STORES"],hu=new wt;Mn.add(hu);var tu=new Map;function qp(i,e,t,n,r,s,o){let a=i+o;if(!tu.has(a)){let d=function(){return(u=Math.imul(1664525,u)+1013904223>>>0)/4294967296},c=document.createElement("canvas");c.width=2048,c.height=256;let h=c.getContext("2d");h.scale(2,2),h.fillStyle=o,h.fillRect(0,0,1024,128),h.strokeStyle="#ffcf78",h.lineWidth=4,h.strokeRect(6,6,1012,116),h.fillStyle="#fff5df",h.textAlign="center",h.font="bold 73px Georgia",h.fillText(i,512,90,975);let u=874;for(let g=0;g<8200;g++)h.fillStyle=d()>.44?"#ead0aaa1":"#03130e80",h.globalAlpha=d()*.64,h.fillRect(d()*1024,d()*128,d()*2,d()*3);let p=new qi(c);p.colorSpace=Et,p.anisotropy=4,tu.set(a,new vn({map:p,roughness:.8,color:14205861,emissiveMap:p,emissive:4732450}))}let l=new je(Sy,tu.get(a));l.position.set(e,-t,n),l.scale.set(r,82,1),l.rotation.order="ZXY",l.rotation.x=Math.PI/2,l.rotation.z=s?0:Math.PI,hu.add(l)}var Sy=new hn;function wy(i){let e=i[12],t=i[13],n=i[91]+(i[25]===5?1e6+1e5*i[49]:0);if(!(au===n&&(Gp-e)**2+(Wp-t)**2<1450**2)&&(Gp=e,Wp=t,au=n,by(i),Ty(lc.lots,i,pt),Qt.plant(lc.lots,i,pt),hu.clear(),!i[79])){e>49e3&&t<-3e4&&qp("NEERAM COIR MILL",64200,-38510,546,1100,!1,"#914324");for(let[r,s,o,a,l,c,h]of lc.lots)if(!(Math.abs(s-e)>8500||Math.abs(o-t)>8500)&&(r===3||r===11||r===12)){let u=o===-39310&&r===3?{[-2220]:"HARBOUR ARMS",[-860]:"KAVERI MEALS",1860:"INLET MOTORS",3220:"MARIGOLD TAILORS"}[s]||Xp[h%8]:s===55600?"CAPE ROAD FUELS":s===-16450&&o===-45200?"NEERAM ICE WORKS":r===11?"MEERA RADIO WORKS":r===12?"NEERAM FERRY":Xp[h%8];qp(u,s+(r===11?123:0),o+(h<8?-1:1)*(l+63),288,Math.min(a*1.85,r===11?860:932),h>=8,r===11?"#105653":h%2?"#933f27":"#192f38")}}}var ws={KeyB:536870912,KeyT:134217728,KeyJ:268435456,KeyF:16777216,KeyQ:33554432,KeyN:67108864,KeyM:4096,Enter:8192,KeyC:16384,KeyW:1,KeyS:2,KeyA:4,KeyD:8,ShiftLeft:16,ShiftRight:16,Space:32,KeyE:64,KeyR:128,ArrowLeft:256,ArrowRight:512,ArrowUp:1024,ArrowDown:2048};for(let i=0;i<9;i++)ws["Digit"+(i+1)]=32768<<i;var tr=0,Fi=0,Vn=0,Ui=0,Ni=0,di=!1,Ty=Tp(Mn),lc=Hp(Ft,i=>{Vn|=i});addEventListener("keydown",i=>{i.key==="Escape"&&!qe("map").hidden&&(Vn|=4096),ws[i.code]&&!i.metaKey&&!i.ctrlKey&&(i.preventDefault(),Fi|=ws[i.code],i.repeat||(Vn|=ws[i.code]))});addEventListener("keyup",i=>{Fi&=~ws[i.code]});addEventListener("blur",()=>{di=!1,Fi=Vn=Ui=Ni=0});var nr=fn.domElement;nr.onwheel=i=>{Wt.active()&&(i.preventDefault(),Wt.zoom(i.deltaY))};nr.onpointerdown=i=>{nr.setPointerCapture(i.pointerId),di=!0};nr.onpointerup=nr.onpointercancel=()=>di=!1;nr.onpointermove=i=>{di&&Wt.active()?Wt.orbit(i.movementX*.009,i.movementY*.006):di&&(Ui+=i.movementX*.006,Ni+=i.movementY*.005)};qe("expand").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();document.fullscreenEnabled||(qe("expand").hidden=!0);var uc=[[["WASD","Move"],["Shift","Run"],["Space","Climb"],["E","Ride"],["T","Talk"],["U","Punch"],["X","Draw"],["Tab","Gear"],["\u2191","Phone"]],[["W / S","Throttle / reverse"],["A / D","Steer"],["Space","Brake"],["E","Get off"],["Tab","Gear"],["\u2191","Phone"]]];uc.push([["WASD","Move"],["Shift","Run"],["R","Back to stairs"]]);uc.push([["Click","Fire"],["Right drag","Look"],["R","Reload"],["Z","Switch"],["X","Holster"]]);uc.push([["W / S","Drive / reverse"],["A / D","Steer"],["Space","Brake"],["Shift","Horn"],["E","Exit"]]);var nu=["","<b>Space</b> Climb ledge","<b>E</b> Get off","","Climbing\u2026","Brake or find more space","<b>E</b> Ride motorbike","<b>E</b> Drive car","<b>E</b> Exit car","Stop and find a clear door","<b>E</b> Hail car","Car stopping \xB7 approach a door","<b>U</b> Punch"],xt=new Float32Array(Ft.memory.buffer,Ft.statusData(),103),Yp=Zf(Ft,xt,Mn,Wt,()=>{Fi=Vn=Ui=Ni=0,di=!1}),Ur=wp(Ft,Mn,Wt,nr,Nt,xt,()=>{Fi=Vn=Ui=Ni=0,di=!1}),kn=Ur.s,Ts=document.createElement("div");Ts.id="marque";Ts.hidden=!0;qe("hud").append(Ts);var Zp=-1,Kp=-1,Ss=yp(Ft,Mn,Wt);function Go(i){i!==pt&&(pt=i,Di=1,Ho=Vo=0,In||Jl(i).catch(()=>{qe("err").textContent="Unable to load higher resolution materials."})),fn.shadowMap.type=i>=2?cs:Ja,au=-1,hc();let e=Qt.sun.shadow,t=[768,1536,2560,4096][pt];e.mapSize.x!==t&&(e.mapSize.set(t,t),e.map&&(e.map.dispose(),e.map=null)),document.querySelectorAll("#quality button[data-level]").forEach((r,s)=>r.setAttribute("aria-pressed",String(s===i)));let n=fn.domElement;qe("renderSize").textContent="3D view  \xB7  "+n.width+" \xD7 "+n.height+" px";try{In||localStorage.setItem("signal.graphics",String(i))}catch{}}var ui=qe("quality");function em(){ui.hidden&&(xt[16]||xt[25]||!qe("saves").hidden)||(di=!1,Fi=Vn=Ui=Ni=0,ui.hidden=!ui.hidden,qe("hud").inert=!ui.hidden,ui.hidden||Go(pt))}qe("openQuality").onclick=qe("backQuality").onclick=em;qe("monitor").onclick=()=>{zo=!zo,qe("monitor").setAttribute("aria-pressed",String(zo)),qe("perf").hidden=!zo};for(let i of document.querySelectorAll("#quality button[data-level]"))i.onclick=()=>Go(+i.dataset.level);var jp=Ep(Nt,nr,Ft.lensRange,()=>!xt[16]&&!xt[25]&&!xt[79]&&ui.hidden&&qe("saves").hidden,()=>(di=!1,Fi=Vn=Ui=Ni=0,Wt.active()&&Wt.toggle(xt),{yaw:xt[9],pitch:xt[15],aim:xt[97]>=0?129:xt[10]?120:112,distance:xt[97]>=0?710:xt[10]?464:310}),uu);addEventListener("keydown",i=>{if(!(i.ctrlKey||i.metaKey||i.altKey)){if(ui.hidden&&qe("saves").hidden){if((xt[97]>=0||kn[0]||kn[3])&&i.code==="KeyV")return;if(i.code==="KeyV"||Wt.active()&&i.code==="Escape"){i.repeat||Wt.toggle(xt);return}Wt.active()&&ws[i.code]&&Wt.toggle(xt)}if(i.code==="KeyG"||!ui.hidden){if(i.stopImmediatePropagation(),i.repeat)return;(i.code==="KeyG"||i.code==="Escape")&&em(),/^Digit[1234]$/.test(i.code)&&Go(Number(i.code.slice(-1))-1)}else i.code==="KeyH"&&!i.repeat&&!xt[25]&&!xt[16]&&qe("saves").hidden&&qe("hud").classList.toggle("clearView")}},!0);var lu=qe("adaptive");lu.setAttribute("aria-pressed",String(Fr));lu.onclick=()=>{Fr=!Fr,lu.setAttribute("aria-pressed",String(Fr));try{localStorage.setItem("signal.adaptive",Fr?"on":"off")}catch{}Di=1,Vo=Ho=0,Go(pt)};Go(pt);Ap();var Jp=["Local time","Monsoon","Moonlight"];function uu(){xt[16]||xt[25]||!ui.hidden||!qe("saves").hidden||xt[79]||(tr=(tr+1)%3,qe("weather").setAttribute("aria-label",Jp[tr]+"  \xB7  P"),qe("forecast").textContent=Jp[tr],qe("forecast").getAnimations().forEach(i=>i.cancel()),qe("forecast").animate([{opacity:1},{opacity:0}],{duration:200,delay:1050,fill:"backwards"}))}qe("weather").onclick=uu;addEventListener("keydown",i=>{i.code==="KeyP"&&!i.repeat&&!i.ctrlKey&&!i.metaKey&&uu()});var Ay=kp(Ft,i=>{Vn|=i}),Nr=performance.now(),Li=-1,Rn=-1,Ey=Op(Ft,xt,()=>{Fi=Vn=Ui=Ni=0,di=!1,Li=-1,Nr=performance.now()});function ko(i){if(Yp.open()||!ui.hidden||Ey()){Ur.stop(),Nr=i,requestAnimationFrame(ko);return}if(jp.active()){Ur.stop(),Nr=i,jp.show(xt,(l,c,h)=>{Qt.update(xt,Nt,In?0:pt,tr,kn[880]),ru(pt,!1,!1,l,c,h)}),requestAnimationFrame(ko);return}let e=i-Nr;my(e),e>0&&e<300&&(oc=oc?.92*oc+.08*1e3/e:1e3/e);let t=Ft.update(Math.max((i-Nr)*.001,0),Fi|Vn,Ui,Ni,...Ur.args(tr));Nr=i,Ui=Ni=Vn=0,My(t),Ft.statusData(),Ft.walkers();let n=xt;if(_y(n),Ft.traffic(),Yp.tick(kn,Ss.buffer),lc.show(n,kn,Ss.buffer),n[16]){Ur.stop(),requestAnimationFrame(ko);return}wy(n),qe("radar").style.visibility=n[79]?"hidden":"",qe("journal").style.display=n[79]?"none":"",qe("area").textContent=n[79]?"Relay room":qe("area").textContent,Nt.position.set(n[0],-n[1],n[2]),Nt.lookAt(n[3],-n[4],n[5]),Wt.pose(n,Nt,kn[21]);let r=n[100]?51+Math.min(13,n[7]*.0024):n[97]>=0?55+Math.min(7,n[7]*.0032):kn[10]>=0?39:kn[0]?kn[894]?39:46:Wt.active()?47:n[25]?57:50.6+Math.min(1,n[7]/1260)*7;Nt.fov!==r&&(Nt.fov=r,Nt.updateProjectionMatrix()),n[10]&&!n[25]&&!Wt.active()&&Nt.rotateZ(n[95]*-.036),Qt.update(n,Nt,In?0:pt,tr,kn[880],Wt.active()),Ur.people(pt),Ss.sync(n,pt),Uo.value.set(Qt.sun.position.x-Qt.sun.target.position.x,Qt.sun.position.y-Qt.sun.target.position.y,Qt.sun.position.z-Qt.sun.target.position.z,0),Uo.value.normalize(),Uo.value.w=Math.min(1.2,Qt.sun.intensity/5.4),$i.value=mt.clamp($i.value+(Qt.uniforms.rain.value>$i.value?.1:-.033)*Math.min(.1,Math.max(0,e*.001)),0,1);for(let l of ou)if(l&&(l.group.visible=l.present&&l.group.position.distanceTo(Nt.position)<[2750,4450,6400,8200][pt],l.group.visible)){let c=Math.hypot(l.group.position.x-n[12],l.group.position.y+n[13]);l.idle(i*.001,l.group.position.distanceTo(Nt.position),0,c<620?gy.set(n[12],-n[13],n[11]+150):null)}let s=n[100],o=n[101];(s!==Zp||o!==Kp)&&(Li=-1,Zp=s,Kp=o,Ts.hidden=!s,Ts.textContent=Pr[s],Ts.dataset.car=s),(Li!==n[6]||Li===-1||n[29])&&(Li=n[29]?-1:n[79]?0:n[6],qe("prompt").innerHTML=nu[Li]||"",qe("prompt").style.display=nu[Li]?"flex":"none",Li===7&&o&&(qe("prompt").innerHTML="<b>E</b> Drive "+Pr[o]),Li===10&&o&&(qe("prompt").innerHTML="<b>E</b> Hail "+Pr[o])),n[6]===7&&Ss.buffer[1]>=0&&Ss.buffer[8+12*Ss.buffer[1]+9]&&(qe("prompt").innerHTML="<b>E</b> Board\u3000<b>Shift E</b> Pull driver out"),s===9&&n[6]===8&&(qe("prompt").innerHTML="<b>E</b> Disembark at Fish landing"),s&&s<4&&n[97]!==34&&n[6]===8&&(qe("prompt").innerHTML=n[7]<2?"<b>E</b> Exit &nbsp; <b>C</b> Change supercar":nu[8]),Rn!==(n[79]?2:n[97]>=0?4:kn[0]?3:n[10])&&(Rn=n[79]?2:n[97]>=0?4:kn[0]?3:n[10],qe("keys").innerHTML=uc[Rn].map(([l,c])=>"<span><b>"+l+"</b>"+c+"</span>").join("")+(Rn===3?"":'<span id="view"><b>\u2194</b> Look</span>')),qe("dash").hidden=Rn!==1&&Rn!==4;let a=qe("dash").querySelector("svg");if(a.dataset.kind!==String(s?5:Rn)&&(a.dataset.kind=s?5:Rn,a.querySelectorAll("text").forEach((l,c)=>l.textContent=c*(s&&s<4?40:Rn===4?20:10))),Rn===1||Rn===4){let l=n[7]*.036;qe("speed").textContent=(Rn===4?n[98]<-2?"R  ":n[7]<2?"P  ":"D  ":"")+Math.round(l)+" km/h",qe("pointer").setAttribute("transform","rotate("+(Math.min(240,l*(s&&s<4?1:Rn===4?2:4))-120)+")")}Nt.updateMatrixWorld(),n[96]=+(!n[79]&&tr===1),Ay(n,Nt),Ur.draw(),ru(pt,Wt.active()||!!n[25],n[79]&&n[92]<0),zo&&(qe("perf").textContent=(In?"CPU \xB7 ":"")+["Low","Medium","High","Ultra"][pt]+" \xB7 "+Math.round(oc)+" FPS \xB7 "+Math.round(fn.info.render.triangles/1e3)+"k tris"),qe("err").textContent="",requestAnimationFrame(ko)}ko(Nr);window.neeram.load&&qe("saveButton").click();delete window.neeram;
