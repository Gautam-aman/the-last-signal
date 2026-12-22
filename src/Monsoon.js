import * as T from 'three';
const {sin,cos,PI}=Math;
function palms(near){
 const xyz=[],colors=[],v=new T.Color();
 function point(p,c){xyz.push(...p);colors.push(c.r,c.g,c.b)}
 function tri(a,b,c,k){point(a,k);point(b,k);point(c,k)}
 let seed=48333;
 function rand(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 // Frond midribs taper into asymmetric leaflets. Outer fronds hang lower.
 for(let j=0;j<(near?21:14);j++){
   const a=2.39996*j,u=j/(near?20:13),h=160-456*u,length=257+115*sin(PI*u)+rand()*55;
   const root=(f,side=0,rise=0)=>{
     const x=length*f,z=h*f+(520-160*u)*f*(1-f);
     return [x*cos(a)-side*sin(a),x*sin(a)+side*cos(a),z+rise];
   };
   const n=near?26:6;
   const tint=new T.Color(j%4===0?0x4e742b:j%4===1?0x1c5736:j%4===2?0x42743b:0x336023);
   if(u>.93)tint.setHex(0x7c642c);
   for(let k=0;k<n;k++){
     const f=k/n,g=(k+1)/n,w=4*(1-f)+1;
     if(near){
       v.setHex(0x7e893d);
       tri(root(f,-w),root(f,w),root(g,w),v);
       tri(root(f,-w),root(g,w),root(g,-w),v);
     }
     for(const s of [-1,1]){
       const wide=t=>s*(6+58*Math.pow(Math.max(0,sin(PI*t)),.6));
       v.copy(tint).multiplyScalar(.53+rand()*.72);
       if(!near){
          tri(root(f),root(g),root(g,wide(g),-39),v);
          tri(root(f),root(g,wide(g),-39),root(f,wide(f),-39),v);
       }else{
          const q=wide(f)*(.7+.33*rand()),tip=root(f+.13,q,-48-27*u-rand()*27);
          const mid=root(f+.065,q*.72,-17),back=root(g+.042,q*.68,-19);
          tri(root(f),root(g+.008),mid,v);
          tri(root(g+.008),back,mid,v);tri(mid,back,tip,v);
       }
     }
   }
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 geo.computeVertexNormals();return geo;
}
export function monsoon(scene,uniforms){
 const leaf=new T.MeshPhysicalMaterial({roughness:.86,side:T.DoubleSide,vertexColors:true});
 leaf.onBeforeCompile=sh=>{
   Object.assign(sh.uniforms,uniforms);
   sh.vertexShader='uniform float time,rain;\n'+sh.vertexShader.replace('#include <begin_vertex>',`
     #include <begin_vertex>
     float wind=time*1.74+instanceMatrix[3].x*.002+dot(position.xy,vec2(.009,.007));
     float amp=smoothstep(44.,398.,length(position.xy));
     transformed+=vec3(17.,9.,12.)*amp*(.64+rain*1.28)*(sin(wind)+.34*sin(2.62*wind));
   `);
 };
 const trees=[false,true].map(close=>{
   const tree=new T.InstancedMesh(palms(close),leaf,close?82:360);
   tree.frustumCulled=false;tree.count=0;tree.castShadow=close;scene.add(tree);return tree
 });
 const mat=new T.Matrix4();
 function plant(lots,a,q){
   for(const mesh of trees)mesh.count=0;
   for(const [kind,x,y,w,d,h,k] of lots){
     if(kind!==2)continue;
     const range=Math.hypot(x-a[3],y-a[4]);
     if(range>13900)continue;
     const near=range<[2400,4150,5700,7900][q];
     const m=trees[+near];if(m.count>=m.instanceMatrix.count)continue;
     mat.makeRotationZ(k*.57);mat.scale(new T.Vector3().setScalar(.9+h*.00014));
     mat.setPosition(x+cos(k*.69)*h*.083,-y-sin(k*.69)*h*.083,h-14);m.setMatrixAt(m.count++,mat);
   }
   for(const m of trees)m.instanceMatrix.needsUpdate=true;
 }
 // Slanted rain in world space. Front and back halves of each streak share a seed.
 const drops=new T.BufferGeometry(),vertices=[];
 let seed=6142;
 function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 for(let i=0;i<8500;i++){
   let x=rnd(),y=rnd(),z=rnd();
   vertices.push(x,y,z,x,y,z+2);
 }
 drops.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
 const rain=new T.LineSegments(drops,new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
   vertexShader:`uniform float time;varying float alpha; varying float glint;
    void main(){
       vec3 seed=fract(position);
       float end=step(1.5,position.z);
       float speed=1.1+seed.x*.37;
       float height=fract(seed.z-speed*time*.79);
       vec2 p=mod(seed.xy*3400.+vec2(187.,47.)*time-cameraPosition.xy+1700.,3400.)-1700.;
       vec3 w=vec3(p+cameraPosition.xy,6.+height*1130.)+end*vec3(-4.,-1.,29.);
       float dist=distance(cameraPosition,w);
       glint=pow(max(0.,dot(normalize(w-cameraPosition),normalize(vec3(1.,.406,.24)))),8.);
       glint+=.7*exp(-abs(w.y-39985.)*.007)*(1.-smoothstep(200.,560.,w.z));
       alpha=smoothstep(25.,200.,dist)*(1.-smoothstep(800.,1700.,dist))*(1.-end)*(.09+.46*seed.y);
       if(cameraPosition.z<0.||w.z>1135.)alpha=0.;
       // Shelter under the row of market awnings.
       if(w.y<40045.&&w.y>39800.&&abs(w.x-650.)<4650.&&w.z<240.)alpha=0.;
       gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
    }`,fragmentShader:`varying float alpha;varying float glint;void main(){gl_FragColor=vec4(mix(vec3(.46,.63,.76),vec3(1.45,1.11,.77),glint),alpha*(.66+glint*.63));}`}));
 rain.frustumCulled=false;rain.renderOrder=3;scene.add(rain);
 const splashGeo=new T.BufferGeometry(),seeds=[];
 for(let i=0;i<1200;i++)seeds.push(rnd(),rnd(),rnd());
 splashGeo.setAttribute('position',new T.Float32BufferAttribute(seeds,3));
 const splash=new T.Points(splashGeo,new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`uniform float time; varying float alpha;
    void main(){
      float t=fract(position.z*43.+time*2.8);
      vec2 tile=mod(position.xy*1440.-cameraPosition.xy+720.,1440.)-720.;
      vec3 w=vec3(tile+cameraPosition.xy+t*vec2(cos(position.z*33.),sin(position.z*33.))*7.,1.+28.*t*(1.-t));
      vec4 vp=viewMatrix*vec4(w,1.);
      alpha=(1.-t)*.49*(1.-smoothstep(420.,730.,length(tile)))*step(0.,cameraPosition.z);
      if(w.y>39800.&&w.y<40052.)alpha=0.;
      gl_Position=projectionMatrix*vp;gl_PointSize=clamp(684./max(1.,-vp.z),1.,6.);
    }`,
    fragmentShader:`varying float alpha;void main(){gl_FragColor=vec4(.61,.71,.77,alpha*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));}`
 }));
 splash.frustumCulled=false;scene.add(splash);
 // The beacon is back-face rendered so a sweep across the lens stays continuous.
 const cone=new T.CylinderGeometry(2090,65,27200,26,1,true).translate(0,13600,0);
 const beam=new T.Mesh(cone,new T.ShaderMaterial({uniforms,side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying float x;varying float edge;void main(){
      vec4 view=modelViewMatrix*vec4(position,1.);
      x=uv.y;edge=abs(dot(normalize(view.xyz),normalize(normalMatrix*normal)));
      gl_Position=projectionMatrix*view;
    }`,
    fragmentShader:`uniform float night,rain;varying float x;varying float edge;
      void main(){
       float power=(.21+night+rain*.43)*pow(1.-x,2.4)*smoothstep(.0,.72,edge);
       gl_FragColor=vec4(1.,.82,.48,power*.34);
      }`}));
 beam.position.set(15900,45300,3660);scene.add(beam);
 const spot=new T.SpotLight(0xffdb95,0,2310,.37,.62,2);scene.add(spot,spot.target);
 function update(a,q,inside){
   trees.forEach(t=>t.visible=!inside);
   beam.visible=!inside;rain.visible=!inside&&uniforms.rain.value>.1;
   splash.visible=rain.visible&&q>0;
   drops.setDrawRange(0,[4800,11300,15400,17000][q]);
   const t=2.27+uniforms.time.value*.419;
   beam.rotation.order='ZXY';beam.rotation.z=t;beam.rotation.x=-.093;
   const car=a[97]>=0,px=car?a[12]:a[19],py=car?a[13]:a[20],lamp=car?a[8]:a[93],dirX=cos(lamp),dirY=-sin(lamp);
   // The motorbike's lamp rises and tips with it, turning about the rear axle.
   const nose=car?0:a[107],lift=car?0:a[106],c=cos(nose),s=Math.sin(nose);
   const out=car?217:-66+138*c-64*s,up=car?69:32+lift+138*s+64*c,dip=nose-.162;
   spot.position.set(px+out*dirX,-py+out*dirY,up);
   const far=car?940:out+868*cos(dip);
   spot.target.position.set(px+far*dirX,-py+far*dirY,car?-46:up+868*Math.sin(dip));
   spot.intensity=a[10]&&!inside&&(car||a[105]<.4)?(car?2540000:1450000):0;
 }
 return {plant,update};
}
