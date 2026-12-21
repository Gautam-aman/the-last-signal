import * as T from 'three';
// Character surfaces and small involuntary motion. Everything here is generated
// at start-up from the existing character meshes: no extra downloads.
// Bind space is centimetres with x forward, y to the character's left and z up.

// Shared by every character: 0 dry, 1 soaked. Display.js eases it with the monsoon.
export const wetness={value:0};
const ramp=(v,a,b)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t)};
const warned=new Set();
function swap(src,from,to){
 if(src.includes(from))return src.replace(from,to);
 if(!warned.has(from)){warned.add(from);console.warn('Flesh: shader hook missing',from.slice(0,48))}
 return src;
}

// Eye centres, radius and the iris centroid from the Iris part of a .bin cast file.
const frames=new Map();
export function landmarks(bytes,role){
 if(frames.has(role))return frames.get(role);
 const dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),decode=new TextDecoder();
 const count=dv.getUint32(4,true);let k=8,frame=null;
 for(let i=0;i<count&&!frame;i++){
   const name=decode.decode(bytes.subarray(k,k+16)).split('\0')[0];k+=16;
   const n=dv.getUint32(k,true),indices=dv.getUint32(k+4,true);k+=8;
   if(name==='Iris'){
     const side=[0,1].map(()=>({lo:1e9,hi:-1e9,front:-1e9,y:0,x:0,z:0,c:0}));
     for(let j=0;j<n;j++){
       const o=k+j*64,x=dv.getFloat32(o,true),y=dv.getFloat32(o+4,true),z=dv.getFloat32(o+8,true);
       const s=side[y>0?0:1];
       s.lo=Math.min(s.lo,z);s.hi=Math.max(s.hi,z);s.front=Math.max(s.front,x);s.x+=x;s.y+=y;s.z+=z;s.c++;
     }
     const eyes=side.map(s=>{const r=(s.hi-s.lo)/2;return {r,center:new T.Vector3(s.front-r*.96,s.y/s.c,(s.hi+s.lo)/2)}});
     const mid=new T.Vector3((side[0].x+side[1].x)/(side[0].c+side[1].c),0,(side[0].z+side[1].z)/(side[0].c+side[1].c));
     frame={eyes,mid,radius:(eyes[0].r+eyes[1].r)/2,between:eyes[0].center.clone().add(eyes[1].center).multiplyScalar(.5)};
   }
   k+=n*64+indices*2;
 }
 frame??={eyes:[{r:1.5,center:new T.Vector3(9.6,3,155)},{r:1.5,center:new T.Vector3(9.6,-3,155)}],mid:new T.Vector3(10.5,0,155),radius:1.5,between:new T.Vector3(9.6,0,155)};
 frames.set(role,frame);return frame;
}

