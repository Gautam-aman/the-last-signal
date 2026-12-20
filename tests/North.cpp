#include "SignalSave.h"
#include "SignalShapes.h"
#include <cstdio>
#include <cassert>
using namespace Relay;
int main(){
 State s;int pumps=0,factories=0;
 assert(!town().overflow);
 for(int i=0;i<town().count;i++){auto k=town().lots[i].kind;pumps+=k==Pump;factories+=k==Factory;}
 assert(pumps==3&&factories==4);
 for(int x=44000;x<69800;x+=40)assert(!State::solid({float(x),-40500,0},94));
 for(int lane=-1;lane<=1;lane++)for(int x=50800;x<=68200;x+=60)
  assert(!State::solid({float(x),-40500.f+lane*326,0},105));
 assert(State::solid({68200,-39711,0},32));
 puts("PASS Cape Road race clearance and gantry barriers");
 s.feet={55800,-40500,0};Recording tape;assert(tape.capture(s,12,100));State old;assert(tape.decode(old));assert(old.feet.x==55800);
 for(int x=49000;x<70000;x+=1300){
   int n=0;s.feet.x=x;Pen d{&n,[](void* p,const Part&){++*static_cast<int*>(p);}};d.cast=true;d.foliage=true;
   worldScene(d,s);assert(n<20000&&n>300);
 }
 puts("PASS northern highway clearance, pumps, mills, scene budget and save round trip");
}
