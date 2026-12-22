import * as T from 'three';
import {RGBELoader} from 'three/addons/loaders/RGBELoader.js';
// Each surface: its pictures, then the average colour and finish that stand in until they arrive.
// The same texture objects stay bound when a quality change replaces their images.
const sets={
 road:['asphalt_02',0x5a5a55,0xb8c407],stone:['concrete_pavement_02',0x867b6f,0xeac802],
 lime:['plastered_wall_03',0x897d72,0xfee800],paint:['peeling_painted_wall',0x966c5d,0xdbd603],
 iron:['rusty_metal_02',0xac905a,0xc46c03],hide:['brown_leather',0x512d10,0xe0a90b],
 weave:['cotton_jersey',0xc2ab9d,0xeacc06],denim:['denim_fabric',0x4e718e,0x95cf06]
};
const hero=new Set(['road','hide','weave','denim']),channels=['Diffuse','nor_gl','arm'],loader=new T.ImageLoader();
const tiles=Object.fromEntries(Object.entries(sets).map(([kind,[,tone,finish]])=>[kind,[tone,0x8080ff,finish].map((flat,index)=>{
 const dot=document.createElement('canvas'),c=dot.getContext('2d');dot.width=dot.height=2;
 c.fillStyle='#'+flat.toString(16).padStart(6,'0');c.fillRect(0,0,2,2);
 const texture=new T.Texture(dot);
 if(!index)texture.colorSpace=T.SRGBColorSpace;
 texture.wrapS=texture.wrapT=T.RepeatWrapping;texture.needsUpdate=true;
 return texture;
})]));
let generation=0, current=-1;
export function maps(kind,normal=1,ao=0.72){
 const [color,n,arm]=tiles[kind];
 return {map:color,normalMap:n,normalScale:new T.Vector2(normal,normal),roughnessMap:arm,aoMap:arm,metalnessMap:arm,aoMapIntensity:ao};
}
// Low uses half-size pictures throughout. tools/small-textures.py makes the ones for plain surfaces.
export async function resolution(q){
 if(q===current)return;
 current=q;
 const epoch=++generation;
 document.body.dataset.stock='loading';
 const jobs=[];let lost=0;
 // Colours come first: they change the look the most.
 channels.forEach((channel,index)=>{for(const [kind,[file]] of Object.entries(sets)){
  const size=hero.has(kind)?['small_','small_','mid_',''][q]:q?'':'small_',tex=tiles[kind][index];
  if(tex.userData.size===size)continue;
  jobs.push(async()=>{
    let img;
    try{img=await window.steady(()=>loader.loadAsync(window.assetURL(size+file+'_'+channel+'.jpg')))}catch{lost++;return}
    window.neeram?.arrived();
    if(epoch!==generation)return;
    tex.dispose();
    tex.image=img;tex.userData.size=size;tex.anisotropy=[2,2,4,8][q];tex.needsUpdate=true;
  });
 }});
 async function work(){while(jobs.length&&epoch===generation)await jobs.shift()()}
 await Promise.all(Array.from({length:4},work));
 if(epoch!==generation)return;
 if(lost){current=-1;throw Error('Some surfaces did not arrive')}
 document.body.dataset.stock='ready';
}
// The sky lights the town and shows in wet roads and paint. High and Ultra take the full-size one.
let probe,lit=-1;
export async function studioLight(renderer,scene,q,again=false){
 const tier=+(q>1);
 if(tier<=lit&&!again)return;
 const hdr=await window.steady(()=>new RGBELoader().loadAsync(window.assetURL((tier?'':'small_')+'sunset.hdr')));
 window.neeram?.arrived();
 const pmrem=new T.PMREMGenerator(renderer),next=pmrem.fromEquirectangular(hdr);
 hdr.dispose();pmrem.dispose();
 if(tier<lit&&!again){next.dispose();return}
 scene.environment=next.texture;
 scene.environmentRotation.set(Math.PI/2,0,-.34,'ZXY');
 scene.environmentIntensity=.52;
 probe?.dispose();probe=next;lit=tier;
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
