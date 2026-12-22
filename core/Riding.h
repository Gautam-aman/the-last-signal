#pragma once
#include "Rig.h"
namespace Relay {
// Where a rider meets a two-wheeler, in its own frame: X forward, the road at Z=0.
// These match src/Metalwork.js (motorbike) and src/Utility.js (scooter).
struct Saddle {
    V seat;      // middle of the hip joints
    V bar;       // the right grip with the wheel straight
    V peg;       // under the ball of the right foot
    V stem,rake; // a point on the steering axis, and its upward direction
    V road;      // ball of the left foot on the ground at rest
    float fold;  // forward lean of the back at rest
    float sweep; // how far the grips angle back
    float knees; // how far the tank or floor spreads the knees
};
constexpr Saddle Motorbike{{-24,0,89},{30.5f,30.5f,109},{1,19,33.4f},{51,0,67.5f},{-.38f,0,.925f},{-8,-30,0},.3f,.22f,.42f};
constexpr Saddle Scooter{{-1,0,89},{45,27,113},{45,12,34.5f},{62,0,66},{-.3f,0,.954f},{14,-33,0},.24f,.1f,.14f};
// How the machine is moving. Roll and bar are radians, positive toward +Y. Nose lifts
// the front about the back tyre, slip is how far the tail has stepped out, and air,
// arms and land run from 0 to 1.
struct Ride {float speed=0,roll=0,bar=0,prop=0,surge=0,twist=0,clock=0,nose=0,slip=0,air=0,arms=0,land=0;};
struct Rider : Frames {
    // Hands closed round the grips and turning with them, feet on the pegs, the body
    // leaning with the machine and the head staying nearer level.
    __attribute__((noinline)) static Rig riding(const Saddle& m,const Ride& d){
        Rig r;
        const float pace=limit(absf(d.speed)/1270,0,1),wind=pace*pace,into=limit(d.roll/.46f,-1,1);
        const float back=ease((-d.speed-30)/140); // reversing, look behind
        const Basis lean=compose(slope(-d.roll),pitchBy(-d.nose));
        const V tyre{-66,0,0};
        auto at=[&](V p){return slope(-d.roll).apply(tyre)+lean.apply(p-tyre);};
        const float bumps=pace*(.34f*sinf(d.clock*31)+.22f*sinf(d.clock*47+1));
        // In the air she stands on the pegs; a landing folds her down over the tank.
        const float stand=d.air*(1-.6f*d.arms);
        r.hip=at(m.seat+V{-1.2f*d.surge+5*stand+2*d.land,2.5f*into-3.2f*d.prop,bumps-.5f*d.prop+13*stand+2*d.arms});
        const float yaw=.62f*d.bar+.07f*into+.24f*back;
        const float fold=m.fold+.17f*wind-.07f*d.surge+.012f*bumps+.16f*stand+.26f*d.land-.26f*d.arms-.6f*d.nose;
        r.pelvis=compose(slope(-.95f*d.roll),orient(.3f*yaw,.35f*(m.fold+.17f*wind)+.2f*stand-.85f*d.nose,0));
        // Hands first: closed round the grips, which turn with the front wheel.
        auto steer=[&](V p){return spin(p,m.rake,d.bar);};
        for(int n=0;n<2;n++){
            const float side=n?1.f:-1.f,drop=.42f-(n?.2f*d.twist:0.f);
            const float cd=cosf(drop),sd=sinf(drop),cs=cosf(m.sweep),ss=side*sinf(m.sweep);
            const V along=lean.apply(steer({cd*cs,cd*ss,-sd})),facing=lean.apply(steer({-sd*cs,-sd*ss,-cd}));
            r.wrist[n]=at(m.stem+steer(V{m.bar.x,side*m.bar.y,m.bar.z}-m.stem))-held(along,facing);
            r.hand[n]=grasp(side,along,facing);
        }
        // Then lean in as far as the further grip asks, so neither hand is ever pulled off.
        const Basis sway=slope(-fmix(1.08f,.35f,d.prop)*d.roll);
        float bow=fold;
        for(int i=0;i<4;i++){
            r.chest=compose(sway,orient(yaw,bow,0));
            float far=0;
            for(int n=0;n<2;n++)far=high(far,(r.wrist[n]-r.hip-r.chest.apply(V{.35f,(n?1.f:-1.f)*16.04f,131.77f}-V{0,0,Rest})).length());
            if(far<45.8f)break;
            bow+=(far-45.7f)*.03f;
        }
        const float glance=(.07f*sinf(d.clock*.89f)+.035f*sinf(d.clock*2.01f))*(1-.6f*pace);
        r.face=orient(glance+.5f*d.bar+.3f*into+.95f*back+.4f*d.slip,.05f+.07f*wind-.22f*d.nose+.1f*d.air-.2f*d.arms,-.36f*d.roll);
        // The braid streams back with speed; the bag rests on the seat behind her.
        const float stream=.94f*bow+.55f*wind+pace*(.05f*sinf(d.clock*11.3f)+.03f*sinf(d.clock*17.9f));
        r.braid=compose(slope(-.6f*d.roll+.05f*pace*sinf(d.clock*8.3f)),orient(.5f*yaw,stream,0));
        r.bag=r.hip;r.bagTurn=compose(lean,pitchBy(.05f));
        for(int n=0;n<2;n++){
            const float side=n?1.f:-1.f;
            r.elbow[n]=r.chest.apply({-.35f,side*.8f,-.7f});
            if(d.arms>.001f){
                // Look, no hands: both arms thrown wide and high.
                const float up=ease(d.arms);
                const V shoulder=r.hip+r.chest.apply(V{.35f,side*16.04f,131.77f}-V{0,0,Rest});
                r.wrist[n]=mix(r.wrist[n],shoulder+r.chest.apply({4,side*33,30}),up);
                r.hand[n]=between(r.hand[n],grasp(side,r.chest.apply({.1f,side*.6f,.8f}),r.chest.apply({1,side*-.1f,0})),up);
                r.elbow[n]=mix(r.elbow[n],r.chest.apply({-.4f,side*.3f,-1}),up);
            }
            // The arch-to-ball of the boot sits on the peg; the right one works the brake.
            const float a=.05f+(n?.1f*high(0,-d.surge):0.f);
            const Basis out=turn(side*.1f);
            r.ankle[n]=at(V{m.peg.x,side*m.peg.y,m.peg.z}-out.apply(pitchBy(a).apply({7.5f,0,-7.12f})));
            r.pitch[n]=a;r.foot[n]=compose(lean,out);
            r.knee[n]=lean.apply({1,side*(m.knees+.4f*high(0,side*into-.25f)+.3f*d.air),.35f});
            // In a slide the inside boot comes off the peg and skims the road.
            const float dab=ease((side*d.slip-.1f)/.3f)*(1-d.air);
            if(dab>0){
                const V joint=r.hip+r.pelvis.apply({0,side*9.85f,0});
                V boot=joint+V{27,side*27,-64};boot.z=high(boot.z,9);
                r.ankle[n]=mix(r.ankle[n],boot,dab);r.pitch[n]=fmix(r.pitch[n],-.12f,dab);
                r.foot[n]=between(r.foot[n],turn(side*.25f),dab);r.knee[n]=mix(r.knee[n],V{1,side*.6f,.2f},dab);
            }
        }
        if(d.prop>.001f){
            // Stopped: the left foot goes down, heel raised just enough to reach.
            const V j=r.hip+r.pelvis.apply({0,-9.85f,0}),flat=m.road-V{11.5f,0,-7.12f};
            float up=.12f,down=1.1f;
            for(int i=0;i<10;i++){
                const float a=(up+down)*.5f;
                if((flat+roll(a)-j).length()>Reach-1)up=a;else down=a;
            }
            const float t=ease(d.prop),swing=sinf(Pi*t);
            r.ankle[0]=mix(r.ankle[0],flat+roll(down),t)+V{0,-7*swing,3*swing};
            r.pitch[0]=fmix(r.pitch[0],down,t);
            r.foot[0]=between(r.foot[0],Basis{},t);
            r.knee[0]=mix(r.knee[0],V{1,-.3f,0},t);
        }
        r.grip=1-ease(d.arms);
        return r;
    }
    // Swinging a leg over the back, in the bike's frame. `stand` is the body on its feet
    // beside the seat, `ride` the body settled. Getting off plays the same path back.
    static Rig astride(const State& s,const Rig& stand,const Rig& ride){
        const float b=s.astride(),side=s.flank;
        const int over=side<0?1:0,post=1-over;
        Rig r=ride;
        const Key hip[]={{0,{-20,side*42,84.5f}},{.24f,{-18,side*36,83.5f}},{.46f,{-21,side*24,88}},
            {.64f,{-24,side*10,93}},{.82f,{-24.5f,side*2,91.5f}},{1,ride.hip}};
        r.hip=track(hip,b);r.bag=r.hip;
        const Key torso[]={{0,{.04f,0,0}},{.24f,{.42f,.2f,.12f}},{.46f,{.6f,.3f,.16f}},{.64f,{.5f,.16f,.08f}},{.84f,{.36f,.03f,0}},{1,{.3f,0,0}}};
        const Key seat[]={{0,{.01f,0,0}},{.28f,{.2f,0,0}},{.48f,{.34f,.3f,0}},{.62f,{.26f,.32f,0}},{.8f,{.14f,.08f,0}},{1,{.1f,0,0}}};
        const Key gaze[]={{0,{.02f,0,0}},{.3f,{.36f,.3f,0}},{.62f,{.3f,.16f,0}},{1,{.05f,0,0}}};
        const V t=track(torso,b),p=track(seat,b),g=track(gaze,b);
        r.chest=orient(-side*t.z,t.x,side*t.y);
        r.pelvis=orient(0,p.x,-side*p.y);
        r.face=orient(-side*g.y,g.x,side*.3f*t.y);
        r.braid=orient(0,.94f*t.x,side*.5f*t.y);r.bagTurn=r.pelvis;
        // The far leg goes back, up over the tail and down the other side, knee leading.
        const Key path[]={{0,{-19,side*34,7.12f}},{.14f,{-19,side*34,7.12f}},{.28f,{-46,side*34,28}},{.44f,{-84,side*16,84}},
            {.57f,{-86,side*-8,102}},{.68f,{-64,side*-34,89}},{.8f,{-28,side*-40,56}},{.9f,{-10,side*-30,38}},{1,ride.ankle[over]}};
        const Key point[]={{0,{0,0,0}},{.12f,{0,0,0}},{.24f,{.3f,1,0}},{.5f,{.45f,1,0}},{.8f,{.15f,1,0}},{1,{ride.pitch[over],0,0}}};
        const Key bend[]={{0,{1,side*-.09f,0}},{.28f,{1,side*-.15f,-.1f}},{.44f,{.6f,side*-.5f,.35f}},{.57f,{.5f,side*-.75f,.5f}},
            {.7f,{.7f,side*-.9f,.4f}},{.86f,{1,side*-.5f,.35f}},{1,ride.knee[over]}};
        const V toe=track(point,b);
        r.ankle[over]=track(path,b);r.pitch[over]=toe.x;r.follow[over]=toe.y;r.knee[over]=track(bend,b);
        r.foot[over]=between(turn(side*-.05f),ride.foot[over],ease((b-.7f)/.3f));
        // The near leg stands until the weight is over the seat, then finds its place.
        const Key heel[]={{0,{0,0,0}},{.26f,{.04f,0,0}},{.46f,{.42f,0,0}},{.56f,{.66f,0,0}}};
        const float a=track(heel,b).x,off=ease((b-.54f)/.42f),lift=sinf(Pi*off);
        r.ankle[post]=mix(V{-17,side*50,7.12f}+roll(a),ride.ankle[post],off)+V{0,side*5*lift,8*lift};
        r.pitch[post]=fmix(a,ride.pitch[post],off);r.follow[post]=0;
        r.foot[post]=between(turn(side*.08f),ride.foot[post],off);
        r.knee[post]=mix(V{1,side*.09f,0},ride.knee[post],off);
        // The near hand takes its grip first, then the far one.
        const float near=ease(b/.24f),far=ease((b-.05f)/.4f);
        for(int n=0;n<2;n++){
            const float k=n==post?near:far;
            r.wrist[n]=mix(stand.wrist[n],ride.wrist[n],k);
            r.hand[n]=between(stand.hand[n],ride.hand[n],k);
            r.elbow[n]=mix(stand.elbow[n],ride.elbow[n],k);
        }
        r.grip=ease((b-.12f)/.16f);
        r=Rig::blend(stand,r,ease(b/.16f));
        return Rig::blend(r,ride,ease((b-.84f)/.16f));
    }
};
}
