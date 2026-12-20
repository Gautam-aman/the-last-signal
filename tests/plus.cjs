const assert=require('node:assert/strict');
(async()=>{
const {pack,valid,unpack}=await import('../src/Extension.js');
const wallet=new Uint32Array(32);wallet[1]=125;
let b=pack(new Uint8Array(80),wallet);assert.ok(valid(b));assert.ok(valid(b.slice(0,80)));
assert.deepEqual(unpack(b),[...wallet]);b[95]++;assert.ok(!valid(b));assert.ok(!valid(b.slice(0,89)));
console.log('PASS NS01 save extension and corruption checks');
})();
