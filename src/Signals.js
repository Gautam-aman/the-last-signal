// Stray signals: twenty-four little radios, each still holding a piece of a broadcast
// from the hour the town lost. You find them by ear.
import * as T from 'three';
import {hold,music,noise} from './Music.js';
export const broadcast=[
 '…testing. One, two. If you can hear this, the hour has started without you.',
 'The clocks have stopped being polite. Mine says eleven. Then eleven again.',
 'Somebody left a kettle on in Market Lane. It has been singing since yesterday.',
 'I read the weather to an empty town. Clear skies. No one to enjoy them.',
 'A boat came in with its nets still warm. Nobody aboard remembers rowing.',
 'To the girl who mends radios: yours is the only light I can see from here.',
 'I have started naming the stray dogs. They are the only ones who keep time.',
 'Requests tonight: one. A lullaby, from someone who would not give their name.',
 'The lighthouse turns, and for one beat it misses. I count it every night.',
 'If you find a train ticket with no date on it, keep it. It’s for coming back.',
 'I tried leaving. The road is longer in this hour. It brings you home.',
 'Halfway. If you have followed me this far, you are stubborn. Good.',
 'The spice market smells stronger when no one is there to buy.',
 'I left a chair out by the hospital wall. It was gone before I sat down.',
 'The sea keeps a diary. It writes the same page, then tears it up.',
 'Someone laughed on this channel last night. It wasn’t me. I was so glad.',
 'Play this back slowly and you will hear the town breathing.',
 'I have forgotten my own face, but not the jingle for Kaveri Meals.',
 'There is a coconut tree that drops one fruit at the exact end of the hour. Set your watch.',
 'Don’t be sad for me. Do you know how quiet it is to have a whole town to yourself?',
 'The tide has gone out further than the map allows. I walked on the sea floor and found a bus bell.',
 'My voice is getting thin. Turn me up.',
 'When the last piece is in place, the song will play. It was always your song.',
 'This is Radio Neeram, signing off. Thank you for staying up with me, Meera.'
];
const smooth=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};

