#include "StreetLife.h"
#include <cassert>
#include <cstdio>
using namespace Relay;
int main(){
 for(int p=0;p<9;p++){
    State s;StreetLife city;s.visit(p);s.mission.stage=6;
    auto tick=[&](int n,int cmd=0){for(int j=0;j<n;j++)city.frame(s,.033f,0,0,0,cmd,0,-.25f);};
    tick(55);assert(city.nearby==5+p&&city.greeting==city.nearby);
    tick(1,16);assert(city.meeting==5+p);tick(1,32);tick(1,1);tick(1,4);
    assert(city.stars()==1);
    tick(220);printf("%d officers shots %d hp %d\n",p,city.policeShot,city.health);
    assert(city.policeShot&&city.health<100);
    while(city.arrest==0&&s.clock<65)tick(1);
    assert(city.arrest>0);
    tick(100);assert(city.health==100&&!city.stars()&&s.mission.stage==6);
 }
 State s;StreetLife c;c.init(s);c.gun=1;
 assert(!StreetLife::clearRay({500,-40180,111},{500,-38400,111}));
 assert(StreetLife::clearRay({0,-40500,124},{1300,-40500,124}));
 for(int i=0;i<4000;i++){
    c.frame(s,.033f,0,0,0,0,0,0);
    for(int j=0;j<14;j++)assert(!State::solid(c.person[j].p,25));
 }
 puts("PASS sight, 14 walking routes, 9 pursuits, mission retained");
}
