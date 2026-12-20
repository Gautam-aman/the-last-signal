const assert=require('node:assert/strict'),fs=require('node:fs');
let w=new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync('site/assets/game.wasm')),{env:{cosf:Math.cos,sinf:Math.sin,atan2f:Math.atan2,memcpy:(d,s,n)=>{new Uint8Array(w.memory.buffer).copyWithin(d,s,s+n);return d},memset:(d,v,n)=>{new Uint8Array(w.memory.buffer).fill(v,d,d+n);return d}}}).exports
let a=new Float32Array(w.memory.buffer,w.statusData(),100),l=new Float32Array(w.memory.buffer,w.walkers(),176);
function step(cmd=0,keys=0,u=0,v=0,dt=.05){w.update(dt,keys,0,0,cmd,u,v);w.statusData();w.walkers()}
function pass(n,cmd=0,keys=0){for(let i=0;i<n;i++)step(cmd,keys)}
function reset(){step(0,128);step()}
function target(i){
 let o=24+i*8,x=l[o]-a[0],y=l[o+1]-a[1],z=94-a[2];
 const tilt=a[15]-.083;
 let d=x*Math.cos(tilt)-z*Math.sin(tilt);
 return [y/d,-(z*Math.cos(tilt)+x*Math.sin(tilt))/d];
}
for(let i=0;i<9;i++){
 reset();step(0,4096);step(0,32768<<i);step(0,8192);step();
 pass(35);assert.equal(l[9],i+5);console.log('stop',i,l[8],l[9],l[24+8*(5+i)]-a[12],l[25+8*(5+i)]-a[13]);
}
reset();pass(30);assert.equal(l[9],5);assert.equal(l[8],5);
step(16);assert.equal(l[10],5);let t=a[14];pass(12,4,1);assert.equal(a[14],t);assert.equal(l[13],0);step(32);
step(1);assert.equal(l[0],1);step(4,0,...target(5));assert.ok(l[68]>0);assert.equal(l[3],2);assert.equal(l[1],8);assert.ok(l[30]>0);console.log('PASS conversation, aim, hit, flight');
step(8);pass(25);assert.equal(l[1],9);step(2);assert.equal(l[0],2);
pass(72,4);assert.equal(l[3],5);assert.ok(l[4]<100);assert.ok(l[14]>0);assert.ok(l[1]===0&&l[2]>0);console.log('PASS reload, pursuit, damage, escalation',Array.from(l.slice(0,15)));
for(let i=0;i<500&&!l[6];i++)step();assert.ok(l[6]);pass(61);assert.equal(l[4],100);assert.equal(l[3],0);assert.equal(a[24],0);
console.log('PASS capture and return');
reset();step(1);step(4,0,0,-1);assert.equal(l[3],1);step(1);step(0,64);pass(280,0,1);console.log('escape',l[3],a[12],l[4]);assert.equal(l[3],0);
reset();step(1);step(4);step(0,4096);assert.equal(a[16],1);let h=l[4],n=l[13];pass(110,4);assert.equal(l[4],h);assert.equal(l[13],n);
new Uint8Array(w.memory.buffer,w.tapeData(),80).set(fs.readFileSync('tests/After-the-reel.tls'));assert.equal(w.restore(),1);step();assert.equal(a[21],2);assert.equal(l[3],0);assert.equal(w.record(2,4777),1);assert.equal(w.restore(),1);
console.log('PASS escape, pause, original checkpoint and round trip',a[24]);
