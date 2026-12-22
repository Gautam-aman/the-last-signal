import {maps,softShadows} from './Stock.js';
import {landmarks,poreMap,fleshRegions,hairFlow,breathing,browLift,skinShading,eyeShading,hairShading,clothShading,flyaways,vitality} from './Flesh.js';
import * as T from 'three';
const models=window.neeram.cast;
// Immutable geometry can be shared. Each actor keeps its own bones, blend
// weights, uniform values, materials and per-instance garment tints.
const geometryCache=new Map(),reduced=new WeakMap();
const cpu=()=>document.body.dataset.renderer==='cpu';
// Iris colours, collarette then outer ring, chosen per person.
const irises=[[0x6e4422,0x2e1b0d],[0x5f3a1c,0x26170c],[0x7a5428,0x3a2814],[0x4e3019,0x1f130a],[0x6a4a2a,0x3b2f22],[0x815a2c,0x3d2a16],[0x553420,0x231509]].map(p=>p.map(c=>new T.Color(c)));
// Above the ankle the boot shaft follows the shin, not the foot, so it stays inside
// the trouser leg when the toes point.
function softAnkles(v,n){
 for(let i=0;i<n;i++){
   const o=i*16,shin=T.MathUtils.smoothstep(v[o+2],7.5,13);
   if(!shin)continue;
   for(let k=0;k<4;k++){
     const j=Math.round(v[o+8+k]),w=v[o+12+k];
     if(j!==5&&j!==11||!w)continue;
     let free=-1;
     for(let q=0;q<4;q++)if(Math.round(v[o+8+q])===j-1&&v[o+12+q]||free<0&&q!==k&&!v[o+12+q])free=q;
     if(free<0)continue;
     v[o+8+free]=j-1;v[o+12+free]+=w*shin;v[o+12+k]=w*(1-shin);
   }
 }
}
function distant(g,name){
 if(['Iris','Brow','Lash'].includes(name))return null;
 if(!reduced.has(g))reduced.set(g,reduce(g,name==='Jacket'?4.4:2.35));
 return reduced.get(g);
}
export function character(wasm,scene,who=-1,poseId=who+1,officer=false){
 const role=who<0?-1:[0,1,2,3,4,5,0,3,4,5,0,3,0,5,4,1][who];
 // Gait persona for the core: Meera, women, men, the elder and officers walk differently.
 const persona=who<0?0:officer?4:who===3?3:role===0||role===4?1:2;
 const bytes=models[role+1],dv=new DataView(bytes.buffer);
 let k=0;
 function u32(){const v=dv.getUint32(k,true);k+=4;return v}
 if(u32()!==309)throw Error('Wrong player mesh');
 const count=u32(),group=new T.Group();
 scene.add(group);group.scale.set(1,-1,1);
 const joints=Array.from({length:17},()=>new T.Bone());
 const rig=new T.Skeleton(joints,joints.map(()=>new T.Matrix4()));
 const lod=[],lids=[],breathers=[],veils=[];
 let strays=null;
 const frame=landmarks(bytes,role),life=vitality(who+2),gaze={value:new T.Vector4()};
 let focus=1e9;
 const iris=irises[(who+1)%irises.length];
 // Facial hair for the men: stubble, moustache, beard and greying differ per person.
 const beard=new T.Vector4();
 if([1,2,3,5].includes(role)){
   const h=Math.imul(poseId+31,2654435761)>>>0,style=h%5;
   beard.set([.16,.55,.28,.85,.5][style],[.2,.45,.95,.8,.9][style],role===3?.72:(h>>>8)%7*.025,style>=2?.65:0);
 }
 const decode=new TextDecoder();
 const tint={Skin:0x957464,Braid:0xb19688,Iris:0xfff7f4,Brow:0x8f614c,Lash:0x2d1912,Boots:0x956957,Gold:0xffc161,Vermilion:0x9f0c13,Hide:0x8f4628,Copper:0xe2a752,Strap:0x41261c,Radio:0x233337,Thread:0xfac780};
 if(who>=0){
   tint.Skin=[0x9a7465,0x7e5648,0x916859,0x987767,0xb38671,0xaa8271][role];
   tint.Braid=who===3?0xffffff:0x5b4440;
   group.scale.multiplyScalar([.986,1.03,1.071,1.016,.977,1.04,.94,1.06,1.,1.08,1.013,1.,.97,1.05,.98,1.04][who]);
 }
 for(let i=0;i<count;i++){
   const name=decode.decode(bytes.subarray(k,k+16)).split('\0')[0];k+=16;
   const n=u32(),indexCount=u32(),key=role+':'+i+':'+(poseId>=12&&!officer);
   let g=geometryCache.get(key);
   if(g)k+=n*64+indexCount*2;
   else{
   g=new T.BufferGeometry();
   const v=new T.InterleavedBuffer(new Float32Array(bytes.buffer.slice(k,k+n*64)),16);k+=n*64;
   for(const [id,num,offset] of [['position',3,0],['normal',3,3],['uv',2,6],['skinIndex',4,8],['skinWeight',4,12]])
     g.setAttribute(id,new T.InterleavedBufferAttribute(v,num,offset));
   if(name==='Boots')softAnkles(v.array,n);
   g.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer,k,indexCount).slice(),1));k+=indexCount*2;
   // Blend the upper eyelids and lashes in bind space before skinning.
   const morph={lid:-1,jaw:-1,curl:-1,breath:-1,brow:-1};
   if(name==='Skin'||name==='Lash'){
      const delta=new Float32Array(n*3);
      for(let j=0;j<n;j++){
         const [x,y,z]=v.array.subarray(j*16,j*16+3);
         const side=Math.abs(y)-2.97;
         if(x<9.9||Math.abs(side)>1.52||z<155.01||z>156.6)continue;
         const lid=Math.max(0,1-side*side*.47)*Math.min(1,(156.6-z)/1.04);
         delta[3*j]=.34*lid;delta[3*j+2]=-.92*lid;
      }
      g.morphAttributes.position=[new T.BufferAttribute(delta,3)];morph.lid=0;
      if(poseId>=12&&name==='Skin'&&!officer){
         const jaw=new Float32Array(n*3);
         for(let j=0;j<n;j++){
            const x=v.array[j*16],y=v.array[j*16+1],z=v.array[j*16+2];
            const weight=T.MathUtils.smoothstep(x,6,12)*(1-T.MathUtils.smoothstep(Math.abs(y),2,7))*T.MathUtils.smoothstep(z,140,146)*(1-T.MathUtils.smoothstep(z,147.1,148.8));
            jaw[3*j]=-.23*weight;jaw[3*j+2]=-.67*weight;
         }
         g.morphAttributes.position.push(new T.BufferAttribute(jaw,3));morph.jaw=g.morphAttributes.position.length-1;
      }
      if(name==='Skin'){
        // Curl fingertips back toward the palm about the knuckles in bind space.
        const curl=new Float32Array(n*3);
        for(let j=0;j<n;j++){
          const q=j*16,sign=v.array[q+1]>0?1:-1;
          const x=v.array[q]-14.79,y=sign*v.array[q+1]-43.83,z=v.array[q+2]-101.38;
          if(Math.abs(y)>16||Math.abs(x)>17||Math.abs(z)>16)continue;
          const length=.663*x+.398*y-.635*z;
          if(length<=8.5)continue;
          const a=(length-8.5)*.34;
          const back=Math.sin(a)/.34-(length-8.5),inside=(1-Math.cos(a))/.34;
          curl[j*3]=back*.663+inside*.29;
          curl[j*3+1]=sign*(back*.398-inside*.916);
          curl[j*3+2]=-back*.635-inside*.276;
        }
        g.morphAttributes.position.push(new T.BufferAttribute(curl,3));morph.curl=g.morphAttributes.position.length-1;
      }
      g.morphTargetsRelative=true;
   }
   if(['Skin','Jacket','Strap'].includes(name))morph.breath=breathing(g,frame);
   if(who>=0&&(name==='Skin'||name==='Brow'))morph.brow=browLift(g,frame,name);
   if(name==='Skin')fleshRegions(g,frame);
   if(name==='Braid')hairFlow(g,frame);
   g.userData.morph=morph;
   geometryCache.set(key,g);
   }
   const img=document.getElementById('part'+(role+1)+name);
   const tex=surface(img);
   const cut=['Braid','Lash','Brow'].includes(name);
   const cloth=name==='Jacket';
   const skin=name==='Skin',hair=name==='Braid';
   const scanned=cloth?maps('weave',.46,.55):['Hide','Strap','Boots'].includes(name)?maps('hide',.48,.43):{};
   const mat=new T.MeshPhysicalMaterial({...scanned,map:tex,color:tint[name]||0xffffff,side:T.DoubleSide,
      metalness:['Copper','Gold'].includes(name)?.55:0,
      roughness:name==='Iris'?.28:name==='Braid'?.56:.83,alphaTest:cut?(hair&&!cpu()?.5:.18):0,transparent:name==='Lash'||name==='Brow'});
   if(skin||hair||cloth){
     mat.sheen=skin?.24:hair?.25:.21;mat.sheenRoughness=skin?.8:.56;
     mat.sheenColor.setHex(skin?0xb4654b:hair?0x866a5a:0x696754);
   }
   if(hair){mat.anisotropy=.9;mat.anisotropyRotation=Math.PI*.5;mat.roughness=.44}
   if(skin){mat.roughness=.5;mat.ior=1.4;mat.sheen=.12;mat.normalMap=poreMap();mat.normalScale=new T.Vector2(.32,.32)}
   if(name==='Iris'){mat.clearcoat=1;mat.clearcoatRoughness=.035;mat.roughness=.32;mat.specularIntensity=.55}
   mat.customProgramCacheKey=()=>name+(who>=0&&cloth?who:'')+(officer?'uniform':'');
   mat.onBeforeCompile=s=>{
    softShadows(s);
    if(skin)skinShading(s,beard);
    if(name==='Iris')eyeShading(s,frame,gaze,iris);
    if(hair)hairShading(s,frame,false);
    if(cloth)clothShading(s);
    if(cloth){
       s.uniforms.denim={value:maps('denim').normalMap};
       s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`
        #include <uv_vertex>
        vNormalMapUv*=5.;vRoughnessMapUv*=5.;vAoMapUv*=5.;vMetalnessMapUv*=5.;
       `);
       s.fragmentShader='uniform sampler2D denim;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`
         vec3 knit=texture2D(normalMap,vNormalMapUv).xyz;
         vec3 twill=texture2D(denim,vNormalMapUv*.57).xyz;
         vec3 fiberN=mix(knit,twill,smoothstep(.0,.09,diffuseColor.b-diffuseColor.r))*2.-1.;
         fiberN.xy*=normalScale;
         normal=normalize(tbn*normalize(fiberN));
       `);
    }
    if(name==='Jacket'&&officer)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
       #include <map_fragment>
       float l=dot(diffuseColor.rgb,vec3(.21,.72,.07));
       diffuseColor.rgb=vec3(.63,.48,.26)*(.11+1.42*sqrt(l));
    `);
    else if(name==='Jacket'&&who>=0)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
       #include <map_fragment>
       vec3 rgb=diffuseColor.rgb;
       float grey=dot(rgb,vec3(.32,.55,.13));
       vec3 tone=vec3(${['1.,.33,.15','.18,.91,.95','.88,.72,.48','.9,.65,.37','.61,.95,.85','1.,.21,.08','1.,.74,.34','.18,.37,.89','.97,.32,.25','.38,.72,.39','.74,.32,.8','.95,.64,.39','.99,.19,.15','.32,.61,.68','1.,.68,.12','.66,.74,.92'][who]});
       diffuseColor.rgb=mix(rgb,grey*tone*${[1.1,1.34,1.55,1.18,4.5,2.07,1.55,2.9,2.35,1.78,1.85,2.76,2.1,1.8,3.2,1.95][who].toFixed(2)},.89);
    `);
    else if(name==='Jacket')s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
       #include <map_fragment>
       vec3 old=diffuseColor.rgb;
       float l=dot(old,vec3(.21,.72,.07));
       float cloth=smoothstep(-.011,.002,old.g-old.b)*(1.-smoothstep(.006,.026,old.r-old.g));
       diffuseColor.rgb=mix(old*vec3(.5,.58,.66),vec3(.86,.435,.098)*l*5.5,cloth);
    `);
    if(name==='Jacket'||name==='Hide')s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 nWorld=inverseTransformDirection(normal,viewMatrix);
        float edge=pow(1.-clamp(normal.z,0.,1.),3.);
        float keylight=max(0.,dot(nWorld,normalize(vec3(.55,.72,.48))));
        outgoingLight+=edge*keylight*vec3(.48,.19,.06)+diffuseColor.rgb*.088;
        #include <opaque_fragment>
    `);
   };
   const mesh=new T.SkinnedMesh(g,mat);
   mesh.userData.morph=g.userData.morph;
   if(g.userData.morph.lid>=0)lids.push(mesh);
   if(g.userData.morph.breath>=0||g.userData.morph.brow>=0)breathers.push(mesh);
   mesh.name=name;mesh.bindMode=T.DetachedBindMode;mesh.bind(rig,new T.Matrix4());
   mesh.frustumCulled=false;mesh.castShadow=!['Iris','Lash','Brow'].includes(name);
   mesh.receiveShadow=true;group.add(mesh);
   if(who>=0)lod.push({mesh,g,simple:distant(g,name)});
   if(hair&&!cpu()){
     // A second, blended pass for the translucent fringe of each hair card.
     const veil=new T.MeshPhysicalMaterial({map:tex,color:mat.color,side:T.DoubleSide,roughness:mat.roughness,transparent:true,depthWrite:false,
       sheen:mat.sheen,sheenRoughness:mat.sheenRoughness,sheenColor:mat.sheenColor,anisotropy:mat.anisotropy,anisotropyRotation:mat.anisotropyRotation});
     veil.customProgramCacheKey=()=>'BraidVeil';
     veil.onBeforeCompile=s=>{softShadows(s);hairShading(s,frame,true)};
     const soft=new T.SkinnedMesh(g,veil);
     soft.name='BraidVeil';soft.bindMode=T.DetachedBindMode;soft.bind(rig,new T.Matrix4());
     soft.frustumCulled=false;soft.receiveShadow=true;group.add(soft);veils.push(soft);
     strays=flyaways(g,frame,who<0?260:80,poseId,who<0?0x2a1d14:0x1f1812);group.add(strays);
   }
 }
 const data=new Float32Array(wasm.memory.buffer,wasm.joints(),17*16+5);
 // Look targets are resolved in the head's bind frame; the head carries part of
 // a turn about the neck and the eyes take the rest.
 const head=new T.Matrix4(),inverse=new T.Matrix4(),local=new T.Vector3(),want=[0,0];
 const pivot=new T.Vector3(),axis=new T.Vector3(),turn=new T.Matrix4(),step=new T.Matrix4(),move=new T.Matrix4();
 function aim(target){
   focus=1e9;
   if(!target)return null;
   group.updateMatrixWorld();
   head.multiplyMatrices(group.matrixWorld,joints[2].matrixWorld);
   local.copy(target).applyMatrix4(inverse.copy(head).invert()).sub(frame.between);
   if(local.x<2)return null;
   want[0]=Math.atan2(local.y,local.x);want[1]=Math.atan2(local.z,Math.hypot(local.x,local.y));focus=local.length();
   return Math.abs(want[0])<1.3?want:null;
 }
 function turnHead(yaw,pitch){
   if(Math.abs(yaw)+Math.abs(pitch)<2e-4)return;
   const m=joints[2].matrixWorld;
   pivot.set(.1,0,144.1).applyMatrix4(m);
   turn.makeRotationAxis(axis.setFromMatrixColumn(m,2).normalize(),yaw);
   turn.multiply(step.makeRotationAxis(axis.setFromMatrixColumn(m,1).normalize(),-pitch));
   move.makeTranslation(pivot.x,pivot.y,pivot.z).multiply(turn).multiply(step.makeTranslation(-pivot.x,-pivot.y,-pivot.z));
   m.premultiply(move);joints[15].matrixWorld.premultiply(move);
 }
 function animateFace(state,near,mouth=0,curl=-1){
   for(const lid of lids){
     const k=lid.userData.morph,inf=lid.morphTargetInfluences;
     inf[k.lid]=state.blink;
     if(k.jaw>=0)inf[k.jaw]=mouth;
     if(k.curl>=0&&curl>=0)inf[k.curl]=curl;
   }
   for(const mesh of breathers){
     const k=mesh.userData.morph,inf=mesh.morphTargetInfluences;
     if(k.breath>=0)inf[k.breath]=near?state.breath:0;
     if(k.brow>=0)inf[k.brow]=near?state.brow:0;
   }
   // Each eye converges on a close target.
   const verge=near?Math.atan(frame.eyes[0].center.y/Math.max(35,focus)):0;
   if(near)gaze.value.set(state.eyeYaw-verge,state.eyePitch,state.eyeYaw+verge,state.eyePitch);else gaze.value.set(0,0,0,0);
 }
 if(who>=0)return {group,idle(time,distance=0,mouth=0,look=null,talking=false,pose=poseId){
   const far=distance>820,near=distance<1700;
   for(const {mesh,g,simple} of lod){
      mesh.visible=!far||!!simple;
      mesh.geometry=far&&simple?simple:g;
   }
   for(const veil of veils)veil.visible=distance<1500;
   wasm.joints(pose,time,Math.abs(group.scale.z),persona);
   for(let i=0;i<17;i++)joints[i].matrixWorld.fromArray(data,16*i);
   const state=life(performance.now()*.001,near&&look?aim(look):null,talking,near?1:0,mouth);
   if(near)turnHead(state.headYaw,state.headPitch);
   animateFace(state,near,mouth,data[276]);
   if(strays){strays.visible=distance<330;strays.matrix.copy(joints[2].matrixWorld);strays.material.uniforms.fade.value=1-T.MathUtils.smoothstep(distance,190,330)}
 }};
 let portrait=false,azimuth=0,dist=55,tilt=.045;
 const center=new T.Vector3(),offset=new T.Vector3();
 function toggle(a){
   if(a[16]||a[25]||!group.visible)return;
   portrait=!portrait;azimuth=-.28;dist=55;tilt=.045;
 }
 function pose(a,camera,fist=0){
    wasm.joints();group.visible=!!data[272];
    if(!group.visible||a[16]||a[25]||a[7]>2)portrait=false;
    group.position.set(a[12],-a[13],a[11]);group.rotation.z=-a[8];
    for(let i=0;i<17;i++)joints[i].matrixWorld.fromArray(data,16*i);
    if(portrait){
       group.updateMatrixWorld();
       center.set(data[273],data[274],data[275]-4).applyMatrix4(group.matrixWorld);
       offset.set(Math.cos(azimuth-a[8])*Math.cos(tilt),Math.sin(azimuth-a[8])*Math.cos(tilt),Math.sin(tilt));
       camera.position.copy(center).addScaledVector(offset,dist);camera.lookAt(center);
    }
    // In the close-up, Meera meets the lens when it is in front of her.
    const state=life(performance.now()*.001,portrait?aim(camera.position):null,portrait,0);
    // Fingers close for a punch, and round handlebar grips.
    animateFace(state,true,0,Math.max(data[276],Math.min(1,fist*14,(.46-fist)*18)));
    if(strays){
      const d=camera.position.distanceTo(group.position)-60;
      strays.visible=group.visible&&d<330;strays.matrix.copy(joints[2].matrixWorld);strays.material.uniforms.fade.value=1-T.MathUtils.smoothstep(d,190,330);
    }
    document.getElementById('hud').classList.toggle('portrait',portrait);
 }
 return {group,pose,toggle,active:()=>portrait,orbit:(x,y)=>{azimuth-=x;tilt=T.MathUtils.clamp(tilt+y,-.45,.75)},
         zoom:value=>{dist=T.MathUtils.clamp(dist+value*.067,35,220)}};
}
// Cluster skeletal vertices in bind space. Reuse full data for close passes.
function reduce(detail,step){
 const cells=new Map(),tag=[];
 const v=detail.getAttribute('position');
 for(let i=0;i<v.count;i++){
   const key=Math.round(v.getX(i)/step)+Math.round(v.getY(i)/step)*1024+Math.round(v.getZ(i)/step)*1048576;
   if(!cells.has(key))cells.set(key,i);
   tag.push(cells.get(key));
 }
 const index=[],orig=detail.index.array;
 for(let i=0;i<orig.length;i+=3){
   const a=tag[orig[i]],b=tag[orig[i+1]],c=tag[orig[i+2]];
   if(a!==b&&b!==c&&c!==a)index.push(a,b,c);
 }
 const low=new T.BufferGeometry();
 low.attributes=detail.attributes;low.morphAttributes=detail.morphAttributes;
 low.morphTargetsRelative=true;low.setIndex(index);return low;
}
const skins=new WeakMap();
function surface(img){
 if(!img)return null;
 if(skins.has(img))return skins.get(img);
 const t=new T.Texture(img);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;
 if(img.complete)t.needsUpdate=true;
 else img.addEventListener('load',()=>t.needsUpdate=true,{once:true});
 skins.set(img,t);return t;
}
