import * as T from 'three';
import {character} from './Meera.js';
import {COUNT} from './Residents.js';
export const colours=[0xffc98e,0xbde9fd,0xf5afa5,0x9dcbad,0xb1abde,0xc3dddf,0xf0eac4,0xc98f73];
// Batch distant walkers by body type. Near pedestrians keep the full 17-joint rig.
export function crowd(scene,wasm){
 const models=new Map(),mat=new T.Matrix4(),col=new T.Color(),size=new T.Vector3();
 function build(role){
   const base=new T.Group(),actor=character(wasm,base,role,12);
   actor.idle(0,4000);
   const list=[];
   for(const body of actor.group.children){
     if(!body.visible)continue;
     const mat=new T.MeshStandardMaterial({map:body.material.map,color:body.material.color,alphaTest:body.material.alphaTest,side:T.DoubleSide});
     mat.onBeforeCompile=shader=>{
       shader.vertexShader='uniform float gait;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
         #include <begin_vertex>
         float stride=sin(gait+instanceMatrix[3].x*.036+instanceMatrix[3].y*.026);
         transformed.x+=sign(position.y)*stride*max(0.,80.-position.z)*.27;
       `);
       shader.uniforms.gait=time;
     };
     const geometry=body.geometry.clone();geometry.morphAttributes={};geometry.scale(1,-1,1);
     const mesh=new T.InstancedMesh(geometry,mat,COUNT);
     mesh.frustumCulled=false;mesh.count=0;mesh.name=body.name;scene.add(mesh);list.push(mesh);
   }
   models.set(role,list);return list;
 }
 const time={value:0};
 return {
   clear(t){time.value=t;for(const list of models.values())for(const m of list)m.count=0},
   add(i,role,x,y,yaw){
     const scale=.94+(i%7)*.018;
     mat.makeRotationZ(yaw).scale(size.setScalar(scale)).setPosition(x,y,0);
     for(const m of models.get(role)||build(role)){
       m.setMatrixAt(m.count,mat);
       if(m.name==='Jacket')m.setColorAt(m.count,col.setHex(colours[i%8]));
       m.count++;
     }
   },
   flush(){for(const list of models.values())for(const m of list){m.visible=!!m.count;if(m.count){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}}
 };
}