// A tileable micro-relief map: pores, fine crossing creases and soft undulation.
// RGB is a tangent-space normal, alpha marks cavities for roughness and occlusion.
let pores=null;
export function poreMap(){
 if(pores)return pores;
 const N=512,h=new Float32Array(N*N),cav=new Float32Array(N*N);
 let seed=91731;
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const wrap=v=>(v%N+N)%N;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const u=x/N*6.2831853,v=y/N*6.2831853;
   h[y*N+x]=.22*Math.sin(3*u+1.3)*Math.sin(2*v+.4)+.14*Math.sin(5*u+2*v+.7)+.11*Math.sin(7*v-3*u+2.1)+.06*Math.sin(11*u-9*v+.3);
 }
 // Crossing skin furrows in two families, slightly curved.
 for(let i=0;i<1700;i++){
   const fam=i%2,angle=(fam?.72:-.64)+(rnd()-.5)*.5,len=8+rnd()*30,depth=.16+rnd()*.22;
   let px=rnd()*N,py=rnd()*N;const bend=(rnd()-.5)*.05;let a=angle;
   for(let s=0;s<len;s+=.7){
     a+=bend;px+=Math.cos(a)*.7;py+=Math.sin(a)*.7;
     const taper=Math.sin(Math.PI*s/len);
     for(let oy=-2;oy<=2;oy++)for(let ox=-2;ox<=2;ox++){
       const cx=Math.round(px)+ox,cy=Math.round(py)+oy;
       const dx=cx-px,dy=cy-py,across=-dx*Math.sin(a)+dy*Math.cos(a);
       const w=Math.exp(-across*across*1.6)*taper*depth*(Math.abs(dx)+Math.abs(dy)<3.2?1:0)*.35;
       const id=wrap(cy)*N+wrap(cx);h[id]-=w;cav[id]+=w*1.4;
     }
   }
 }
 // Pores: shallow dimples with a faint raised rim.
 for(let i=0;i<6800;i++){
   const cx=rnd()*N,cy=rnd()*N,r=.8+rnd()*1.5,depth=.45+rnd()*.75,R=Math.ceil(r*2.6);
   for(let oy=-R;oy<=R;oy++)for(let ox=-R;ox<=R;ox++){
     const gx=Math.floor(cx)+ox,gy=Math.floor(cy)+oy,dx=gx-cx,dy=gy-cy,d2=(dx*dx+dy*dy)/(r*r);
     const pit=Math.exp(-d2*1.3)*depth,rim=Math.exp(-((Math.sqrt(d2)-1.45)**2)*3)*.025*depth;
     const id=wrap(gy)*N+wrap(gx);h[id]+=rim-pit;cav[id]+=pit;
   }
 }
 const bytes=new Uint8Array(N*N*4),k=.9;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){
   const dx=(h[y*N+wrap(x+1)]-h[y*N+wrap(x-1)])*k,dy=(h[wrap(y+1)*N+x]-h[wrap(y-1)*N+x])*k;
   const l=Math.hypot(dx,dy,1),i=(y*N+x)*4;
   bytes[i]=Math.round((-dx/l*.5+.5)*255);bytes[i+1]=Math.round((-dy/l*.5+.5)*255);bytes[i+2]=Math.round((1/l*.5+.5)*255);
   bytes[i+3]=Math.round(Math.min(1,cav[y*N+x]*.75)*255);
 }
 pores=new T.DataTexture(bytes,N,N,T.RGBAFormat);
 pores.wrapS=pores.wrapT=T.RepeatWrapping;pores.magFilter=T.LinearFilter;
 pores.minFilter=T.LinearMipmapLinearFilter;pores.generateMipmaps=true;pores.anisotropy=4;
 pores.repeat.set(16,16);pores.needsUpdate=true;
 return pores;
}

// Per-vertex face regions in bind space, measured from the eyes:
// x translucency (ears, nostrils, fingers), y oily T-zone, z lips, w flushed areas.
export function fleshRegions(g,frame){
 const p=g.attributes.position,n=p.count,out=new Float32Array(n*4),hair=new Float32Array(n*2),E=frame.mid;
 const box=(v,a,b,s)=>ramp(v,a-s,a+s)*(1-ramp(v,b-s,b+s));
 for(let i=0;i<n;i++){
   const dx=p.getX(i)-E.x,ay=Math.abs(p.getY(i)),dz=p.getZ(i)-E.z;
   const ear=ramp(ay,6.3,7.6)*box(dx,-13.5,-4.5,1.2)*box(dz,-7.5,2.8,1.2)*(ay<11.5?1:0);
   const nose=Math.exp(-((dx-3.)**2/3.4+ay*ay/2.8+(dz+3.6)**2/2.6));
   const hand=ramp(ay,36,41)*(dz<-40?1:0);
   const fore=box(dz,1.6,8.5,1.2)*box(ay,0,4.6,1.4)*ramp(dx,-6.5,-3.5);
   const bridge=box(dz,-4.6,1.8,.8)*box(ay,0,1.9,.6)*ramp(dx,.3,1.3);
   const chin=box(dz,-11.4,-8.7,.7)*box(ay,0,2.7,.8)*ramp(dx,-1.2,.4);
   const lips=box(dz,-8.4,-5.8,.35)*box(ay,0,2.55,.5)*ramp(dx,.5,1.6);
   const cheek=Math.exp(-((dx-.4)**2/5+(ay-3.9)**2/4.4+(dz+2.6)**2/4.4));
   out[i*4]=Math.min(1,ear+.7*nose+.5*hand);
   out[i*4+1]=Math.min(1,fore+bridge+.6*chin)*(1-lips);
   out[i*4+2]=lips;
   out[i*4+3]=Math.min(1,.85*cheek+.7*nose+.55*ear);
   // Beard: chin, jaw and the lower cheeks; moustache on the upper lip.
   const jaw=box(dz,-14.5,-6.4,1.)*ramp(dx,-8.5,-5.5)*(1-ramp(ay,6.2,7.2));
   const cheeks=box(dz,-6.8,-3.4,.9)*box(ay,3.1,6.4,.7)*ramp(dx,-7,-4.5);
   const lip=box(dz,-6.1,-4.6,.45)*box(ay,0,3.1,.45)*ramp(dx,.4,1.3);
   hair[i*2]=Math.min(1,jaw+cheeks)*(1-lips);
   hair[i*2+1]=lip*(1-lips*.8);
 }
 g.setAttribute('flesh',new T.BufferAttribute(out,4));
 g.setAttribute('stubble',new T.BufferAttribute(hair,2));
}

