#include "StreetLife.h"
#include <cassert>
#include <cstdio>
using namespace Relay;
int main(){
 State s; StreetLife city;
 auto tick=[&](unsigned keys=0,int cmd=0,int frames=1){for(int i=0;i<frames;i++)city.frame(s,.02f,keys,0,0,cmd,0,0);};
 auto& road=city.road;
 tick();
 for(int i=0;i<16;i++){
    Traffic::Car c;
    auto lane=Traffic::path(i);
    for(c.distance=0;c.distance<lane.length();c.distance+=60){lane.sample(c,0);assert(!Traffic::solid(c));}
 }
 for(int i=0;i<Traffic::Count;i++)assert(!road.collides(road.cars[i],i,s));
 float start=road.cars[9].p.x;
 tick(0,0,80);assert(road.cars[9].p.x>start+600);
 puts("PASS all circuit samples, initial positions and moving traffic");
 tick(0,64);tick(0,0,26);assert(city.heat==0&&city.swings==1);
 tick(Reset);tick(0,0,80);
 s.feet=city.person[5].p-V{125,0,0};
 tick(0,64);tick(0,0,10);
 assert(city.contacts==1&&city.heat==3&&city.person[5].stagger>0);
 tick(0,0,16);tick(0,64);tick(0,0,10);assert(city.contacts==2&&city.person[5].down&&city.stars()==2);
 puts("PASS miss, step, stagger, second strike, wanted level");
 tick(Reset);tick();
 s.feet={1060,-40694,0};tick();assert(road.atDoor(s));
 tick(Mount);assert(road.driver==0&&s.seated);
 tick(Forward,0,85);assert(s.speed()>550&&s.feet.x>1500);
 tick(Mount);assert(road.driver==0&&road.warning>0);
 tick(Climb,0,60);assert(s.speed()==0);
 tick(Back,0,50);assert(s.throttle<0);
 tick(Climb,0,50);tick(Forward|Right,0,35);
 assert(s.yaw>.05f);
 tick(Climb,0,30);tick(Mount);
 assert(!s.seated&&s.clear(s.feet)&&!road.occupied(s.feet,30));
 tick();tick(Mount);assert(road.driver==0);
 tick(MapKey);V parked=s.feet;tick(Forward,0,10);assert(s.mapOpen&&(parked-s.feet).length()==0);
 tick(MapKey);tick();assert(road.driver==0);
 tick(MapKey);tick(SelectFirst<<2);tick(Visit);assert(!road.driving()&&!s.seated&&s.nearest()==2);
 puts("PASS enter GT, accelerate, safe exit, brake, reverse, steer, re-enter, pause and travel");
 tick(Reset);tick();auto& car=road.cars[9];
 s.feet=car.p+V{670,124,0};tick();assert(road.nearby==9&&!road.atDoor(s));
 tick(Mount);tick(0,0,65);assert(!car.speed&&car.requested>0);
 s.feet=car.p+V{40,145,0};tick();tick(Mount);
 assert(road.driver==9&&!car.automatic);tick(Forward,0,32);assert(s.speed()>0);
 puts("PASS hail moving vehicle, stop, board and drive");
 tick(Reset);tick();auto& first=road.cars[0];
 for(int j=9;j<33;j++){road.cars[j].automatic=false;road.cars[j].p={10000.f,5000.f+500*j,0};}first.p={3600,-40545,0};first.yaw=Pi*.5f;
 s.feet=first.p+V{-151,0,0};tick();tick(Mount);assert(road.driving());
 tick(Forward,0,180);printf("wall %f %d %i\n",s.feet.y,road.impacts,Traffic::solid(first));assert(s.feet.y< -40000&&road.impacts>0&&first.damage>0&&!Traffic::solid(first));
 puts("PASS building collision");
}
