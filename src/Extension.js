// Preserve the 80-byte recording intact. NS01 covers both blocks against accidental corruption.
function checksum(b){let v=2166136261;for(const x of b.subarray(0,212))v=Math.imul(v^x,16777619);return v>>>0}
export function pack(tape,book){
 const b=new Uint8Array(216),v=new DataView(b.buffer);
 b.set(tape);b.set([78,83,48,49],80);book.forEach((x,i)=>v.setUint32(84+i*4,x,true));
 v.setUint32(212,checksum(b),true);return b
}
export function unpack(b){
 const v=new DataView(b.buffer,b.byteOffset,b.byteLength);
 return Array.from({length:32},(_,i)=>v.getUint32(84+i*4,true))
}
export function valid(b){
 if(b.length===80)return true;
 if(b.length!==216)return false;
 const v=new DataView(b.buffer,b.byteOffset,b.length);
 return v.getUint32(80)===0x4e533031&&v.getUint32(212,true)===checksum(b)
}
