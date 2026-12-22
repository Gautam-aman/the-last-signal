// Climbing holds the edge. For low to high ledges and near to far starts: the palms do
// not slip while they carry weight, no boot passes through the wall, nothing jumps, and
// she ends standing on top.
#include "MeeraPose.h"
#include <cassert>
#include <cmath>
#include <cstdio>
#include <initializer_list>
using namespace Relay;
int main(){
    float slip=0,sunk=0,through=0,hip=0,wrist=0,ankle=0,longest=0;int climbs=0;
    for(float height:{66.f,82.f,108.f,114.f,135.f,158.f})for(float gap:{30.f,38.f,47.f})for(int lead=0;lead<2;lead++)for(float pace:{0.f,246.f,578.f}){
        State s;
        s.bike={9000,-40700,0};s.feet={0,0,40};s.yaw=.9f;s.clock=climbs*.37f;
        const V f=heading(s.yaw),side=Up.cross(f);
        s.phase=lead?.4f:2.6f;s.tempo=pace;s.stride=pace?1.f:0.f;s.sprint=runBlend(pace);s.velocity=f*pace;
        Performer stage;stage.perform(s);
        s.start=s.feet;s.lip=s.feet+f*gap+Up*height;s.finish=s.lip+f*55;s.velocity={};s.climb=.001f;s.lead=lead;
        const V edge=s.lip;const float ground=s.start.z;
        // Distances from the wall (positive on the ledge) and above its top.
        auto past=[&](V p){return (p-edge).dot(f);};
        V palm[2],last[5];bool held[2]={},had=false;float time=0;
        constexpr float dt=1/60.f;
        for(int k=0;k<120;k++){
            const float t=s.climb;
            MeeraPose p;p.apply(stage.perform(s));
            const Basis b=turn(s.yaw);
            auto at=[&](int bone,V v){return s.feet+b.apply(p.bone[bone].point(v));};
            V now[5]={at(0,{0,0,84.97f})};
            for(int n=0;n<2;n++){
                const float w=n?1.f:-1.f;
                now[1+n]=at(8+6*n,{14.79f,w*43.83f,101.38f});now[3+n]=at(5+6*n,{1.31f,w*17.09f,7.12f});
                // Palms carry weight from the grab until the leg comes through.
                if(t>.2f&&t<.54f){
                    if(held[n])slip=std::fmax(slip,(now[1+n]-palm[n]).length());else palm[n]=now[1+n];
                    held[n]=true;
                    assert(std::fabs(now[1+n].z-edge.z-3)<1&&past(now[1+n])>0);
                }
                for(V sole:{V{-4.99f,w*17.09f,0},V{12.81f,w*17.09f,0},V{19.81f,w*17.09f,1.5f}}){
                    const V q=at(5+6*n,sole);
                    sunk=std::fmax(sunk,ground-q.z);
                    // Inside the ledge means past its face and below its top. The boot may
                    // pass beside it: hands are 21 cm out, so a leg wider than that clears.
                    if(past(q)>0&&q.z<edge.z)through=std::fmax(through,std::fmin(past(q),edge.z-q.z));
                }
            }
            if(had){
                hip=std::fmax(hip,(now[0]-last[0]).length()/dt);
                for(int i=1;i<5;i++)(i<3?wrist:ankle)=std::fmax(i<3?wrist:ankle,(now[i]-last[i]).length()/dt);
            }
            for(int i=0;i<5;i++)last[i]=now[i];
            had=true;
            if(s.climb>0){
                time+=dt;
                // The climb needs no town around it, so tick it alone.
                for(int q=0;q<2&&s.climb>0;q++)s.tick(0,0);
                if(!s.climb){longest=std::fmax(longest,time);assert((s.feet-s.finish).length()<.01f);}
            }else s.clock+=dt;
        }
        assert(!s.climb);
        State still;still.clock=s.clock;MeeraPose stand,done;stand.update(still);done.apply(stage.perform(s));
        for(int n=0;n<2;n++)assert((done.bone[5+6*n].offset-stand.bone[5+6*n].offset).length()<1.5f);
        climbs++;
    }
    printf("  %d climbs, longest %.2f s: palms slip %.2f cm, soles %.1f cm into the ground, %.1f cm into the wall\n  fastest hip %.0f, wrist %.0f, ankle %.0f cm/s\n",
        climbs,longest,slip,sunk,through,hip,wrist,ankle);
    assert(slip<.3f&&sunk<1.5f&&through<3.5f);
    assert(longest<1.4f&&hip<620&&wrist<1000&&ankle<1200);
    // In town: from a stride and a half away she steps up to the crate, then climbs it.
    State s;s.feet={3536,-32540-76-96,0};s.yaw=s.look=Pi*.5f;
    assert(s.clear(s.feet));
    s.frame(1/60.f,Climb);
    assert(s.eager>0&&!s.climb&&!s.air);
    float walked=0,up=0;
    for(int k=0;k<200&&(s.eager>0||s.climb>0);k++){(s.climb>0?up:walked)+=1/60.f;s.frame(1/60.f,0);}
    printf("  crate: %.2f s stepping up to it, %.2f s climbing, ends %.0f cm up\n",walked,up,s.feet.z);
    assert(s.feet.z==114&&walked<.5f&&up<1.2f);
    puts("PASS firm hands, clear boots and a clean finish on every ledge");
}
