import {maps,softShadows} from './Stock.js';
// Local scans plus procedural noise. The lookup tile repeats at each octave.
import {monsoon} from './Monsoon.js';
import {terns} from './Terns.js';
import * as T from 'three';
function weatherTile(){
 let seed=5643;
 function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed>>>8)/16777216}
 const size=256,bytes=new Uint8Array(size*size*4);
 for(let i=0;i<bytes.length;i+=4){
  bytes[i]=random()*256;bytes[i+1]=random()*256;bytes[i+2]=random()*256;bytes[i+3]=255;
 }
 const t=new T.DataTexture(bytes,size,size,T.RGBAFormat);
 t.wrapT=t.wrapS=T.RepeatWrapping;t.magFilter=T.LinearFilter;
 t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;
 return t;
}
const noise=`
uniform sampler2D field;
uniform float time,night,rain;
float noise2(vec2 p){return texture2D(field,(p+.5)/256.).r;}
float mist(vec2 p){
 return .54*noise2(p)+.27*noise2(p*2.12)+.13*noise2(p*4.31)+.06*noise2(p*9.2);
}
vec3 lightDir(){return normalize(vec3(1.,.406,.083+night*.21));}
`;
export function coast(scene){
 const gulls=terns(scene);
 const uniforms={rain:{value:0},axle:{value:new T.Vector2()},reflectionVP:{value:new T.Matrix4()},mirrorTex:{value:null},mirrorOn:{value:0},field:{value:weatherTile()},night:{value:0},time:{value:0},foot:{value:new T.Vector3()},wheel:{value:new T.Vector3()},low:{value:0}};
 const climate=monsoon(scene,uniforms);
 // Bind local scans without fetching anything when playing offline.
 for(const key of ['sunset']){
    const image=document.getElementById(key);
    const t=new T.Texture(image);
    t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;
    if(image.complete)t.needsUpdate=true;
    else image.addEventListener('load',()=>t.needsUpdate=true,{once:true});
    uniforms[key+'Scan']={value:t};
 }
 const sky=new T.Mesh(new T.SphereGeometry(125000,36,24),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,uniforms,
   vertexShader:'varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:noise+`
   uniform sampler2D sunsetScan;
   varying vec3 ray;
   void main(){
    vec3 v=normalize(ray);
    float h=max(v.z,0.),r=length(v-lightDir());
    vec3 horizon=vec3(1.,.49,.212);
    vec3 day=mix(horizon,vec3(.68,.22,.18),smoothstep(.01,.24,h));
    day=mix(day,vec3(.076,.153,.285),smoothstep(.12,.55,h));
    vec3 sky=mix(day,vec3(.035,.092,.161)*exp(-4.*h)+vec3(.005,.011,.034),night);
    vec2 p=v.xy/(h+.055)*vec2(1.45,3.6)+time*vec2(.008,-.004);
    float n=mist(p),bank=smoothstep(.45,.66,n)*smoothstep(.02,.11,h);
    vec3 tint=mix(vec3(.97,.55,.37),vec3(.21,.153,.244),smoothstep(.46,.78,n));
    tint=mix(tint,vec3(.018,.038,.084),night);
    sky=mix(sky,tint,bank*.4);
    vec2 sphere=vec2(.602+(atan(v.y,v.x)-.386)/6.283185,.5+asin(v.z)*.31831);
    vec3 photo=pow(texture2D(sunsetScan,sphere).rgb,vec3(2.2));
    vec3 gold=mix(vec3(1.78,.84,.41),vec3(.51,.65,.88),smoothstep(.02,.56,h));
    sky=mix(sky,photo*gold,(1.-night)*.92);
    float stars=step(.997,texture2D(field,floor(v.xy/(.15+h)*180.)/256.).g);
    sky+=stars*night*.6*smoothstep(.1,.36,h);
    vec3 beam=mix(vec3(1.,.61,.22),vec3(.19,.36,.63),night);
    sky+=beam*(.41*exp(-5.*r)+1.98*exp(-25.*r))*(1.-.5*bank);
    vec2 drift=vec2(time*.011,0.);
    float gust=mist(p*.53+drift);
    vec3 storm=mix(vec3(.041,.071,.113),vec3(.33,.48,.55),smoothstep(.32,.79,gust));
    storm*=vec3(.77,.88,1.)*mix(1.45,.46,smoothstep(.02,.29,h));
    storm+=vec3(.43,.27,.18)*exp(-5.*r);
    sky=mix(sky,storm*mix(vec3(.76,.83,.83),photo*2.6,.47)+vec3(.035,.04,.052),rain);
    // Layers of distant coastal rock in the sea haze.
    for(int i=0;i<2;i++){
       float f=float(i);
       float peaks=mist(v.xy*vec2(9.,6.)+f*31.);
       float crags=mist(v.xy*vec2(49.,24.)+f*13.);
       float ridge=(.013+peaks*.068+crags*.019-f*.029)*smoothstep(-.08,.73,v.y);
       vec3 land=mix(vec3(.35,.258,.242),vec3(.009,.024,.064),night);
       sky=mix(sky,land,(.38+.32*f)*(1.-smoothstep(ridge-.0015,ridge+.0015,v.z))*smoothstep(-.01,.024,ridge));
    }
    float radius=mix(.011,.016,night);
    sky=mix(sky,mix(vec3(8.,6.,3.6),vec3(.79,.92,1.),night),(1.-rain)*(1.-smoothstep(radius,radius+.002,r)));
    gl_FragColor=vec4(sky,1.);
    #include <colorspace_fragment>
   }`
 }));
 scene.add(sky);
 const water=new T.Mesh(new T.PlaneGeometry(260000,260000),new T.ShaderMaterial({
  uniforms,vertexShader:`varying vec3 wp;
    void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,
  fragmentShader:noise+`
    uniform sampler2D sunsetScan; varying vec3 wp;
    void main(){
       vec3 v=normalize(wp-cameraPosition);
       float t=time*(.27+.25*rain);
       vec2 p=wp.xy*.0035;
       float chop=mist(vec2(p.x*1.7+t,p.y*.68-t))-.5;
       float ripples=mist(vec2(2.4*p.y+t+chop,6.*p.x-t))-.5;
       float cap=mist(p*vec2(8.,21.)+t*vec2(-2.,.44))-.5;
       float cap2=mist(p*vec2(23.,32.)+t*.75)-.5;
       vec3 n=normalize(vec3(chop*.15+ripples*.18+cap2*.084,ripples*.34+cap*.19+cap2*.12,1.));
       vec3 reflected=reflect(v,n);
       float rim=pow(1.-clamp(-v.z,0.,1.),5.);
       float shine=pow(max(0.,dot(lightDir(),reflected)),260.);
       vec3 c=mix(vec3(.008,.17,.186),vec3(.082,.392,.377),.5+.84*chop+.5*ripples);
       vec2 skyUV=vec2(.602+(atan(reflected.y,reflected.x)-.386)/6.283185,.5+asin(clamp(reflected.z,0.,1.))*.31831);
       vec3 horizon=pow(texture2D(sunsetScan,skyUV).rgb,vec3(2.2))*vec3(1.06,.92,.84);
       float fresnel=.022+.978*pow(1.-clamp(dot(-v,n),0.,1.),5.);
       c=mix(c*.28,horizon*(1.-rain*.38),.27+.69*fresnel);
       c=mix(c,c*vec3(.06,.185,.34),night);
       c+=mix(vec3(2.4,1.25,.52),vec3(.22,.47,.89),night)*shine;
       float surf=1.-smoothstep(65.,280.,abs(wp.y-42000.-chop*320.-80.*sin(time*1.5+wp.x*.01)));
       float swell=sin(.026*wp.y+wp.x*.004+time*1.7+chop*2.);
       c+=vec3(.18,.22,.25)*smoothstep(.72,1.,swell+.42*ripples)*(.17+rain*.51)*(1.-night*.76);
       c+=vec3(.48,.52,.45)*surf*smoothstep(-.18,.28,cap+cap2+ripples)*(1.-night*.76);
       gl_FragColor=vec4(mix(c,mix(vec3(1.,.55,.36),vec3(.034,.085,.165),night),.7*smoothstep(17000.,70000.,distance(wp,cameraPosition))),1.);
       #include <colorspace_fragment>
    }`
 }));
 water.position.set(0,50600,-144);scene.add(water);
 // Inject surface grain, a sky reflection on wet stone and local contact occlusion.
 function build(stock,scale,normalPower){
 const material=new T.MeshPhysicalMaterial({...maps(stock,normalPower),roughness:.94,metalness:stock==='iron'?.68:0});
 material.customProgramCacheKey=()=>stock;

 material.onBeforeCompile=shader=>{
  Object.assign(shader.uniforms,uniforms);softShadows(shader);
  shader.vertexShader='varying vec3 groundPos;varying float lamp;varying float surfaceType;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    groundPos=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
    vec3 an=abs(normalize(mat3(instanceMatrix)*normal));
    vec2 plane=an.z>.66?groundPos.xy:vec2(an.y>an.x?groundPos.x:groundPos.y,groundPos.z);
    surfaceType=${({road:'1.',stone:'2.',lime:'4.',paint:'5.',iron:'6.'})[stock]||'0.'};
    vMapUv=plane/${scale.toFixed(2)};
    vNormalMapUv=vMapUv;vRoughnessMapUv=vMapUv;vMetalnessMapUv=vMapUv;vAoMapUv=vMapUv;
    lamp=distance(instanceColor,vec3(1.,.73791,.26225))<.003?1.:
      distance(instanceColor,vec3(.76815,.45641,.17465))<.004?.36:0.;
  `);
  shader.fragmentShader=noise+'\nvarying vec3 groundPos; varying float lamp;varying float surfaceType;uniform vec3 foot,wheel;uniform vec2 axle; uniform float low,mirrorOn;uniform mat4 reflectionVP;uniform sampler2D mirrorTex,sunsetScan;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
     vec3 paintBase=vColor.rgb;
     float tint=dot(paintBase,vec3(.22,.7,.08));
     paintBase=mix(paintBase,vec3(tint),.33);
     vec3 stoneSample=diffuseColor.rgb;
     float luma=dot(stoneSample,vec3(.3,.5,.2));
     float coat=clamp(.4+luma*2.8,.34,1.8);
     vec2 grainUV=groundPos.xy*.00019;
     float poolNoise=mist(grainUV*12.3);
     float pools=smoothstep(.49,.63,poolNoise+rain*.095);
     if(surfaceType<1.5){
        diffuseColor.rgb=stoneSample*vec3(.51,.54,.58)*mix(.93,.5,pools);
     }else if(surfaceType<2.5){
        diffuseColor.rgb=stoneSample*vec3(.79,.85,.86);
     }else{
        vec2 wallUV=vec2(groundPos.x+groundPos.y,groundPos.z);
        float stain=mist(wallUV*vec2(.041,.017));
        float fungus=(1.-smoothstep(5.,78.,groundPos.z+stain*44.-24.))*smoothstep(.31,.63,stain);
        vec3 body=paintBase*coat;
        if(surfaceType>4.5&&surfaceType<5.5){
           float chips=smoothstep(.53,.62,texture2D(roughnessMap,vRoughnessMapUv).g)*smoothstep(.38,.65,stain);
           body=mix(paintBase*(.66+.34*coat),stoneSample*.7, chips*.8);
        }
        if(surfaceType>5.5)body=paintBase*.68+stoneSample*vec3(.39,.21,.1);
        body*=.91+.24*(stain-.5);
        diffuseColor.rgb=mix(body,vec3(.06,.076,.032)*coat,fungus*.85);
        diffuseColor.rgb+=.048*vec3(.86,.81,.66)*smoothstep(.64,.78,stain);
     }
     diffuseColor.rgb*=1.-rain*.28;
     if(lamp>.2)diffuseColor.rgb=paintBase;
  `).replace('#include <roughnessmap_fragment>',`
     #include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor,.39,.96);
     if(surfaceType<1.5)roughnessFactor=mix(.78,.26,pools);
     else roughnessFactor*=1.-rain*.34;
  `).replace('#include <opaque_fragment>',`
     if(cameraPosition.z<0.&&groundPos.z<15.)discard;
     vec3 worldNormal=inverseTransformDirection(normal,viewMatrix);
     vec3 toEye=normalize(cameraPosition-groundPos);
     vec2 uv=groundPos.xy+groundPos.z*vec2(.63,-.54);
     float grit=texture2D(field,uv*.0019).g;
     vec3 grain=texture2D(field,uv*.000034).rgb;
     outgoingLight*=.88+.14*grit+.09*grain;
     float asphaltWear=1.;
     float finish=floor(surfaceType+.5);
     float glass=1.-smoothstep(.005,.02,length(vColor.rgb-vec3(.0194,.0648,.0999)));
     vec3 skyRay=reflect(-toEye,worldNormal);
     vec3 skyTint=mix(vec3(.52,.31,.17),vec3(.09,.2,.34),smoothstep(.0,.68,skyRay.z));
     outgoingLight=mix(outgoingLight,skyTint,(1.-night*.84)*(.09+.3*max(skyRay.z,0.))*glass);
     outgoingLight+=lamp*vec3(3.5,1.69,.44)*(.36+night*1.1);
     float rim=pow(max(0.,1.-max(0.,dot(worldNormal,toEye))),3.);
     // Pools of sodium light from the awnings, bollards and tea carts.
     if(groundPos.y>38600.&&groundPos.y<42400.&&groundPos.z<730.){
        float x=groundPos.x;
        vec2 delta=vec2(mod(x+170.,340.)-170.,groundPos.y-39990.);
        float pool=exp(-dot(delta,delta)*.000017)*(1.-smoothstep(200.,620.,groundPos.z))*(1.-smoothstep(3500.,4800.,abs(x-950.)));
        vec2 walk=vec2(mod(x+670.,1340.)-670.,groundPos.y-41875.);
        pool+=.93*exp(-dot(walk,walk)*.000016);
        outgoingLight+=vec3(.74,.24,.047)*pool*(.08+night*.34+rain*.11);
     }
     if(glass>.5){
       float blinds=smoothstep(.03,.09,fract(groundPos.z*.083));
       float indoors=step(.46,fract(sin(floor(groundPos.x/240.)*48.36)*1874.));
       outgoingLight+=vec3(1.,.46,.12)*indoors*(.18+.48*blinds)*night;
     }
     if(finish==4.&&abs(worldNormal.z)<.2){
       float stains=mist(groundPos.xy*.046+groundPos.z*.003);
       outgoingLight*=1.-.46*smoothstep(.49,.86,stains);
     }
     outgoingLight+=mix(vec3(.064,.032,.01),vec3(.08,.13,.24),night)*rim*max(0.,dot(worldNormal,lightDir()));
     if(worldNormal.z>.83&&groundPos.z<2.&&groundPos.z> -20.){
        float dist=length(cameraPosition-groundPos);
        vec3 reflected=reflect(-toEye,worldNormal);
        float streak=texture2D(field,uv*vec2(.00024,.000077)).b;
        float wet=pools*(.55+.36*rain);
        vec2 rings=vec2(0.);
        if(rain>.1){
            vec2 cell=uv/37.;
            vec2 random=texture2D(field,(floor(cell)+.5)/256.).gb;
            vec2 shift=fract(cell)-.5-(random-.5)*.54;
            float drop=fract(random.y*59.+time*1.88);
            float ridge=length(shift)-drop*.44;
            float energy=exp(-abs(ridge)*43.)*(1.-drop);
            rings=shift*energy;
            wet=mix(wet,.95,.67);
            outgoingLight+=energy*.18;
        }
        float horizon=pow(max(0.,1.-toEye.z),2.);
        float sparkle=pow(max(0.,dot(lightDir(),reflected)),18.);
        vec3 ref=mix(vec3(.66,.33,.22),vec3(.027,.087,.187),night);
        ref+=mix(vec3(1.45,.74,.19),vec3(.08,.14,.24),night)*sparkle;
        if(mirrorOn>.5){
           vec4 proj=reflectionVP*vec4(groundPos.xy,0.,1.);
           vec2 at=proj.xy/proj.w*.5+.5;
           vec2 offset=(grain.rg-.5)*vec2(.008,.019)+(grit-.5)*vec2(.004,.008);
           vec3 reflectedTown=texture2D(mirrorTex,at+offset+rings*.13).rgb;
           ref=reflectedTown*.93+ref*.062;
        }
        outgoingLight*=1.-wet*.27;
        outgoingLight=mix(outgoingLight,ref,(.074+.78*wet)*horizon*min(1.,asphaltWear));
        outgoingLight*=.93+.14*grit;
        
        outgoingLight+=vec3(.07,.041,.016)*wet*(grit-.28);
     }
     if(worldNormal.z>.7){
        vec3 base=groundPos-foot;
        vec3 offset=groundPos-wheel;
        float contact=exp(-dot(base.xy,base.xy)*.00062)*exp(-abs(base.z)*.065);
        float along=dot(offset.xy,axle);
        float side=dot(offset.xy,vec2(-axle.y,axle.x));
        float tyre=(.6*exp(-.00022*along*along-.00082*side*side)+.89*exp(-.003*pow(abs(abs(along)-66.),2.)-.006*side*side))*exp(-abs(offset.z)*.085);
        outgoingLight*=1.-.72*max(contact,tyre);
     }
     outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.30,.58,.12))),.115);
     #include <opaque_fragment>
  `);
 };
 return material;
 }
 const surfaces=[build('lime',360,.32),build('road',507,.32),build('stone',342,.54),build('paint',258,.48),build('iron',240,.3)];
 const material=surfaces[0];
 // A single instanced set of additive halos. Depth testing keeps lamps behind walls.
 const sprites=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
  uniforms,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
  vertexShader:`varying vec2 st;varying float strength;void main(){
   vec4 v=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
   v.xy+=position.xy*instanceMatrix[0][0];v.z+=8.;
   st=uv-.5;strength=smoothstep(0.,120.,-v.z);
   gl_Position=projectionMatrix*v;}`,
  fragmentShader:`uniform float night;varying vec2 st;varying float strength;
   void main(){float r=length(st);float a=(exp(-r*10.)*.47+exp(-r*38.))*strength;
    gl_FragColor=vec4(1.,.54,.185,a*(.56+night*.92));}`
 }),256);
 sprites.count=0;sprites.frustumCulled=false;scene.add(sprites);
 const m=new T.Matrix4();
 function lamps(parts,n){
  sprites.count=0;
  for(let i=0;i<17*n&&sprites.count<256;i+=17){
    if(parts[i+1]!==0xffdf8c)continue;
    const width=parts[i+5]>20?192:110;
    m.makeScale(width,width,width);m.setPosition(parts[i+2],-parts[i+3],parts[i+4]);
    sprites.setMatrixAt(sprites.count++,m);
  }
  sprites.instanceMatrix.needsUpdate=true;
 }
 const fill=new T.HemisphereLight(0xfff5e9,0xe6b0a1,1.75);
 fill.position.set(0,0,1);scene.add(fill);
 const lantern=new T.PointLight(0xffa047,118000,860,2);scene.add(lantern);
 const lamp=new T.PointLight(0xffd490,440000,1500,2);lamp.position.set(15900,44150,281);scene.add(lamp);
 const sun=new T.DirectionalLight(0xffe099,2.16);
 sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);
 Object.assign(sun.shadow.camera,{left:-1830,right:1830,top:1830,bottom:-1830,near:5,far:8400});
 sun.shadow.normalBias=.7;sun.shadow.bias=-.000085;
 scene.add(sun,sun.target);
 const moonFog=new T.Color(0x263d60);
 scene.fog=new T.FogExp2(0xf9bd98,.000047);
 function update(a,camera,quality,mode=0,minutes=1000,close=false){
    const inside=a[79]&&a[92]<0;
    const storyNight=a[92]<0&&a[24]>=8&&(a[24]<15||a[78]===2);
    const daylight=Math.cos((minutes-720)*Math.PI/720);
    const dusk=1-T.MathUtils.smoothstep(daylight,-.21,.14);
    const darkness=inside||mode===2||storyNight?1:dusk;
    const dark=darkness>.68;
    const rain=!inside&&mode===1;
    uniforms.rain.value=+rain;
    uniforms.axle.value.set(Math.cos(a[93]),-Math.sin(a[93]));
    gulls(a[14],!inside&&!dark);
    uniforms.time.value=a[14];uniforms.night.value=Math.max(darkness,rain?.61:0);
    climate.update(a,quality,inside);
    scene.environmentIntensity=inside?.085:T.MathUtils.lerp(rain?.29:.49,.11,darkness);
    scene.fog.density=rain?.000089:dark?.000056:.000043;
    uniforms.foot.value.set(a[12],-a[13],a[11]);uniforms.wheel.value.set(a[19],-a[20],inside?-999:a[106]);
    water.visible=sky.visible=!inside;
    sky.position.copy(camera.position);
    const x=Math.round(a[3]/12)*12,y=-Math.round(a[4]/12)*12;
    const focus=a[25]===5||a[25]===8;
    // A tighter shadow frustum in Meera's close-up keeps facial shadows crisp.
    const radius=close?820:focus?660:quality===0?1170:1720;
    const c=sun.shadow.camera;
    if(c.right!==radius){
       Object.assign(c,{left:-radius,right:radius,bottom:-radius,top:radius});c.updateProjectionMatrix();
    }
    sun.target.position.set(x,y,0);sun.position.set(x+3330,y+1352,585+2100*Math.max(0,daylight-.32));
    sun.color.setHex(dark?0xb7cfff:rain?0xd0eaff:0xffce90);
    sun.intensity=inside?0:T.MathUtils.lerp(rain?.72:5.4,.94,darkness);
    scene.fog.color.setHex(rain?0x84989d:0xe1b899).lerp(moonFog,darkness);
    fill.color.setHex(dark?0x9fc4e8:rain?0xb4dbea:0xc1d8f0);
    fill.groundColor.setHex(dark?0x786280:rain?0x998d94:0xfab58f);
    fill.intensity=inside?1.63:dark?1.21:rain?1.3:1.19;
    lamp.intensity=inside?433000:0;
    const L=a[24]===9?[-16150,44580]:a[24]===10||a[24]===11?[16750,43840]:[655,40105];
    lantern.position.set(L[0],L[1],211);
    lantern.intensity=inside?0:dark?241000:rain?193000:68000;
 }
 return {material,surfaces,lamps,update,sun,uniforms,plant:climate.plant};
}
