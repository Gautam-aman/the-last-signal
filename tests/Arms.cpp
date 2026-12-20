#include "StreetLife.h"
#include <cassert>
#include <cstdio>
using namespace Relay;
int main(){
 StreetLife l;State s;l.init(s);
 assert(l.bodyZone(45)==1&&l.bodyZone(90)==2&&l.bodyZone(150)==3);
 for(auto& b:l.person)b.present=false;
 for(int i=0;i<2;i++){l.person[i].present=true;l.person[i].p={1100.f-400*i,-40420,0};}
 l.equip(s,1);l.lock=true;l.aim(s,0,0,false);assert(l.tracking==1);
 l.person[1].down=3;l.aim(s,0,0,false);assert(l.tracking==0);
 l.lock=false;l.aim(s,0,0,false);assert(l.tracking==-1);
 puts("PASS shoulder target priority, release, body zones");
 assert(!l.equip(s,3));l.book[2]=63;
 for(int i=1;i<=4;i++){
  assert(l.equip(s,i));l.delay=0;l.aim(s,0,-.9,true);
  assert(l.ammo[i]==l.capacity[i]-1);
  auto n=l.book[i+6];l.refill();assert(n==l.book[i+6]+1);
 }
 l.ammo[1]=0;l.book[7]=0;l.refill();assert(!l.ammo[1]);l.stash();l.ammo[1]=9;l.resume();assert(!l.ammo[1]);
 s.feet={1060,-40694,0};l.brace(s,4096);assert(l.cover&&l.crouch);
 l.brace(s,2048);assert(!l.cover&&!l.crouch);
 l.equip(s,5);l.melee(s,4,.03f);assert(l.fist>0);
 puts("PASS arsenal, finite ammunition, reload, car cover and lathi");
}
