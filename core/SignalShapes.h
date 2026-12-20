#pragma once
#include "SignalMotion.h"
namespace Relay
{
// Shapes have full extents in cm. The three axes form an orthonormal frame.
enum Form {Box, Ball, Tube};
struct Basis {
    V x{1,0,0},y{0,1,0},z{0,0,1};
    V apply(V a)const{return x*a.x+y*a.y+z*a.z;}
};
inline Basis axis(V z){
    z=z.unit();
    const V x=(absf(z.z)>.97f?V{0,1,0}:Up).cross(z).unit();
    return {x,z.cross(x),z};
}
inline Basis turn(float angle){const V x=heading(angle);return {x,Up.cross(x),Up};}
struct Part {Form form;unsigned color;V p,size;Basis axes;};
using Emit=void(*)(void*,const Part&);
struct Pen
{
    void* data;Emit send;
    V origin{};Basis basis{};bool cast=false,foliage=false;
    void put(Form type,unsigned tint,V p,V dim,Basis r={}) const{
        send(data,{type,tint,origin+basis.apply(p),dim,{basis.apply(r.x),basis.apply(r.y),basis.apply(r.z)}});
    }
    void box(unsigned c,V p,V s,Basis r={}) const{put(Box,c,p,s,r);}
    void ball(unsigned c,V p,V s,Basis r={}) const{put(Ball,c,p,s,r);}
    void rod(unsigned c,V a,V b,float w)const{put(Tube,c,(a+b)*.5f,{w,w,(b-a).length()},axis(b-a));}
};
constexpr unsigned Coal=0x18202e, Hair=0x281c2b, Marigold=0xffad21, Sun=0xffcd51,
 Skin=0xa95839,Indigo=0x24415a,White=0xffefd0,Red=0xca4327,Sea=0x147577,
 Brass=0xf8af49,Deck=0x95877a,Stone=0x45545b,Dark=0x253440,Silver=0xb2c0bc;
#include "Promenade.inl"
#include "Coast.inl"
#include "RelayRoom.inl"
inline Basis bank(const State& s){
    const Basis b=turn(s.yaw);
    const float a=.25f*s.lean;
    return {b.x,b.y*cosf(a)-Up*sinf(a),b.y*sinf(a)+Up*cosf(a)};
}
inline void motor(Pen d,const State& s){
    d.origin=s.mission.inside()?V{0,0,-1500}:s.bike;d.basis=s.seated?bank(s):turn(s.bikeYaw);
    constexpr unsigned tire=0x15191b, alloy=0xbfc6c6, paint=0x93231b, saddle=0x49251b;
    for(int k=-1;k<=1;k+=2){
        const V hub{k*66.f,0,31};
        // Leave the wheel open between the hub and the rim.
        for(int i=0;i<24;i++){
            float a=i*Pi/12;
            const V r{cosf(a),0,sinf(a)},t{-r.z,0,r.x};
            d.rod(tire,hub+r*25.6f-t*3.52f,hub+r*25.6f+t*3.52f,10.8f);
            d.box(alloy,hub+r*21.f,{5.7f,7,1.85f},{t,{0,1,0},r*-1.f});
            if(i>=3&&i<=9)d.box(paint,hub+r*33.6f,{9.1f,13,1.55f},{t,{0,1,0},r*-1.f});
        }
        for(int i=0;i<18;i++){
            float a=i*Pi/9-s.spin;
            const V r{cosf(a),0,sinf(a)};
            d.rod(Silver,hub+V{0,(i%2?3.f:-3.f),0},hub+r*20.8f,1.05f);
        }
        d.rod(Dark,hub-V{0,6,0},hub+V{0,6,0},16);
        d.rod(alloy,hub-V{0,6.3f,0},hub+V{0,6.3f,0},13);
        d.rod(tire,hub-V{0,11,0},hub+V{0,11,0},4);
        V fork{0,k*9.f,0};
        d.rod(alloy,V{66,0,31}+fork,V{37,0,105}+fork,3.7f);
        d.rod(tire,V{66,0,31}+fork,V{54,0,62}+fork,6);
        d.rod(tire,V{-66,0,31}+fork,V{-6,0,43}+fork,5);
        d.rod(alloy,V{-66,0,31}+fork,V{-49,0,70}+fork,5);
        for(int j=0;j<8;j++){
            V a=V{-62,0,40}+fork+V{1.22f,0,2.8f}*j;
            d.rod(tire,a,a+V{.6f,0,1.4f},7.5f);
        }
        d.rod(tire,{-57,k*10.f,68},{32,k*10.f,71},5);
        d.rod(tire,{30,k*10.f,77},{8,k*10.f,31},4);
        d.rod(alloy,{34,0,104},{31,k*28.f,109},3.2f);
        d.rod(tire,{31,k*24.f,109},{29,k*37.f,109},4.2f);
        d.rod(alloy,{32,k*22.f,110},{36,k*36.f,108},1.2f);
        d.rod(alloy,{32,k*21.f,110},{33,k*31.f,126},1.5f);
        d.ball(tire,{33,k*31.f,126},{3,13,9});
        d.ball(0xbacfd4,{31.9f,k*31.f,126},{1.3f,11,7});
        d.rod(tire,{-80,0,68},{-80,k*18.f,68},2);
        d.ball(0xff8a14,{-80,k*18.f,68},{6,6,5});
        d.rod(tire,{1,k*12.f,32},{1,k*25.f,32},4);
    }
    d.box(tire,{-5,0,47},{43,27,38});
    for(int j=0;j<7;j++)d.box(0x787978,{10,0,52+j*2.8f},{22,32,1.3f});
    d.rod(alloy,{-1,-18,42},{-1,18,42},22);
    d.rod(tire,{-1,-19,42},{-1,19,42},16);
    d.rod(alloy,{16,13,60},{23,17,34},5);
    d.rod(alloy,{23,17,34},{-31,17,28},5);
    d.rod(alloy,{-23,17,28},{-83,17,35},9);
    d.rod(tire,{-83,17,35},{-84,17,35},6);
    d.ball(paint,{19,0,83},{55,39,34});
    d.ball(0xeac789,{19,0,84},{54,40,6});
    d.rod(alloy,{20,0,99},{20,0,101},9);
    d.box(tire,{-42,0,71},{77,25,7});
    d.ball(saddle,{-39,0,78},{86,33,15});
    for(int j=0;j<8;j++)d.ball(0x623c2b,{-66+j*7.f,0,81},{6.8f,28,8});
    d.box(0xff3822,{-82,0,73},{6,15,7});
    d.box(tire,{-81,0,61},{3,19,13});
    d.box(White,{-83,0,61},{1,17,10});
    for(int j=0;j<6;j++)d.box(tire,{-83.6f,-6.f+2.4f*j,61},{.4f,1.2f,4});
    d.ball(tire,{46,0,93},{22,23,23});
    d.rod(alloy,{50,0,93},{57,0,93},23);
    d.rod(Bulb,{57,0,93},{58,0,93},20);
}
inline void person(Pen d,const State& s){
    d.origin=(s.portrait()>=0||s.mission.shopScene()||(s.mission.inside()&&s.mission.screen==Screen::Scene))?V{0,0,-1200}:s.feet;d.basis=s.seated?bank(s):turn(s.yaw);
    const float stride=limit(s.speed()/225,0,1),run=limit((s.speed()-246)/332,0,1);
    const bool riding=s.seated,up=s.climb>0;
    const float pull=up?sinf(s.climb*Pi):0;
    const float bob=riding?0:2*stride*cosf(2*s.phase)+.65f*sinf(s.clock*3);
    const float pelvis=riding?96:88+bob-15*pull;
    const float bend=riding?18:4*run+13*pull;
    const V hip{riding?-19.f:0,0,pelvis};
    const V neck=hip+V{bend,0,49-6*pull};
    const V torso=(neck+hip)*.5f;
    d.ball(Indigo,hip,{32,37,27});
    // Waxed rain jacket. Shoulder yoke and sea-green hood move with her spine.
    d.ball(Marigold,torso+Up*3,{31,42,63},axis(neck-hip));
    d.ball(0xe98618,hip+Up*3,{36,46,33});
    d.ball(Marigold,hip+Up*6,{36,47,33});
    d.ball(0x9b491d,hip+Up*12,{36,44,8});
    d.ball(Marigold,neck+V{-1,0,-10},{35,49,24});
    d.rod(Skin,neck-Up*4,neck+Up*11,13);
    d.ball(0x075359,neck+V{-12,0,-16},{23,41,34});
    d.ball(Sea,neck+V{-9,0,-4},{34,48,17});
    d.ball(0x123745,neck+V{-10,0,0},{30,38,10});
    const V head=neck+V{1,0,18};
    d.ball(Skin,head,{25,23,30});
    d.ball(Hair,head+V{-4,0,6},{30,28,29});
    d.ball(Hair,head+V{-12,0,6},{17,24,20});
    d.ball(0x461e29,head+V{-16,0,3},{15,20,15});
    d.ball(Red,head+V{-19,0,2},{10,14,8});
    d.ball(Skin,head+V{12,0,-1},{4,4,6});
    d.ball(0x632326,head+V{11,0,-6},{2,6,1.3f});
    d.ball(Red,head+V{12.7f,0,5},{1.4f,1.7f,1.7f});
    // Overlapping plaits, offset along a lagged running and cycling arc.
    V tip{};
    for(int i=0;i<9;++i){
        const float t=i/8.f;
        const float sway=(stride*7*sinf(s.phase-i*.26f)+1.8f*sinf(s.clock*1.9f-i*.09f)+s.lean*12)*t;
        tip=head+V{-20-10*t-6*t*stride-11*t*run,sway+(i%2?1.65f:-1.65f),-2-34*t+4*t*run};
        d.ball(i%2?Hair:0x3b2029,tip,{11-4*t,11-5*t,11-2*t});
    }
    d.ball(Brass,tip-Up*4,{8,8,5});
    d.ball(Hair,tip-Up*9,{7,8,10});
    // Leather sling and a stitched canvas tool satchel with a pocket receiver.
    d.rod(0x59372c,neck+V{7,-16,-2},hip+V{11,18,3},6);
    d.rod(0x562f24,neck+V{-16,-19,-3},hip+V{-20,18,0},6);
    d.rod(Sand,neck+V{-18,-20,-3},hip+V{-22,17,0},2);
    const V bag=hip+V{-19,11,2+stride*2*sinf(2*s.phase)};
    d.box(0x45272a,bag,{15,30,25});
    d.box(0x8f4827,bag+V{-6,0,0},{6,31,23});
    d.box(0xc5793b,bag+V{-10,0,6},{4,32,13});
    d.box(0x5b2f21,bag+V{-12,0,2},{2,6,19});
    d.box(Brass,bag+V{-14,0,1},{2,5,6});
    for(int k=-1;k<=1;k+=2){
        d.box(Timber,bag+V{-10,k*12.f,0},{3,3,24});
        d.ball(Brass,bag+V{-12,k*12.f,4},{2,2,2});
    }
    d.box(Stone,bag+V{1,9,15},{9,13,11});
    d.box(0x68dcb9,bag+V{-4,9,17},{2,8,3});
    d.rod(Coal,bag+V{0,14,16},bag+V{-4,18,38},1.6f);
    d.ball(Brass,bag+V{-4,18,38},{2,2,2});
    for(int k=-1;k<=1;k+=2){
        const float side=float(k),swing=side*sinf(s.phase)*stride;
        d.ball(White,head+V{11.4f,side*4.9f,1},{2,4.2f,2.7f});
        d.ball(Coal,head+V{12.2f,side*4.8f,1},{2,2.4f,2.7f});
        d.rod(Hair,head+V{12.3f,side*2.2f,4},head+V{10,side*8,4.5f},1.2f);
        d.ball(Skin,head+V{0,side*11,-1},{5,4,8});
        d.ball(Brass,head+V{0,side*12,-5},{3,3,6});
        const V top=hip+V{0,side*10,-2};
        const float lift=high(0,side*cosf(s.phase))*stride*(15+16*run);
        V boot{swing*(26+12*run),side*11,8+lift+20*pull};
        if(riding)boot={-1,side*21,36};
        if(s.air)boot={side*13,side*12,23-side*6};
        const V leg=(boot-top).unit();
        const float legLength=limit((boot-top).length(),2,80.9f);
        boot=top+leg*legLength;
        const V kneePole{1,side*.1f,0};
        const V knee=(top+boot)*.5f+
            (kneePole-leg*kneePole.dot(leg)).unit()*root(40.5f*40.5f-.25f*legLength*legLength);
        d.rod(Indigo,top,knee,17);d.ball(Indigo,knee,{16,16,17});
        d.rod(Indigo,knee,boot,14);
        d.rod(0x783b25,boot,mix(boot,knee,.36f),15);
        d.rod(Timber,mix(boot,knee,.33f),mix(boot,knee,.44f),16);
        d.ball(0x653620,boot+V{4,0,0},{27,15,16});
        d.box(Coal,boot+V{4,0,-5},{26,15,6});
        const V shoulder=neck+V{0,side*20,-9};
        V hand=shoulder+V{5-swing*(21+run*13),side*6,-49+run*18+absf(swing)*8};
        if(riding)hand={30,side*30,108};
        if(up){
            const V reach{(s.lip-s.feet).dot(d.basis.x)+7,side*20,s.lip.z-s.feet.z+4};
            hand=mix(hand,reach,ease(s.climb/.16f)*(1-ease((s.climb-.28f)/.25f)));
        }
        if(s.air)hand=shoulder+V{12,side*34,-19};
        // Two rigid segments. Project the elbow pole onto the bend plane.
        const V reachDir=(hand-shoulder).unit();
        const float distance=limit((hand-shoulder).length(),1,57.9f);
        hand=shoulder+reachDir*distance;
        const V pole{-1.f,.25f*side,-.65f};
        const V elbow=(shoulder+hand)*.5f+
            (pole-reachDir*pole.dot(reachDir)).unit()*root(29*29-.25f*distance*distance);
        d.rod(Marigold,shoulder,elbow,15);d.ball(Marigold,shoulder,{16,16,17});
        d.ball(Marigold,elbow,{15,15,15});d.rod(Sun,elbow,hand,12);
        d.rod(0xf39b1c,mix(elbow,hand,.15f),mix(elbow,hand,.8f),14);
        d.rod(0x185054,mix(elbow,hand,.75f),mix(elbow,hand,.91f),13.8f);
        d.rod(White,mix(elbow,hand,.2f),mix(elbow,hand,.29f),14.6f);
        d.ball(Skin,hand,{11,10,14});
    }
}

inline void evidence(Pen d,const State& s){
    d.origin=!s.mission.inside()&&s.mission.chat.answers[3]==1?V{16930,-44000,0}:V{0,0,-1500};
    d.box(Timber,{-47,3,99},{41,58,7});
    d.box(White,{-47,3,103},{38,55,2});
    d.box(Indigo,{-47,3,105},{42,58,2});
    d.box(Brass,{-47,3,107},{25,14,2});
}
}
