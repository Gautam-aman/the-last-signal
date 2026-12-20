#include "StreetLife.h"
#include <cassert>
#include <cstdio>
using namespace Relay;
int main(){
 for(int i=0;i<6;i++){
   State s;StreetLife l;l.init(s);auto& r=l.road;
   r.driver=i%3;s.seated=true;l.work(3,3);
   assert(l.grid(s)&&l.racing()&&l.travelLocked());
   assert(r.cars[42].model!=r.cars[43].model&&r.cars[42].model!=r.cars[r.driver].model);
   for(int f=0;f<55;f++)l.frame(s,.05,Forward|ClearPin,0,0,0,0,0);
   assert(s.feet.x==l.startLine&&r.cars[42].p.x==l.startLine);
   for(int f=0;f<240&&!l.book[23];f++)l.frame(s,.05,i<3?Forward:0,0,0,0,0,0);
   assert(r.cars[42].p.x>55000&&r.cars[43].p.x>55000);
   printf("%d result %d time %d car %.0f speed %.0f rivals %.0f %.0f\n",i,l.book[23],l.book[21],s.feet.x,s.throttle,r.cars[42].p.x,r.cars[43].p.x);
   assert(l.book[23]==(i<3?1:2));
   assert(l.work(4,0)==(i<3?1450:0));
   assert(l.work(4,0)==0);
   l.work(3,0);assert(r.cars[42].p.x>90000);
 }
 puts("PASS three supercars against both simulated rivals, countdown, wins, losses and payout guard");
}