// Smooth strand directions for anisotropic hair highlights. Strands fall away
// from the crown; a long braid hangs straight below the nape.
export function hairFlow(g,frame){
 const p=g.attributes.position,nr=g.attributes.normal,n=p.count,t=new Float32Array(n*4),E=frame.mid;
 const C=new T.Vector3(E.x-6.5,0,E.z+10.5),d=new T.Vector3(),N=new T.Vector3(),down=new T.Vector3(-.22,0,-1).normalize();
 for(let i=0;i<n;i++){
   d.set(p.getX(i),p.getY(i),p.getZ(i)).sub(C).normalize();
   const tail=ramp(p.getZ(i)-E.z,-5,-10)*ramp(p.getX(i)-E.x,-11,-15);
   d.lerp(down,tail).normalize();
   N.set(nr.getX(i),nr.getY(i),nr.getZ(i));
   d.addScaledVector(N,-d.dot(N));
   if(d.lengthSq()<1e-6)d.set(0,0,1).cross(N);
   d.normalize();t.set([d.x,d.y,d.z,1],i*4);
 }
 g.setAttribute('tangent',new T.BufferAttribute(t,4));
}

// A relative morph target that lifts the chest along its normals.
export function breathing(g,frame){
 const p=g.attributes.position,nr=g.attributes.normal,n=p.count,out=new Float32Array(n*3),E=frame.mid;
 let any=false;
 for(let i=0;i<n;i++){
   const dz=p.getZ(i)-E.z,ay=Math.abs(p.getY(i)),nx=nr.getX(i);
   const w=ramp(dz,-50,-38)*ramp(dz,-15,-26)*ramp(ay,17,10)*ramp(nx,.02,.55);
   if(w<=0)continue;any=true;
   out[i*3]=nr.getX(i)*.42*w;out[i*3+1]=nr.getY(i)*.42*w;out[i*3+2]=nr.getZ(i)*.42*w+.14*w;
 }
 if(!any)return -1;
 g.morphAttributes.position??=[];
 g.morphAttributes.position.push(new T.BufferAttribute(out,3));
 g.morphTargetsRelative=true;
 return g.morphAttributes.position.length-1;
}

