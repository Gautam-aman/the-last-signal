import {sprintRank,passenger,current,jobs,sprintLabel,admissible} from '../src/Jobs.js';
import assert from 'node:assert/strict';
assert.equal(jobs.length,11);
const fleet=new Float32Array(8+44*13);fleet[512]=65000;fleet[524]=65100;
assert.equal(sprintRank(65050,fleet),2);assert.equal(sprintRank(66000,fleet),1);
assert.equal(sprintRank(64000,fleet),3);
const ride={18:2,19:1};
assert.equal(passenger(ride,0),'Ajith');assert.equal(passenger(ride,7),null);
assert.equal(passenger({18:11,19:2},6),'Projectionist');
assert.equal(passenger({18:0,19:1},0),null);
const b=new Uint32Array(32);
for(const [i,row] of jobs.entries()){
 b[18]=i+1;
 for(let j=0;j<row[2].length;j++){
  b[19]=j;let task=current(b);assert(Number.isFinite(task.x+task.y));assert(task.text);
 }
}
assert.equal(sprintLabel(0),'Get ready　3');assert(!admissible('gt',{97:0,100:7}));
console.log('PASS job routes, sprint countdown and vehicle conditions');