function makers(){
 const paint=(color,roughness=.5,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const wood=paint(0x4c2417,.5),cloth=paint(0xd9c59c,.95),steel=paint(0xc9ceca,.28,.75),dark=paint(0x23201d,.6);
 const dial=new T.MeshBasicMaterial({color:0xffd894}),paper=new T.MeshBasicMaterial({color:0xffd9a2,vertexColors:true,side:T.DoubleSide}),cap=paint(0x5b3a22,.8);
 const wave=new T.RingGeometry(.966,1,64);
 // A case with rounded corners, 33 cm wide.
 const w=16.5,h=20,r=4,shape=new T.Shape();
 shape.moveTo(-w+r,0);shape.lineTo(w-r,0);shape.quadraticCurveTo(w,0,w,r);shape.lineTo(w,h-r);shape.quadraticCurveTo(w,h,w-r,h);shape.lineTo(-w+r,h);shape.quadraticCurveTo(-w,h,-w,h-r);shape.lineTo(-w,r);shape.quadraticCurveTo(-w,0,-w+r,0);
 const box=new T.ExtrudeGeometry(shape,{depth:9,bevelEnabled:true,bevelSize:.8,bevelThickness:.8,bevelSegments:2,curveSegments:5});box.rotateX(Math.PI/2);box.translate(0,4.5,1);
 const front=new T.PlaneGeometry(1,1);front.rotateX(Math.PI/2);
 const knob=new T.CylinderGeometry(1.9,2.1,2,14),rod=new T.CylinderGeometry(.35,.45,1,6);rod.rotateX(Math.PI/2);rod.translate(0,0,.5);
 const handle=new T.TorusGeometry(9,.75,6,18,Math.PI);handle.rotateX(Math.PI/2);
 const body=new T.CylinderGeometry(25,17,58,18,4,true),lid=new T.CylinderGeometry(25.5,25.5,2.4,18),rim=new T.TorusGeometry(17.4,1.1,6,20);
 body.rotateX(Math.PI/2);lid.rotateX(Math.PI/2);
 // Paper lit by a flame low down: pale at the mouth, deep orange under the lid.
 const lit=[],at=body.attributes.position;
 for(let i=0;i<at.count;i++){const h=(at.getZ(i)+29)/58;lit.push(1.05-.28*h,.98-.62*h,.86-.8*h)}
 body.setAttribute('color',new T.Float32BufferAttribute(lit,3));
 const glow=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{tone:{value:new T.Color(0xffb562)},power:{value:1},base:{value:-1e4}},
  vertexShader:'varying vec2 at;varying float high;uniform float base;void main(){at=uv*2.-1.;high=(modelMatrix*vec4(position,1.)).z-base;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 at;varying float high;uniform vec3 tone;uniform float power;void main(){float d=length(at);gl_FragColor=vec4(tone,power*.85*pow(max(0.,1.-d),2.3)*smoothstep(-3.,34.,high));}'});
 return hanging=>{
   const root=new T.Group(),set=new T.Group(),mesh=(g,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=m!==dial&&m!==paper;set.add(o);return o};
   mesh(box,wood);mesh(front,cloth,-5,-5.5,10.5,17,1,14);mesh(front,dark,9.6,-5.55,13.4,9.4,1,8);mesh(front,dial,9.6,-5.7,13.4,8,1,6.4);
   for(const x of [6.8,12.2])mesh(knob,steel,x,-6,5);
   mesh(handle,steel,0,0,20.5);const mast=mesh(rod,steel,14,2,20,1,1,44);mast.rotation.y=.28;
   let lamp=null;
   if(hanging){
     lamp=new T.Group();const add=(g,m,z)=>{const o=new T.Mesh(g,m);o.position.z=z;lamp.add(o)};
     add(body,paper,98);add(lid,cap,128);add(rim,cap,69);
     for(let i=0;i<4;i++){const s=new T.Mesh(rod,cap),q=i*Math.PI/2+.78;s.position.set(9*Math.cos(q),4*Math.sin(q),20);s.scale.set(.6,.6,50);lamp.add(s)}
     set.add(lamp);
   }
   const shine=new T.Mesh(new T.PlaneGeometry(2,2),glow.clone());shine.position.z=hanging?98:16;shine.scale.setScalar(hanging?150:78);
   const rings=[0,1,2].map(()=>{const o=new T.Mesh(wave,new T.MeshBasicMaterial({color:0xa8f0e2,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));o.position.z=hanging?30:44;root.add(o);return o});
   root.add(set,shine);root.userData={set,rings,shine,gone:0};
   return root;
 };
}

export function signals(scene,fun,a){
 const v=fun.v,made=[],make=makers();
 fun.listen((kind,x,y)=>{
   if(kind!==6)return;
   if(made[x])made[x].userData.gone=performance.now();
   fun.say('Stray signal　'+y+' / 24　·　₹ 150',broadcast[y-1],3400+broadcast[y-1].length*62);
 });
 return camera=>{
   const now=performance.now(),s=now*.001,away=!!a[79];
   for(let i=0;i<24;i++){
     const o=60+3*i,left=v[o+2]>=0,far=Math.hypot(v[o]-a[12],v[o+1]-a[13]);
     let it=made[i];
     if(!it){if(!left||far>9000)continue;it=made[i]=make(i>19);it.position.set(v[o],-v[o+1],v[o+2]);if(i<20)it.userData.shine.material.uniforms.base.value=v[o+2];scene.add(it)}
     const u=it.userData,since=left?(u.gone=0):u.gone?(now-u.gone)/700:2;
     it.visible=!away&&far<9000&&since<1;
     if(!it.visible)continue;
     const bob=i>19?7*Math.sin(s*1.1+i):0;
     u.set.position.z=bob+46*since;
     // The dial turns to face her, unhurried.
     const face=Math.atan2(a[12]-v[o],a[13]-v[o+1])+.3*Math.sin(s*.5+i)*(i>19),turn=face-u.set.rotation.z;u.set.rotation.z+=Math.atan2(Math.sin(turn),Math.cos(turn))*.04;
     u.set.scale.setScalar(Math.max(.001,1-since*since));
     u.shine.quaternion.copy(it.quaternion).invert().multiply(camera.quaternion);u.shine.material.uniforms.power.value=(1-since)*(.85+.15*Math.sin(s*7+i)*Math.sin(s*3.1));
     u.rings.forEach((r,k)=>{
       const p=since?Math.min(1,since*1.25-k*.12):(s*.36+k/3+i*.13)%1;
       r.quaternion.copy(u.shine.quaternion);r.scale.setScalar(since?24+Math.max(0,p)*165:9+p*92);
       r.material.opacity=p<=0?0:since?.6*(1-p):.55*Math.sin(Math.PI*Math.min(1,p*1.6)*.5)*(1-p)**1.4;
     });
   }
 };
}

