// Walking stays on its footprints. Checks how far planted soles slide, that feet
// never sink into the street, that a stop settles into a stand, and that every
// mix of gait inputs gives a finite pose.
#include "MeeraPose.h"
#include <cassert>
#include <cmath>
#include <cstdio>
#include <initializer_list>
using namespace Relay;
// Share of the distance travelled that sole points slide while touching the ground.
static float slide(float speed,float scale,int persona,float& lowest){
    State s;
    double moved=0,slid=0;
    lowest=1e9f;
    V prev[2][3];bool had[2][3]={};
    for(int k=0;k<960;k++){
        const float dt=State::Step;
        s.velocity={speed,0,0};
        const V old=s.feet;
        s.feet.x+=speed*dt;s.clock+=dt;
        s.gait(speed,0,0,dt);
        s.phase=advance(s.phase,(s.feet-old).length(),s.tempo,s.sprint);
        MeeraPose pose;pose.update(s,scale,persona);
        if(k<240)continue;
        for(int n=0;n<2;n++){
            const float side=n?1.f:-1.f;
            const V sole[3]={{-4.99f,side*17.09f,0},{12.81f,side*17.09f,0},{19.81f,side*17.09f,1.5f}};
            for(int q=0;q<3;q++){
                const V w=s.feet+pose.bone[5+6*n].point(sole[q])*scale;
                lowest=std::fmin(lowest,w.z);
                if(w.z<.3f){
                    if(had[n][q]){slid+=std::hypot(w.x-prev[n][q].x,w.y-prev[n][q].y);moved+=speed*dt;}
                    had[n][q]=true;prev[n][q]=w;
                }else had[n][q]=false;
            }
        }
    }
    return moved>0?float(slid/moved):1.f;
}
static bool finite(const MeeraPose& p){
    for(const auto& b:p.bone){
        const float v[]={b.offset.x,b.offset.y,b.offset.z,b.axes.x.x,b.axes.x.y,b.axes.x.z,
                         b.axes.y.x,b.axes.y.y,b.axes.y.z,b.axes.z.x,b.axes.z.y,b.axes.z.z};
        for(float f:v)if(!std::isfinite(f))return false;
    }
    return true;
}
int main(){
    // From a stroll to Meera's sprint, for every build and persona.
    struct Pace{float v,scale;int who;} paces[]={{104,1,Woman},{128,1.07f,Man},{180,.95f,Man},{246,1,Lead},
        {257,1.02f,Woman},{112,1,Elder},{377,1,Officer},{415,.97f,Woman},{578,1,Lead}};
    for(const Pace& c:paces){
        float lowest;
        const float share=slide(c.v,c.scale,c.who,lowest);
        printf("  %3.0f cm/s: planted soles slide %.1f%% of the distance\n",c.v,share*100);
        assert(share<.04f);
        assert(lowest>-.5f);
    }
    // Steps lengthen with speed; running strides are never shorter than walking steps.
    for(float v=0;v<900;v+=10){
        assert(stepLength(v,0)>0&&stepLength(v+10,0)>=stepLength(v,0));
        assert(stepLength(v,1)>=stepLength(v,0)-1);
    }
    // A second after stopping mid-stride, both feet stand where a standing pose puts them.
    {
        State s;
        for(int k=0;k<240;k++){
            s.velocity={246,0,0};s.feet.x+=246*State::Step;
            s.gait(246,0,0,State::Step);s.phase=advance(s.phase,246*State::Step,s.tempo,s.sprint);
        }
        for(int k=0;k<120;k++){s.velocity={};s.gait(0,0,0,State::Step);}
        assert(s.stride<.01f);
        MeeraPose settled;settled.update(s);
        State still;still.clock=s.clock;
        MeeraPose stand;stand.update(still);
        for(int n=0;n<2;n++)assert((settled.bone[5+6*n].offset-stand.bone[5+6*n].offset).length()<1.5f);
    }
    // Every combination of inputs, on the ground and in the air, gives a finite pose.
    for(int who=Lead;who<=Officer;who++)
    for(float ph=-3.1f;ph<3.2f;ph+=.37f)
    for(float v:{0.f,60.f,246.f,415.f,578.f,900.f})
    for(float go:{0.f,.4f,1.f}){
        State s;
        s.phase=ph;s.velocity={v,0,0};s.tempo=v;s.stride=go;s.sprint=runBlend(v);
        s.clock=ph*3;s.bend=.2f*std::sin(ph);s.land=go*.6f;
        MeeraPose ground;ground.update(s,.94f+who*.03f,who);
        assert(finite(ground));
        s.air=true;s.flight=go*.3f;s.velocity.z=400-v;
        MeeraPose aloft;aloft.update(s,1,who);
        assert(finite(aloft));
    }
    puts("PASS planted feet at nine paces, settling to a stand, step lengths, finite poses");
}
