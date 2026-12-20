import * as T from 'three';
// One dynamic mesh for the small flock following the fishing boats.
export function terns(scene){
 const geometry=new T.BufferGeometry(),points=new T.BufferAttribute(new Float32Array(9*10*9),3);
 points.setUsage(T.DynamicDrawUsage);geometry.setAttribute('position',points);
 const flock=new T.Mesh(geometry,new T.MeshBasicMaterial({color:0x382933,side:T.DoubleSide}));
 flock.frustumCulled=false;scene.add(flock);
 return (t,visible)=>{
   if(!(flock.visible=visible))return;
   let n=0;
   for(let i=0;i<9;i++){
     const a=.092*t+.23*i;
     const x=4940+Math.sin(a)*2260+i*220,y=44070+Math.cos(a)*1920-i*53,z=1190+Math.sin(i*13.1+t*.37)*305+i*22;
     const bank=-.16+.14*Math.sin(t*.92+i);
     const wing=.19+.53*Math.sin(9.2*t+4.6*i)*Math.max(0,Math.sin(t*2.24+i));
     function add(u,v,w){
       points.setXYZ(n++,x+u*Math.cos(a)+v*Math.sin(a),y+v*Math.cos(a)-u*Math.sin(a),z+w+v*bank);
     }
     for(const sign of [-1,1]){
       add(25,0,1);add(-25,sign*7,1);add(0,0,-6);
       add(11,0,0);add(-14,0,0);add(9,sign*34,wing*37);
       add(-14,0,0);add(-6,sign*31,wing*34);add(9,sign*34,wing*37);
       add(-6,sign*31,wing*34);add(9,sign*34,wing*37);add(-19,sign*69,wing*61-13);
       add(8,0,0);add(14,sign*5,1);add(27,0,2);
     }
   }
   points.needsUpdate=true;
 };
}
