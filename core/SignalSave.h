#pragma once
#include "SignalMotion.h"
#ifndef __wasm__
#include <cstring>
#endif

namespace Relay {
// Stable little-endian format. Never persist the compiler layout of State.
constexpr int SaveBytes=80,SlotCount=3;
static_assert(sizeof(unsigned)==4 && sizeof(float)==4 && ExchangeCount==15,"Change save format before adding questions");
struct Recording {
    unsigned char bytes[SaveBytes]={};
    unsigned word(int index)const{
        unsigned value=0;
        for(int i=0;i<4;i++)value|=unsigned(bytes[4*index+i])<<(8*i);
        return value;
    }
    void put(int index,unsigned value){
        for(int i=0;i<4;i++)bytes[4*index+i]=static_cast<unsigned char>(value>>(8*i));
    }
    static void copyFour(void* dst,const void* src){
#ifdef __wasm__
        __builtin_memcpy(dst,src,4);
#else
        std::memcpy(dst,src,4);
#endif
    }
    float number(int index)const{
        const unsigned raw=word(index);
        float v;
        copyFour(&v,&raw);
        return v;
    }
    void real(int index,float value){
        unsigned raw;
        copyFour(&raw,&value);
        put(index,raw);
    }
    unsigned checksum()const{
        unsigned result=~0u;
        for(int i=0;i<SaveBytes-4;i++){
            result^=bytes[i];
            for(int bit=0;bit<8;bit++)result=(result>>1)^((result&1)?0xedb88320u:0u);
        }
        return ~result;
    }
    unsigned revision()const{return word(2);}
    unsigned timeUTC()const{return word(3);}
    int clues()const{
        int n=0;
        for(int i=0;i<ExchangeCount;i++)n+=((word(18)>>(2*i))&3)!=0;
        return n;
    }
    bool decode(State& out)const{
        if(word(0)!=0x31534c54u||(word(1)!=1&&word(1)!=2)||!revision()||word(19)!=checksum())return false;
        if((word(1)==1&&word(4)>6)||(word(4)&255)>TaskCount||word(5)>1||word(15)>=PlaceCount||word(16)>PlaceCount||
           word(17)>PersonCount||(word(18)>>30))return false;
        // Reject nonfinite numbers by their exponent even with fast-math enabled.
        for(int i=6;i<=14;i++)if((word(i)&0x7f800000u)==0x7f800000u)return false;
        State s;
        s.mission.stage=int(word(4)&255);
        if(!s.mission.ch.unpack(word(4)>>8,s.mission.stage))return false;
        s.seated=word(5)!=0;
        s.feet={number(6),number(7),number(8)};s.bike={number(9),number(10),0};
        s.yaw=number(11);s.look=number(12);s.pitch=number(13);s.bikeYaw=number(14);
        s.selected=int(word(15));s.waypoint=int(word(16))-1;s.mission.chat.guide=int(word(17))-1;
        const int stage=s.mission.stage;
        auto& replies=s.mission.chat.answers;
        constexpr int milestones[]={0,0,2,3,4};
        for(int i=0;i<ExchangeCount;i++){
            const int v=int((word(18)>>(2*i))&3);
            if(v==3)return false;
            if(i<5&&((stage>milestones[i]&&!v)||(stage<milestones[i]&&v)))return false;
            if(i>=10&&v&&stage<People[i-10].threshold)return false;
            replies[i]=v;
        }
        if(replies[1]&&!replies[0])return false;
        if(absf(s.yaw)>Pi||absf(s.look)>Pi||absf(s.bikeYaw)>Pi||s.pitch<-.32f||s.pitch>1.12f)return false;
        auto onLand=[](V p){
            if(p.x<= -50000||p.x>=70000||absf(p.y)>=50000||p.z<0||p.z>1000)return false;
            if(p.y>=-42000)return true;
            for(const auto& j:Docks)if(absf(p.x-j.x)<j.half&&p.y> -42000-j.length)return true;
            return false;
        };
        if(!onLand(s.feet)||!onLand(s.bike))return false;
        if(word(1)==1){
            // Build 05 had bare decking where the new ferry climb now stands.
            const Block newStack{-33400,-45160,235,320,245,true};
            if(newStack.near(s.feet,State::Radius)||newStack.near(s.bike,State::BikeRadius)){
                const int pin=s.waypoint;
                s.visit(6);
                s.waypoint=pin;
            }
        }
        // Ramps came later than some saves. Move anything left in their way to the foot.
        for(const Kicker& k:Kickers){
            const V way=Lot::way(k.way),at{k.x,k.y,0};
            const Block body{k.x,k.y,k.way%2?125:k.length*.5f,k.way%2?k.length*.5f:125,k.height,false};
            if(body.near(s.bike,State::BikeRadius))s.bike=at-way*(k.length*.5f+420);
            if(s.seated)s.feet=s.bike;
            else if(body.near(s.feet,State::Radius)&&s.feet.z<k.height+1){s.feet=at-way*(k.length*.5f+180);s.feet.z=0;}
        }
        if(State::bumps(s.bike,s.bikeYaw))return false;
        if(s.mission.inside()){
            if(s.seated||s.feet.z!=0||!roomClear(s.feet,State::Radius))return false;
        }else if(s.seated){
            if(s.feet.x!=s.bike.x||s.feet.y!=s.bike.y||s.feet.z!=0)return false;
        }else{
            if(!s.clear(s.feet))return false;
            if(s.feet.z>0){
                const auto& plan=town();
                const auto& cell=plan.around(s.feet);
                bool supported=false;
                for(int i=0;i<cell.used;i++){
                    const auto& b=plan.lots[cell.refs[i]];
                    if(b.ledge&&b.height==s.feet.z&&b.near(s.feet,State::Radius))supported=true;
                }
                if(!supported)return false;
            }
        }
        out=s;
        return true;
    }
    bool capture(const State& s,unsigned revisionNumber,unsigned timestamp){
        if(s.mapOpen||s.mission.screen!=Screen::Street||s.air||s.climb>0||s.bike.z!=0)return false;
        put(0,0x31534c54u);put(1,2);put(2,revisionNumber);put(3,timestamp);
        put(4,unsigned(s.mission.stage)|(s.mission.ch.packed()<<8));put(5,s.seated?1:0);
        real(6,s.feet.x);real(7,s.feet.y);real(8,s.feet.z);
        real(9,s.bike.x);real(10,s.bike.y);
        real(11,s.yaw);real(12,s.look);real(13,s.pitch);real(14,s.bikeYaw);
        put(15,s.selected);put(16,s.waypoint+1);put(17,s.mission.chat.guide+1);
        unsigned packed=0;
        for(int i=0;i<ExchangeCount;i++)packed|=unsigned(s.mission.chat.answers[i])<<(2*i);
        put(18,packed);put(19,checksum());
        State check;
        return decode(check);
    }
};
// Write the other copy, then read it back. A short or damaged write leaves the last good copy intact.
struct SlotPair {
    Recording copy[2];
    bool present[2]={};
    int best()const{
        State tmp;
        int found=-1;
        for(int i=0;i<2;i++)if(present[i]&&copy[i].decode(tmp)&&
            (found<0||copy[i].revision()>copy[found].revision()))found=i;
        return found;
    }
    bool occupied()const{return present[0]||present[1];}
    bool damaged()const{
        State tmp;
        return (present[0]&&!copy[0].decode(tmp))||(present[1]&&!copy[1].decode(tmp));
    }
};
}
