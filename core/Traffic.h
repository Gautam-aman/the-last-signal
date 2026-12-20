#pragma once
#include "SignalMotion.h"
namespace Relay {
struct Traffic {
    static constexpr int Parked=9, Count=33;
    // Centimetres and seconds. Shared profiles also feed the instrument display.
    struct Tune {float limit,launch,brake,steer,wheelbase,roll;};
    static constexpr Tune setup[]={
        {2180,470,1260,.57f,257,.000027f},
        {6000,1060,1990,.49f,274,.000013f},
        {5500,1120,2110,.56f,266,.000010f},
        {5000,945,1860,.53f,260,.000017f}
    };
    struct Car {
        V p{};
        float yaw=0,speed=0,steer=0,spin=0,roll=0,nod=0;
        float distance=0,requested=0,wait=0;
        int loop=-1,model=0;
        bool automatic=false,braking=false;
        bool near(V v,float extra) const{
            V d=v-p,axis=heading(yaw);
            return absf(d.x)<260+extra&&absf(d.y)<260+extra&&absf(d.dot(axis))<211+extra&&absf(d.dot(Up.cross(axis)))<89+extra;
        }
    } cars[Count];
    struct Circuit {
        float x,y,w,h,r;
        int direction;
        float length() const{return 2*(w+h-4*r+Pi*r);}
        void sample(Car& c,float offset)const{
            float total=length();
            float d=c.distance+offset;
            if(d>=total)d-=total;
            if(direction<0)d=total-d;
            V origin={x+r,y,0};
            float angle=0;
            c.steer=0;
            for(int i=0;i<4;i++){
                V f=heading(angle),side=Up.cross(f);
                float straight=(i%2?h:w)-2*r;
                if(d<straight){c.p=origin+f*d;break;}
                origin=origin+f*straight;
                d-=straight;
                if(d<r*Pi*.5f||i==3){
                    angle+=d/r;
                    c.p=origin+side*r-Up.cross(heading(angle))*r;
                    c.steer=direction*.41f;break;
                }
                origin=origin+(f+side)*r;
                angle+=Pi*.5f;d-=r*Pi*.5f;
            }
            c.yaw=wrap(angle+(direction<0?Pi:0));
        }
    };
    static Circuit path(int n){
        // In local coordinates +Y is to the driver's right. Use the left lane.
        constexpr int routes[][4]={{3,4,0,1},{2,5,0,2},{1,2,0,3},{5,6,0,4},{2,4,2,5},{4,6,3,6},{0,3,2,7},{3,7,5,7}};
        auto q=routes[n/2];
        int dir=n%2?-1:1;
        float inset=dir>0?-144.f:224.f;
        float first=q[2]==0&&dir<0?303:inset;
        return {Streets[q[0]]+inset,Avenues[q[2]]+first,Streets[q[1]]-Streets[q[0]]-2*inset,Avenues[q[3]]-Avenues[q[2]]-first-inset,dir>0?650.f:455.f,dir};
    }
    int driver=-1,nearby=-1,impacts=0;
    float warning=0,rumble=0;
    bool driving()const{return driver>=0;}
    static bool overlap(const Car& a,const Car& b){
        const V diff=b.p-a.p;
        if(absf(diff.x)>468||absf(diff.y)>468)return false;
        const V f=heading(a.yaw),g=heading(b.yaw),side=Up.cross(f);
        float cos=absf(f.dot(g)),sin=absf(side.dot(g));
        float u=214*(1+cos)+91*sin,v=91*(1+cos)+214*sin;
        return absf(diff.dot(f))<u&&absf(diff.dot(g))<u&&absf(diff.dot(side))<v&&absf(diff.dot(Up.cross(g)))<v;
    }
    bool occupied(V p,float r,int skip=-1)const{
        for(int j=0;j<Count;j++)if(j!=skip&&cars[j].near(p,r))return true;
        return false;
    }
    static bool solid(const Car& c){
        V f=heading(c.yaw),side=Up.cross(f);
        for(int i=-2;i<=2;i++){
            V p=c.p+f*(i*81.f);
            if(State::solid(p+side*42,50)||State::solid(p-side*42,50))return true;
        }
        return false;
    }
    bool collides(const Car& c,int skip,const State& s)const{
        if(c.near(s.bike,57)||c.near(s.bike+heading(s.bikeYaw)*62,32)||c.near(s.bike-heading(s.bikeYaw)*62,32))return true;
        for(int i=0;i<Count;i++)if(i!=skip&&overlap(c,cars[i]))return true;
        return solid(c);
    }
    void init(const State& s){
        for(int j=0;j<3;j++){
            cars[j].model=j+1;
            constexpr int rolling[]={19,10,11};
            cars[rolling[j]].model=j+1;
        }
        // Service bays off the through lane, one near each destination.
        const V bays[]={{1060,-40852,0},{-14520,-40852,0},{16900,-40852,0},{6150,-19850,0},{28650,-4560,0},{6150,23900,0},{-32440,-40852,0},{-14600,-23350,0},{-33750,34200,0}};
        for(int i=0;i<Parked;i++){
            Car& c=cars[i];c.p=bays[i];c.yaw=(i>=3&&i<=5)||i==8?Pi*.5f:0;
            V f=heading(c.yaw);
            for(int n=0;n<20&&(solid(c)||c.near(s.feet,55)||c.near(s.bike,115));n++)c.p=c.p+f*476;
        }
        for(int i=Parked;i<Count;i++){
            Car& c=cars[i];c.automatic=true;c.loop=(i-Parked)%16;
            Circuit lane=path(c.loop);
            c.speed=500+29*(i%6);
            c.distance=lane.length()*(i-Parked<16?.12f+.12f*(i%5):.76f+.052f*(i%4));
            if(i==Parked)c.distance=7570;
            if(i==Parked+1)c.distance=lane.length()-7140;
            if(i==Parked+2)c.distance=12150;
            for(int j=0;j<50;j++){
                lane.sample(c,0);
                if(!collides(c,i,s)&&!c.near(s.feet,115))break;
                c.distance+=930;if(c.distance>=lane.length())c.distance-=lane.length();
            }
        }
    }
    void scan(const State& s){
        nearby=-1;
        if(s.seated||s.air||s.climb||s.feet.z>1||s.canRide()||s.mission.inside())return;
        float best=1e6f;
        for(int i=0;i<Count;i++){
            const Car& c=cars[i];
            V f=heading(c.yaw),d=s.feet-c.p;
            float distance=(d-f*limit(d.dot(f),-138,138)).length();
            bool close=distance<216&&absf(c.speed)<90;
            bool hail=c.automatic&&d.dot(f)>0&&d.dot(f)<810&&absf(d.dot(Up.cross(f)))<385;
            if(!close&&!hail)continue;
            bool hidden=false;
            for(int k=1;k<12;k++)if(State::solid(s.feet-d*(k/12.f)+Up*95,6))hidden=true;
            if(hidden)continue;
            float score=distance+(close?0:1000);
            if(score<best){nearby=i;best=score;}
        }
    }
    bool atDoor(const State& s)const{
        if(nearby<0)return false;
        const Car& c=cars[nearby];V d=s.feet-c.p,f=heading(c.yaw);
        return absf(c.speed)<90&&(d-f*limit(d.dot(f),-138,138)).length()<216;
    }
    bool exitAt(const State& s,V& point)const{
        const Car& c=cars[driver];V f=heading(c.yaw),side=Up.cross(f);
        for(int k=0;k<10;k++){
            const float x[]={24,-85,140,275,-275};
            V v=c.p+side*((k%2?-1:1)*(k<6?158.f:42.f))+f*x[k/2];
            if(s.clear(v)&&!occupied(v,34)&&absf(v.x)<49960&&absf(v.y)<49960){point=v;return true;}
        }
        return false;
    }
    bool use(State& s){
        if(driving()){
            Car& c=cars[driver];V out;
            if(absf(c.speed)>45||!exitAt(s,out)){warning=1.45f;return true;}
            s.feet=out;s.yaw=c.yaw;s.seated=false;s.velocity={};s.throttle=s.lean=0;s.pitch=.113f;
            c.speed=c.steer=c.roll=c.nod=0;c.braking=false;
            driver=-1;warning=0;scan(s);return true;
        }
        if(nearby<0)return false;
        Car& c=cars[nearby];
        if(!atDoor(s)){c.requested=6;return true;}
        driver=nearby;nearby=-1;c.automatic=false;c.requested=0;c.speed=0;
        s.seated=true;s.feet=c.p;s.yaw=s.look=c.yaw;s.pitch=.17f;s.throttle=0;s.manualLook=0;
        s.velocity={};s.pending=0;s.remainder=0;return true;
    }
    static float approach(float v,float target,float step){return v+limit(target-v,-step,step);}
    template<class Crowd>void drive(State& s,float dt,unsigned keys,float dx,float dy,const Crowd& life){
        Car& c=cars[driver];
        if(c.model&&(keys&ClearPin)&&!(s.previous&ClearPin)&&absf(c.speed)<2){
            c.model=c.model%3+1;c.steer=c.roll=c.nod=c.speed=0;
        }
        const auto& tune=setup[c.model];
        s.clock+=dt;s.manualLook-=dt;warning=high(0,warning-dt);rumble=high(0,rumble-dt);
        float look=dx+2.35f*dt*(float(bool(keys&PanRight))-float(bool(keys&PanLeft)));
        if(absf(look)>.0001f)s.manualLook=1.5f;
        s.look=wrap(s.look+look);
        s.pitch=limit(s.pitch+dy+1.4f*dt*(float(bool(keys&PanDown))-float(bool(keys&PanUp))),-.13f,.96f);
        const float gas=float(bool(keys&Forward))-float(bool(keys&Back));
        const float steer=float(bool(keys&Right))-float(bool(keys&Left));
        const bool brake=keys&Climb;
        // Wheelbase, speed and steering angle set the yaw rate. Substeps prevent tunnelling.
        while(dt>0){
            const float step=low(dt,1.f/90);dt-=step;
            float speed=absf(c.speed);
            float target=steer*(tune.steer/(1+speed*speed*(c.model?.00000119f:.0000014f)));
            c.steer=approach(c.steer,target,step*(steer?1.7f:2.55f)*(c.model?1.25f:1.f));
            c.braking=brake||gas*c.speed<0;
            float previous=c.speed;
            float drive=c.model?tune.launch*(1-.74f*speed*speed/(tune.limit*tune.limit)):470-.119f*speed;
            float acceleration=brake?tune.brake:gas*c.speed<0?tune.brake*.77f:!gas?86+speed*.067f:gas>0?drive:310;
            c.speed=approach(c.speed,brake?0:gas>0?tune.limit:gas<0?-510:0,step*acceleration);
            float turn=c.speed/tune.wheelbase*sinf(c.steer)/cosf(c.steer)*(brake?1.42f:1.f);
            Car test=c;
            test.yaw=wrap(c.yaw+turn*step);
            test.p=c.p+heading(c.yaw+turn*step*.5f)*(c.speed*step);
            bool blocked=false;
            for(const auto& b:life.person){
                if(b.present&&!b.down&&test.near(b.p,21)&&(b.p-test.p).dot(heading(test.yaw))*c.speed>0)blocked=true;
            }
            if(blocked||collides(test,driver,s)){
                if(speed>190&&!rumble){rumble=.31f;impacts++;}
                c.speed=0;c.braking=true;turn=0;
            }else{
                c.p=test.p;c.yaw=test.yaw;c.spin=wrap(c.spin+c.speed*step/(c.model?34:32));
            }
            c.roll+=(limit(turn*c.speed*tune.roll,-.058f,.058f)-c.roll)*step*7;
            c.nod+=(limit((previous-c.speed)/step*.000043f,-.04f,.054f)-c.nod)*step*8;
            if(s.manualLook<=0&&absf(c.speed)>24)s.look=wrap(s.look+wrap(c.yaw-s.look)*step*6.5f);
        }
        s.yaw=c.yaw;s.feet=c.p;s.throttle=c.speed;s.lean=0;
    }
    View chase(const State& s)const{
        const Car& c=cars[driver];
        V target=s.feet+Up*(c.model?102.f:124.f)+heading(s.look)*(c.model?42.f:72.f);
        V arm=Up*sinf(s.pitch+.078f)-heading(s.look)*cosf(s.pitch+.078f);
        float reach=c.model?635+low(187,absf(c.speed)*.037f):730+low(135,absf(c.speed)*.065f);
        for(float i=48;i<reach;i+=10){
            V p=target+arm*i;
            if(State::solid(p,15)||p.z<32){reach=high(85,i-12);break;}
        }
        V eye=target+arm*reach;
        if(reach<465)eye.z+=.76f*(465-reach);
        return {eye,target};
    }
    template<class Crowd>void flow(State& s,float dt,const Crowd& life){
        for(int i=Parked;i<Count;i++){
            Car& c=cars[i];if(!c.automatic)continue;
            Circuit lane=path(c.loop);
            c.requested=high(0,c.requested-dt);
            Car ahead=c;lane.sample(ahead,420);
            float speed=absf(c.steer)+absf(ahead.steer)>0?424.f:603.f+33*(i%6);
            V f=heading(c.yaw),side=Up.cross(f);
            auto yield=[&](V p,float width,float margin){
                V d=p-c.p;float dist=d.dot(f);
                if(dist<0||dist>1260||absf(d.dot(side))>width)return;
                speed=low(speed,root(2*620*high(0,dist-margin)));
            };
            if(!driving())yield(s.feet,s.seated?136:128,s.seated?395:316);
            yield(s.bike,139,368);
            for(auto& b:life.person)if(b.present&&!b.down)yield(b.p,122,286);
            for(int j=0;j<Count;j++)if(i!=j){
                auto& other=cars[j];V diff=other.p-c.p;
                if(absf(diff.x)>1340||absf(diff.y)>1340)continue;
                float cross=absf(heading(other.yaw).dot(side));
                if(cross<.28f||!other.automatic||j<i)yield(other.p,188+cross*140,486);
            }
            if(c.requested)speed=0;
            c.braking=c.speed>speed+12||speed<1;
            c.speed=approach(c.speed,speed,dt*(speed>c.speed?215.f:840.f));
            Car next=c;
            float step=c.speed*dt;
            next.distance+=step;
            if(next.distance>=lane.length())next.distance-=lane.length();
            lane.sample(next,0);
            bool stop=collides(next,i,s)||(!driving()&&next.near(s.feet,36));
            for(auto& b:life.person)if(b.present&&!b.down&&next.near(b.p,26))stop=true;
            if(stop){c.speed=0;c.braking=true;}
            else{c=next;c.spin=wrap(c.spin+step/(c.model?34:32));}
            c.wait=c.speed<4?c.wait+dt:0;
            // Rejoin the route past persistent gridlock only outside the player's view.
            if(c.wait>9&&(c.p-s.feet).length()>13000){
                next=c;next.distance+=1300;
                if(next.distance>=lane.length())next.distance-=lane.length();
                lane.sample(next,0);
                if(!collides(next,i,s)&&(next.p-s.feet).length()>13000){c=next;c.wait=0;}
            }
        }
    }
};
}