// Skin: wrapped red-shifted diffuse, colour-bleeding shadow edges, light through
// thin ears and nostrils, two specular lobes and pore cavities.
export function skinShading(s,beard){
 const pars=T.ShaderChunk.lights_physical_pars_fragment;
 const a=pars.indexOf('void RE_Direct_Physical('),b=pars.indexOf('void RE_IndirectDiffuse_Physical(');
 if(a<0||b<0){console.warn('Flesh: skin lighting hook missing');return}
 const direct=`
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
`;
 const chunk=pars.slice(0,a)+direct+pars.slice(b);
 let begin=T.ShaderChunk.lights_fragment_begin;
 for(const kind of ['Point','Spot','Directional']){
   const call=`get${kind}LightInfo( ${kind.toLowerCase()}Light, `;
   const at=begin.indexOf(call);
   if(at<0)continue;
   const end=begin.indexOf(';',at)+1;
   begin=begin.slice(0,end)+' skinLit = directLight.color;'+begin.slice(end);
 }
 begin=swap(begin,'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;',`
		if ( directLight.visible && receiveShadow ) {
			float skinShadow = getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] );
			float skinOuter = skinShadow;
			if ( vFlesh.x > .01 || dot( geometryNormal, directLight.direction ) < .32 ) skinOuter = getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias - .0009, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] );
			directLight.color *= pow( vec3( skinShadow ), vec3( .6, 1., 1.22 ) );
			skinLit *= skinOuter;
		}`);
 s.uniforms.beard={value:beard};s.uniforms.wet=wetness;
 s.vertexShader='attribute vec4 flesh;attribute vec2 stubble;\nvarying vec4 vFlesh;varying vec2 vStubble;\n'+swap(s.vertexShader,'#include <begin_vertex>','#include <begin_vertex>\nvFlesh=flesh;vStubble=stubble;');
 s.fragmentShader='varying vec4 vFlesh;varying vec2 vStubble;uniform vec4 beard;uniform float wet;\n'+s.fragmentShader
   .replace('#include <lights_physical_pars_fragment>',chunk)
   .replace('#include <lights_fragment_begin>',begin)
   .replace('#include <map_fragment>',`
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
   `)
   .replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=mix(mix(mix(.6,.47,vFlesh.y),.36,vFlesh.z)+.12*poreCavity,.78,beardHair);
     roughnessFactor*=1.-.45*wet;
     skinPore=poreCavity;
   `);
}

// Eyes: a natural brown iris with a limbal ring, a softer sclera, a wet cornea,
// lid shadow, and a gaze rotation about each eyeball centre before skinning.
export function eyeShading(s,frame,gaze,iris){
 Object.assign(s.uniforms,{gaze,eyeA:{value:frame.eyes[0].center},eyeB:{value:frame.eyes[1].center},eyeR:{value:frame.radius},irisInner:{value:iris[0]},irisOuter:{value:iris[1]}});
 const turn=`
   uniform vec4 gaze;uniform vec3 eyeA,eyeB;varying vec3 vEye;
   vec3 eyeTurn(vec3 d,vec2 g){
     float cy=cos(g.x),sy=sin(g.x),cp=cos(g.y),sp=sin(g.y);
     d=vec3(d.x*cp-d.z*sp,d.y,d.x*sp+d.z*cp);
     return vec3(d.x*cy-d.y*sy,d.x*sy+d.y*cy,d.z);
   }
 `;
 s.vertexShader=turn+swap(swap(s.vertexShader,'#include <beginnormal_vertex>','#include <beginnormal_vertex>\nobjectNormal=eyeTurn(objectNormal,position.y>0.?gaze.xy:gaze.zw);'),
   '#include <begin_vertex>',`#include <begin_vertex>
   vec3 eyeC=transformed.y>0.?eyeA:eyeB;
   transformed=eyeC+eyeTurn(transformed-eyeC,transformed.y>0.?gaze.xy:gaze.zw);
   vEye=transformed-eyeC;`);
 s.fragmentShader='uniform vec3 irisInner,irisOuter;uniform float eyeR;varying vec3 vEye;\n'+swap(swap(s.fragmentShader,'#include <map_fragment>',`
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
  `),'#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=mix(.32,.5,irisMask);
   vec3 eyeLocal=vEye/eyeR;
   float lid=smoothstep(.12,.8,eyeLocal.z)*.46+smoothstep(.5,.95,abs(eyeLocal.y))*.2+(1.-smoothstep(-.85,-.35,eyeLocal.z))*.14;
  `).replace('#include <lights_physical_fragment>',`
   #include <lights_physical_fragment>
   material.clearcoat*=.2*max(0.,1.-lid*1.6);
  `).replace('#include <opaque_fragment>',`
   outgoingLight*=1.-lid;
   float glint=smoothstep(.9962,.9993,dot(normal,normalize(vec3(-.13,.27,1.))));
   outgoingLight+=vec3(.95,.9,.82)*glint*.55*(1.-smoothstep(.15,.45,lid));
   #include <opaque_fragment>
  `);
}

