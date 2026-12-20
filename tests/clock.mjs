import {stops,clock} from '../src/Phone.js';
import assert from 'node:assert/strict';
assert.equal(clock(1000),'16:40');assert.equal(clock(1440),'00:00');assert.equal(stops.length,8);assert(stops.some(x=>x[1]>50000));
console.log('PASS phone clock, rollover and northern stops');
