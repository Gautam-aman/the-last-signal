// Original right-hand drive compact saloon and family estate. +X points toward the bonnet.
import {passenger} from './Jobs.js';
import {utility,wreck,scooterFront,scooterStem} from './Utility.js';
import * as T from 'three';
import {kit,finish,V} from './Metalwork.js';
import {sportsBody,sportWheel} from './GrandTour.js';
import {character} from './Meera.js';
const ink=finish(0x15191c,.38,.13),tyre=finish(0x18191c,.87),alloy=finish(0x9eaaac,.26,.78),bright=finish(0xb6bbba,.19,.89);
const glass=finish(0x344450,.16,.22,{transparent:true,opacity:.69,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.55});
const seat=finish(0x352f2d,.85),lamp=finish(0xfff2dc,.18,.13,{emissive:0xffdc9a,emissiveIntensity:1.72});
const tail=finish(0x9b130e,.21,.15,{emissive:0xed1309,emissiveIntensity:.48});
const pearl=finish(0xb7bfd1,.22,.47,{side:T.DoubleSide,clearcoat:.91,clearcoatRoughness:.17});
const colors=[0x224e59,0xb2aaa0,0x912f21,0x344660,0xe4dacc,0x423b40,0x736444,0x376573];
const paints=colors.map(color=>{const m=pearl.clone();m.color.setHex(color);return m});
function sheet(rows){
 const g=new T.BufferGeometry(),p=[],indices=[],uv=[],n=rows[0].length;
 rows.forEach((r,i)=>r.forEach((point,k)=>{
   const j=p.length/3;p.push(...point);uv.push(k/(n-1),i/(rows.length-1));
   if(i&&k)indices.push(j-n-1,j-n,j,j-n-1,j,j-1);
 }));
 g.setIndex(indices);g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;
}
function paintedShell(wagon,detail){
 const {box,cable,pipe,add,group}=kit();
 // X, half width, sill height, bonnet / boot height.
 const section=[[-210,68,70,78],[-206,78,73,85],[-191,86,76,89],[-151,89,77,93],[-102,88,78,94],[-43,87,77,94],[42,87,76,92],[97,88,75,90],[147,89,74,85],[188,85,68,78],[205,79,65,73],[211,68,61,68]];
 function point(x){
   let i=1;while(i<section.length-1&&x>section[i][0])i++;
   const a=section[i-1],b=section[i],u=(x-a[0])/(b[0]-a[0]);
   return a.map((v,j)=>v+(b[j]-v)*u);
 }
 const rings=section.map(([x])=>x);
 for(const axle of [-131,130])for(let i=0;i<=16;i++)rings.push(axle-38*Math.cos(i*Math.PI/16));
 rings.sort((a,b)=>a-b);
 const arch=x=>{const gap=Math.min(Math.abs(x+131),Math.abs(x-130));return gap>38.01?19:32+Math.sqrt(Math.max(0,38*38-gap*gap))};
 const skin=rings.map(x=>{
    let [,w,z,h]=point(x);const a=arch(x);z=Math.max(a+4,z);
    const shoulder=[[w-6,a],[w-1,a+(z-a)*.19],[w+1,z-2],[w,z+1],[w-3,z+4],[w-9,h-3],[w-24,h-1]];
    return [...shoulder,[0,h],...shoulder.slice().reverse().map(([y,v])=>[-y,v])].map(([y,v])=>[x,y,v]);
 });
 add(pearl,sheet(skin));
 box(ink,[0,0,37],[378,144,41],9);
 // Visible nose and tail faces.
 for(let sign of [-1,1]){
   const rear=sign<0;
   box(pearl,[sign*198,0,rear?52:45],[26,155,rear?62:50],9);
   box(ink,[sign*201,0,25],[19,155,16],6);
   box(pearl,[sign*202,0,38],[22,161,15],6);
   box(ink,[sign*211,0,rear?55:51],[3,rear?61:98,17],2);
   box(bright,[sign*211,0,rear?68:62],[2,120,2],.8);
   box(ink,[sign*212,0,29],[2,130,8],1);
   if(detail)for(let k=0;k<4;k++)box(alloy,[sign*212.6,0,44+k*4],[1,90,1]);
 }
 const roof=wagon?155:146;
 // Glazing follows the A and C pillars. Each strip spans from sill to roof.
 const cabin=[wagon?[-191,69,89,-165,59,roof-9]:[-158,70,91,-91,60,roof-8],
  wagon?[-164,77,89,-149,65,roof-3]:[-133,76,89,-78,65,roof-3],
  [-78,79,86,-62,67,roof],[-24,80,85,-24,68,roof+1],[54,79,84,21,66,roof-2],[84,76,85,34,63,roof-5],[103,69,86,46,59,roof-9]];
 const top=cabin.map(([x,w,z,u,v,h])=>[[u,v,h],[u,v-4,h+2],[u,0,h+4],[u,4-v,h+2],[u,-v,h]]);
 add(pearl,sheet(top));
 for(let side of [-1,1]){
   const pane=cabin.map(([x,w,z,u,v,h])=>[[x,side*w,z],[u,side*v,h]]);
   add(glass,sheet(pane.slice(1,-1)));
   for(let k of [0,1])cable(k?pearl:alloy,pane.map(r=>r[k]),k?2.6:1.35,19);
   for(let i of [0,1,3,5,6])pipe(i===3?ink:pearl,pane[i][0],pane[i][1],i===3?4.2:i===1?5.2:3.6,10);
   add(pearl,sheet(pane.slice(0,2)));add(pearl,sheet(pane.slice(-2)));
   add(pearl,sheet(cabin.map(([x,w,z])=>[[x,side*(point(x)[1]-2),point(x)[2]+1],[x,side*w,z+1]]).map(row=>side===1?row:row.reverse())));
   if(wagon)pipe(ink,[-145,side*55,roof+4],[25,side*55,roof+3],2.3);
   for(const axle of [-131,130]){
     const arc=Array.from({length:21},(_,i)=>{
         const x=axle-38*Math.cos(i*Math.PI/20);return [x,side*(point(x)[1]-1),32+38*Math.sin(i*Math.PI/20)];
     });
     cable(wagon?ink:pearl,arc,wagon?3.4:2,25);
     pipe(ink,[axle,side*61,32],[axle,side*76,32],36,22);
   }
   box(wagon?ink:pearl,[0,side*83,20],[181,7,9],2);
   box(bright,[0,side*87,24],[178,1.5,1.6]);
   for(let x of [-83,-5])box(bright,[x,side*89,72],[15,3,3],1);
   if(detail){
     for(let x of [-93,-24,80])cable(ink,[[x,side*82,85],[x,side*89,75],[x-1,side*88,50],[x-3,side*84,24]],.49);
     cable(pearl,[[99,side*62,88],[143,side*61,84],[190,side*56,76]],1.4);
   }
   pipe(ink,[60,side*74,88],[63,side*93,96],2.5);
   box(pearl,[62,side*96,98],[12,18,10],4);
   box(bright,[56,side*96,98],[1,14,7],.4);
   // Lamp housings, DRLs, side repeaters, reflectors and exhaust.
   for(let end of [-1,1]){
     const z=end===1?62:70;
     box(ink,[end*204,side*62,z],[15,41,15],4);
     box(end===1?lamp:tail,[end*210,side*62,z],[6,37,10],2);
     box(end===1?lamp:tail,[end*192,side*82,z+2],[30,5,7],2,[0,0,-end*side*.13]);
     box(end===1?bright:lamp,[end*213,side*64,z-2],[.8,18,1.4]);
   }
   box(tail,[-211,side*62,30],[2,19,3],1);
   pipe(bright,[-211,side*50,18],[-191,side*50,18],4.1,15);
   pipe(ink,[-212,side*50,18],[-210,side*50,18],3.3,15);
   box(seat,[1,side*38,83],[15,45,48],6,[0,-.15,0]);
   box(seat,[-4,side*38,111],[12,25,18],4);
   box(seat,[-85,side*36,104],[14,25,18],5);
 }
 for(const i of [0,cabin.length-1]){
   const [x,w,z,u,v,h]=cabin[i];
   add(glass,sheet([[-w,-v],[0,0],[w,v]].map(([a,b])=>[[x,a,z],[u,b,h]])));
   pipe(ink,[x,-w,z],[x,w,z],1.8);
   pipe(pearl,[u,-v,h],[u,v,h],2.4);
   pipe(bright,[x,-w,z+2],[x,w,z+2],.82);
 }
 box(ink,[65,0,87],[31,143,9],4);box(ink,[-55,0,72],[80,138,14],3);
 add(ink,new T.TorusGeometry(16,1.8,6,26).rotateY(1.22),49,-36,93);
 box(ink,[49,-36,93],[6,21,5]);box(tail,[wagon?-179:-145,0,96],[4,27,2]);
 if(detail){
   pipe(ink,[-60,0,roof+3],[-71,0,roof+13],1.4);
   box(pearl,[-63,0,roof+4],[11,5,4],1.4);
   pipe(bright,[-210,-71,79],[-210,71,79],.8);
   box(bright,[-212,0,73],[2,11,3],.7);
 }
 return group();
}
function rim(detail){
 const {pipe,box,group,add}=kit();
 pipe(tyre,[0,-10,0],[0,10,0],31.8,detail?40:18);
 for(const s of [-1,1]){
    pipe(alloy,[0,10*s,0],[0,10.5*s,0],21,28);
    pipe(ink,[0,10.6*s,0],[0,10.9*s,0],19,26);
    pipe(bright,[0,11*s,0],[0,12*s,0],5,16);
    if(detail)add(tyre,new T.TorusGeometry(26,4.3,8,40).rotateX(Math.PI/2),0,s*7,0);
    for(let j=0;j<9;j++){
       const a=j*Math.PI*2/9;
       box(alloy,[Math.cos(a)*11,s*11.4,Math.sin(a)*11],[17,1.3,3.6],.6,[0,-a,0]);
    }
 }
 return group();
}
function plate(i){
 const c=document.createElement('canvas');c.width=384;c.height=88;
 const ctx=c.getContext('2d');ctx.fillStyle='#ebe9df';ctx.fillRect(0,0,384,88);
 ctx.fillStyle='#183461';ctx.fillRect(0,0,28,88);
 ctx.fillStyle='#161b21';ctx.font='bold 56px Arial';ctx.textAlign='center';ctx.fillText('NR  07  '+String(3028+i*173),206,66);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 return new T.Mesh(new T.PlaneGeometry(50,11).rotateX(Math.PI/2).rotateZ(-Math.PI/2),new T.MeshStandardMaterial({map}));
}
const rake=new T.Vector3(-.3,0,.954).normalize();
export function automobiles(wasm,scene,hero){
 const buffer=new Float32Array(wasm.memory.buffer,wasm.traffic(),8+13*44);
 const models=[false,true].map(wagon=>[paintedShell(wagon,false),paintedShell(wagon,true)]);
 const tyres=[rim(false),rim(true)],units=[],drivers=[];
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
 const c=canvas.getContext('2d'),grad=c.createRadialGradient(64,64,0,64,64,64);
 grad.addColorStop(0,'#000b');grad.addColorStop(.62,'#0008');grad.addColorStop(1,'#0000');c.fillStyle=grad;c.fillRect(0,0,128,128);
 const shadow=new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
 const stop=tail.clone();stop.emissiveIntensity=3.8;
 const specials=[],wheels=[],garage=[];
 function build(i,kind){
   const sport=kind>0&&kind<=3;
   if(sport&&!specials[kind]){
     specials[kind]=[false,true].map(lod=>sportsBody(kind,lod,tail));
     wheels[kind]=[false,true].map(lod=>sportWheel(kind,lod));
   }
   const rims=sport?wheels[kind]:tyres;
   const root=new T.Group(),body=new T.Group(),axles=[],layers=[];
   root.add(body);scene.add(root);
   for(let j=0;j<2;j++){
      const model=kind>=6?utility(kind,j,tail):(sport?specials[kind]:models[+(kind===4||kind===5)])[j].clone();
      if(kind===4)model.scale.set(.84,.93,.98);
      if(kind===5)model.scale.set(1.06,1.09,1.24);body.add(model);
      const lamps=[];
      for(const mesh of model.children){
         if(mesh.material===pearl)mesh.material=paints[i%8];
         if(mesh.material===tail)lamps.push(mesh);
         if(mesh.material.transparent)mesh.castShadow=false;
      }
      layers.push({model,lamps});
   }
   const tag=plate(i);tag.position.set(kind?-218:-213.5,0,kind?45:54);if(kind)tag.scale.setScalar(.79);body.add(tag);
   for(const x of (kind?[-134,132]:[-131,130]))for(const y of (kind?[-83,83]:[-81,81])){
     if(kind===9||kind===7&&y<0||kind===6&&x>0&&y<0)continue;
     const pivot=new T.Group(),wheel=rims[1].clone();pivot.add(wheel);pivot.position.set(x,y,kind?34:32);if(kind===4)pivot.position.x*=.84;
     if(kind===5)pivot.scale.setScalar(1.13);
     if(kind===6||kind===7){pivot.scale.set(.78,.6,.78);pivot.position.set(x>0?80:-79,x>0||kind===7?0:y*.69,25);}
     (kind===7?body:root).add(pivot);axles.push({pivot,wheel});
   }
   const shade=new T.Mesh(new T.PlaneGeometry(593,283),shadow);shade.position.z=1.4;root.add(shade);
   let fork=null;
   if(kind===7){
     shade.scale.set(.44,.3,1);
     const front=scooterFront();front.position.fromArray(scooterStem).negate();
     fork=new T.Group();fork.position.fromArray(scooterStem);fork.add(front);body.add(fork);
   }
   const signals=[];
   if(i>=38&&i<=41){
     for(const j of [-1,1]){
       const light=new T.Mesh(new T.BoxGeometry(23,48,12),new T.MeshBasicMaterial({color:j===1?0x2864fa:0xe93021}));
       body.add(light);light.position.set(-21,25*j,157);signals.push(light);
     }
   }
   return {root,body,layers,axles,tag,kind,rims,signals,fork};
 }
 const riders=new Map();
 const raceBook=new Uint32Array(wasm.memory.buffer,wasm.wallet(),32);
 const far=new T.InstancedMesh(new T.BoxGeometry(),ink,44*3),frame=new T.Object3D(),local=new T.Object3D();
 far.frustumCulled=false;scene.add(far);
 function sync(a,quality){
   far.count=0;
   for(const actor of riders.values())actor.group.visible=false;
   let used=0;
   for(let i=0;i<buffer[5];i++){
     let o=8+i*12;const x=buffer[o],y=-buffer[o+1],yaw=-buffer[o+2];
     const distance=Math.hypot(a[0]-x,-a[1]-y);
     if(!a[79]&&distance>(document.body.dataset.renderer==='cpu'?3850:5350)&&distance<14500&&buffer[o+11]<6&&i<38){
       if(units[i])units[i].root.visible=false;
       frame.position.set(x,y,0);frame.rotation.z=yaw;frame.updateMatrix();
       for(const [z,w,d,h] of [[25,303,168,44],[64,411,182,61],[113,212,152,50]]){
         local.position.z=z;local.scale.set(w,d,h);local.updateMatrix();far.setMatrixAt(far.count++,local.matrix.premultiply(frame.matrix));
       }
       continue;
     }
     if(a[79]||distance>[5600,7800,9100,11200][quality]){
       if(units[i])units[i].root.visible=false;
       continue;
     }
     const kind=buffer[o+11];
     if(units[i]?.kind!==kind){
       if(units[i])units[i].root.visible=false;
       const pool=garage[i]??=[];
       units[i]=pool[kind]??=build(i,kind);
     }
     const {root,body,layers,axles,tag,rims,fork}=units[i];
     units[i].signals.forEach((m,j)=>m.visible=(Math.floor(a[14]*7)%2===j));
     root.visible=true;root.position.set(x,y,0);root.rotation.z=yaw;
     const detail=+(distance<(document.body.dataset.renderer==="cpu"?900:2500));
     body.rotation.set(-buffer[o+6],kind===7?0:buffer[o+7],0);
     if(fork)fork.quaternion.setFromAxisAngle(rake,-buffer[o+4]);
     tag.visible=!!detail&&kind<6;
     if(kind===9){root.position.z=-28+5*Math.sin(a[14]*2);body.rotation.x+=.035*Math.sin(a[14]*1.8)}
     const damage=buffer[8+12*buffer[5]+i];wreck(units[i],damage,a[14]);
     layers[1-detail].model.visible=false;layers[detail].model.visible=true;
     layers[detail].lamps.forEach(mesh=>mesh.material=damage>=25?ink:buffer[o+8]?stop:tail);
     for(const {pivot,wheel} of axles){
        if(pivot.position.x>0)pivot.rotation.z=-buffer[o+4];
        wheel.rotation.y=buffer[o+5];
        for(let j=0;j<wheel.children.length;j++)wheel.children[j].geometry=rims[detail].children[j].geometry;
     }
     let driver=null;
     if(buffer[0]===i)driver=hero.group;
     else if((buffer[o+9]||i>=38)&&distance<1760&&used<4){
        const local=drivers[used++]??=character(wasm,scene,[1,4,0,5][i%4],101);
        driver=local.group;driver.visible=true;local.idle(a[14],distance,0,null,false,200+i);
     }
     const fare=buffer[0]===i&&passenger(raceBook,kind);
     if(fare){
       if(!riders.has(fare))riders.set(fare,character(wasm,scene,fare==='Ajith'?0:3,101));
       const rider=riders.get(fare),g=rider.group;
       rider.idle(a[14],distance);g.visible=true;
       const forward=kind===6?-83:0,side=kind===6?0:35;
       g.position.set(x+forward*Math.cos(yaw)-side*Math.sin(yaw),y+forward*Math.sin(yaw)+side*Math.cos(yaw),kind===6?24:kind===5?16:kind>0&&kind<4?-19:0);
       g.rotation.z=yaw;
     }
     if(driver){driver.position.set(x+(kind===8?120:0)*Math.cos(yaw)+(kind>=6?0:36)*Math.sin(yaw),y+(kind===8?120:0)*Math.sin(yaw)-(kind>=6?0:36)*Math.cos(yaw),kind>=6?[20,0,42,10][kind-6]:kind?(kind===1?-17:-23):i%2?5:0);driver.rotation.z=yaw;}
   }
   far.instanceMatrix.needsUpdate=true;far.visible=far.count>0;
   for(let i=used;i<drivers.length;i++)drivers[i].group.visible=false;
 }
 return {buffer,sync};
}
