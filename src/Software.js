import * as T from 'three';
// A real triangle and depth buffer path for devices that cannot create WebGL2.
export async function software(canvas){
 const cpu=new WebAssembly.Instance(new WebAssembly.Module(await window.gameBytes('software.wasm'))).exports;
 const ctx=canvas.getContext('2d',{alpha:false});
 if(!ctx)throw Error('Canvas is unavailable');
 const mem=cpu.memory;
 mem.grow(2048);
 let pos=cpu.__heap_base.value,geo=new WeakMap(),images=new WeakMap(),frame;
 const base=pos,buf=mem.buffer,mat=new Float32Array(buf,cpu.matrices(),16*19);
 const alloc=n=>{let p=pos;pos+=(n+7)&~7;if(pos>buf.byteLength)throw Error('Scene too large for software mode');return p};
 const work=alloc(24*550000),first=pos;
 const swatch=document.createElement('canvas'),paint=swatch.getContext('2d',{willReadFrequently:true});
 function texture(src){
  if(!src?.width)return [0,1,1];
  if(images.has(src))return images.get(src);
  const zoom=Math.min(1,512/Math.max(src.width,src.height));
  let w=swatch.width=Math.max(1,Math.round(src.width*zoom)),h=swatch.height=Math.max(1,Math.round(src.height*zoom));
  paint.drawImage(src,0,0,w,h);
  const t=alloc(w*h*4);new Uint8Array(buf,t,w*h*4).set(paint.getImageData(0,0,w,h).data);
  const result=[t,w,h];images.set(src,result);return result;
 }
 function mesh(g){
  if(geo.has(g))return geo.get(g);
  const {position:p,normal:n,uv,skinIndex:si,skinWeight:sw}=g.attributes;
  // Compact reduced skeletons to the vertices actually drawn at this distance.
  const old=g.index?.array,used=old&&si?Array.from(new Set(old)):null;
  const count=used?used.length:p.count;
  if(count>550000)return null;
  const ptr=alloc(count*32),v=new Float32Array(buf,ptr,count*8);
  const bones=si?alloc(count*32):0,s=si&&new Float32Array(buf,bones,count*8);
  const ip=old?alloc(old.length*4):0;
  const remap=used?new Uint32Array(p.count):null;
  for(let j=0;j<count;j++){
   const i=used?used[j]:j,k=j*8;if(used)remap[i]=j;
   v[k]=p.getX(i);v[k+1]=p.getY(i);v[k+2]=p.getZ(i);
   if(n){v[k+3]=n.getX(i);v[k+4]=n.getY(i);v[k+5]=n.getZ(i)}
   if(uv){v[k+6]=uv.getX(i);v[k+7]=uv.getY(i)}
   if(si)for(let b=0;b<4;b++){s[k+b]=si.getComponent(i,b);s[k+4+b]=sw.getComponent(i,b)}
  }
  if(old){const dest=new Uint32Array(buf,ip,old.length);if(used)for(let j=0;j<old.length;j++)dest[j]=remap[old[j]];else dest.set(old)}
  const res={ptr,count,bones,ip,len:old?old.length:count};
  geo.set(g,res);return res;
 }
 const frustum=new T.Frustum(),vp=new T.Matrix4(),M=new T.Matrix4(),tint=new T.Color(),sphere=new T.Sphere(),sun=new T.Vector3();
 const abgr=c=>(c>>16)|c&0xff00|(c&255)<<16;
 const info={render:{triangles:0}};
 function setSize(w,h,q,scale){
  const size=Math.min(1,1280/w,800/h,Math.sqrt([205000,325000,515000,855000][q]/(w*h)))*scale;
  canvas.width=Math.max(1,Math.floor(w*size));canvas.height=Math.max(1,Math.floor(h*size));
  canvas.style.width=w+'px';canvas.style.height=h+'px';
  frame=new ImageData(new Uint8ClampedArray(buf,cpu.screen(),canvas.width*canvas.height*4),canvas.width,canvas.height);
 }
 function render(scene,camera,lighting){
  const w=canvas.width,h=canvas.height,u=lighting.uniforms;
  camera.updateMatrixWorld();scene.updateMatrixWorld();
  vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);frustum.setFromProjectionMatrix(vp);
  mat.set(camera.matrixWorldInverse.elements);
  sun.set(3330,1352,585).transformDirection(camera.matrixWorldInverse);
  const fx=w*.5*camera.projectionMatrix.elements[0],fy=h*.5*camera.projectionMatrix.elements[5];
  cpu.begin(w,h,fx,fy,abgr(scene.fog.color.getHex()),u.night.value,u.rain.value,sun.z<0?w/2-fx*sun.x/sun.z:-9000,h/2+fy*sun.y/sun.z,u.time.value);
  info.render.triangles=0;
  const glass=[],people=[];
  function submit(o){
   if(o.isLOD)o.update(camera);
   if(o.isSkinnedMesh&&o.name==='Skin')people.push(o.parent.position);
   if(!o.isMesh||!o.visible)return;
   const g=o.geometry,m=o.material;
   if(!m?.color||!m.visible||m.opacity<.09)return;
   if(m.transparent&&m.opacity<.99){glass.push(o);return}
   draw(o,g,m);
  }
  function draw(o,g,m){
   const layer=lighting.surfaces.indexOf(m)+1;
   if(!g.boundingSphere)g.computeBoundingSphere();
   const num=o.isInstancedMesh?o.count:1;
   let entry,map;
   for(let j=0;j<num;j++){
    if(num>1||o.isInstancedMesh){o.getMatrixAt(j,M);M.premultiply(o.matrixWorld)}
    else M.copy(o.matrixWorld);
    sphere.copy(g.boundingSphere).applyMatrix4(M);
    if(o.isSkinnedMesh)sphere.radius+=115;
    if(!frustum.intersectsSphere(sphere))continue;
    const dist=sphere.center.distanceTo(camera.position);
    if(dist-sphere.radius>11400||sphere.radius*fy<dist*1.1)continue;
    if(pos>buf.byteLength-32000000){pos=first;geo=new WeakMap();images=new WeakMap();entry=null;map=null}
    entry??=mesh(g);if(!entry)continue;
    if(!map)map=texture(m.map?.image);
    mat.set(M.elements,16);
    if(o.isSkinnedMesh)for(let i=0;i<17;i++)mat.set(o.skeleton.bones[i].matrixWorld.elements,32+i*16);
    tint.copy(m.color);
    if(o.instanceColor)o.getColorAt(j,tint);
    else if(m.vertexColors)tint.setHex(0x44633b);
    const glow=m.emissive?.getHex()?Math.min(1.4,m.emissiveIntensity*.55):0;
    cpu.draw(entry.ptr,entry.count,work,entry.bones,layer);
    cpu.paint(entry.ip,entry.len,work,abgr(tint.getHex()),map[0],map[1],map[2],glow,m.opacity,layer);
    info.render.triangles+=entry.len/3;
   }
  }
  scene.traverseVisible(submit);
  for(const o of glass)draw(o,o.geometry,o.material);
  for(const p of people){
   if(p.z<0)continue;
   for(let t=1;t<=4;t++)cpu.shade(p.x-t*37,p.y-t*14,p.z,45,.18*(1-u.night.value));
   cpu.shade(p.x,p.y,p.z,52,.56);
  }
  const bike=u.wheel.value;
  cpu.shade(bike.x,bike.y,bike.z,89,.31);
  ctx.putImageData(frame,0,0);
  if(u.rain.value){
   ctx.strokeStyle='#d9eef261';ctx.beginPath();
   for(let i=0;i<500;i++){const x=(i*37.7+u.time.value*117)%w,y=(i*i*1.71+u.time.value*641)%h;ctx.moveTo(x,y);ctx.lineTo(x+2,y+10)}
   ctx.stroke();
  }
 }
 return {domElement:canvas,info,setSize,render,shadowMap:{}};
}