// Hair: strand clumps across the flow direction, varied per strand, faded where
// they would alias. The veil pass keeps only the translucent fringe.
export function hairShading(s,frame,veil){
 s.uniforms.hairCrown={value:new T.Vector3(frame.mid.x-6.5,0,frame.mid.z+10.5)};
 s.uniforms.hairNape={value:frame.mid.z};s.uniforms.wet=wetness;
 s.vertexShader='varying vec3 vHairP;\n'+swap(s.vertexShader,'#include <begin_vertex>','#include <begin_vertex>\nvHairP=position;');
 s.fragmentShader='uniform vec3 hairCrown;uniform float hairNape,wet;varying vec3 vHairP;\n'+swap(swap(s.fragmentShader,'#include <map_fragment>',`
   #include <map_fragment>
   vec3 hq=vHairP-hairCrown;
   float tail=(1.-smoothstep(-10.,-5.,vHairP.z-hairNape))*(1.-smoothstep(-15.,-11.,vHairP.x-hairCrown.x-6.5));
   float lane=mix(atan(hq.y,hq.x)*150.,vHairP.y*9.,tail);
   float fade=1.-smoothstep(.25,.9,fwidth(lane));
   float strand=fract(sin(floor(lane)*91.17+floor(lane*.31)*7.3)*4317.3);
   float clump=.5+.5*sin(lane*.21+strand*1.7);
   diffuseColor.rgb*=mix(1.,.72+.42*strand*clump+.12*clump,fade)*(1.-.32*wet);
  `),'#include <roughnessmap_fragment>',`
   #include <roughnessmap_fragment>
   roughnessFactor=clamp(roughnessFactor*mix(1.,.82+.36*strand,fade)*(1.-.42*wet),.14,.9);
  `);
 if(veil)s.fragmentShader=swap(s.fragmentShader,'#include <alphatest_fragment>','if(diffuseColor.a>=.5||diffuseColor.a<.035)discard;');
}

// Involuntary motion for one actor: blinks with irregular timing, saccades,
// glances toward a nearby target, head turns and breathing.
export function vitality(seed){
 let s=(Math.imul(seed+7,2654435761)>>>0)||1;
 const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
 let last=-1,blinkStart=-9,nextBlink=.6+rnd()*2.4,nextSaccade=0,ox=0,oy=0;
 let eyeYaw=0,eyePitch=0,headYaw=0,headPitch=0,phase=rnd()*6.283,rate=.24+rnd()*.05;
 let attending=false,until=0,nextGlance=1+rnd()*3,voice=0;
 const state={blink:0,eyeYaw:0,eyePitch:0,headYaw:0,headPitch:0,breath:0,brow:0};
 return function(now,want,talking=false,headRoom=0,mouth=0){
   const dt=last<0?0:Math.min(.1,Math.max(0,now-last));last=now;
   if(now>=nextBlink){blinkStart=now;nextBlink=now+(rnd()<.14?.3:1.9+rnd()*4.3)}
   const b=now-blinkStart;
   let blink=b<.065?b/.065:b<.1?1:b<.23?1-(b-.1)/.13:0;
   blink=blink*blink*(3-2*blink);
   if(want&&(talking||now>=nextGlance)){
     if(talking){attending=true;until=now+1}
     else{attending=rnd()<.6;until=now+1.1+rnd()*2.9;nextGlance=until+1.4+rnd()*4.5}
   }
   if(!want||now>until)attending=false;
   const wy=attending?want[0]:0,wp=attending?want[1]:0;
   const hy=headRoom*T.MathUtils.clamp(wy*.62,-.5,.5),hp=headRoom*T.MathUtils.clamp(wp*.4,-.22,.22);
   headYaw+=(hy-headYaw)*Math.min(1,dt*3.6);headPitch+=(hp-headPitch)*Math.min(1,dt*3.6);
   if(now>=nextSaccade){
     const ny=(rnd()-.5)*(talking?.07:.16),np=(rnd()-.5)*(talking?.04:.08);
     if(Math.hypot(ny-ox,np-oy)>.11&&rnd()<.3)nextBlink=Math.min(nextBlink,now+.02);
     ox=ny;oy=np;nextSaccade=now+(talking?.35+rnd()*1.1:.5+rnd()*2.4);
   }
   const ty=T.MathUtils.clamp(wy-headYaw+ox,-.42,.42),tp=T.MathUtils.clamp(wp-headPitch+oy,-.24,.22);
   eyeYaw+=(ty-eyeYaw)*Math.min(1,dt*26);eyePitch+=(tp-eyePitch)*Math.min(1,dt*26);
   // Stressed syllables lift the brows and nod the head a little.
   voice+=(mouth*1.35-voice)*Math.min(1,dt*(mouth*1.35>voice?9:2.4));
   phase+=dt*6.2832*rate;
   const breath=.5+.5*Math.sin(phase);
   state.blink=.09+.91*blink;state.eyeYaw=eyeYaw;state.eyePitch=eyePitch-blink*.05;
   state.headYaw=headYaw;state.headPitch=headPitch-(talking?Math.min(.06,voice*.05):0);state.breath=breath*breath*(3-2*breath);
   state.brow=talking?Math.min(.85,voice):0;
   return state;
 };
}

