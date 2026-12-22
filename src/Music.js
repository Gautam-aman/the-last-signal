// Small instruments shared by the rewards, the stray signals and Radio Neeram. No samples.

// The station's song: a lullaby in Mohanam, one note for every stray signal.
// Semitones above Sa, then beats. Four lines of six notes, twelve beats a line.
export const song=[
 [4,2],[7,1],[4,2],[2,1],[0,3],[2,3],
 [4,2],[7,1],[9,2],[7,1],[4,3],[7,3],
 [12,2],[9,1],[7,2],[9,1],[4,3],[2,3],
 [4,2],[7,1],[4,2],[2,1],[-3,3],[0,3]
];
export const beats=48;
// A chord under every three beats, one bar each.
export const chords=[[0,4,7],[0,4,9],[-5,2,7],[-5,2,7],[0,4,7],[-3,4,9],[0,4,7],[-5,2,7],[5,9,12],[0,4,7],[-3,4,9],[-5,2,7],[0,4,7],[0,4,9],[-3,4,9],[0,4,7]];
// Set a level that fades by itself if the frames stop coming, as they do behind a menu.
export function hold(param,value,t,ease=.07){
 param.cancelScheduledValues(t);param.setTargetAtTime(value,t,ease);param.setTargetAtTime(0,t+.3,.09);
}
let grain;
// Two seconds of noise, made once.
export function noise(ctx){
 if(grain)return grain;
 grain=ctx.createBuffer(1,48000,24000);
 const d=grain.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 return grain;
}
export function burst(ctx,out,t,{type='bandpass',from,to=from,q=1,level,length}){
 const n=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();
 n.buffer=noise(ctx);f.type=type;f.Q.value=q;
 f.frequency.setValueAtTime(from,t);if(to!==from)f.frequency.exponentialRampToValueAtTime(to,t+length);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+length);
 n.connect(f).connect(g).connect(out);n.start(t,Math.random()*1.5,length+.05);
}
export function drop(ctx,out,t,from,to,level,length,type='sine'){
 const o=ctx.createOscillator(),g=ctx.createGain();
 o.type=type;o.frequency.setValueAtTime(from,t);o.frequency.exponentialRampToValueAtTime(to,t+length);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+length);
 o.connect(g).connect(out);o.start(t);o.stop(t+length+.02);
}
export function music(ctx,out){
 const dry=ctx.createGain(),send=ctx.createGain(),hall=ctx.createConvolver();
 const n=Math.floor(ctx.sampleRate*1.3),room=ctx.createBuffer(2,n,ctx.sampleRate);
 for(let ear=0;ear<2;ear++){const d=room.getChannelData(ear);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.4}
 hall.buffer=room;send.gain.value=.4;dry.connect(out);dry.connect(send).connect(hall).connect(out);
 // A music box: a round tone, a soft octave and the click of the tine.
 function pluck(t,semi,level=.08,length=1.5){
   for(const [ratio,share,stay] of [[1,1,1],[2,.32,.5],[3.01,.14,.28],[5.42,.05,.07]]){
     const o=ctx.createOscillator(),g=ctx.createGain();
     o.frequency.value=293.66*2**(semi/12)*ratio;
     g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level*share,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+.06+length*stay);
     o.connect(g).connect(dry);o.start(t);o.stop(t+.1+length*stay);
   }
 }
 function chord(t,notes,level=.02,length=1.6){
   const f=ctx.createBiquadFilter(),g=ctx.createGain();f.frequency.value=820;
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+Math.min(.35,length*.3));g.gain.setTargetAtTime(0,t+length*.8,.16);
   f.connect(g).connect(dry);
   for(const semi of notes){const o=ctx.createOscillator();o.type='triangle';o.frequency.value=146.83*2**(semi/12);o.connect(f);o.start(t);o.stop(t+length+.9)}
 }
 // Notes `from` up to `to` of the song. Returns when the last one ends.
 function sing(t,from,to,{beat=.46,level=.08,full=false}={}){
   let at=0;
   song.forEach(([semi,len],i)=>{
     if(i<from)return;
     if(i<to)pluck(t+at*beat,semi,level,Math.max(1.1,len*beat*1.5));
     if(i<to)at+=len;
   });
   if(full)chords.forEach((c,i)=>chord(t+i*3*beat,c,.021,3*beat));
   return t+at*beat;
 }
 return {pluck,chord,sing};
}
