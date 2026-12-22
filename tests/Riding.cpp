// Riding keeps hold of the machine. Drives the real movement code and measures how far
// closed fists are from the grips and boots from the pegs through turns, braking,
// stopping and reversing, then gets on and off from every side without a jump.
#include "MeeraPose.h"
#include <cassert>
#include <cmath>
#include <cstdio>
#include <initializer_list>
using namespace Relay;
struct Body : Frames {
    MeeraPose pose;
    V at{};float yaw=0;
    V world(int bone,V bind)const{return at+turn(yaw).apply(pose.bone[bone].point(bind));}
    V hip()const{return world(0,{0,0,Rest});}
    V wrist(int n)const{return world(8+6*n,{14.79f,(n?1:-1)*43.83f,101.38f});}
    V ankle(int n)const{return world(5+6*n,{1.31f,(n?1:-1)*17.09f,7.12f});}
    // The middle of whatever a closed hand is holding, and the arch-to-ball of a boot.
    V fist(int n)const{const float s=n?1.f:-1.f;return world(8+6*n,V{14.79f,s*43.83f,101.38f}+held(fingers(s),palm(s)));}
    V sole(int n,float along)const{return world(5+6*n,{1.31f+along,(n?1:-1)*17.09f,0});}
};
static Body look(const State& s,Performer& stage){
    Body b;b.pose.apply(stage.perform(s));b.at=s.feet;b.yaw=s.yaw;
    for(const auto& j:b.pose.bone)assert(std::isfinite(j.offset.x+j.offset.y+j.offset.z+j.axes.x.x+j.axes.y.y+j.axes.z.z));
    return b;
}
// A point fixed to the motorbike, or to its front end, out in the world.
static V onBike(const State& s,V p,bool front=false){
    const Saddle& m=Motorbike;
    if(front)p=m.stem+Frames::spin(p-m.stem,m.rake,s.bar*s.upright());
    const V tyre{-66,0,0};
    return s.bike+turn(s.bikeYaw).apply(slope(-s.tilt()).apply(tyre+Frames::pitchBy(-s.nose).apply(p-tyre)));
}
static State beside(float angle,float distance,float facing){
    State s;s.bike={2000,-40700,0};s.bikeYaw=.7f;
    s.feet=s.bike+heading(s.bikeYaw+angle)*distance;s.yaw=s.look=facing;return s;
}
struct Fastest {float hip=0,wrist=0,ankle=0;};
static void step(State& s,Performer& stage,unsigned keys,Body& last,Fastest& top,bool moving=true){
    constexpr float dt=1/60.f;
    const V bike=s.bike;
    s.frame(dt,keys);
    const Body now=look(s,stage);
    // Speeds are taken beside the moving bike, so only the body's own motion counts.
    const V drift=s.seated?s.bike-bike:V{};
    if(moving){
        top.hip=std::fmax(top.hip,(now.hip()-last.hip()-drift).length()/dt);
        for(int n=0;n<2;n++){
            top.wrist=std::fmax(top.wrist,(now.wrist(n)-last.wrist(n)-drift).length()/dt);
            top.ankle=std::fmax(top.ankle,(now.ankle(n)-last.ankle(n)-drift).length()/dt);
        }
    }
    last=now;
}
int main(){
    // Get on from all round the bike, at every reachable distance, facing any way.
    Fastest on,off;
    int tries=0;float longest=0;
    for(int a=0;a<16;a++)for(float d:{72.f,110.f,150.f,198.f})for(float facing:{0.f,2.2f,-2.2f}){
        State s=beside(a*Pi/8,d,facing);
        if(!s.clear(s.feet)||!s.canRide())continue;
        Performer stage;Body last=look(s,stage);
        const V bike=s.bike;
        step(s,stage,Mount,last,on);
        assert(s.seated&&s.busy());
        int frames=1;
        // Holding forward must not drag the bike away while she is still getting on.
        while(s.busy()){step(s,stage,Forward,last,on);frames++;assert(frames<150);if(s.busy())assert((s.bike-bike).length()<.01f);}
        longest=std::fmax(longest,frames/60.f);
        for(int k=0;k<20;k++)step(s,stage,0,last,on,false);
        for(int n=0;n<2;n++)assert((last.fist(n)-onBike(s,{Motorbike.bar.x,(n?1:-1)*Motorbike.bar.y,Motorbike.bar.z},true)).length()<.6f);
        // Stop, then get off. She ends standing beside it, free to walk.
        for(int k=0;k<90;k++)step(s,stage,Climb,last,off,false);
        step(s,stage,0,last,off,false);
        step(s,stage,Mount,last,off);
        assert(!s.seated&&s.busy()&&s.clear(s.feet));
        for(int k=0;k<70;k++)step(s,stage,0,last,off);
        assert(!s.busy());
        State still;still.clock=s.clock;MeeraPose stand;stand.update(still);
        for(int n=0;n<2;n++)assert((last.pose.bone[5+6*n].offset-stand.bone[5+6*n].offset).length()<1.5f);
        tries++;
    }
    printf("  %d ways on and off, longest %.2f s; fastest hip %.0f, wrist %.0f, ankle %.0f cm/s on; %.0f, %.0f, %.0f off\n",
        tries,longest,on.hip,on.wrist,on.ankle,off.hip,off.wrist,off.ankle);
    assert(tries>120&&longest<2.3f);
    // Nothing teleports: a jump of 20 cm in one frame would read 1200 cm/s.
    assert(on.hip<620&&on.wrist<900&&on.ankle<1100);
    assert(off.hip<620&&off.wrist<900&&off.ankle<1100);
    // Ride: pull away, weave at speed, crawl round, brake to a stop, reverse.
    State s=beside(-Pi/2,70,.7f);
    s.bike={-1500,-40650,0};s.bikeYaw=s.yaw=s.look=0;s.feet=s.bike+V{0,-70,0};
    Performer stage;Body last=look(s,stage);Fastest ignored;
    step(s,stage,Mount,last,ignored);
    while(s.busy())step(s,stage,0,last,ignored);
    struct Leg{unsigned keys;float seconds;} route[]={{0,.6f},{Forward,1.5f},{Forward|Right,.35f},{Forward|Left,.7f},{Forward|Right,.35f},
        {Forward|Run,1.2f},{Climb,1.6f},{0,.8f},{Forward|Left,.5f},{Left,.9f},{Climb,.9f},{Back,1.2f},{Back|Right,.6f},{Climb,.6f},{0,.7f}};
    float hands=0,pegs=0,ground=0,lean=0,bars=0,fastest=0,wheelie=0;int down=0,up=0;
    for(const Leg& l:route)for(int k=0;k<int(l.seconds*60);k++){
        step(s,stage,l.keys,last,ignored);
        for(int n=0;n<2;n++){
            const float side=n?1.f:-1.f;
            hands=std::fmax(hands,(last.fist(n)-onBike(s,{Motorbike.bar.x,side*Motorbike.bar.y,Motorbike.bar.z},true)).length());
            if(n||s.prop<.004f)pegs=std::fmax(pegs,(last.sole(n,7.5f)-onBike(s,{Motorbike.peg.x,side*Motorbike.peg.y,Motorbike.peg.z})).length());
        }
        if(s.prop>.995f){
            // Whichever part of the resting boot is lowest touches the road.
            float lowest=9;
            for(float along:{-6.3f,11.5f})lowest=std::fmin(lowest,last.sole(0,along).z);
            lowest=std::fmin(lowest,last.world(5,{19.81f,-17.09f,1.5f}).z);
            down++;ground=std::fmax(ground,std::fabs(lowest));
        }
        if(s.prop<.004f)up++;
        wheelie=std::fmax(wheelie,s.nose);
        lean=std::fmax(lean,std::fabs(s.tilt()));bars=std::fmax(bars,std::fabs(s.bar));fastest=std::fmax(fastest,s.speed());
    }
    printf("  ride to %.0f cm/s, lean %.2f, bars %.2f, nose %.2f rad: fists %.2f cm off the grips, boots %.2f off the pegs, resting boot %.2f off the road\n",
        fastest,lean,bars,wheelie,hands,pegs,ground);
    assert(fastest>1300&&lean>.3f&&bars>.2f&&wheelie>.55f&&down>60&&up>100);
    assert(hands<.6f&&pegs<.6f&&ground<.6f);
    // Parked, the bike leans on its stand; ridden, it comes upright.
    State parked;assert(parked.tilt()<-.1f&&parked.upright()<.01f);
    // The scooter: grips and floor stay in contact at any lean and steering angle.
    float scooter=0;
    for(float roll=-.42f;roll<=.43f;roll+=.07f)for(float bar=-.32f;bar<=.33f;bar+=.08f)for(float speed:{0.f,300.f,1390.f}){
        Ride d;d.roll=roll;d.bar=bar;d.speed=speed;d.prop=speed?0.f:1.f;d.clock=roll*40;
        Body b;b.pose.apply(Rider::riding(Scooter,d));
        const Saddle& m=Scooter;
        for(int n=0;n<2;n++){
            const float side=n?1.f:-1.f;
            const V grip=slope(-roll).apply(m.stem+Frames::spin(V{m.bar.x,side*m.bar.y,m.bar.z}-m.stem,m.rake,bar));
            scooter=std::fmax(scooter,(b.fist(n)-grip).length());
            if(n||speed)scooter=std::fmax(scooter,(b.sole(n,7.5f)-slope(-roll).apply({m.peg.x,side*m.peg.y,m.peg.z})).length());
        }
    }
    printf("  scooter: hands and feet within %.2f cm\n",scooter);
    assert(scooter<.8f);
    puts("PASS getting on and off from every side, grips, pegs, resting foot, scooter");
}
