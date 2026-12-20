const assert=require('node:assert/strict'),fs=require('node:fs');
(async()=>{
 const {neighbours}=await import('../src/Neighbours.js');
 const {COUNT,META,TOWN,intent}=await import('../src/Residents.js');
 assert.equal(COUNT,68);assert.equal(new Set(neighbours.map(r=>r[0])).size,68);
 for(const r of neighbours){assert(r.length>=9&&r.every(Boolean));assert.equal(intent('sorry',r),5);assert.equal(intent('rain?',r),4)}
 for(const r of neighbours.slice(14)){
  const i=intent('What happened in the lost hour?',r);
  assert.equal(i,3);assert.equal(r[3+2*i],'Anything strange lately?');assert.ok(r[4+2*i]);
 }
 const w=new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync('site/assets/game.wasm')),{env:{cosf:Math.cos,sinf:Math.sin,atan2f:Math.atan2,memcpy:(d,s,n)=>{new Uint8Array(w.memory.buffer).copyWithin(d,s,s+n);return d},memset:(d,v,n)=>{new Uint8Array(w.memory.buffer).fill(v,d,d+n);return d}}}).exports;
 const l=new Float32Array(w.memory.buffer,w.walkers(),TOWN+5);
 function tick(cmd=0){w.update(.05,0,0,0,cmd,0,0);w.walkers()}
 for(let j=0;j<32;j++)tick(384);
 assert.equal(l[TOWN+1],1);assert(l[TOWN+4]<24);
 assert.equal(l[8],5);tick(16);tick(512);assert.equal(l[META+21],-1);
 tick(1024);tick(32);tick();tick(16);assert.equal(l[META+22],2);assert.equal(w.tapeSize(),80);
 for(let i=0;i<68;i++){const j=new Float32Array(w.memory.buffer,w.joints(12+i,0),272);assert(j.every(Number.isFinite))}
 console.log('PASS 68 named residents, three topics each, local intent matching, rain, visits and poses');
})().catch(e=>{console.error(e);process.exitCode=1})
