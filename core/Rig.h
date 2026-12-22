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
// Rotations shared by every pose. Positive pitch tips forward, positive roll lifts +Y.
struct Frames {
    static constexpr float Thigh=38.79f,Shin=39.58f,Reach=78.06f,Rest=84.97f;
    static Basis compose(Basis a,Basis b){return {a.apply(b.x),a.apply(b.y),a.apply(b.z)};}
    static Basis pitchBy(float a){return {{cosf(a),0,-sinf(a)},{0,1,0},{sinf(a),0,cosf(a)}};}
    __attribute__((noinline)) static Basis orient(float yaw,float pitch,float roll){return compose(turn(yaw),compose(slope(roll),pitchBy(pitch)));}
    // Into the frame of an orthonormal basis.
    static V local(const Basis& b,V p){return {b.x.dot(p),b.y.dot(p),b.z.dot(p)};}
    static V spin(V p,V axis,float a){return p*cosf(a)+axis.cross(p)*sinf(a)+axis*(axis.dot(p)*(1-cosf(a)));}
    static Basis spin(Basis b,V axis,float a){return {spin(b.x,axis,a),spin(b.y,axis,a),spin(b.z,axis,a)};}
    static Basis between(Basis a,Basis b,float t){
        const V x=mix(a.x,b.x,t).unit();
        V y=mix(a.y,b.y,t);y=(y-x*x.dot(y)).unit();
        return {x,y,x.cross(y)};
    }
    // Map one limb frame to another without changing the segment length.
    __attribute__((noinline)) static Basis align(V from,V to){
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
    // The hand as modelled: along the fingers, out of the palm, across the knuckles.
    static V fingers(float side){return {.663f,side*.398f,-.635f};}
    static V palm(float side){return {.29f,side*-.916f,-.276f};}
    // Turn a hand so its fingers and palm face the given ways.
    __attribute__((noinline)) static Basis grasp(float side,V along,V facing){
        const V f0=fingers(side).unit();V p0=palm(side);p0=(p0-f0*f0.dot(p0)).unit();const V c0=f0.cross(p0);
        const V f=along.unit(),p=(facing-f*f.dot(facing)).unit(),c=f.cross(p);
        auto to=[&](V v){return f*f0.dot(v)+p*p0.dot(v)+c*c0.dot(v);};
        return {to({1,0,0}),to({0,1,0}),to(Up)};
    }
    // The middle of a bar held in a closed fist, from the wrist. Fingers curl round a
    // circle of this radius just past the knuckles.
    static V held(V along,V facing){return along*8.5f+facing*2.94f;}
    static float frac(float x){x-=float(int(x));return x<0?x+1:x;}
    static float smin(float a,float b,float k){const float h=high(k-absf(a-b),0)/k;return low(a,b)-h*h*k*.25f;}
    // Where the ankle sits, relative to its flat-footed place, when the sole rolls to
    // pitch a: on the heel while the toes are up, then over the ball and the toe tip
    // as the heel lifts. Measured from the boots: heel 6.3 cm behind the ankle.
    __attribute__((noinline)) static V roll(float a){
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
};
// A smooth path through timed points. It never overshoots, so two equal points hold
// a planted hand or foot perfectly still between them.
struct Key {float t;V p;};
__attribute__((noinline)) inline V path(const Key* k,int n,float t){
    if(t<=k[0].t)return k[0].p;
    if(t>=k[n-1].t)return k[n-1].p;
    int i=0;
    while(t>k[i+1].t)i++;
    const float h=k[i+1].t-k[i].t,u=(t-k[i].t)/h,w=u*u*(3-2*u);
    // The slope at a key: none where the path turns back or rests, otherwise a mean of
    // the slopes either side that cannot carry it past the next key.
    auto slope=[&](int j,float V::* axis){
        if(j==0||j==n-1)return 0.f;
        const float l=k[j].t-k[j-1].t,r=k[j+1].t-k[j].t;
        const float a=(k[j].p.*axis-k[j-1].p.*axis)/l,b=(k[j+1].p.*axis-k[j].p.*axis)/r;
        if(a*b<=0)return 0.f;
        const float p=2*r+l,q=r+2*l;
        return (p+q)/(p/a+q/b);
    };
    V out;
    float V::* const axes[]={&V::x,&V::y,&V::z};
    for(auto axis:axes){
        const float a=k[i].p.*axis,b=k[i+1].p.*axis;
        out.*axis=a+(b-a)*w+h*(slope(i,axis)*u*(1-u)*(1-u)-slope(i+1,axis)*u*u*(1-u));
    }
    return out;
}
template<int N> inline V track(const Key(&k)[N],float t){return path(k,N,t);}
// Everything a pose decides before the limbs are solved: the torso, where ankles and
// wrists belong, which way knees and elbows point, and how feet and hands are turned.
// Walking, climbing and riding all fill one in, so any of them can melt into another.
struct Rig : Frames {
    V hip{0,0,Rest},bag{0,0,Rest};
    Basis pelvis{},chest{},face{},braid{},bagTurn{};
    V ankle[2],knee[2],wrist[2],elbow[2];   // knees and elbows are directions
    Basis foot[2],hand[2];
    float pitch[2]={},follow[2]={};         // sole pitch, and how much it adds the shin's
    float grip=0;                           // open hand 0, closed round a bar 1
    // Move the whole body into another frame.
    __attribute__((noinline)) Rig placed(V at,Basis turned)const{
        Rig r=*this;
        auto p=[&](V v){return at+turned.apply(v);};
        r.hip=p(hip);r.bag=p(bag);
        r.pelvis=compose(turned,pelvis);r.chest=compose(turned,chest);r.face=compose(turned,face);
        r.braid=compose(turned,braid);r.bagTurn=compose(turned,bagTurn);
        for(int n=0;n<2;n++){
            r.ankle[n]=p(ankle[n]);r.wrist[n]=p(wrist[n]);
            r.knee[n]=turned.apply(knee[n]);r.elbow[n]=turned.apply(elbow[n]);
            r.foot[n]=compose(turned,foot[n]);r.hand[n]=compose(turned,hand[n]);
        }
        return r;
    }
    // Part way from a to b. With step, a foot that has ground to cover lifts on the way.
    __attribute__((noinline)) static Rig blend(const Rig& a,const Rig& b,float t,bool step=false){
        if(t<=0)return a;
        if(t>=1)return b;
        Rig r;
        r.hip=mix(a.hip,b.hip,t);r.bag=mix(a.bag,b.bag,t);
        r.pelvis=between(a.pelvis,b.pelvis,t);r.chest=between(a.chest,b.chest,t);r.face=between(a.face,b.face,t);
        r.braid=between(a.braid,b.braid,t);r.bagTurn=between(a.bagTurn,b.bagTurn,t);
        for(int n=0;n<2;n++){
            r.ankle[n]=mix(a.ankle[n],b.ankle[n],t);r.wrist[n]=mix(a.wrist[n],b.wrist[n],t);
            r.knee[n]=mix(a.knee[n],b.knee[n],t);r.elbow[n]=mix(a.elbow[n],b.elbow[n],t);
            r.foot[n]=between(a.foot[n],b.foot[n],t);r.hand[n]=between(a.hand[n],b.hand[n],t);
            r.pitch[n]=fmix(a.pitch[n],b.pitch[n],t);r.follow[n]=fmix(a.follow[n],b.follow[n],t);
            if(step){
                V d=b.ankle[n]-a.ankle[n];d.z=0;
                r.ankle[n].z+=low(6,.28f*d.length())*sinf(Pi*t);
            }
        }
        r.grip=fmix(a.grip,b.grip,t);
        return r;
    }
};
}
