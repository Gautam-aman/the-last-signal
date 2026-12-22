import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {SMAAPass} from 'three/addons/postprocessing/SMAAPass.js';
// Straight RGB, in display-linear space. A gentle amber shoulder and cooler toe.
function emulsion(){
 const n=24,data=new Uint8Array(n*n*n*4);
 let i=0;
 for(let b=0;b<n;b++)for(let g=0;g<n;g++)for(let r=0;r<n;r++){
   const c=new T.Color(r/(n-1),g/(n-1),b/(n-1));
   const l=c.r*.24+c.g*.66+c.b*.1;
   c.lerp(new T.Color(l,l,l),.106);
   const lift=.005*(1-l);
   const values=[c.r*(.955+.085*l)+lift*.43,c.g+lift,c.b*(1.044-.102*l)+lift*1.46];
   for(let v of values)data[i++]=Math.round(255*T.MathUtils.clamp(v,0,1));data[i++]=255;
 }
 const t=new T.Data3DTexture(data,n,n,n);
 t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;return t;
}
import * as T from 'three';
// All scene distances are centimetres. The mirror camera renders at reduced
// resolution and never samples its own framebuffer.
export function lens(renderer,scene,camera,light){
 const hdr=renderer.extensions.has('EXT_color_buffer_float');
 const colorType=hdr?T.HalfFloatType:T.UnsignedByteType;
 const film=new T.WebGLRenderTarget(1,1,{type:colorType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType)});
 const reflection=new T.WebGLRenderTarget(1,1,{type:colorType});
 const mirror=new T.PerspectiveCamera(),direction=new T.Vector3(),sun=new T.Vector3();
 const size=new T.Vector2();
 const uniforms={stock:{value:emulsion()},wet:light.uniforms.rain,clockTime:light.uniforms.time,
   camWorld:{value:camera.matrixWorld},clip:{value:new T.Matrix4()},invProj:{value:camera.projectionMatrixInverse},
   origin:{value:camera.position},toneMappingExposure:{value:1},film:{value:film.texture},zbuf:{value:film.depthTexture},tap:{value:new T.Vector2()},
   custom:{value:new T.Vector3(0,0,1)},sun:{value:sun},focus:{value:0},quality:{value:1}};
 const pass=new T.ShaderMaterial({uniforms,toneMapped:false,depthTest:false,depthWrite:false,
   vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`
   #include <tonemapping_pars_fragment>
   uniform highp sampler3D stock;
   uniform mat4 camWorld,clip,invProj;
   uniform vec3 origin;
   uniform float wet,clockTime;
   uniform sampler2D film,zbuf;
   uniform vec2 tap;
   uniform float quality,focus;
   uniform vec3 sun,custom;
   varying vec2 st;
   float depth(vec2 p){return 7./(1.-texture2D(zbuf,p).x*(1.-7./155000.));}
   float filmLuma(vec3 c){return dot(c,vec3(.213,.715,.072));}
   vec2 glassDrop(vec2 p, float layer){
     vec2 uv=p*vec2(25.,15.)*layer;
     vec2 index=floor(uv);
     float seed=fract(sin(dot(index,vec2(73.85,152.2))+layer)*5478.38);
     float age=fract(clockTime*(.078+seed*.14)+seed*13.);
     vec2 q=fract(uv)-vec2(.3+.39*seed,.78-.54*age*age);
     q.y*=.76;
     float mask=smoothstep(.78,.86,seed)*smoothstep(.03,.23,age)*(1.-smoothstep(.63,1.,age));
     return q*(1.-smoothstep(.053,.094,length(q)))*mask;
   }
   // Trace the horizontal puddle plane against the perspective depth buffer.
   // Keep the underlying planar view where the ray exits the frame or misses.
   vec3 puddle(vec2 uv,float d,vec3 original,float jitter){
      if(quality<1.5||d>4350.||uv.y>.64||origin.z<0.)return original;
      vec4 eye=invProj*vec4(uv*2.-1.,1.,1.);
      vec3 dir=mat3(camWorld)*(eye.xyz/max(-eye.z,1.e-6));
      vec3 p=origin+dir*d;
      if(abs(p.z+2.5)>3.1)return original;
      vec3 ray=normalize(dir*vec3(1.,1.,-1.));
      float stepSize=6.+jitter*4.;
      for(int i=0;i<22;i++){
        if(i==14&&quality<2.5)break;
        vec4 samplePos=clip*vec4(p+ray*stepSize,1.);
        vec2 at=samplePos.xy/samplePos.w*.5+.5;
        if(any(lessThan(at,vec2(.002)))||any(greaterThan(at,vec2(.998))))break;
        float gap=samplePos.w-depth(at);
        if(gap>0.&&gap<max(5.,stepSize*.21)){
          float edge=smoothstep(.01,.12,min(min(at.x,at.y),min(1.-at.x,1.-at.y)));
          float w=(.08+.19*wet)*edge*pow(1.-ray.z,2.);
          return mix(original,texture2D(film,at).rgb,w);
        }
        stepSize*=quality>2.5?1.32:1.56;
      }
      return original;
   }
   void main(){
     vec2 center=st;
     if(wet>.1&&quality>.5)center-=.115*(glassDrop(st,1.)+glassDrop(st,1.81));
     float z=depth(center);
     vec3 mainColor=texture2D(film,center).rgb;
     float channel=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
     vec2 v=vec2(cos(channel*6.283),sin(channel*6.283));
     mat2 spiral=mat2(-.7374,.6755,-.6755,-.7374);
     vec3 outColor=puddle(center,z,mainColor,channel);
     float focal=custom.x>0.?custom.x:focus>0.?depth(vec2(.5,.56)):420.;
     float coc=clamp(abs(focal-z)/max(z,1.)-.16,0.,1.);
     float blur=(custom.x>0.?custom.y:focus>0.?8.:.0)*coc;
     float ao=0.,samples=0.,weight=1.;
     vec3 glow=vec3(0.);
     int count=custom.x>0.?18:quality<.5?5:focus>.5?18:quality>2.5?14:quality>1.5?9:7;
     float range=clamp(z*.066,4.,52.);
     for(int i=0;i<18;i++){
       if(i>=count)break;
       float t=(float(i)+.5)/float(count);
       v=spiral*v;
       vec2 off=tap*v;
       vec2 q=center+off*(1.+t*clamp(.55*range/(z*tap.y),2.,46.));
       float dz=z-depth(q);
       // Paired depth comparisons suppress self shading on sloped ground.
       float dz2=z-depth(2.*center-q);
       float bias=max(.12,range*.028);
       ao+=smoothstep(bias,bias*3.,dz+dz2)*(1.-smoothstep(.24*range,range*1.8,max(abs(dz),abs(dz2))));
       if(blur>.1){vec2 uv=center+off*(.55+blur*sqrt(t))*max(1.,.0009/tap.y);
       vec3 rgb=texture2D(film,uv).rgb;
       float w=(focus>.5||custom.x>0.)?smoothstep(.65,.95,depth(uv)/z):.16;
       outColor+=rgb*w;weight+=w;}
       vec3 light=texture2D(film,center+off*(t*t*max(12.,.024/tap.y)+1.)).rgb;
       // Only bright warm light, or pixels close to the solar disc.
       float warm=smoothstep(1.18,1.86,light.r)*smoothstep(.09,.49,light.r-light.b);
       glow+=clamp(light-.88,0.,3.)*max(warm,sun.z*(1.-smoothstep(.012,.042,distance(center,sun.xy))))*(1.-t);
       samples++;
     }
     outColor/=weight;
     outColor*=1.-.69*ao/samples;
     outColor+=.32*glow/samples;
     if(sun.z>0.){
        vec2 dist=sun.xy-st;
        float flare=0.;
        for(int i=0;i<9;i++){
          vec2 pos=st+dist*((float(i)+channel)/9.);
          flare+=smoothstep(.99985,1.,texture2D(zbuf,pos).x);
        }
        outColor+=sun.z*vec3(1.,.48,.165)*flare*.023*exp(-length(dist*vec2(1.43,1.))*4.6);
     }
     vec2 corners=st*2.-1.;
     outColor*=1.-.142*dot(corners,corners);
     outColor=ACESFilmicToneMapping(max(vec3(0.),outColor*custom.z*.85));
     vec3 graded=texture(stock,clamp(outColor,0.,1.)*(23./24.)+.5/24.).rgb;
     outColor=mix(outColor,graded,.83-.44*wet);
     gl_FragColor=sRGBTransferOETF(vec4(outColor,1.));
     gl_FragColor.rgb+=(fract(channel+floor(clockTime*24.)*.617)-.5)*.016;
   }`});
 const composer=new EffectComposer(renderer,new T.WebGLRenderTarget(1,1,{depthBuffer:false}));
 composer.setPixelRatio(1);
 const grade=new ShaderPass(pass),aa=new SMAAPass(1,1);
 composer.addPass(grade);composer.addPass(aa);
 renderer.info.autoReset=false;
 let resolution='';
 const render=(quality,close,indoors,target=0,amount=0,exposure=1)=>{
    uniforms.custom.value.set(target,amount,exposure);
    renderer.info.reset();renderer.getDrawingBufferSize(size);
    film.setSize(size.x,size.y);
    uniforms.tap.value.set(1/size.x,1/size.y);
    uniforms.focus.value=+close;uniforms.quality.value=quality;
    const u=light.uniforms;
    sun.set(1,.406,.083).multiplyScalar(80000).add(camera.position).project(camera);
    sun.set(sun.x*.5+.5,sun.y*.5+.5,sun.z<1&&!indoors&&!close?(1-u.night.value)*(1-u.rain.value):0);
    u.mirrorTex.value=null;u.mirrorOn.value=0;
    const wet=quality>0&&!close&&!indoors&&camera.position.z<850;
    if(wet){
       const f=[0,.28,.385,.5][quality];
       reflection.setSize(Math.floor(size.x*f),Math.floor(size.y*f));
       mirror.copy(camera);
       mirror.position.z*=-1;camera.getWorldDirection(direction);direction.z*=-1;
       mirror.up.set(0,0,-1);
       mirror.lookAt(direction.add(mirror.position));mirror.updateMatrixWorld();
       u.reflectionVP.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
       renderer.setRenderTarget(reflection);renderer.render(scene,mirror);
       u.mirrorTex.value=reflection.texture;u.mirrorOn.value=1;
       renderer.shadowMap.autoUpdate=false;
    }
    renderer.setRenderTarget(film);renderer.render(scene,camera);
    renderer.shadowMap.autoUpdate=true;
    renderer.setRenderTarget(null);
    uniforms.clip.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    aa.enabled=quality>0&&aa.areaTexture.image.complete&&aa.searchTexture.image.complete;
    const key=size.x+'x'+size.y;
    if(key!==resolution){resolution=key;composer.setSize(size.x,size.y)}
    composer.render(0);
 };

 render.ready=Promise.all([aa.areaTexture.image.decode(),aa.searchTexture.image.decode()]);
 // Asked for together, shaders compile side by side while the page stays awake. Left to the first
 // frame they compile one at a time and freeze it: over ten seconds on a first visit.
 render.warm=async(quality,step,steps)=>{
   const gl=renderer.getContext(),smooth=quality>0,limit=performance.now()+30000;
   const until=async ready=>{while(!ready()&&performance.now()<limit)await new Promise(next=>setTimeout(next,16))};
   renderer.setRenderTarget(film);renderer.compile(scene,camera);
   // Shadow shaders, set up the way three.js draws each caster so that it finds these ready made.
   const depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});
   const turned={[T.FrontSide]:T.BackSide,[T.BackSide]:T.FrontSide,[T.DoubleSide]:T.DoubleSide};
   renderer.compile({traverseVisible:see=>scene.traverseVisible(see),traverse:see=>scene.traverse(o=>{
     if(o.castShadow&&o.isMesh)for(const m of [o.material].flat())see(Object.create(o,{material:{value:o.customDepthMaterial??
       Object.assign(depth,{side:m.shadowSide??turned[m.side],map:m.map??null,alphaMap:m.alphaMap??null,alphaTest:m.alphaTest})}}));
   })},camera);
   const flat=(part,material,target)=>{part.fsQuad.material=material;renderer.setRenderTarget(target);renderer.compile(part.fsQuad._mesh,camera)};
   flat(grade,grade.material,smooth?composer.renderTarget1:null);
   if(smooth){flat(aa,aa.materialEdges,aa.edgesRT);flat(aa,aa.materialWeights,aa.weightsRT);flat(aa,aa.materialBlend,null)}
   renderer.setRenderTarget(null);
   const list=[...renderer.info.programs];
   let told=0;
   await until(()=>{
     const done=list.filter(program=>program.isReady()).length;
     for(;told<Math.floor(steps*done/list.length);told++)step();
     return done===list.length;
   });
   for(const program of list){program.getUniforms();program.getAttributes()}
   // The graphics chip also prepares each shader the first time it draws, so draw one frame unseen.
   render(quality,false,false);
   const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();
   await until(()=>gl.getSyncParameter(fence,gl.SYNC_STATUS)!==gl.UNSIGNALED);
 };
 return render;
}