// Cloth: a softer terminator for fibre scattering and broad creases pinned to
// the garment in bind space, applied with derivative bump mapping.
export function clothShading(s,drape=.2){
 s.uniforms.drape={value:drape};s.uniforms.wet=wetness;
 s.vertexShader='varying vec3 vClothP;\n'+swap(s.vertexShader,'#include <begin_vertex>','#include <begin_vertex>\nvClothP=position;');
 const pars=swap(T.ShaderChunk.lights_physical_pars_fragment,'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
   'reflectedLight.directDiffuse += saturate( ( dot( geometryNormal, directLight.direction ) + .26 ) / 1.26 ) * directLight.color * BRDF_Lambert( material.diffuseColor );');
 s.fragmentShader=`uniform float drape,wet;varying vec3 vClothP;
float clothHash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
float clothNoise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(clothHash(i),clothHash(i+vec3(1.,0.,0.)),f.x),mix(clothHash(i+vec3(0.,1.,0.)),clothHash(i+vec3(1.,1.,0.)),f.x),f.y),
            mix(mix(clothHash(i+vec3(0.,0.,1.)),clothHash(i+vec3(1.,0.,1.)),f.x),mix(clothHash(i+vec3(0.,1.,1.)),clothHash(i+vec3(1.,1.,1.)),f.x),f.y),f.z);
}
`+swap(swap(swap(s.fragmentShader.replace('#include <lights_physical_pars_fragment>',pars),'#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb*=1.-.3*wet;'),'#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor*=1.-.28*wet;'),'#include <clearcoat_normal_fragment_begin>',`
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
 #include <clearcoat_normal_fragment_begin>`);
}

