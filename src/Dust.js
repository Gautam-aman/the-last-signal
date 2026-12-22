// Tyre smoke, landing dust, spray in the rain, and the black lines a slide leaves behind.
import * as T from 'three';
const Puffs=72,Marks=260,Road=1.6;
export function dust(scene,uniforms){
 const shape=new T.InstancedBufferGeometry(),quad=new T.PlaneGeometry(2,2);
 shape.index=quad.index;shape.setAttribute('position',quad.attributes.position);
 const spot=new T.InstancedBufferAttribute(new Float32Array(Puffs*4),4).setUsage(T.DynamicDrawUsage),look=new T.InstancedBufferAttribute(new Float32Array(Puffs*2),2).setUsage(T.DynamicDrawUsage);
 shape.setAttribute('spot',spot);shape.setAttribute('look',look);
 const smoke=new T.Mesh(shape,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{night:uniforms.night,rain:uniforms.rain},
  vertexShader:`attribute vec4 spot;attribute vec2 look;varying vec2 at;varying float strength,turn,high;
   void main(){at=position.xy;strength=look.x;turn=look.y;
    vec4 p=viewMatrix*vec4(spot.xyz,1.);p.xy+=position.xy*spot.w;
    high=spot.z+position.y*spot.w;gl_Position=projectionMatrix*p;}`,
  fragmentShader:`varying vec2 at;varying float strength,turn,high;uniform float night,rain;
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+1.,vec2(127.1,311.7))))*43758.5);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
   void main(){
    float c=cos(turn),s=sin(turn);vec2 q=mat2(c,-s,s,c)*at;
    float cloud=.55*n(q*2.1+turn*7.)+.45*n(q*4.7-turn*3.),d=length(at);
    float a=strength*smoothstep(1.,.15,d)*smoothstep(.1,.66,cloud+.42*(1.-d))*smoothstep(-4.,22.,high);
    vec3 tone=mix(vec3(.68,.575,.49),vec3(.60,.64,.67),rain)*(1.-.72*night)*(.82+.3*q.y);
    gl_FragColor=vec4(tone,a);}`}));
 smoke.frustumCulled=false;smoke.renderOrder=4;scene.add(smoke);
 const all=Array.from({length:Puffs},()=>({age:9,life:1,x:0,y:0,z:0,vx:0,vy:0,vz:0,size:1,grow:1,power:0,turn:0,spin:0}));
 let next=0,owed=0;
 function puff(x,y,z,vx,vy,vz,size,grow,life,power){
   const p=all[next=(next+1)%Puffs];Object.assign(p,{age:0,life,x,y,z,vx,vy,vz,size,grow,power,turn:Math.random()*6.3,spin:(Math.random()-.5)*1.3});
 }
 // Skid marks: a ring of short strips laid just above the road.
 const strip=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array(Marks*12),3).setUsage(T.DynamicDrawUsage),born=new T.BufferAttribute(new Float32Array(Marks*8).fill(-99),2).setUsage(T.DynamicDrawUsage),order=[];
 for(let i=0;i<Marks;i++)order.push(i*4,i*4+1,i*4+2,i*4+2,i*4+1,i*4+3);
 strip.setAttribute('position',pos);strip.setAttribute('born',born);strip.setIndex(order);
 const clock={value:0},lines=new T.Mesh(strip,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{clock},
  vertexShader:'attribute vec2 born;varying vec2 b;void main(){b=born;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 b;uniform float clock;void main(){float a=.62*b.y*(1.-smoothstep(9.,16.,clock-b.x));if(a<.01)discard;gl_FragColor=vec4(.035,.032,.03,a);}'}));
 lines.frustumCulled=false;lines.renderOrder=1;scene.add(lines);
 let mark=0,edge=null,landings=-1;
 const rear=new T.Vector3();
 return (a,elapsed)=>{
   const dt=Math.min(.05,Math.max(0,elapsed*.001)),wet=uniforms.rain.value>.35,here=!a[79];clock.value+=dt;
   smoke.visible=lines.visible=here;
   if(landings<0||!here)landings=a[112];
   const yaw=a[93],cx=Math.cos(yaw),cy=-Math.sin(yaw);
   rear.set(a[19]-66*cx,-a[20]-66*cy,a[106]);
   const sliding=a[10]&&a[97]<0&&a[115]&&!a[109]&&a[7]>160&&here;
   if(sliding){
     const v=a[7],way=yaw-a[108],vx=Math.cos(way)*v,vy=-Math.sin(way)*v;
     for(owed+=dt*Math.min(46,10+v*.018);owed>1;owed--)puff(rear.x+(Math.random()-.5)*22,rear.y+(Math.random()-.5)*22,8,vx*.16+(Math.random()-.5)*70,vy*.16+(Math.random()-.5)*70,wet?90:34+Math.random()*30,wet?9:13,wet?58:92,wet?.55:1.15,(wet?.6:.85)*Math.min(1,v/800));
     // One strip for every 14 cm or so of road.
     const nx=-Math.sin(way),ny=-Math.cos(way),L=[rear.x+nx*4.6,rear.y+ny*4.6],R=[rear.x-nx*4.6,rear.y-ny*4.6];
     if(edge&&!wet){
       const moved=Math.hypot(edge.x-rear.x,edge.y-rear.y);
       if(moved>14){
         if(moved<160){const i=mark=(mark+1)%Marks;pos.array.set([...edge.L,Road,...edge.R,Road,...L,Road,...R,Road],i*12);for(let k=0;k<4;k++){born.array[i*8+k*2]=clock.value;born.array[i*8+k*2+1]=Math.min(1,.4+Math.abs(a[108])*2)}pos.needsUpdate=born.needsUpdate=true}
         edge={x:rear.x,y:rear.y,L,R};
       }
     }else edge={x:rear.x,y:rear.y,L,R};
   }else{edge=null;owed=0}
   if(a[112]!==landings){
     landings=a[112];const hard=.4+.6*Math.min(1,a[113]);
     if(a[10])for(let i=0;i<16;i++){const q=i/16*6.283+Math.random()*.4,out=90+Math.random()*120;puff(a[19]+Math.cos(q)*30+(i%2?66:-66)*cx,-a[20]+Math.sin(q)*20+(i%2?66:-66)*cy,6,Math.cos(q)*out+cx*a[7]*.22,Math.sin(q)*out+cy*a[7]*.22,26+Math.random()*34,11,wet?50:74,.9,.7*hard)}
   }
   let live=0;
   for(const p of all){
     if((p.age+=dt)>=p.life)continue;
     const drag=Math.exp(-2.6*dt);p.vx*=drag;p.vy*=drag;p.vz*=drag;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.turn+=p.spin*dt;
     const f=p.age/p.life;
     spot.array.set([p.x,p.y,p.z+p.size*.5,p.size+p.grow*Math.sqrt(f)],live*4);look.array.set([p.power*Math.min(1,f*9)*(1-f)**1.25,p.turn],live*2);live++;
   }
   shape.instanceCount=live;smoke.visible=smoke.visible&&live>0;
   if(live)spot.needsUpdate=look.needsUpdate=true;
 };
}
