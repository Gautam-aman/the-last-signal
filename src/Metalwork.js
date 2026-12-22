// Dimensions in centimetres, +Z up. Collapse fixed fittings by finish once per model.
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {maps} from './Stock.js';
export const V=(...a)=>new T.Vector3(...a);
export const finish=(color,roughness=.64,metalness=.03,other={})=>new T.MeshPhysicalMaterial({color,roughness,metalness,...other});
export function kit(){
 const list=new Map();
 function add(m,g,x=0,y=0,z=0){
  if(!list.has(m))list.set(m,[]);
  list.get(m).push(g.translate(x,y,z));
 }
 function box(m,p,size,r=0,rot=[0,0,0]){
  const g=r?new RoundedBoxGeometry(...size,1,r):new T.BoxGeometry(...size);
  add(m,g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...rot))),...p)
 }
 function pipe(m,start,end,r,n=10,top=r){
  const v=V(...end).sub(V(...start)),p=V(...start).addScaledVector(v,.5);
  const g=new T.CylinderGeometry(top,r,v.length(),n);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()));
  add(m,g,...p.toArray());
 }
 function cable(m,path,r,n=12,radial=6){
  add(m,new T.TubeGeometry(new T.CatmullRomCurve3(path.map(a=>V(...a))),n,r,radial,false));
 }
 function group(){
  const root=new T.Group();
  for(const [m,parts] of list){
   const g=mergeGeometries(parts.map(a=>a.index?a.toNonIndexed():a));
   const mesh=new T.Mesh(g,m);
   mesh.castShadow=mesh.receiveShadow=true;root.add(mesh);
  }
  list.clear();return root
 }
 return {add,box,pipe,cable,group};
}
// Loft a saddle, fuel tank or fairing through asymmetric elliptical sections.
function loft(stations){
 const p=[],uv=[],idx=[],n=32;
 for(let i=0;i<stations.length;i++){
  const [x,z,y,h]=stations[i];
  for(let k=0;k<=n;k++){
    const t=Math.PI*2*k/n;
    p.push(x,y*Math.sin(t),z-h*Math.cos(t));uv.push(i/(stations.length-1),k/n);
    const j=i*(n+1)+k;
    if(i&&k)idx.push(j-1,j-n-2,j,j,j-n-2,j-n-1);
  }
 }
 const g=new T.BufferGeometry();g.setIndex(idx);
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;
}
// The front end turns about the steering stem, and the side stand folds back. The
// stem, grips, pegs and seat must agree with Motorbike in core/Riding.h.
const stem=V(51,0,67.5),rake=V(-.38,0,.925).normalize();
const standDown=V(10,21,-24.9),standUp=V(-32,2.5,-3).normalize();
export function cruiser(scene){
 const chrome=finish(0xdddcd2,.17,.96,{envMapIntensity:1.45});
 const rim=finish(0x958e7b,.35,.81),rubber=finish(0x232324,.75,0);
 const tread=finish(0x181a1a,.82,0),frame=finish(0x282829,.29,.63);
 const enamel=finish(0x601e16,.26,.39,{clearcoat:.88,clearcoatRoughness:.12});
 const piping=finish(0xc29256,.31,.74);
 const hide=finish(0x90726b,.84,0,{...maps('hide',.45),sheen:.33,sheenColor:new T.Color(0x7f6856)});
 const red=finish(0x8a110b,.21,.24,{emissive:0x771305,clearcoat:1});
 const amber=finish(0xe98122,.27,.1,{emissive:0x482108});
 const glass=finish(0xffecd0,.21,.35,{emissive:0xffda98});
 const root=new T.LOD(),wheels=[],forks=[],stands=[],tips=[];
 for(const detail of [true,false]){
   const {box,pipe,cable,add,group}=kit(),head=kit(),n=detail?44:18;
   const ring=(m,x,y,z,r,t,seg=n)=>add(m,new T.TorusGeometry(r,t,detail?12:7,seg).rotateX(Math.PI/2),x,y,z);
   ring(rubber,0,0,0,25.9,5.17,n*2);
   for(const side of [-1,1]){
    ring(chrome,0,side*2.45,0,21.12,.88);
    ring(rubber,0,side*4.85,0,25.1,.46);
    if(detail){
     ring(rim,0,side*4.58,0,11.5,1.5);
     for(let j=0;j<64;j++){
      const t=j*Math.PI/32;
      box(tread,[Math.sin(t)*30.66,side*2.34,Math.cos(t)*30.66],[1.83,4.45,1.14],0,[0,t,.38*side,'YXZ']);
     }
    }
   }
   for(let i=0;i<(detail?36:16);i++){
    const f=i*Math.PI*2/(detail?36:16);
    pipe(chrome,[Math.sin(f-.6)*5.4,i%2?3:-3,Math.cos(f-.6)*5.4],[Math.sin(f)*21,0,Math.cos(f)*21],.3,5);
   }
   pipe(frame,[0,-6,0],[0,6,0],7,n);pipe(chrome,[0,-7,0],[0,7,0],5.9,n);
   const wheel=group(),front=wheel.clone();wheel.position.set(-66,0,31.6);front.position.set(66,0,31.6);
   wheels.push(wheel,front);
   for(let k of [-1,1]){
    const fender=new T.TorusGeometry(33.65,7.1,10,n,.94*Math.PI);
    const pos=fender.attributes.position;
    for(let i=0;i<pos.count;i++){
     const x=pos.getX(i),y=pos.getY(i),r=Math.hypot(x,y);
     pos.setXYZ(i,x*(34+(r-33.65)*.26)/r,y*(34+(r-33.65)*.26)/r,pos.getZ(i));
    }
    fender.computeVertexNormals();(k>0?head.add:add)(enamel,fender.rotateZ(k>0?.31:-.23).rotateX(Math.PI/2),k*66,0,31.6);
    const y=k*9;
    head.pipe(frame,[66,y,31],[53,y,63],3.25);head.pipe(chrome,[54,y,59],[36,y,104],2.2);
    head.pipe(chrome,[66,y,31],[82,y,62],.73);head.pipe(chrome,[66,y,31],[48,y,59],.73);
    pipe(frame,[-66,y,31],[-4,y,39],2.45);
    pipe(chrome,[-66,y,31],[-48,y,72],2.52);
    if(detail){
      const spring=[];
      for(let j=0;j<=66;j++){
       let z=j/66;
       spring.push([-62+11*z+3*Math.cos(z*17*Math.PI),y+3*Math.sin(z*17*Math.PI),40+25*z]);
      }
      cable(frame,spring,.82,100,5);
    }
    pipe(frame,[-68,y,69],[34,y,72],2.52);
    cable(frame,[[35,y,83],[30,y,49],[12,y,25],[-23,y,27],[-45,y,70]],2.35);
    head.cable(chrome,[[34,0,104],[37,k*13,107],[32,k*24,109],[29,k*37,109]],1.45);
    head.pipe(rubber,[32,k*24,109],[29,k*37,109],2.2);
    head.pipe(chrome,[36.5,k*22,110],[38.5,k*36,107],.83);head.pipe(chrome,[33,k*21.5,109.4],[36.5,k*22,110],.83);
    head.cable(chrome,[[32,k*21,110],[33,k*23,120],[33,k*31,126]],.72);
    head.add(frame,new T.SphereGeometry(1,16,10).scale(1.95,6.4,5.55),33,31*k,126);
    head.pipe(chrome,[31.7,k*31,126],[30.98,k*31,126],5.26,22);
    if(detail)for(let j=0;j<2;j++)head.cable(rubber,[[32,k*(21+j),109],[48,k*(21+j),99],[45,k*10,75],[24,k*12,53+j]],.36);
    pipe(frame,[-80,0,63],[-80,k*18,63],1.23);
    pipe(chrome,[-77,k*18,63],[-82,k*18,63],3.42,16);
    pipe(amber,[-82,k*18,63],[-84,k*18,63],3,16);
    pipe(rubber,[1,12*k,31],[1,26*k,31],2.3);
    pipe(chrome,[-68,0,31],[-68,k*12,31],1.88);
   }
   const tank=[[-10,80,.1,.1],[-8,80,6,7],[-1,81,12,10],[10,83,17,14],[20,84,18,15],[29,85,16,14],[36,85,11,11],[39,85,6,6],[40,85,.1,.1]];
   add(enamel,loft(tank));
   for(let s of [-1,1]){
    cable(piping,tank.map(([x,z,y])=>[x,y*s,z]),.39,24);
    cable(piping,tank.slice(1,-1).map(([x,z,y])=>[x,(y-.18)*s,z-1.7]),.22,16);
   }
   pipe(chrome,[20,0,97],[20,0,100],4.5,24);
   const seat=[[-83,78,0,0],[-81,78,10,4],[-76,78,15,6],[-58,78,16,7],[-47,77,16,7],[-38,75,16,6],[-28,74,16,6],[-16,75,13,6],[-7,77,10,5],[0,78,0,0]];
   add(hide,loft(seat));
   for(let s of [-1,1])cable(rubber,seat.map(([x,z,y])=>[x,s*y,z]),.5,26);
   if(detail)for(let j=0;j<11;j++){
     const x=-75+j*5.9,h=x<-46?84.7:80.3;
     cable(hide,[[x,-13,h-3],[x,-6,h-.44],[x,0,h],[x,6,h-.44],[x,13,h-3]],.56,8);
   }
   box(frame,[-3,0,46],[43,25,34],5);
   for(let j=0;j<(detail?10:4);j++)box(rim,[9,0,50+j*(detail?2.1:5)],[21,32,1.17],.48);
   pipe(chrome,[-4,-18,41],[-4,18,41],11,28);
   pipe(frame,[-4,-18.4,41],[-4,18.4,41],7.5,28);
   pipe(chrome,[-4,-19,41],[-4,19,41],5.6,28);
   // Exhaust on the right, clear of the side stand and the rider's resting foot.
   cable(chrome,[[16,-12,60],[25,-16,52],[25,-18,34],[14,-18,26],[-12,-18,26],[-37,-18,28]],2.7);
   pipe(chrome,[-22,-18,26],[-87,-18,36],3,24,5.5);
   pipe(tread,[-86.8,-18,36],[-88,-18,36.25],4.32,24);
   head.pipe(chrome,[44,0,93],[57,0,93],11.3,n);head.pipe(glass,[57,0,93],[58,0,93],10,n);
   head.pipe(frame,[36,0,101],[36,0,109],6,20);head.pipe(chrome,[36,0,109],[36,0,110],6,20);
   box(frame,[-93,0,55],[3,22,14],1.2,[0,-.24,0]);
   box(red,[-91,0,65],[7,16,6],2);
   box(rim,[-95,0,55],[1,20,11],.5,[0,-.24,0]);
   for(let i=0;i<6;i++)box(tread,[-95.7,-7.2+i*2.9,55],[.5,1.22,5],0,[0,-.24,0]);
   const model=group(),fork=new T.Group(),front0=head.group();
   front0.add(front);front0.position.copy(stem).negate();fork.position.copy(stem);fork.add(front0);forks.push(fork);
   head.pipe(frame,[0,0,0],standDown.toArray(),1.15,8);head.pipe(frame,standDown.toArray(),[14,23,-25],1.9,8);
   const stand=head.group();stand.position.set(-2,13,30);stands.push(stand);
   // The nose lifts about the back tyre.
   const tip=new T.Group();tip.position.x=-66;model.position.x=66;tip.add(model);tips.push(tip);
   model.add(wheel,fork,stand);root.addLevel(tip,detail?0:1390,.12);
 }
 scene.add(root);
 let lastX,lastY;
 const folded=new T.Quaternion().setFromUnitVectors(standDown.clone().normalize(),standUp),out=new T.Quaternion();
 return a=>{
   const x=a[19],y=-a[20],r=-a[93];
   root.visible=!a[79]&&Math.hypot(a[0]-x,-a[1]-y)<12500;
   root.rotation.order='ZXY';root.rotation.set(a[103],0,r,'ZXY');root.position.set(x,y,a[106]);
   for(const tip of tips)tip.rotation.y=-a[107];
   for(const fork of forks)fork.quaternion.setFromAxisAngle(rake,-a[104]);
   for(const stand of stands)stand.quaternion.slerpQuaternions(folded,out,a[105]);
   const roll=((x-lastX)*Math.cos(r)+(y-lastY)*Math.sin(r))/31.6;
   if(Math.abs(roll)<6)for(const w of wheels)w.rotation.y+=roll;
   lastX=x;lastY=y;
 };
}
