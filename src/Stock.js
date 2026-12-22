import * as T from 'three';
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js';
// The same texture objects stay bound when a quality change replaces their images.
const sets={road:'asphalt_02',stone:'concrete_pavement_02',lime:'plastered_wall_03',paint:'peeling_painted_wall',iron:'rusty_metal_02',hide:'brown_leather',weave:'cotton_jersey',denim:'denim_fabric'};
const hero=new Set(['road','hide','weave','denim']);
const tiles={},loader=new T.ImageLoader();
let generation=0, current=-1;
export function maps(kind,normal=1,ao=0.72){
 const [color,n,arm]=tiles[kind];
 return {map:color,normalMap:n,normalScale:new T.Vector2(normal,normal),roughnessMap:arm,aoMap:arm,metalnessMap:arm,aoMapIntensity:ao};
}
export async function resolution(q){
 const target=Math.max(q-1,0);
 if(target===current)return;
 current=target;
 const epoch=++generation;
 document.body.dataset.stock='loading';
 const jobs=[];
 for(const [kind,file] of Object.entries(sets)){
  if(tiles[kind]&&!hero.has(kind))continue;
  const prefix=hero.has(kind)?['small_','mid_',''][target]:'';
  tiles[kind]??=['Diffuse','nor_gl','arm'].map((_,i)=>{
    const texture=new T.Texture();
    if(!i)texture.colorSpace=T.SRGBColorSpace;
    texture.wrapS=texture.wrapT=T.RepeatWrapping;
    return texture;
  });
  ['Diffuse','nor_gl','arm'].forEach((channel,index)=>jobs.push(async()=>{
    const tex=tiles[kind][index];
    const img=await window.steady(()=>loader.loadAsync(window.assetURL(prefix+file+'_'+channel+'.jpg')));
    if(epoch!==generation)return;
    if(tex.image)tex.dispose();
    tex.image=img;tex.anisotropy=[2,2,4,8][q];tex.needsUpdate=true;
  }));
 }
 async function work(){while(jobs.length&&epoch===generation)await jobs.shift()()}
 await Promise.all(Array.from({length:4},work));
 if(epoch===generation)document.body.dataset.stock='ready';
}
export async function studioLight(renderer,scene,q){
 const pmrem=new T.PMREMGenerator(renderer);
 pmrem.compileEquirectangularShader();
 const [hdr]=await Promise.all([window.steady(()=>new RGBELoader().loadAsync(window.assetURL('sunset.hdr'))),resolution(q)]);
 const probe=pmrem.fromEquirectangular(hdr);
 scene.environment=probe.texture;
 scene.environmentRotation.set(Math.PI/2,0,-.34,'ZXY');
 scene.environmentIntensity=.52;
 hdr.dispose();pmrem.dispose();
}
// Variable penumbra PCF. Four blocker estimates widen the kernel away from contact.
export function softShadows(shader){
 const chunk=T.ShaderChunk.shadowmap_pars_fragment;
 shader.fragmentShader=shader.fragmentShader.replace('#include <shadowmap_pars_fragment>',chunk.replace('float dx0 = - texelSize.x * shadowRadius;',`
    float reach=0.,hits=0.;
    for(int i=0;i<4;i++){
      vec2 axis=vec2((i==0||i==3)?1.:-1.,i<2?1.:-1.);
      float block=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+axis*texelSize*2.25));
      float gap=shadowCoord.z-block;
      reach+=max(gap,0.);hits+=step(.0001,gap);
    }
    shadowRadius=clamp(.95+95.*reach/max(hits,1.),1.,4.2);
    float dx0 = - texelSize.x * shadowRadius;
 `));
}
