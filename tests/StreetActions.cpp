#include "StreetLife.h"
#include <cassert>
#include <cstdio>
using namespace Relay;
int main(){
 for(int variant=0;variant<2;variant++){
    State s;StreetLife l;l.init(s);
    auto& c=l.road.cars[9];c.speed=0;c.requested=4;
    s.feet=c.p+Up.cross(heading(c.yaw))*155;
    for(auto& b:l.person)b.present=false;
    l.person[0].p=s.feet+heading(c.yaw)*300;
    l.person[0].present=variant;
    l.frame(s,.05,Mount|Run,0,0,0,0,0);
    assert(l.road.driver==9&&l.stars()==variant);
 }
 State s;StreetLife l;l.init(s);
 l.frame(s,.05,Climb,0,0,0,0,0);assert(s.air&&s.feet.z>0);
 for(int i=0;i<14;i++)l.frame(s,.05,0,0,0,0,0,0);
 assert(!s.air);
 auto& b=l.person[68];b.down=1;b.p=s.feet;
 l.takeDrop(s);assert(l.book[2]&8);auto n=l.book[9];l.takeDrop(s);assert(l.book[9]==n);
 puts("PASS forced entry with and without a witness, jump, single-use police drops");
}
