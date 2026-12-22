// Continuous beds run separately from the radio cue player. No recorded samples.
// Other parts of the game add their own sounds here: each takes the audio context and
// the bus, and gives back a function to call every frame.
export const beds=[];
export function ambience(ctx){
 const ocean=ctx.createGain(),engine=ctx.createGain(),bus=ctx.createGain();
 ocean.gain.value=engine.gain.value=0;
 ocean.connect(bus);engine.connect(bus);bus.connect(ctx.destination);
 let seed=1439;
 function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1}
 const foam=ctx.createBuffer(2,24000*14,24000);
 for(let ear=0;ear<2;ear++){
   const pcm=foam.getChannelData(ear);
   let deep=0,hiss=0;
   for(let i=0;i<pcm.length;i++){
      const t=i*2*Math.PI/pcm.length;
      const swell=Math.pow(.5+.5*Math.sin(t*2+.22*ear+.61*Math.cos(t)),2);
      let x=noise();deep+=.024*(x-deep);hiss+=(.12+.19*swell)*(x-hiss);
      pcm[i]=(.48+swell)*(.68*deep+.095*hiss)*Math.min(1,i/80,(pcm.length-i)/80);
   }
 }
 const surf=ctx.createBufferSource();surf.buffer=foam;surf.loop=true;surf.connect(ocean);surf.start();
 const drizzle=ctx.createGain(),hiss=ctx.createBiquadFilter();
 drizzle.gain.value=0;hiss.type='highpass';hiss.frequency.value=1850;
 surf.connect(hiss);hiss.connect(drizzle);drizzle.connect(bus);
 const motor=ctx.createOscillator();
 motor.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(10),Float32Array.from([0,.5,.9,.64,.29,.11,.32,.13,.22,.12])));
 const filter=ctx.createBiquadFilter();filter.frequency.value=310;
 motor.connect(filter);filter.connect(engine);motor.start();
 // Procedural effects share the existing mute bus.
 window.addEventListener('streetSound',({detail})=>{
    const alarm=detail==='alarm',t=ctx.currentTime;
    const tone=ctx.createOscillator(),env=ctx.createGain();
    tone.connect(env);env.connect(bus);
    if(['hit','swing','horn','bump'].includes(detail)){
      const horn=detail==='horn',swish=detail==='swing',base=horn?382:detail==='bump'?98:157;
      tone.type=horn?'triangle':'sine';
      tone.frequency.setValueAtTime(base,t);tone.frequency.exponentialRampToValueAtTime(horn?378:41,t+.11);
      if(!horn){
         const n=ctx.createBufferSource(),h=ctx.createGain();h.gain.value=swish?5:1.5;n.buffer=foam;n.playbackRate.value=swish?1.75:.67;n.connect(h);h.connect(env);n.start(t,.55,.5);
      }
      env.gain.setValueAtTime(.0001,t);env.gain.linearRampToValueAtTime(swish?.044:horn?.1:.23,t+.014);
      if(horn)env.gain.setValueAtTime(.1,t+.24);
      env.gain.exponentialRampToValueAtTime(.0001,t+(horn?.32:.19));tone.start(t);tone.stop(t+.36);return;
    }
    if(alarm){
      tone.frequency.setValueAtTime(476,t);
      for(let i=1;i<=6;i++)tone.frequency.linearRampToValueAtTime(i%2?840:476,t+.3*i);
      env.gain.setValueAtTime(.001,t);env.gain.linearRampToValueAtTime(.045,t+.3);
      env.gain.exponentialRampToValueAtTime(.0001,t+1.94);
    }else{
      const peak=detail==='patrol'?.12:detail==='rapid'?.21:.29;
      const crack=ctx.createBufferSource();crack.buffer=foam;crack.playbackRate.value=3.7;
      const punch=ctx.createGain();punch.gain.value=4.5;crack.connect(punch);punch.connect(env);crack.start(t,1,.5);
      tone.frequency.setValueAtTime(182,t);tone.frequency.exponentialRampToValueAtTime(38,t+.115);
      env.gain.setValueAtTime(peak,t);env.gain.exponentialRampToValueAtTime(.0001,t+.31);
    }
    tone.start(t);tone.stop(t+(alarm?2:.36));
 });
 // Separate upper exhaust harmonics, tuned to the automatic shift points.
 const voice=ctx.createOscillator(),exhaust=ctx.createGain(),resonance=ctx.createBiquadFilter();
 voice.type='sawtooth';resonance.frequency.value=870;resonance.Q.value=.55;
 exhaust.gain.value=0;voice.connect(resonance);resonance.connect(exhaust);exhaust.connect(bus);voice.start();
 const volume=()=>bus.gain.setTargetAtTime(document.hidden||silent?0:1,ctx.currentTime,.04);
 let silent=false;
 const extra=beds.map(make=>make(ctx,bus));
 document.addEventListener('visibilitychange',volume);
 return {mute(m){silent=m;volume()},mix(a){
    const t=ctx.currentTime,rev=Math.min(1,a[7]/1440);
    const beach=Math.exp(-Math.abs(a[13]+42000)*.00026);
    drizzle.gain.setTargetAtTime(a[96]?.81:0,t,.32);
    ocean.gain.setTargetAtTime(a[79]?.006:(a[25]?.11:.28)*beach,t,.48);
    const gear=Math.min(3,Math.floor(a[7]/575));
    const kind=a[100],fraction=a[7]/Math.max(1,a[102]);
    const stage=Math.min(5,Math.floor(fraction*6)),rpm=.19+Math.min(.8,(fraction*6-stage)*.36+Math.min(.44,stage*.22));
    exhaust.gain.setTargetAtTime(kind&&!a[25]?(.009+rpm*.025):0,t,.065);
    voice.frequency.setTargetAtTime([1,205,364,265,195,155,310,340,122,168][kind]*rpm,t,.045);
    resonance.frequency.setTargetAtTime(420+rpm*[0,580,1260,890,470,410,810,960,275,320][kind],t,.085);
    motor.frequency.setTargetAtTime(kind?[0,69,111,93,63,52,84,99,38,47][kind]*rpm+13:29+(a[7]/(1+gear*.58))*.062,t,.13);
    engine.gain.setTargetAtTime(a[97]>=0&&!a[25]?.038+rev*.056:0,t,.13);
    extra.forEach(play=>play(a));
 }};
}
