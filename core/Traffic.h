#pragma once
#include "SignalMotion.h"
#include "Riding.h"
namespace Relay {
struct Traffic {
    static constexpr int Parked=9, Count=44;
    // Centimetres and seconds. Shared profiles also feed the instrument display.
    struct Tune {float limit,launch,brake,steer,wheelbase,roll;};
    static constexpr Tune setup[]={
        {2180,470,1260,.57f,257,.000027f},
        {6000,1060,1990,.49f,274,.000013f},
        {5500,1120,2110,.56f,266,.000010f},
        {5000,945,1860,.53f,260,.000017f},
        {1810,515,1370,.64f,228,.000032f},{2390,405,1080,.51f,279,.000042f},
        {970,302,895,.73f,171,.000063f},{1390,538,1120,.62f,130,.000085f},
        {1580,245,880,.49f,303,.000049f},{1470,294,555,.45f,328,.000027f}
    };
    struct Car {
        V p{};
        float yaw=0,speed=0,steer=0,spin=0,roll=0,nod=0,bar=0;
        // Cars roll out of a turn. A scooter leans in, turns its bars, and tips onto the
        // rider's foot at rest. For the eye only.
        float resting()const{return 1-ease((absf(speed)-25)/75);}
        void lean(float turn,float dt){
            roll+=(limit(turn*speed*-.00078f,-.42f,.42f)+.06f*resting()-roll)*low(1,dt*6);
            bar+=(limit(steer*.55f,-.32f,.32f)-bar)*low(1,dt*6);
        }
        float damage=0,lag=0;
        float distance=0,requested=0,wait=0;
        int loop=-1,model=0;
        bool automatic=false,braking=false;
        float halfLength()const{return model==7?112:model==6?137:model==4?181:model==8?226:model==5?224:214;}
        float halfWidth()const{return model==7?34:model==6?71:model==4?85:model==5||model==8?99:91;}
        bool near(V v,float extra) const{
            V d=v-p,axis=heading(yaw);
            return absf(d.x)<260+extra&&absf(d.y)<260+extra&&absf(d.dot(axis))<halfLength()+extra&&absf(d.dot(Up.cross(axis)))<halfWidth()+extra;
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
        if(absf(diff.x)>500||absf(diff.y)>500)return false;
        const V f=heading(a.yaw),g=heading(b.yaw),side=Up.cross(f);
        float cos=absf(f.dot(g)),sin=absf(side.dot(g));
        // Project both footprints onto all four axes, including narrow two-wheelers.
        float x=a.halfLength(),y=a.halfWidth(),u=b.halfLength(),v=b.halfWidth();
        return absf(diff.dot(f))<x+u*cos+v*sin&&absf(diff.dot(g))<u+x*cos+y*sin&&
               absf(diff.dot(side))<y+v*cos+u*sin&&absf(diff.dot(Up.cross(g)))<v+y*cos+x*sin;
    }
    bool occupied(V p,float r,int skip=-1)const{
        for(int j=0;j<Count;j++)if(j!=skip&&cars[j].near(p,r))return true;
        return false;
    }
    static bool solid(const Car& c){
        if(c.p.x>90000)return false;
        if(c.model==9)return c.p.x< -13700||c.p.x>12400||c.p.y> -42400||c.p.y< -51700;
        V f=heading(c.yaw),side=Up.cross(f);
        float radius=low(51,c.halfWidth()),offset=c.halfWidth()-radius;
        for(int i=-2;i<=2;i++){
            V p=c.p+f*(i*(c.halfLength()-radius)*.5f);
            if(State::solid(p+side*offset,radius)||State::solid(p-side*offset,radius))return true;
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
        cars[33].p={-13655,-44120,0};cars[33].model=9;cars[33].yaw=-Pi*.5f;
        for(int j=38;j<Count;j++)cars[j].p={100000.f,1000.f+550*j,0};
        cars[34].p={100000,0,0};
        const V stands[]={{3100,-39955,0},{-1550,-39965,0},{5280,22000,0}};
        for(int i=0;i<3;i++){cars[35+i].model=6;cars[35+i].p=stands[i];}
        for(int i=3;i<=7;i++)cars[i].model=i+1;
        for(int i=Parked;i<33;i++){
            Car& c=cars[i];if(i>=12&&i!=19)c.model=i%6?4+i%5:0;
            c.automatic=true;c.loop=(i-Parked)%16;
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
    // The motorbike against other vehicles: slide off a flank, stop at a square hit.
    void brush(State& s,V before,float faced)const{
        const V f=heading(s.bikeYaw);
        for(int i=0;i<Count;i++)for(int k=1;k>=-1;k--){
            const Car& c=cars[i];const V p=s.bike+f*(State::Half*k);
            if(!c.near(p,State::Slim-6))continue;
            const V ahead=heading(c.yaw),side=Up.cross(ahead),d=p-c.p;
            const float u=d.dot(ahead),v=d.dot(side),deepU=c.halfLength()-absf(u),deepV=c.halfWidth()-absf(v);
            const V n=deepU<deepV?ahead*(u<0?-1.f:1.f):side*(v<0?-1.f:1.f);
            const float out=(deepU<deepV?deepU:deepV)+State::Slim-5;
            s.glance(n,absf(s.throttle));
            const V clearOf=s.bike+n*high(0,out);
            const bool room=!State::bumps(clearOf,s.bikeYaw)&&out<70;
            s.bike=room?clearOf:before;if(!room){s.bikeYaw=s.course=faced;s.throttle*=.5f;}
            s.feet=s.bike;s.yaw=s.bikeYaw;
            return;
        }
    }
    void scan(const State& s){
        nearby=-1;
        if(s.seated||s.air||s.climb||s.feet.z>1||s.canRide()||s.mission.inside())return;
        float best=1e6f;
        for(int i=0;i<Count;i++){
            const Car& c=cars[i];
            V f=heading(c.yaw),d=s.feet-c.p;
            float damage=0,lag=0;
        float distance=(d-f*limit(d.dot(f),-138,138)).length();
            if(i>=38)continue;
            if(i==33&&d.length()<590){nearby=i;return;}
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
    // What a scooter's rider needs to know about it.
    static Ride scooter(const Car& c,float clock){
        Ride d;
        d.speed=c.speed;d.roll=-c.roll;d.bar=c.bar;d.prop=c.resting();
        d.surge=limit(c.nod*-20,-1,1);d.twist=high(0,d.surge);d.clock=clock;
        return d;
    }
    bool atDoor(const State& s)const{
        if(nearby<0)return false;
        const Car& c=cars[nearby];V d=s.feet-c.p,f=heading(c.yaw);
        if(nearby==33)return d.length()<590;
        return absf(c.speed)<90&&(d-f*limit(d.dot(f),-138,138)).length()<216;
    }
    bool exitAt(const State& s,V& point)const{
        const Car& c=cars[driver];V f=heading(c.yaw),side=Up.cross(f);
        if(c.model==9){
            point={-14070,-44120,0};
            return (point-c.p).length()<590&&s.clear(point);
        }
        for(int k=0;k<10;k++){
            const float x[]={24,-85,140,275,-275};
            V v=c.p+side*((k%2?-1:1)*(k<6?158.f:42.f))+f*x[k/2];
            if(s.clear(v)&&!occupied(v,34)&&v.x> -49960&&v.x<69960&&absf(v.y)<49960){point=v;return true;}
        }
        return false;
    }
    bool use(State& s){
        if(driving()){
            Car& c=cars[driver];V out;
            if(absf(c.speed)>45||!exitAt(s,out)){warning=1.45f;return true;}
            s.feet=out;s.yaw=c.yaw;s.seated=false;s.velocity={};s.throttle=s.lean=0;s.pitch=.113f;
            c.speed=c.steer=c.roll=c.nod=c.bar=0;c.braking=false;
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
        if(c.model&&c.model<=3&&driver!=34&&(keys&ClearPin)&&!(s.previous&ClearPin)&&absf(c.speed)<2){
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
            c.speed=approach(c.speed,brake||c.damage>=100?0:gas>0?tune.limit:gas<0?-510:0,step*acceleration);
            float turn=c.speed/tune.wheelbase*sinf(c.steer)/cosf(c.steer)*(brake?1.42f:1.f);
            Car test=c;
            test.yaw=wrap(c.yaw+turn*step);
            test.p=c.p+heading(c.yaw+turn*step*.5f)*(c.speed*step);
            bool blocked=false;
            for(const auto& b:life.person){
                if(b.present&&!b.down&&test.near(b.p,21)&&(b.p-test.p).dot(heading(test.yaw))*c.speed>0)blocked=true;
            }
            if(blocked||collides(test,driver,s)){
                if(speed>190&&!rumble){rumble=.31f;impacts++;c.damage=low(100,c.damage+speed*.018f);
                    for(int i=0;i<Count;i++)if(i!=driver&&overlap(test,cars[i]))cars[i].damage=low(100,cars[i].damage+speed*.013f);}
                bool slid=false;
                if(!blocked)for(int axis=0;axis<2&&!slid;axis++){
                    Car slide=c;
                    if(axis)slide.p.x=test.p.x;else slide.p.y=test.p.y;
                    if((slide.p-c.p).length()>.24f*speed*step&&!collides(slide,driver,s)){c.p=slide.p;slid=true;}
                }
                c.speed=slid?c.speed*.74f:0;c.braking=true;turn=0;
            }else{
                c.p=test.p;c.yaw=test.yaw;c.spin=wrap(c.spin+c.speed*step/(c.model?34:32));
            }
            if(c.model==7)c.lean(turn,step);
            else c.roll+=(limit(turn*c.speed*tune.roll,-.058f,.058f)-c.roll)*step*7;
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
    template<class Crowd>void flow(State& s,float elapsed,const Crowd& life){
        for(int i=Parked;i<33;i++){
            float dt=elapsed;
            Car& c=cars[i];if(!c.automatic||c.damage>=100)continue;
            float delta=dt;
            if((s.feet-c.p).length()>11500){c.lag+=dt;if(c.lag<.23f)continue;delta=c.lag;}
            c.lag=0;dt=delta;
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
            else{
                const float turn=wrap(next.yaw-c.yaw)/high(dt,.001f);
                c=next;c.spin=wrap(c.spin+step/(c.model?34:32));
                if(c.model==7)c.lean(turn,dt);
            }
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
