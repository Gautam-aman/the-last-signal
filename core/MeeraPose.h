#pragma once
#include "SignalShapes.h"
namespace Relay {
constexpr int SkinJoints=17;
struct Joint {
    Basis axes{};
    V offset{};
    V point(V p) const {return axes.apply(p)+offset;}
    void pivot(V bind,V target,Basis rot){axes=rot;offset=target-rot.apply(bind);}
};
struct MeeraPose {
    Joint bone[SkinJoints];
    bool visible=true;
    V focus{};
    static Basis compose(Basis a,Basis b){return {a.apply(b.x),a.apply(b.y),a.apply(b.z)};}
    static Basis pitchBy(float a){return {{cosf(a),0,-sinf(a)},{0,1,0},{sinf(a),0,cosf(a)}};}
    // Map one limb frame to another without changing the segment length.
    static Basis align(V from,V to){
        V n=from.unit(),end=to.unit(),k=n.cross(end);
        float c=n.dot(end);
        if(c<-.999f){
            V q=n.cross(absf(n.z)<.9f?Up:V{1,0,0}).unit();
            auto flip=[&](V p){return q*(2*q.dot(p))-p;};
            return {flip({1,0,0}),flip({0,1,0}),flip(Up)};
        }
        auto rot=[&](V p){return p+k.cross(p)+k.cross(k.cross(p))*(1/(1+c));};
        return {rot({1,0,0}),rot({0,1,0}),rot(Up)};
    }
    static V solve(Joint* pair,V a,V b,V c,V start,V end,V pole){
        const float x=(b-a).length(),y=(c-b).length();
        const V dir=(end-start).unit();
        const float len=limit((end-start).length(),absf(x-y)+.02f,x+y-.012f);
        const float along=(x*x-y*y+len*len)/(2*len);
        const V mid=start+dir*along+(pole-dir*dir.dot(pole)).unit()*root(high(0,x*x-along*along));
        end=start+dir*len;
        pair[0].pivot(a,start,align(b-a,mid-start));
        pair[1].pivot(b,mid,align(c-b,end-mid));
        return end;
    }
    void aim(int weapon,float yaw,float tilt){
        const Basis alignment=compose(turn(yaw),pitchBy(-tilt));
        const V grip={0,0,135};
        for(int i=0;i<2;i++){
            const float side=i?1.f:-1.f;
            const V upper{.35f,side*16.04f,131.77f},elbow{.75f,side*32.42f,113.88f},wrist{14.79f,side*43.83f,101.38f};
            V hold=i?V{weapon==1?39.f:27.f,11,0}:V{weapon==1?37.f:43.f,weapon==1?2.f:7.f,-3};
            Joint* arm=&bone[6+i*6];
            const V palm=solve(arm,upper,elbow,wrist,bone[1].point(upper),grip+alignment.apply(hold),{-.4f,side*.58f,-1});
            arm[2].pivot(wrist,palm,align({7,side*4.2f,-6.7f},alignment.apply({1,side*-.14f,-.22f})));
        }
        V pivot{.1f,0,144.1f};
        bone[2].pivot(pivot,bone[1].point(pivot),compose(turn(yaw*.75f),pitchBy(.09f-tilt*.62f)));
    }
    void react(int kind){
        // Protect the head, raise a phone to the ear or hold it out to film.
        if(kind!=2&&kind!=3&&kind!=4&&kind!=6)return;
        for(int i=0;i<2;i++){
            if(!i&&kind!=2&&kind!=4)continue;
            float sign=i?1:-1;
            V a{.35f,sign*16.04f,131.77f},b{.75f,sign*32.42f,113.88f},c{14.79f,sign*43.83f,101.38f};
            V dest=kind==3?V{8,13,148}:kind==4?V{35,sign*6,139}:V{11,sign*10,160};
            Joint* arm=bone+6+6*i;
            V palm=solve(arm,a,b,c,bone[1].point(a),dest,{.45f,sign*.39f,-1});
            arm[2].pivot(c,palm,align({7,sign*4.2f,-6.7f},{.4f,0,1}));
        }
    }
    void punch(float t,int side){
        float extend=ease(t/.16f)*(1-ease((t-.18f)/.24f));
        float guard=ease(t/.08f)*(1-ease((t-.31f)/.15f));
        const V origin{0,0,84.97f};
        V hip=bone[0].point(origin);
        bone[1].pivot(origin,hip,compose(turn(-side*.49f*extend),pitchBy(.26f*extend)));
        V neck{.1f,0,144.1f};bone[2].pivot(neck,bone[1].point(neck),pitchBy(.06f));
        for(int i=0;i<2;i++){
            float sign=i?1:-1;
            const V a{.35f,sign*16.04f,131.77f},b{.75f,sign*32.42f,113.88f},c{14.79f,sign*43.83f,101.38f};
            Joint* arm=&bone[6+6*i];V shoulder=bone[1].point(a);
            V pose=shoulder+V{20,sign*-.8f,6};
            if(sign==side)pose=mix(pose,shoulder+V{47,sign*-7,4},extend);
            V palm=solve(arm,a,b,c,shoulder,mix(arm[2].point(c),pose,guard),{-.15f,sign*.52f,-1});
            arm[2].pivot(c,palm,align({7,sign*4.2f,-6.7f},V{guard,0,guard-1})); 
        }
    }
    void kneel(){
        for(auto& joint:bone)joint.offset.z-=33;
        for(int i=0;i<2;i++){
            float s=i?1:-1;Joint* leg=bone+3+6*i;
            V a{0,s*9.85f,84.97f},b{3.17f,s*13.97f,46.53f},c{1.31f,s*17.09f,7.12f};
            V foot=solve(leg,a,b,c,bone[0].point(a),{s*19,s*16,8},{1,s*.23f,0});
            leg[2].pivot(c,foot,{});
        }
    }
    void collapse(float t,int zone){
        float bend=sinf(t*Pi);
        for(int i=0;i<2;i++){
            float s=i?1:-1;Joint* leg=bone+3+6*i;
            V a{0,s*9.85f,84.97f},b{3.17f,s*13.97f,46.53f},c{1.31f,s*17.09f,7.12f};
            V foot=solve(leg,a,b,c,bone[0].point(a),{13*bend,s*(18+t*10),9+(zone==1?35:18)*bend},{1,s*.5f,0});
            leg[2].pivot(c,foot,pitchBy(.5f*t));
            V u{.35f,s*16.04f,131.77f},e{.75f,s*32.42f,113.88f},w{14.79f,s*43.83f,101.38f};
            V hand=solve(leg+3,u,e,w,bone[1].point(u),{12+bend*24,s*(34+29*t),95+(zone==3?49:25)*bend},{.1f,s,-1});
            leg[5].pivot(w,hand,pitchBy(.4f*t));
        }
    }
    void seatedDriver(float steer){
        const V hip{6,0,52},origin{0,0,84.97f};
        bone[0].pivot(origin,hip,{});bone[1].pivot(origin,hip,pitchBy(-.09f));
        V neck{.1f,0,144.1f};bone[2].pivot(neck,bone[1].point(neck),turn(steer*.24f));
        V tie{-9,0,145};bone[15].pivot(tie,bone[2].point(tie),pitchBy(-.09f));
        bone[16]=bone[0];
        for(int i=0;i<2;i++){
            float side=i?1:-1;
            Joint* leg=bone+3+6*i;
            V a{0,side*9.85f,84.97f},b{3.17f,side*13.97f,46.53f},c{1.31f,side*17.09f,7.12f};
            V shoe=solve(leg,a,b,c,bone[0].point(a),{67,side*11,23},{.5f,.1f*side,1});
            leg[2].pivot(c,shoe,pitchBy(-.38f));
            V shoulder{.35f,side*16.04f,131.77f},elbow{.75f,side*32.42f,113.88f},wrist{14.79f,side*43.83f,101.38f};
            V hand=solve(leg+3,shoulder,elbow,wrist,bone[1].point(shoulder),{41,side*15,91-side*steer*15},{-1,side*.4f,-1});
            leg[5].pivot(wrist,hand,align({7,side*4.2f,-6.7f},{1,0,.25f}));
        }
    }
    void update(const State& s){
        visible=!(s.portrait()>=0||s.mission.shopScene()||s.mission.cutaway()>=0||
            (s.mission.inside()&&s.mission.screen==Screen::Scene));
        const bool ride=s.seated;
        const float stride=ride?0:limit(s.speed()/155,0,1);
        const float run=ride?0:limit((s.speed()-250)/322,0,1);
        const float pull=sinf(s.climb*Pi),wave=sinf(s.phase),step=wave*stride;
        const float breath=sinf(2.35f*s.clock);
        const V origin{0,0,84.97f};
        const float dip=stride*(1.75f+run*2.12f)*(1+wave*wave);
        const float settle=(1-stride)*(1-pull)*sinf(1.18f*s.clock);
        const V hip=ride?V{-29,0,94}:origin+V{0,1.45f*settle+2.25f*stride*cosf(s.phase),-dip-14*pull};
        bone[0].pivot(origin,hip,turn(-.09f*step+.019f*settle));
        const Basis body=compose(turn(.135f*step-.024f*settle),pitchBy(ride?.47f:.024f+.132f*run+.39f*pull+.007f*breath));
        bone[1].pivot(origin,hip,body);
        const V swivel{.1f,0,144.1f};
        const Basis face=compose(turn(.073f*sinf(s.clock*.89f)-.025f*step+.036f*sinf(s.clock*2.01f)),pitchBy(ride?.09f:.015f*breath+.035f*run));
        bone[2].pivot(swivel,bone[1].point(swivel),face);
        focus=bone[2].point({3,0,153});
        const V tie{-9,0,145};
        const Basis sway=compose(body,slope(.025f*sinf(s.clock*1.6f)+.153f*stride*sinf(s.phase-.69f)+.025f*run*sinf(s.phase*2)+s.lean*.18f));
        bone[15].pivot(tie,bone[2].point(tie),sway);
        bone[16].pivot(origin,hip+V{-.85f*stride,step*1.6f,stride*cosf(2*s.phase)},turn(-step*.08f));
        for(int n=0;n<2;n++){
            const float side=n?1.f:-1.f;
            Joint* leg=&bone[3+n*6]; Joint* arm=leg+3;
            const V thigh{0,side*9.85f,84.97f},knee{3.17f,side*13.97f,46.53f},ankle{1.31f,side*17.09f,7.12f};
            const float sweep=side*step, swing=high(0,side*cosf(s.phase))*stride;
            V shoe{1.31f+(sweep+.12f*sweep*sweep*sweep)*(26+9*run),side*(10.8f-3*stride),7.12f+swing*(9+24*run)};
            if(ride)shoe={-1,side*20,36};
            else if(s.air)shoe={side*14,side*12,22-side*7};
            else if(s.climb>0)shoe=shoe+V{side*9*pull,0,(21+side*12)*pull};
            const V boot=solve(leg,thigh,knee,ankle,bone[0].point(thigh),shoe,{1,side*(ride?.36f:.09f),0});
            leg[2].pivot(ankle,boot,compose(turn(.04f*side),pitchBy((.25f+.39f*run)*swing+.25f*pull-.16f*high(0,sweep))));
            const V upper{.35f,side*16.04f,131.77f},elbow{.75f,side*32.42f,113.88f},wrist{14.79f,side*43.83f,101.38f};
            const V shoulder=bone[1].point(upper);
            V hand=shoulder+V{4.5f-sweep*(22+run*6)+run*10+side*settle,side*(6+2*run),-45+run*19+absf(sweep)*6+.25f*breath};
            if(ride)hand={24,side*27,112};
            else if(s.climb>0){
                const V reach{(s.lip-s.feet).dot(heading(s.yaw)),side*18,s.lip.z-s.feet.z+7};
                hand=mix(hand,reach,ease(s.climb/.16f)*(1-ease((s.climb-.33f)/.28f)));
            }else if(s.air)hand=shoulder+V{13,side*31,-20};
            const V palm=solve(arm,upper,elbow,wrist,shoulder,hand,{-1,side*.27f,-.35f});
            V fingers=ride?V{1,0,-.49f}:V{.12f-run*sweep*.2f,side*.035f,-1};
            if(pull>.4f)fingers={.94f,0,-.2f};
            arm[2].pivot(wrist,palm,align({7,side*4.2f,-6.7f},fingers));
        }
    }
};
}
