#include "StreetLife.h"
#include <cassert>
#include <cstdio>
using namespace Relay;
int main(){
 State s;StreetLife l;l.init(s);
 for(auto& b:l.person)b.present=false;
 l.incident(s,6,1);assert(!l.heat);
 auto& b=l.person[0];b.present=true;b.p=s.feet+V{250,0,0};
 l.incident(s,19,0);assert(l.stars()==5);
 assert(l.travelLocked());
 l.search=1;l.spotted=false;l.lastVehicle=12;l.boardUnseen(12);assert(l.heat==19);
 l.boardUnseen(2);assert(l.heat==11);
 l.spotted=true;l.boardUnseen(4);assert(l.heat==11);
 l.heat=19;l.units(s,.05);for(int j=38;j<42;j++)assert(l.road.cars[j].p.x<90000);
 auto p=l.road.cars[38].p;
 l.units(s,.1);assert((p-l.road.cars[38].p).length()>0);
 l.heat=4;auto& cop=l.person[68];cop.present=true;cop.p=b.p;cop.cool=5;
 for(int i=0;i<23;i++)l.patrol(s,.1);
 assert(l.arrest);l.book[2]=63;l.recover(s);assert(l.book[0]==3850&&l.book[2]==63&&!l.gun);
 l.health=0;l.recover(s);assert(s.nearest()==4&&l.health==100);
 puts("PASS unseen crime, five-star cars and roadblock, fine and hospital");
}