// What she hears of the nearest one: static that clears, a whistle that settles, and the
// next line of the song behind it, coming from where the radio is.
export function receiver(ctx,out,fun){
 const v=fun.v,pan=ctx.createStereoPanner(),dull=ctx.createBiquadFilter(),level=ctx.createGain();level.gain.value=0;dull.frequency.value=8000;
 pan.connect(dull).connect(level).connect(out);
 const part=()=>{const g=ctx.createGain();g.gain.value=0;return g},hiss=part(),tone=part(),clear=part();
 const n=ctx.createBufferSource(),band=ctx.createBiquadFilter();n.buffer=noise(ctx);n.loop=true;n.playbackRate.value=.8;band.type='bandpass';band.frequency.value=1750;band.Q.value=.75;
 // The crackle comes and goes, as a weak station does.
 const drift=ctx.createOscillator(),depth=ctx.createGain(),fade=ctx.createGain();drift.frequency.value=5.3;depth.gain.value=.3;fade.gain.value=.65;drift.connect(depth).connect(fade.gain);
 n.connect(band).connect(fade).connect(hiss).connect(pan);
 const whistle=ctx.createOscillator();whistle.frequency.value=900;whistle.connect(tone).connect(pan);
 const thin=ctx.createBiquadFilter(),small=ctx.createBiquadFilter();thin.type='highpass';thin.frequency.value=340;small.type='lowpass';small.frequency.value=3100;clear.connect(thin).connect(small).connect(pan);
 const box=music(ctx,clear);
 n.start();whistle.start();drift.start();
 let next=0,who=-1;
 return a=>{
   const t=ctx.currentTime,near=v[14]>=0?Math.max(0,1-v[13]/6500):0,live=near>0&&!(a[25]||a[16]||a[79]);
   const angle=Math.atan2(v[11],v[10])-a[9],flat=Math.hypot(v[10],v[11]);
   pan.pan.setTargetAtTime(Math.sin(angle)*.9*Math.min(1,flat/300),t,.07);
   dull.frequency.setTargetAtTime(Math.cos(angle)<-.1&&flat>300?1500:8500,t,.12);
   hold(level.gain,live?.34*smooth(0,.08,near)+.66*near**1.5:0,t,.12);
   hold(hiss.gain,live?.27*(1-.88*smooth(.2,.95,near)):0,t,.1);
   hold(tone.gain,live?.042*smooth(0,.3,near)*(1-smooth(.35,.9,near)):0,t,.1);
   whistle.frequency.setTargetAtTime(280+1150*(1-near)**1.6+36*Math.sin(t*1.9)+18*Math.sin(t*5.1),t,.05);
   hold(clear.gain,live?1.5*smooth(.12,.85,near):0,t,.1);
   if(v[14]!==who){who=v[14];next=Math.max(next,t+.3)}
   // Six notes at a time, up to and past the one this radio holds.
   if(live&&near>.12&&t>next-.1){const line=Math.min(3,Math.floor(v[9]/6));next=box.sing(Math.max(t,next),line*6,line*6+6,{beat:.42,level:.12})+1.1}
 };
}

// The voice from the lost hour, spoken by the computer when it has a local English voice.
export function announcer(fun){
 const synth=window.speechSynthesis;if(!synth||!window.SpeechSynthesisUtterance)return;
 let wait=0;
 fun.listen((kind,x,y)=>{
   if(kind!==6)return;
   clearTimeout(wait);
   wait=setTimeout(()=>{
     if(document.getElementById('soundSwitch').getAttribute('aria-pressed')==='true'||document.hidden)return;
     const voices=synth.getVoices().filter(o=>o.localService&&/^en/i.test(o.lang)),voice=voices.find(o=>o.lang==='en-IN')||voices[0];
     if(!voice)return;
     const say=new SpeechSynthesisUtterance(broadcast[y-1]);say.voice=voice;say.rate=.86;say.pitch=.82;say.volume=.8;synth.cancel();synth.speak(say);
   },900);
 });
}
