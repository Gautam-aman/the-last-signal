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
// Who is walking. Build changes posture, sway and arm swing, never step length.
enum Persona : int {Lead=0,Woman=1,Man=2,Elder=3,Officer=4};
struct Gait {
    float phase=0,speed=0,moving=0,amount=0,run=0,clock=0,bank=0,surge=0,land=0,air=0,rise=0,scale=1;
    int persona=Lead;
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
    // Riding, climbing and jumping keep the original poses.
    void classic(const State& s){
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
    // Legs at rest, in the bind frame. The leg reaches 78.37 cm when straight.
    static constexpr float Thigh=38.79f,Shin=39.58f,Reach=78.06f,Rest=84.97f;
    static float frac(float x){x-=float(int(x));return x<0?x+1:x;}
    static float smin(float a,float b,float k){const float h=high(k-absf(a-b),0)/k;return low(a,b)-h*h*k*.25f;}
    static Basis orient(float yaw,float pitch,float roll){return compose(turn(yaw),compose(slope(roll),pitchBy(pitch)));}
    // Where the ankle sits, relative to its flat-footed place, when the sole rolls to
    // pitch a: on the heel while the toes are up, then over the ball and the toe tip
    // as the heel lifts. Measured from the boots: heel 6.3 cm behind the ankle.
    static V roll(float a){
        const V heel{-6.3f,0,-7.12f},ball{11.5f,0,-7.12f},toe{18.5f,0,-5.62f};
        constexpr float tip=.2111f;
        if(a<0)return heel+pitchBy(a).apply(heel*-1.f);
        const V over=ball+pitchBy(low(a,tip)).apply(ball*-1.f);
        if(a<=tip)return over;
        const V top=ball+pitchBy(tip).apply(toe-ball);
        return top+pitchBy(a-tip).apply(over-top);
    }
    // Pitch of the shin when a leg from hip joint j reaches ankle a with the knee forward.
    static float shank(V j,V a){
        V d=a-j;d.y=0;
        const float len=limit(d.length(),absf(Thigh-Shin)+.02f,Thigh+Shin-.012f);
        const V dir=d.unit(),ahead{-dir.z,0,dir.x};
        const float along=(Thigh*Thigh-Shin*Shin+len*len)/(2*len);
        const V knee=j+dir*along+ahead*root(high(0,Thigh*Thigh-along*along));
        const V s=a-knee;
        return atan2f(-s.x,-s.z)-.047f;
    }
    // Walking, running and standing. Phase moves by pi per step of travel, so a foot
    // in stance slides back under the body exactly as far as the body moves forward
    // and stays on its footprint. Heel, ball and toe take turns carrying the roll.
    void walk(const Gait& g){
        const float scale=g.scale>.5f&&g.scale<2.f?g.scale:1.f;
        const float v=limit(g.speed,0,900),run=limit(g.run,0,1),go=limit(g.amount,0,1),move=ease(go);
        const float brisk=limit(v/250,0,1),sprint=limit((v-300)/280,0,1),clock=g.clock;
        const int who=g.persona;
        const bool woman=who==Lead||who==Woman,elder=who==Elder,officer=who==Officer;
        // Stride geometry in bind centimetres. Taller people are scaled up as a whole.
        const float S=2*stepLength(v,run)/scale;
        const float contact=low(S*.94f,fmix((.62f-.00028f*v)*S,(80+.015f*v)/scale,run));
        const float beta=contact/S;
        const float plant=fmix(.3f*contact+6.3f,.27f*contact,run);
        const float strike=-fmix((.2f+.13f*brisk)*(elder?.55f:1.f),.06f,run);
        const float push=fmix(.78f+.22f*brisk,1.18f,run)*(elder?.7f:1.f);
        const float flat=fmix(.17f,.1f,run)*beta,rise=fmix(.6f,.42f,run)*beta;
        const float width=fmix(fmix(10.5f,7.5f,brisk),5.f,run)+(elder?2.f:officer?1.f:woman?-.8f:0.f);
        const float out=elder?.12f:woman?.05f:.075f,co=cosf(out),so=sinf(out);
        const float sway=woman?1.4f:elder?1.15f:officer?.8f:1.f;
        auto footPitch=[&](float t){
            if(t<flat){const float k=1-t/flat;return strike*k*k;}
            if(t<rise)return 0.f;
            const float k=limit((t-rise)/high(beta-rise,.001f),0,1);
            return push*k*root(k);
        };
        // A stance ankle at leg time t, from the hips' ground point, with its pitch.
        auto planted=[&](float t,float side,float& pitch){
            pitch=footPitch(t);
            const V r=roll(pitch);
            return V{plant+r.x*co-t*S,side*(width+r.x*so),7.12f+r.z};
        };
        struct Hips{V at;Basis b;float yaw,tilt,list;};
        // The pelvis turns toward the reaching foot, drops on the swinging side and
        // rides over the stance foot. Walking peaks over that foot; running sinks
        // into each stance. Every planted foot stays within reach of its hip.
        auto hips=[&](float cycle){
            const float tR=frac(cycle-.25f),tL=frac(cycle+.25f);
            const float yaw=-fmix((.05f+.06f*brisk)*(woman?1.2f:1.f),.085f,run)*cosf(2*Pi*tR);
            const float list=fmix(.045f*sway,.018f,run)*sinf(2*Pi*(tR+.05f));
            const float lat=fmix(fmix(3.6f,2.1f,brisk)*(elder?1.3f:1.f),.9f,run)*sinf(2*Pi*(tR-beta*.5f+.25f));
            const float tilt=fmix(.012f,.09f,run)+.012f*(1-run)*cosf(4*Pi*(tR-beta*.5f))+g.surge*.4f;
            float press=0;
            const float both[2]={tR,tL};
            for(float t:both)if(t<beta){const float k=sinf(Pi*t/beta);press=high(press,k*k);}
            const float walkH=Rest-(.2f+.4f*brisk)+(.6f+.9f*brisk)*cosf(4*Pi*(tR-beta*.5f));
            float h=fmix(walkH,Rest-4.2f-5.2f*press,run)-g.land*9;
            const Basis b=orient(yaw,tilt,list-g.bank);
            for(int n=0;n<2;n++){
                const float side=n?1.f:-1.f,t=n?tR:tL;
                float pitch,slack;V a;
                if(t<beta){a=planted(t,side,pitch);slack=30*ease((t-beta*.88f)/(beta*.12f));}
                else{
                    const float s=(t-beta)/(1-beta);
                    if(s<.55f)continue;
                    a=planted(0,side,pitch);slack=30*(1-ease((s-.55f)/.45f));
                }
                const V j=b.apply({0,side*9.85f,0});
                const float dx=j.x-a.x,dy=lat+j.y-a.y;
                h=smin(h,a.z-j.z+root(high(0,Reach*Reach-dx*dx-dy*dy))+slack,2.5f);
            }
            return Hips{{0,lat,h},b,yaw,tilt,list};
        };
        const float cycle=g.phase/(2*Pi);
        const float legT[2]={frac(cycle+.25f),frac(cycle-.25f)};
        const Hips now=hips(cycle);
        // Standing: weight rests on one leg and moves across every few seconds.
        const float wave=sinf(clock*.37f+1.3f)+.35f*sinf(clock*.83f);
        const float weight=wave/root(wave*wave+.09f)*(elder?.55f:officer?.45f:1.f);
        const float stop=1-ease(g.moving/30);
        // Gait targets for both feet, then the standing ones, then a blend.
        V target[2],gaitAt[2],still[2];
        float gaitPitch[2]={},stillPitch[2],anchor[2],swingAt[2]={-1,-1},rel0[2]={},rel1[2]={};
        for(int n=0;n<2;n++){
            const float side=n?1.f:-1.f,t=legT[n];
            if(t<beta){
                gaitAt[n]=planted(t,side,gaitPitch[n]);
                anchor[n]=1-ease((t-beta*.88f)/(beta*.12f));
            }else{
                const float s=(t-beta)/(1-beta);
                swingAt[n]=s;
                float p0,p1;
                const V a0=planted(beta,side,p0),a1=planted(0,side,p1);
                const float c0=cycle-(t-beta),c1=cycle+(1-t);
                const Hips h0=hips(c0),h1=hips(c1);
                const V j0=h0.at+h0.b.apply({0,side*9.85f,0}),j1=h1.at+h1.b.apply({0,side*9.85f,0});
                const V d0=a0-j0,d1=a1-j1;
                const float r0=root(d0.x*d0.x+d0.z*d0.z),r1=root(d1.x*d1.x+d1.z*d1.z);
                const float q0=atan2f(d0.x,-d0.z),q1=atan2f(d1.x,-d1.z);
                // The knee folds early in the swing, most of all when running, then the
                // shin swings through, reaches a touch past the landing and settles.
                const float drive=fmix(.3f,.38f,run);
                const float fold=s<drive?sinf(.5f*Pi*s/drive):1-ease((s-drive)/(1-drive));
                const float shortest=fmix(fmix(68.f,65.f,brisk),fmix(54.f,46.f,sprint),run)+(elder?3.f:0.f);
                const float base=fmix(r0,r1,s),r=base-high(0,base-shortest)*fold;
                const float prog=s*s*s*(10-15*s+6*s*s);
                const float q=fmix(q0,q1,prog)+fmix(.03f,.07f,run)*sinf(Pi*limit((s-.6f)/.4f,0,1));
                const V j=now.at+now.b.apply({0,side*9.85f,0});
                gaitAt[n]=j+V{r*sinf(q),fmix(d0.y,d1.y,ease(s)),-r*cosf(q)};
                rel0[n]=p0-shank(j0,a0);rel1[n]=p1-shank(j1,a1);
                anchor[n]=ease((s-.55f)/.45f);
            }
            const float free=high(0,-side*weight);
            stillPitch[n]=.09f*free;
            const V r=roll(stillPitch[n]);
            still[n]=V{1.31f+3.f*free+r.x,side*(10.8f+.8f*free),7.12f+r.z};
        }
        // Coming to a stop, the trailing or swinging foot settles first, then the other.
        const int first=(legT[0]>legT[1])?0:1;
        float w[2];
        for(int n=0;n<2;n++){
            const float delay=n==first?.4f*stop:0.f;
            w[n]=ease((go-delay)/high(.05f,1-.4f*stop));
            const V d=gaitAt[n]-still[n];
            const float lift=low(4.5f,.3f*root(d.x*d.x+d.y*d.y))*sinf(Pi*w[n])*stop;
            target[n]=mix(still[n],gaitAt[n],w[n])+Up*lift;
            anchor[n]=fmix(1,anchor[n],w[n]);
        }
        // Airborne: the swinging leg drives up, the other trails, both reach down to land.
        const float aloft=g.air>0?ease(g.air/.14f):0.f;
        if(aloft>0){
            const float drop=ease(-g.rise/420);
            for(int n=0;n<2;n++){
                const float side=n?1.f:-1.f;
                const V tuck=n==first?V{15,side*9.5f,fmix(31.f,13.f,drop)}:V{-20,side*8.5f,fmix(26.f,15.f,drop)};
                target[n]=mix(target[n],tuck,aloft);
                anchor[n]*=1-aloft;
            }
        }
        // Pelvis: blend standing and moving, then keep planted feet within reach.
        const float latI=2.9f*weight,listI=.045f*weight;
        const float pYaw=now.yaw*move,pList=fmix(listI,now.list,move)-g.bank;
        const Basis pelvis=orient(pYaw,fmix(.008f,now.tilt,move),pList);
        const float lat=fmix(latI,now.at.y,move);
        float h=fmix(Rest-.05f-.25f*absf(weight),now.at.z,move);
        for(int n=0;n<2;n++){
            const V j=pelvis.apply({0,(n?1.f:-1.f)*9.85f,0});
            const float dx=j.x-target[n].x,dy=lat+j.y-target[n].y;
            h=smin(h,target[n].z-j.z+root(high(0,Reach*Reach-dx*dx-dy*dy))+30*(1-anchor[n]),2.5f);
        }
        const V hip{0,lat,h},origin{0,0,Rest};
        bone[0].pivot(origin,hip,pelvis);
        // The chest turns against the pelvis and leans into speed, turns and effort.
        const float tR=legT[1],breath=sinf(2.35f*clock);
        const float posture=elder?.16f:officer?-.02f:0.f;
        const float chestYaw=fmix(.035f+.045f*brisk,.12f,run)*(elder?.5f:1.f)*cosf(2*Pi*tR);
        const float lean=fmix(.025f+.03f*brisk,.15f,run)+g.surge+.08f*aloft;
        const Basis chest=orient(chestYaw*move+.02f*sinf(clock*.41f)*(1-move),.012f+posture+.006f*breath+lean*move,
            fmix(-.5f*listI,.25f*now.list,move)-1.1f*g.bank);
        bone[1].pivot(origin,hip,chest);
        // The head keeps its own level and looks where it is going.
        const V neck{.1f,0,144.1f};
        const float look=(.073f*sinf(clock*.89f)+.036f*sinf(clock*2.01f))*(1-.7f*move);
        bone[2].pivot(neck,bone[1].point(neck),orient(look,.015f*breath+.05f*run*move+(elder?.12f:0.f),-.5f*g.bank));
        focus=bone[2].point({3,0,153});
        // The braid and the bag trail the body's sway and bounce.
        const float trail=sinf(2*Pi*(tR-beta*.5f+.13f));
        const V tie{-9,0,145};
        bone[15].pivot(tie,bone[2].point(tie),compose(chest,slope(.025f*sinf(clock*1.6f)*(1-move)-move*fmix(.11f,.06f,run)*trail)));
        const float bounce=move*fmix(.8f,2.2f,run)*cosf(4*Pi*(tR-beta*.5f-.1f));
        bone[16].pivot(origin,hip+V{-.85f*move,-.5f*move*trail,bounce},turn(pYaw*.6f));
        for(int n=0;n<2;n++){
            const float side=n?1.f:-1.f,t=legT[n];
            Joint* leg=&bone[3+n*6];Joint* arm=leg+3;
            const V thigh{0,side*9.85f,Rest},knee{3.17f,side*13.97f,46.53f},ankle{1.31f,side*17.09f,7.12f};
            const V boot=solve(leg,thigh,knee,ankle,bone[0].point(thigh),target[n],{1,side*.09f,0});
            float pitch=gaitPitch[n];
            if(swingAt[n]>=0||aloft>0){
                // In the air the foot follows the shin: pointed off the toe, lifted to
                // clear the ground, then set for the heel.
                const float s=limit(swingAt[n],0,1);
                const V shin=boot-leg[1].point(knee);
                const float follow=atan2f(-shin.x,-shin.z)-.047f;
                const float swing=swingAt[n]>=0?follow+fmix(rel0[n],rel1[n],ease(s))-fmix(.12f,.05f,run)*sinf(Pi*s):pitch;
                pitch=fmix(swing,follow+.25f,aloft);
            }
            leg[2].pivot(ankle,boot,compose(turn(side*out),pitchBy(fmix(stillPitch[n],pitch,w[n]))));
            // Arms swing against the legs from the shoulder; running bends the elbows
            // and brings the hands in toward the middle.
            const V upper{.35f,side*16.04f,131.77f},elbow{.75f,side*32.42f,113.88f},wrist{14.79f,side*43.83f,101.38f};
            const float fwd=cosf(2*Pi*(t-fmix(.55f,.52f,run)));
            const float amp=fmix(.17f+.3f*brisk,.5f+.12f*sprint,run)*(elder?.45f:woman?.85f:officer?1.1f:1.f);
            const float a=fmix(-.02f+.012f*breath+(elder?.06f:0.f),fmix(-.03f,-.16f,run)+amp*fwd,move);
            const float e=fmix(elder?.32f:officer?.26f:.17f,fmix(.24f+.3f*brisk+.22f*high(0,fwd),1.42f+.22f*fwd,run),move);
            float ab=fmix(.13f,.06f,run*move),in=.25f*run*move*high(0,fwd)*(1-aloft);
            ab=fmix(ab,.78f,aloft);
            const float aa=fmix(a,.28f,aloft),ee=fmix(e,.65f,aloft);
            const V u{sinf(aa)*cosf(ab),side*sinf(ab),-cosf(aa)*cosf(ab)};
            const float fa=aa+ee,fb=ab-in;
            const V fore{sinf(fa)*cosf(fb),side*sinf(fb),-cosf(fa)*cosf(fb)};
            const V shoulder=bone[1].point(upper);
            const V palm=solve(arm,upper,elbow,wrist,shoulder,shoulder+chest.apply(u*24.26f+fore*21.99f),chest.apply({-1,side*.27f,-.35f}));
            arm[2].pivot(wrist,palm,align({7,side*4.2f,-6.7f},chest.apply(fore+V{.12f,side*.03f,-.4f}*(1-.6f*run))));
        }
    }
    void update(const State& s,float scale=1,int persona=Lead){
        if(s.seated||s.climb>0){classic(s);return;}
        visible=!(s.portrait()>=0||s.mission.shopScene()||s.mission.cutaway()>=0||
            (s.mission.inside()&&s.mission.screen==Screen::Scene));
        Gait g;
        g.phase=s.phase;g.speed=s.tempo;g.moving=s.speed();g.amount=s.stride;g.run=s.sprint;g.clock=s.clock;
        g.bank=s.bend;g.surge=s.surge;g.land=s.land;g.scale=scale;g.persona=persona;
        g.air=s.air?high(s.flight,1.f/120):0.f;g.rise=s.velocity.z;
        walk(g);
    }
};
}
