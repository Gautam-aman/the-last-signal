// The motorbike, the road under it, her footsteps, and the small sounds that say well done.
import {burst,drop,hold,music,noise} from './Music.js';
const ladder=[0,2,4,7,9,12,14,16];
export function ride(ctx,master,fun){
 // One soft limiter, so a landing on top of everything else cannot clip.
 const out=ctx.createDynamicsCompressor();out.threshold.value=-15;out.knee.value=14;out.ratio.value=5;out.attack.value=.004;out.release.value=.16;out.connect(master);
 const box=music(ctx,out);
 const gain=(value=0)=>{const g=ctx.createGain();g.gain.value=value;return g};
 const filter=(type,f,q=1)=>{const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b};
 // A 350 cc single: a lumpy low wave, and exhaust noise that opens and shuts with each beat.
 const beat=ctx.createOscillator(),lope=ctx.createOscillator(),lopeDepth=gain(.24),pulse=gain(.8),pipe=filter('lowpass',320,.8),engine=gain();
 beat.setPeriodicWave(ctx.createPeriodicWave(new Float32Array(12),Float32Array.from([0,.6,.95,.7,.42,.22,.3,.17,.2,.12,.09,.05])));
 lope.connect(lopeDepth).connect(pulse.gain);beat.connect(pulse).connect(pipe).connect(engine).connect(out);
 const air=ctx.createBufferSource();air.buffer=noise(ctx);air.loop=true;
 const chuffTone=filter('bandpass',620,.9),chuffGate=gain(),chuffDepth=gain(.9),chuff=gain();
 beat.connect(chuffDepth).connect(chuffGate.gain);air.connect(chuffTone).connect(chuffGate).connect(chuff).connect(out);
 // Wind in her ears, and tyres letting go: a squeal on dry road, a hiss on wet.
 const windTone=filter('bandpass',700,.6),wind=gain();air.connect(windTone).connect(wind).connect(out);
 const low=filter('bandpass',980,11),high=filter('bandpass',1610,14),squeal=gain(),spray=filter('highpass',2600,.4),hiss=gain();
 air.connect(low).connect(squeal);air.connect(high).connect(squeal);squeal.connect(out);air.connect(spray).connect(hiss).connect(out);
 beat.start();lope.start();air.start();
 let before=0,then=0,push=.5,started=-9,running=false,gear=0,shifted=-9,knocks=-1,landings=-1,side=0,foot=0;
 fun.listen((kind,x,y)=>{
   const t=ctx.currentTime+.02;
   if(kind===1)box.pluck(t,12+ladder[Math.min(7,Math.max(0,fun.v[1]-1))],.045,.45);
   if(kind===2){box.pluck(t,7,.07,.7);box.pluck(t+.1,12,.09,1.2)}
   if(kind===3){box.pluck(t+.12,-5,.05,.5);box.pluck(t+.3,-8,.055,.8)}
   if(kind===4)[0,4,7,12].forEach((n,i)=>box.pluck(t+.18+i*.085,n,.085,1.2));
   if(kind===5){box.chord(t+.5,[0,4,7,12],.045,2.2);[0,2,4,7,9,12,16].forEach((n,i)=>box.pluck(t+.5+i*.1,n,.09,1.6))}
   // Every signal adds its note to the end of the line; a finished line is worth hearing whole.
   if(kind===6)box.sing(t+.15,Math.floor((y-1)/6)*6,y,{beat:.3,level:.1});
   if(kind===7)box.sing(t+3.4,0,24,{beat:.56,level:.1,full:true});
 });
 return a=>{
   const t=ctx.currentTime,dt=Math.min(.1,Math.max(.001,t-then));then=t;
   const still=!!(a[25]||a[79]),bike=a[10]&&a[97]<0,v=a[7],top=Math.max(2000,a[114]),on=bike&&!still&&a[105]<.4;
   if(on&&!running)started=t;running=on;
   push+=(Math.max(0,Math.min(1,.55+(v-before)/dt/1500))-push)*Math.min(1,dt*7);before=v;
   // Four gears across the speed range. The note climbs in each and falls back at the change.
   const edges=[0,.2,.41,.67,1.02],share=Math.min(1,v/top);
   let g=gear;if(share>edges[g+1]+.012&&g<3)g++;if(share<edges[g]-.03&&g>0)g--;
   if(g!==gear){gear=g;shifted=t}
   const within=Math.max(0,Math.min(1,(share-edges[g])/(edges[g+1]-edges[g]))),floor=g?.46:.1;
   let rev=floor+(1-floor)*within+.42*Math.exp(-(t-started)*2.6)+(a[109]?.2:0)+a[107]*.1;
   const change=t-shifted<.1?.45:1,hz=16+47*rev;
   beat.frequency.setTargetAtTime(hz,t,.05);lope.frequency.setTargetAtTime(hz/2,t,.05);
   pipe.frequency.setTargetAtTime(230+rev*(300+620*push),t,.06);chuffTone.frequency.setTargetAtTime(430+rev*620,t,.06);
   hold(engine.gain,on?change*(.055+.075*rev)*(.62+.5*push):0,t,.04);
   hold(chuff.gain,on?change*(.02+.075*rev*push):0,t,.04);
   const rush=still?0:Math.min(1.2,v/3300);
   windTone.frequency.setTargetAtTime(420+1000*rush,t,.1);
   hold(wind.gain,bike?rush*rush*.17+(a[109]?.035:0):0,t,.12);
   const slip=bike&&a[115]&&!still?Math.min(1,v/900)*(.35+Math.min(.65,Math.abs(a[108])*1.6)):0;
   low.frequency.setTargetAtTime(820+240*Math.min(1,v/2400),t,.05);high.frequency.setTargetAtTime(1380+380*Math.min(1,v/2400),t,.05);
   hold(squeal.gain,slip*(a[96]?.12:.85),t,.035);hold(hiss.gain,slip*(a[96]?.14:.035),t,.05);
   if(knocks<0||still){knocks=a[111];landings=a[112]}
   if(a[111]!==knocks){
     knocks=a[111];const hard=Math.max(.25,Math.min(1,a[110]));
     drop(ctx,out,t,150,46,.34*hard,.2);burst(ctx,out,t,{from:900,to:300,q:.7,level:.42*hard,length:.16});
     for(const [f,l] of [[438,.05],[1013,.036],[1571,.022]])drop(ctx,out,t+.006,f,f*.985,l*hard,.3,'triangle');
   }
   if(a[112]!==landings){
     landings=a[112];const hard=.45+.55*Math.min(1,a[113]);
     if(bike){drop(ctx,out,t,118,40,.4*hard,.24);burst(ctx,out,t,{from:420,to:170,q:.8,level:.3*hard,length:.15});burst(ctx,out,t+.02,{from:2300,q:2,level:.05*hard,length:.12})}
     else burst(ctx,out,t,{from:300,to:140,q:.8,level:.24*hard,length:.12});
   }
   // A foot comes down each time the stride passes a quarter turn.
   const now=Math.cos(a[94])>0?1:-1;
   if(!a[10]&&!still&&v>40&&now!==side&&t-foot>.1){
     foot=t;const l=.35+.65*Math.min(1,v/560),lift=now>0?1:.93;
     burst(ctx,out,t,{from:235*lift,to:120,q:.9,level:.36*l,length:.09});burst(ctx,out,t+.008,{from:1850*lift,q:1.1,level:.085*l,length:.055});
     if(a[96])burst(ctx,out,t,{from:3100,to:1500,q:.8,level:.12*l,length:.13});
   }
   side=now;
 };
}
