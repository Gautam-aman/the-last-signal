const assert=require('node:assert/strict'),fs=require('node:fs');
const w=new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync('site/assets/game.wasm')),{env:{cosf:Math.cos,sinf:Math.sin,atan2f:Math.atan2,memcpy:(d,s,n)=>{new Uint8Array(w.memory.buffer).copyWithin(d,s,s+n);return d},memset:(d,v,n)=>{new Uint8Array(w.memory.buffer).fill(v,d,d+n);return d}}}).exports;
(async()=>{
 const {contracts}=await import('../src/Contracts.js');
 const {current}=await import('../src/Jobs.js');
 const book=new Uint32Array(w.memory.buffer,w.wallet(),32);
 const a=new Float32Array(103);a[14]=35;a[97]=-1;
 let menuRows;w.update(.05,0,0,0,0,0,0);
 const work=contracts({book,a,w,menu:(title,rows)=>menuRows=rows,close:()=>{},notice:()=>{}});
 for(let i=0;i<11;i++){
   if(i===2){
     // Walk from the workshop to the parked GT using real game input.
     const tick=(k,dt=.05)=>w.update(dt,k,0,0,0,0,0);
     for(let n=0;n<83;n++)tick(1);tick(0,.09);
     for(let n=0;n<17;n++)tick(4);tick(0,.09);tick(64);tick(0);
     a[97]=0;a[100]=1;
   }
   work.list(i>=5);menuRows[i>=5?i-5:i][1]();menuRows[0][1]();
   assert.equal(book[18],i+1);
   const cash=book[0];
   for(let step=0;step<3&&book[18];step++){
     const j=current(book);
     a[12]=j.x;a[13]=j.y;a[100]=1;a[97]=0;
     if(j.mode==='finish'){
        for(let t=0;t<240&&!book[23];t++)w.update(.05,1,0,0,0,0,0);
        assert.equal(book[23],1);work.tick();continue
     }
     assert(work.interact());
     if(j.mode==='fish'){a[14]+=1.4;work.tick();assert(work.interact());a[14]+=4;}
     if(j.mode==='tune'){
       const odd=book[18]%2;for(let k=0;k<(odd?3:4);k++)menuRows[odd?0:1][1]();
       menuRows[2][1]();
     }
   }
   assert.equal(book[18],0);assert(book[0]>cash);
 }
 console.log('PASS all eleven job scripts via menus, simulated waypoint arrivals, fishing and repair inputs');
})().catch(e=>{console.error(e);process.exitCode=1});
