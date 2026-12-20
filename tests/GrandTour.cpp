#include "StreetLife.h"
#include <cstdio>
#include <cassert>
using namespace Relay;
int main(){
 for(int m=1;m<=3;m++){
    State s;StreetLife city;city.init(s);
    auto& road=city.road;
    auto& car=road.cars[m-1];
    assert(car.model==m);
    int moving=0;
    for(const auto& c:road.cars)if(c.model==m&&c.automatic)moving++;
    assert(moving==1);
    s.feet=car.p+V{0,155,0};road.scan(s);assert(road.atDoor(s));assert(road.use(s)&&road.driver==m-1);
    // Use an empty stretch on the north avenue to compare all three on the same surface.
    for(auto& body:city.person)body.present=false;
    for(int i=0;i<Traffic::Count;i++)if(i!=m-1)road.cars[i].p={1000.f*i,0,0};
    auto reset=[&](){car.p=s.feet={-41000,44800,0};car.yaw=car.steer=s.look=car.speed=s.throttle=0;};
    auto run=[&](unsigned k){road.drive(s,.01f,k,0,0,city);s.previous=k;};
    reset();
    int t=0;while(s.speed()<100/.036f&&t<500){run(Forward);t++;}
    assert(s.speed()>=100/.036f);
    float at=s.feet.x;
    for(int i=0;i<230&&car.speed;i++)run(Climb);
    assert(!car.speed);float metres=(s.feet.x-at)/100;
    assert(metres>15&&metres<30);
    reset();
    for(int i=0;i<1150;i++)run(Forward);
    printf("Profile %d   0 to 100 km/h %.2f s   stop %.1f m   peak %.1f km/h\n",m,t*.01,metres,s.speed()*.036);
    assert(s.speed()==Traffic::setup[m].limit);
    run(ClearPin);assert(car.model==m);
    for(int i=0;i<400;i++)run(Climb);
    assert(!car.speed);
    run(ClearPin);assert(car.model==m%3+1);
    run(ClearPin);assert(car.model==m%3+1);
    run(0);run(ClearPin);run(0);run(ClearPin);assert(car.model==m);
    for(int i=0;i<60;i++)run(Forward|Right);
    assert(s.yaw>0&&s.throttle>0);
 }
}
