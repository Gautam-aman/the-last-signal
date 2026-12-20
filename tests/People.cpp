#include "StreetLife.h"
#include <cassert>
#include <cstdio>
using namespace Relay;
int main(){
 State s; StreetLife city; city.init(s);
 static_assert(sizeof(Errands)/sizeof(*Errands)==StreetLife::Residents);
 s.feet={-48000,48000,0};
 int last[68]={},phases[68]={};
 for(auto r:Errands){
   assert(r.home<r.work&&r.work<r.market&&r.market<r.finish);
   assert((Footpath[r.home]-Footpath[r.finish]).length()==0);
   for(int i=r.home;i<r.finish;i++)
     for(int k=0;k<=120;k++)assert(!State::solid(mix(Footpath[i],Footpath[i+1],k/120.f),32));
 }
 for(int j=0;j<31000;j++){
   city.walk(s,.1f);
   for(int i=0;i<68;i++){
    auto &b=city.person[i];assert(!State::solid(b.p,25));
    if(last[i]!=b.task){assert(b.task==(last[i]+1)%4);phases[i]++;last[i]=b.task;}
   }
 }
 for(int n:phases)assert(n>=5);
 for(int i=0;i<68;i++){
    auto& b=city.person[i];
    s.feet=b.p;city.nearby=i;
    city.frame(s,.05f,0,0,0,16,0,0);assert(city.meeting==i&&b.visits==1);
    city.frame(s,.05f,0,0,0,1024,0,0);assert(b.mood==1);
    city.frame(s,.05f,0,0,0,32,0,0);assert(city.meeting==-1);
 }
 city.health=0;city.recover(s);
 for(int i=0;i<68;i++)assert(city.person[i].mood==1&&city.person[i].visits==1);
 puts("PASS conversation memory through hospital recovery");
 State p; StreetLife c;c.init(p);c.heat=3;
 for(int i=0;i<5;i++)c.person[i].p=p.feet+V{80.f,float(i),0};
 c.alarm(p,p.feet,900);
 for(int i=0;i<5;i++)assert(c.person[i].reaction==1+i);
 for(int i=0;i<20;i++)for(int j=1;j<5;j++)c.react(c.person[j],p,.1f,80);
 assert(c.health<100&&c.calls==1&&c.recordings==1);
 c.slow=true;c.walk(p,.05f);assert(c.awake<25);
 puts("PASS 68 daily routes, all greetings, moods, calls, phone recording and resistance");
}
