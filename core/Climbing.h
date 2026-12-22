#pragma once
#include "Rig.h"
namespace Relay {
// Climbing onto a chest-high ledge. The hands take the edge and stay there while a boot
// pushes off the wall, the arms press the body up, the leading leg swings out and over
// beside the hand, and the legs do the rest.
struct Climber : Frames {
    static Rig climbing(const State& s){
        Rig r;
        const float t=limit(s.climb,0,1),lead=s.lead?1.f:-1.f;
        const int first=s.lead?1:0,last=1-first;
        // Work from the edge: X across it onto the ledge, Z up from where she started.
        const V f=heading(s.yaw);
        const float edge=(s.lip-s.feet).dot(f),risen=s.feet.z-s.start.z;
        const float H=s.finish.z-s.start.z,from=(s.start-s.lip).dot(f),near=high(from,-45);
        auto at=[&](V p){return V{p.x+edge,p.y,p.z-risen};};
        // A low ledge needs a deeper bend. The hips never rise further than arms with
        // their palms on the edge allow.
        const float bow=limit((104-H)/38,0,1),l1=.36f+.5f*bow,l2=.22f+.74f*bow,l3=.5f+.48f*bow,l4=.78f+.24f*bow,l5=.87f+.17f*bow;
        auto under=[&](float x,float z,float pitch){
            const float ahead=5-x-46.8f*sinf(pitch);
            return low(z,H+3+root(high(16,44.6f*44.6f-ahead*ahead-26))-46.8f*cosf(pitch));
        };
        const Key hip[]={{0,{from,0,85}},{.11f,{near,0,77}},{.23f,{-38,0,under(-38,92,l2)}},{.36f,{-28,-lead,under(-28,high(H-10,86),l3)}},
            {.5f,{-21,lead*-3,under(-21,high(H+9,92),l4)}},{.6f,{-14,lead*-4,under(-14,high(H+15,98),l5)}},{.71f,{1,-lead,H+31}},
            {.85f,{31,lead*2,H+63}},{1,{55,0,H+85}}};
        const Key torso[]={{0,{.03f,0,0}},{.11f,{l1,0,0}},{.23f,{l2,.02f,0}},{.36f,{l3,.06f,.03f}},{.5f,{l4,.15f,.08f}},
            {.6f,{l5,.2f,.12f}},{.71f,{.78f,.1f,.08f}},{.85f,{.38f,.02f,0}},{1,{.04f,0,0}}};
        const Key seat[]={{0,{.01f,0,0}},{.23f,{.1f,0,0}},{.5f,{.36f,.1f,.1f}},{.6f,{.42f,.24f,.25f}},{.71f,{.4f,.12f,.2f}},{.85f,{.18f,.04f,.06f}},{1,{.01f,0,0}}};
        const Key gaze[]={{0,{0,0,0}},{.12f,{.1f,0,0}},{.36f,{.2f,0,0}},{.55f,{.44f,0,0}},{.75f,{.3f,0,0}},{1,{.02f,0,0}}};
        const V c=track(torso,t),p=track(seat,t);
        r.chest=orient(-lead*c.z,c.x,lead*c.y);
        // While the palms carry her, the shoulders stay within an arm's length of them.
        V body=track(hip,t);
        for(int n=0;n<2;n++){
            const float side=n?1.f:-1.f,bound=ease((t-.13f)/.06f)*(1-ease((t-(n==first?.53f:.57f))/.06f));
            const V reach=r.chest.apply(V{.35f,side*16.04f,131.77f}-V{0,0,Rest}),gap=body+reach-V{5,side*21,H+3};
            const float most=root(high(9,45.6f*45.6f-gap.x*gap.x-gap.y*gap.y));
            body.z=fmix(body.z,smin(body.z,body.z-gap.z+most,1),bound);
        }
        r.hip=at(body);
        r.pelvis=orient(-lead*p.z,p.x,lead*p.y);
        r.face=orient(0,track(gaze,t).x,lead*.4f*c.y);
        r.braid=orient(0,.94f*c.x,lead*.5f*c.y);r.bag=r.hip;r.bagTurn=r.pelvis;
        // The leading boot: up against the wall, a push, out round the hand and onto the top.
        const float grip=.4f*H;
        auto wall=[&](float a){return V{-.5f,lead*11,grip+9}-pitchBy(a).apply({17.5f,0,-6.4f});};
        const float brace=fmix(-.85f,-.4f,ease((t-.22f)/.24f));
        if(t<.22f){
            const Key up[]={{0,{from+1.3f,lead*9,7.12f}},{.07f,{from+1.3f,lead*9,7.12f}},{.15f,{high(from,-34)+1,lead*10,.24f*H}},{.22f,wall(-.85f)}};
            r.ankle[first]=at(track(up,t));r.pitch[first]=-.85f*ease((t-.06f)/.14f);
        }else if(t<.46f){
            r.ankle[first]=at(wall(brace));r.pitch[first]=brace;
        }else{
            const Key over[]={{.46f,wall(-.4f)},{.53f,{-33,lead*31,H-15}},{.59f,{-13,lead*44,H+13}},{.65f,{15,lead*30,H+17}},{.71f,{31,lead*13,H+7.12f}},{1,{31,lead*13,H+7.12f}}};
            const Key toe[]={{.46f,{-.4f,0,0}},{.53f,{.25f,.8f,0}},{.6f,{.1f,.7f,0}},{.71f,{0,0,0}},{.84f,{0,0,0}},{1,{.48f,0,0}}};
            const V a=track(toe,t);
            r.ankle[first]=at(track(over,t)+(t>.84f?roll(a.x):V{}));
            r.pitch[first]=a.x;r.follow[first]=a.y;
        }
        const Key open[]={{0,{1,lead*.09f,0}},{.2f,{.55f,lead*.85f,.1f}},{.46f,{.5f,lead*.9f,.1f}},{.58f,{.6f,lead*.75f,.5f}},{.71f,{1,lead*.35f,.2f}},{1,{1,lead*.09f,0}}};
        r.knee[first]=track(open,t);r.foot[first]=turn(lead*.08f);
        // The other leg drives off the ground, trails, then steps through to stand.
        const float set=high(from+1.3f,-44);
        const Key trail[]={{0,{from+1.3f,lead*-9,7.12f}},{.12f,{set,lead*-9,7.12f}},{.21f,{set,lead*-9,7.12f}},{.33f,{-36,lead*-10,34}},{.48f,{-26,lead*-11,.5f*H}},
            {.62f,{-25,lead*-11,H-38}},{.75f,{-28,lead*-12,H+1}},{.81f,{-12,lead*-12,H+22}},{.87f,{14,lead*-12,H+25}},{.94f,{44,lead*-11,H+14}},{1,{57,lead*-10,H+7.12f}}};
        const Key kick[]={{0,{0,0,0}},{.15f,{0,0,0}},{.21f,{.6f,0,0}},{.32f,{.35f,1,0}},{.7f,{.3f,1,0}},{.82f,{-.05f,.7f,0}},{1,{0,0,0}}};
        const V k=track(kick,t);
        V foot=track(trail,t);
        if(t<.21f)foot=foot+roll(k.x);
        else if(t<.33f)foot=foot+roll(.6f)*(1-ease((t-.21f)/.12f));
        if(t<.12f)foot.z+=low(8,.3f*(set-from-1.3f))*sinf(Pi*t/.12f);
        r.ankle[last]=at(foot);r.pitch[last]=k.x;r.follow[last]=k.y;
        r.knee[last]={1,lead*-.2f,0};r.foot[last]=turn(lead*-.06f);
        // Both palms stay on the edge until the leg comes through, then let go in turn.
        const Key elbows[]={{0,{-1,.27f,-.35f}},{.3f,{-.7f,.8f,.3f}},{.5f,{-.75f,.7f,-.1f}},{.7f,{-1,.35f,-.35f}}};
        const V bend=track(elbows,t);
        for(int n=0;n<2;n++){
            const float side=n?1.f:-1.f,release=n==first?.545f:.585f;
            const V shoulder=r.hip+r.chest.apply(V{.35f,side*16.04f,131.77f}-V{0,0,Rest});
            const V loose=shoulder+(t<.3f?V{17,side*7,-30}:mix(V{14,side*13,-36},V{5,side*6,-44},ease((t-.7f)/.3f)));
            const float hold=t<.3f?ease((t-.03f)/.13f):1-ease((t-release)/.13f);
            r.wrist[n]=mix(loose,at({5,side*21,H+3}),hold);
            const Basis idle=align({7,side*4.2f,-6.7f},{.35f,side*.03f,-1});
            r.hand[n]=between(idle,grasp(side,{1,side*-.1f,0},{0,0,-1}),hold);
            r.elbow[n]={bend.x,side*bend.y,bend.z};
        }
        r.grip=.12f;
        return r;
    }
};
}
