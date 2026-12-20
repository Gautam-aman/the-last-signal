const fs=require('node:fs'),assert=require('node:assert/strict');
const w=new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync('site/assets/game.wasm')),{env:{cosf:Math.cos,sinf:Math.sin,atan2f:Math.atan2,memcpy:(d,s,n)=>{new Uint8Array(w.memory.buffer).copyWithin(d,s,s+n);return d},memset:(d,v,n)=>{new Uint8Array(w.memory.buffer).fill(v,d,d+n);return d}}}).exports;
const a=new Float32Array(w.memory.buffer,w.statusData(),103),c=new Float32Array(w.memory.buffer,w.traffic(),404);
function advance(k=0,n=1){while(n--)w.update(.05,k,0,0,0,0,0);w.statusData();w.traffic()}
const swap=16384;
for(let i=1;i<=3;i++){
 advance(128);advance();advance(1,83);advance(4,17);advance();
 assert.equal(a[101],1);assert.equal(c[2],1);advance(64);
 for(let j=1;j<i;j++){advance();advance(swap,4)}
 assert.equal(a[100],i);assert.equal(c[19],i);
 advance(1,26);assert(a[7]>1100);advance(swap);assert.equal(a[100],i);advance(32,27);assert.equal(a[7],0);
 advance(2,6);assert(a[98]<0);advance(32,15);
 assert.equal(w.record(4,4321),1);
 advance(64);assert.equal(a[97],-1);
 assert(w.restore());advance();assert.equal(a[97],-1);
}
console.log('PASS three models, stopped swap, moving lockout, drive, brake, reverse, exit, restore');
