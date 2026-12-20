const assert=require('node:assert/strict'),fs=require('node:fs');
const w=new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync('site/assets/game.wasm')),{env:{cosf:Math.cos,sinf:Math.sin,atan2f:Math.atan2,memcpy:(d,s,n)=>{new Uint8Array(w.memory.buffer).copyWithin(d,s,s+n);return d},memset:(d,v,n)=>{new Uint8Array(w.memory.buffer).fill(v,d,d+n);return d}}}).exports;
const a=new Float32Array(w.memory.buffer,w.statusData(),100),l=new Float32Array(w.memory.buffer,w.walkers(),176),c=new Float32Array(w.memory.buffer,w.traffic(),404);
function frame(k=0,cmd=0,dt=.09){
 w.update(dt,k,0,0,cmd,0,0);w.statusData();w.walkers();w.traffic();
}
function sim(n,k=0){for(let i=0;i<n;i++)frame(k,0,.05);frame()}
frame(0,0,0);
sim(30);assert.equal(l[9],5);sim(19,5);
console.log('strike range',a[12],a[13],c[6]);
frame(0,64);frame();assert.equal(l[23],1);assert.equal(l[3],1);
frame(128);frame();sim(83,1);sim(17,4);
console.log('approach',a[12],a[13],c[1],c[2]);assert.equal(c[2],1);
let bike=a.slice(19,21);frame(64);assert.equal(a[97],0);assert.equal(c[0],0);
frame(1);sim(38,1);console.log('drive',a[7],a[12],a[13]);assert.ok(a[7]>500);
frame(16);sim(23,32);assert.equal(a[7],0);assert.deepEqual(a.slice(19,21),bike);
assert.equal(w.record(2,7290),1);frame(64);assert.equal(a[10],0);assert.equal(c[0],-1);
assert.equal(w.restore(),1);frame();assert.equal(a[10],0);assert.equal(a[97],-1);
assert.deepEqual(a.slice(19,21),bike);
console.log('PASS punch, approach on foot, drive, brake, exit, restore on foot, bike independent');