// Sun direction (xyz, world) and strength (w), refreshed by Display.js.
export const sunlight={value:new T.Vector4(.92,.373,.076,1)};
// Fine stray hairs over the crown, attached to the head joint. Each strand is
// a camera-facing ribbon that glows when the sun is behind it.
const strandCache=new WeakMap();
export function flyaways(g,frame,count,seed,tint){
 let geo=strandCache.get(g)?.get(count);
 if(!geo){
   const p=g.attributes.position,nr=g.attributes.normal,tg=g.attributes.tangent,si=g.attributes.skinIndex,sw=g.attributes.skinWeight;
   const E=frame.mid,C=new T.Vector3(E.x-6,0,E.z+1),roots=[];
   for(let i=0;i<p.count;i++){
     let w=0;for(let c=0;c<4;c++)if(si.getComponent(i,c)===2)w+=sw.getComponent(i,c);
     // Crown, sides and back only: nothing grows from the front hairline.
     if(w<.95||p.getZ(i)<E.z-4||p.getX(i)>E.x-5.5)continue;
     if((p.getX(i)-C.x)*nr.getX(i)+(p.getY(i)-C.y)*nr.getY(i)+(p.getZ(i)-C.z)*nr.getZ(i)<=0)continue;
     roots.push(i);
   }
   let s=(Math.imul(seed+11,2654435761)>>>0)||3;
   const rnd=()=>((s=Math.imul(s,1664525)+1013904223>>>0)/4294967296);
   const steps=6,pos=[],dir=[],strand=[],index=[];let guard=count*4;
   const P=new T.Vector3(),N=new T.Vector3(),F=new T.Vector3(),B=new T.Vector3(),Q=new T.Vector3(),R=new T.Vector3();
   for(let k=0;k<count&&roots.length;k++){
     const i=roots[Math.floor(rnd()*roots.length)];
     P.set(p.getX(i),p.getY(i),p.getZ(i));N.set(nr.getX(i),nr.getY(i),nr.getZ(i)).normalize();
     F.set(tg.getX(i),tg.getY(i),tg.getZ(i)).normalize();B.crossVectors(N,F);
     const len=1.6+rnd()*4.4,lift=.45+rnd()*1.9,drift=(rnd()-.5)*1.4,curl=(rnd()-.5)*1.1,base=pos.length/3;
     const pts=[];
     for(let j=0;j<=steps;j++){
       const u=j/steps;
       pts.push(Q.copy(P).addScaledVector(N,.05+lift*u*u).addScaledVector(F,len*u).addScaledVector(B,drift*u*u+curl*Math.sin(u*3.1)*.35).add(R.set(0,0,-.25*u*u*len*.3)).clone());
     }
     // Drop any strand that would hang in front of the face.
     if(pts.some(q=>q.x>E.x-3.5&&q.z<E.z+9)){k--;if(--guard<0)break;continue}
     for(let j=0;j<=steps;j++){
       const a=pts[Math.max(0,j-1)],b=pts[Math.min(steps,j+1)];
       Q.subVectors(b,a).normalize();
       for(const side of [-1,1]){pos.push(pts[j].x,pts[j].y,pts[j].z);dir.push(Q.x,Q.y,Q.z);strand.push(j/steps,side)}
       if(j<steps){const v=base+j*2;index.push(v,v+1,v+2,v+1,v+3,v+2)}
     }
   }
   geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
   geo.setAttribute('dir',new T.Float32BufferAttribute(dir,3));
   geo.setAttribute('strand',new T.Float32BufferAttribute(strand,2));
   geo.setIndex(index);
   if(!strandCache.has(g))strandCache.set(g,new Map());
   strandCache.get(g).set(count,geo);
 }
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,
  uniforms:{tint:{value:new T.Color(tint)},sunlight,wet:wetness,fade:{value:1},width:{value:.017}},
  vertexShader:`attribute vec3 dir;attribute vec2 strand;uniform float width;varying vec2 vStrand;varying vec3 vWorld;
   void main(){
     vec4 mv=modelViewMatrix*vec4(position,1.);
     vec3 tv=normalize((modelViewMatrix*vec4(dir,0.)).xyz);
     vec3 side=normalize(cross(tv,normalize(mv.xyz)));
     mv.xyz+=side*width*(1.-.55*strand.x)*strand.y;
     vStrand=strand;vWorld=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*mv;
   }`,
  fragmentShader:`uniform vec3 tint;uniform vec4 sunlight;uniform float wet,fade;varying vec2 vStrand;varying vec3 vWorld;
   void main(){
     vec3 v=normalize(vWorld-cameraPosition);
     float through=pow(max(0.,dot(v,sunlight.xyz)),5.);
     vec3 c=vec3(.019,.014,.011)*(1.+2.2*sunlight.w)+tint*.4+vec3(1.,.6,.32)*through*1.5*sunlight.w;
     float a=.34*(1.-vStrand.y*vStrand.y)*(1.-smoothstep(.62,1.,vStrand.x))*smoothstep(0.,.1,vStrand.x)*fade*(1.-.75*wet);
     gl_FragColor=vec4(c,a);
   }`});
 const mesh=new T.Mesh(geo,mat);
 mesh.name='Flyaways';mesh.matrixAutoUpdate=false;mesh.frustumCulled=false;
 return mesh;
}

// Brow lift: the brow ridge and lower forehead rise, and the brow cards follow.
export function browLift(g,frame,name){
 const p=g.attributes.position,n=p.count,out=new Float32Array(n*3),E=frame.mid;
 for(let i=0;i<n;i++){
   const dx=p.getX(i)-E.x,ay=Math.abs(p.getY(i)),dz=p.getZ(i)-E.z;
   const w=name==='Brow'?1:ramp(dz,.3,1.6)*(1-ramp(dz,3.6,6.8))*ramp(dx,-4.2,-1.6)*(1-ramp(ay,4.6,6));
   out[i*3+2]=.3*w;out[i*3]=-.04*w;
 }
 g.morphAttributes.position??=[];
 g.morphAttributes.position.push(new T.BufferAttribute(out,3));
 g.morphTargetsRelative=true;
 return g.morphAttributes.position.length-1;
}
