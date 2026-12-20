#include "StreetLife.h"
#include <cassert>
#include <cstdio>
using namespace Relay;
int main(){
 Traffic::Car a,b;a.model=b.model=7;b.p.y=80;
 assert(!Traffic::overlap(a,b));assert(!a.near({0,65,0},15));
 b.model=8;assert(Traffic::overlap(a,b)&&Traffic::overlap(b,a));
 b.yaw=Pi*.5f;b.p.y=240;assert(Traffic::overlap(a,b));
 puts("PASS narrow scooter and truck footprints in both directions");
 State s;StreetLife l;l.init(s);auto& r=l.road;
 for(int i=0;i<Traffic::Count;i++)assert(!r.collides(r.cars[i],i,s));
 assert(!l.garage(s,4));l.book[1]=1<<4;assert(l.garage(s,4));assert(r.cars[34].model==4);assert(l.garage(s,4));
 s.feet={-14070,-44120,0};r.scan(s);assert(r.nearby==33&&r.atDoor(s));r.use(s);
 V p;assert(r.exitAt(s,p));r.drive(s,.5,Forward,0,0,l);assert(s.feet.y< -44125);
 for(int i=0;i<10;i++)for(int j=0;j<i;j++)assert(Traffic::setup[i].limit!=Traffic::setup[j].limit);
 puts("PASS ownership, recall, ten tunings, boarding and piloting launch");
}
