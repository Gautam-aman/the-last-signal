#pragma once
#include "Traffic.h"
namespace Relay {
// Street encounters are intentionally transient. None of these fields is in a Recording.
struct StreetLife {
    static constexpr int Residents=14, Max=Residents+5;
    enum Command { Draw=1,Switch=2,Fire=4,Reload=8,Speak=16,LeaveChat=32,Punch=64 };
    struct Body {
        V p{},start{},end{};
        float stagger=0,yaw=0,phase=0,pace=0,fear=0,down=0,cool=0,flash=0,greeted=0;
        int hp=1,dir=1;
        bool present=true;
    } person[Max];
    Traffic road;
    int swings=0,contacts=0;
    float fist=0;
    bool connected=false;
    bool initialized=false;
    int gun=0,lastGun=1,ammo[3]={0,9,24},health=100,heat=0,meeting=-1,greeting=-1,nearby=-1;
    float pause=0,hot=0,quiet=0,search=0,reload=0,delay=0,hurt=0,flash=0,hit=0,arrest=0,hello=0,dispatch=0;
    int shot=0,policeShot=0,fallen=0;
    V target{},lastSeen{};
    float aimYaw=0,aimTilt=0;
    int stars()const{return heat?1+(heat-1)/4:0;}
    static bool free(V point){return !State::solid(point,32);}
    static bool clearRay(V a,V b){
        V r=b-a;
        float len=r.length();
        int n=int(len/14)+1;
        for(int i=1;i<n;i++)if(State::solid(a+r*(float(i)/n),5))return false;
        return true;
    }
    static V ground(V v){v.z=0;return v;}
    static float face(V v){return atan2f(v.y,v.x);}
    void init(const State& s){
        road.init(s);
        initialized=true;
        for(int i=0;i<Max;i++){
            Body &b=person[i];
            if(i>=Residents){b.present=false;continue;}
            if(i<5){
                // Keep the original two directions along the waterfront.
                const float seed[]={2240,4590,3740,1890,850};
                b.start={-805,-41409.f+(i>1?208:0),0};
                b.end={5480,b.start.y,0};b.p={seed[i],b.start.y,0};
                b.dir=i<2?1:-1;
            }else{
                Stop stop=Places[i-5];V axis=heading(stop.angle);
                V offset=Up.cross(axis)*(-152);
                b.p=stop.at+axis*414+offset;
                if(!free(b.p))b.p=stop.at+axis*195;
                if(!free(b.p))b.p=stop.at;
                b.start=b.end=b.p;
                for(int j=0;j<75&&free(b.start-axis*24);j++)b.start=b.start-axis*24;
                for(int j=0;j<75&&free(b.end+axis*24);j++)b.end=b.end+axis*24;
                b.dir=-1;
            }
            b.yaw=face((b.end-b.start)*float(b.dir));b.phase=i*1.37f;
        }
    }
    bool canArm(const State& s)const{
        return !s.seated&&!s.climb&&!s.air&&!s.mapOpen&&!s.mission.inside()&&s.mission.screen==Screen::Street&&meeting<0&&!arrest;
    }
    View view(const State& s)const{
        if(meeting>=0){
            const Body& b=person[meeting];V f=heading(b.yaw);
            V focus=b.p+Up*137;
            V eye=focus+f*136+Up.cross(f)*54+Up*17;
            if(clearRay(focus,eye))return {eye,focus};
            return {b.p+f*72+Up*154,focus};
        }
        if(road.driving())return road.chase(s);
        if(!gun||!canArm(s)){
            View view=s.view();
            if(fist>0&&canArm(s)){
                float shift=ease((.46f-fist)/.14f)*ease(fist/.19f);
                V off=Up.cross(heading(s.look))*shift*65;
                if(clearRay(view.eye,view.eye+off))view.eye=view.eye+off;
            }
            return view;
        }
        V f=heading(s.look),side=Up.cross(f),anchor=s.feet+Up*149;
        for(int i=0;i<17&&!State::solid(anchor+side*4,7);i++)anchor=anchor+side*4;
        float tilt=s.pitch-.083f;
        V back=Up*sinf(tilt)-f*cosf(tilt);
        float reach=8;
        while(reach<168&&!State::solid(anchor+back*reach,8)&&(anchor+back*reach).z>12)reach+=4;
        return {anchor+back*(reach-4),anchor};
    }
    void holster(){gun=0;reload=flash=0;}
    void aim(const State& s,float u,float v,bool trigger){
        View cam=view(s);
        V forward=(cam.aim-cam.eye).unit(),right=Up.cross(forward).unit();
        V ray=(forward+right*u+right.cross(forward)*v).unit();
        V hand=s.feet+Up*131;
        float best=6100;
        int who=-1;
        for(int i=0;i<Max;i++){
            Body& b=person[i];
            if(!b.present||b.down)continue;
            V center=b.p+Up*95-cam.eye;
            float d=ground(center).dot(ground(ray))/high(.001f,ground(ray).dot(ground(ray)));
            if(d<=0||d>=best)continue;
            V point=cam.eye+ray*d;
            float pad=low(15,d*.005f);
            if(ground(point-b.p).length()>28+pad||point.z<0||point.z>174+pad)continue;
            if((point-hand).dot(heading(s.look))<0||!clearRay(cam.eye,point)||!clearRay(hand,point))continue;
            best=d;who=i;
        }
        V q=cam.eye+ray*best;
        V direction=q-hand;
        aimYaw=limit(wrap(face(direction)-s.look),-1.05f,1.05f);
        aimTilt=limit(atan2f(direction.z,ground(direction).length()),-.8f,.65f);
        if(!trigger||delay>0||reload>0)return;
        target=q;
        if(who<0){
            for(int j=1;j<=305;j++){
                V sample=cam.eye+ray*(j*20.f);
                if(sample.z<1||State::solid(sample,6)){target=sample;break;}
            }
        }
        shot++;flash=.095f;delay=gun==1?.29f:.117f;
        if(--ammo[gun]<=0)reload=gun==1?1.18f:1.68f;
        if(!heat)dispatch=1.8f;
        heat=int(low(20,heat+(who<0?1:who<Residents?6:5)));
        hot=6;quiet=0;search=0;lastSeen=ground(s.feet);hello=0;
        if(who>=0){
            Body& b=person[who];hit=.22f;
            if(--b.hp<=0){b.down=who<Residents?32.f:9.f;b.pace=0;fallen++;}
        }
        for(int i=0;i<Residents;i++){
            Body& b=person[i];
            if((b.p-s.feet).length()<2700||(b.p-target).length()<1300){
                b.fear=9;
                b.dir=(b.p-s.feet).dot(b.end-b.start)<0?-1:1;
            }
        }
    }
    static float decay(float x,float dt){return high(0,x-dt);}
    int opponent(const State& s,float radius)const{
        int index=-1;
        for(int i=0;i<Max;i++){
            const auto &b=person[i];V gap=b.p-s.feet;
            if(!b.present||b.down||gap.length()>radius||absf(gap.z)>40)continue;
            if(ground(gap).unit().dot(heading(s.look))<.24f)continue;
            if(!clearRay(s.feet+Up*113,b.p+Up*118))continue;
            bool car=false;
            for(int k=1;k<5;k++)if(road.occupied(s.feet+gap*(k*.2f),0))car=true;
            if(car)continue;
            radius=gap.length();index=i;
        }
        return index;
    }
    void melee(State& s,int cmd,float dt){
        if(gun||!canArm(s)){fist=0;return;}
        if((cmd&Punch)&&fist<=0){
            int i=opponent(s,147);
            swings++;fist=.46f;connected=false;
            s.yaw=i<0?s.look:face(person[i].p-s.feet);
        }
        if(!fist)return;
        int i=opponent(s,147);
        if(i>=0&&fist>.31f){
            V gap=person[i].p-s.feet;
            float step=limit(gap.length()-77,0,465*low(dt,fist-.31f));
            V next=s.feet+gap.unit()*step;
            if(s.clear(next)&&!road.occupied(next,27))s.feet=next;
            s.yaw=face(gap);
        }
        fist=decay(fist,dt);
        if(fist>.31f||connected)return;
        connected=true;i=opponent(s,106);
        if(i<0)return;
        Body& b=person[i];contacts++;hit=.2f;
        if(!heat)dispatch=2.1f;
        heat=int(low(20,heat+(i<Residents?3:5)));hot=6;quiet=search=hello=0;
        greeting=nearby=-1;lastSeen=ground(s.feet);
        bool knock=i<Residents?b.stagger>0:--b.hp<=0;
        b.pace=0;b.stagger=knock?0:.86f;b.yaw=face(s.feet-b.p);
        if(knock){b.down=i<Residents?32.f:9.f;fallen++;}
        for(int j=0;j<Residents;j++){
            auto& r=person[j];if((r.p-s.feet).length()>1250)continue;
            r.fear=7;r.dir=(r.p-s.feet).dot(r.end-r.start)<0?-1:1;
        }
    }
    void walk(State& s,float dt){
        nearby=-1;float closest=330;
        for(int i=0;i<Residents;i++){
            Body& b=person[i];
            if(b.stagger>0){b.stagger=decay(b.stagger,dt);continue;}
            if(b.down){
                b.down=decay(b.down,dt);
                if(!b.down){b.hp=1;b.fear=3;}
                continue;
            }
            b.fear=decay(b.fear,dt);b.greeted=decay(b.greeted,dt);
            V gap=s.feet-b.p;
            float dist=gap.length();
            bool calm=!fist&&!b.fear&&!gun&&!heat&&!s.seated&&!s.air&&!s.climb&&!s.feet.z&&s.speakerNear()<0;
            if(calm&&dist<closest&&clearRay(b.p+Up*105,s.feet+Up*105)){
                closest=dist;nearby=i;
            }
            if(calm&&dist<306&&!b.greeted&&!pause&&clearRay(b.p+Up*105,s.feet+Up*105)){
                greeting=i;hello=5.7f;b.greeted=49;pause=10;
            }
            if(calm&&((greeting==i&&hello&&dist<410)||dist<144)){
                b.yaw=face(gap);b.pace=0;continue;
            }
            V dst=b.dir>0?b.end:b.start;
            if((dst-b.p).length()<38){b.dir*=-1;dst=b.dir>0?b.end:b.start;}
            V f=(dst-b.p).unit();
            float speed=b.fear?415:104+(i%5)*8;
            V next=b.p+f*(low((dst-b.p).length(),speed*dt));
            V obst=(b.p-s.bike).length()<dist?s.bike:s.feet;
            if((next-obst).length()<90&&(next-obst).dot(f)<0){
                V side=Up.cross(f);
                next=b.p+side*((b.p-obst).dot(side)>0?1.f:-1.f)*(speed*dt);
            }
            if(road.driving()){
                const auto& car=road.cars[road.driver];
                V side=Up.cross(heading(car.yaw)),rel=b.p-car.p;
                if(car.near(b.p,155)&&absf(car.speed)>50){
                    next=b.p+side*(rel.dot(side)>0?1.f:-1.f)*(dt*370);
                }
            }
            if(free(next)&&!road.occupied(next,24)){
                V step=next-b.p;
                b.pace=step.length()/high(dt,.001f);
                if(b.pace>0)b.yaw=wrap(b.yaw+limit(wrap(face(step)-b.yaw),-dt*6,dt*6));
                b.p=next;b.phase=wrap(b.phase+step.length()/(b.fear?38:22.5f));
            }else{b.dir*=-1;b.pace=0;}
        }
        if(!hello||nearby<0)greeting=-1;
    }
    bool deploy(State& s,int i){
        Body& b=person[i];
        for(int n=0;n<24;n++){
            V spawn=ground(s.feet)+heading(s.look+((i-Residents)%2?-1.f:1.f)*(.095f+.21f*(i-Residents)+n*.44f))*(1650+175*((i+n)%4));
            if(!free(spawn)||road.occupied(spawn,38)||!clearRay(spawn+Up*125,s.feet+Up*110))continue;
            bool occupied=false;
            for(int j=Residents;j<Max;j++)if(person[j].present&&(person[j].p-spawn).length()<180)occupied=true;
            if(occupied)continue;
            b=Body{};b.p=spawn;b.hp=3;b.cool=1.95f;b.yaw=face(s.feet-b.p);
            return true;
        }
        return false;
    }
    void patrol(State& s,float dt){
        bool seen=false;
        dispatch=decay(dispatch,dt);
        for(int i=Residents;i<Max;i++){
            Body& b=person[i];
            if(i-Residents>=stars()){b.present=false;continue;}
            if(b.stagger>0){b.stagger=decay(b.stagger,dt);continue;}
            if(b.down){
                b.down=decay(b.down,dt);b.flash=0;
                if(b.down<=6)b.present=false;
                continue;
            }
            if(!b.present){
                if(!dispatch&&deploy(s,i))dispatch=.85f;
                continue;
            }
            V delta=ground(s.feet)-b.p;
            float range=delta.length();
            b.flash=decay(b.flash,dt);b.cool=decay(b.cool,dt);
            bool eyes=range<3250&&clearRay(b.p+Up*131,s.feet+Up*106);
            if(eyes){seen=true;lastSeen=ground(s.feet);}
            V toward=lastSeen-b.p;
            if(toward.length()>3)b.yaw=face(toward);
            b.pace=0;
            if(toward.length()>(eyes?610+(i%3)*126:47)){
                // Sweep around street furniture before trying the opposite side.
                for(int j=0;j<11;j++){
                    V move=heading(b.yaw+((j+1)/2)*.38f*((i+j)%2?1:-1))*(dt*(357+stars()*20));
                    V next=b.p+move;
                    if(!free(next)||road.occupied(next,24)||!free(b.p+move*.5f))continue;
                    bool blocked=false;
                    for(int k=Residents;k<Max;k++)if(k!=i&&person[k].present&&(next-person[k].p).length()<70)blocked=true;
                    if(blocked)continue;
                    b.p=next;b.phase=wrap(b.phase+move.length()/36);b.pace=move.length()/high(.001f,dt);break;
                }
            }
            if(eyes&&range<1510&&!b.cool){
                b.cool=2.05f-.13f*stars()+.095f*(i%3);b.flash=.14f;policeShot++;
                int damage=s.speed()>490?4:9;
                health=int(high(0,health-damage));hurt=.46f;
                if(!health){arrest=2.8f;holster();break;}
            }
        }
        if(!heat){
            search=quiet=0;
            if(!hurt&&health<100){pauseHeal+=dt;if(pauseHeal>.13f){health++;pauseHeal=0;}}
            return;
        }
        if(seen||hot){quiet=search=0;return;}
        quiet+=dt;search=1;
        if(quiet>5.5f){heat=int(high(0,heat-4));quiet=0;if(!heat)search=0;}
    }
    float pauseHeal=0;
    void frame(State& s,float elapsed,unsigned keys,float dx,float dy,int cmd,float u,float v){
        float dt=limit(elapsed,0,.1f);
        if(!initialized)init(s);
        if(arrest){
            arrest=decay(arrest,dt);
            if(!arrest){s.visit(0);*this=StreetLife{};init(s);}
            return;
        }
        if(meeting>=0){
            if(cmd&LeaveChat){meeting=-1;s.previous=keys;pause=6;}
            return;
        }
        if(!s.mapOpen&&s.mission.screen==Screen::Street&&!s.mission.inside()){
            if((cmd&Speak)&&!fist&&nearby>=0&&!gun&&!heat&&s.speakerNear()<0){
                meeting=nearby;person[meeting].yaw=face(s.feet-person[meeting].p);
                person[meeting].pace=0;s.velocity={};s.pending=0;hello=0;greeting=-1;return;
            }
            if(canArm(s)){
                if(cmd&Draw){if(gun)holster();else gun=lastGun;}
                if(cmd&Switch){lastGun=3-lastGun;gun=lastGun;reload=0;}
                if((cmd&Reload)&&gun&&ammo[gun]<(gun==1?9:24)&&!reload)reload=gun==1?1.18f:1.68f;
            }
        }
        bool reset=keys&Reset&&!(s.previous&Reset)&&!s.mission.fixedScene();
        bool travel=s.mapOpen&&keys&Visit;
        bool street=!s.mapOpen&&s.mission.screen==Screen::Street&&!s.mission.inside();
        V feet=s.feet,bike=s.bike;
        float bikeYaw=s.bikeYaw;
        bool mounted=s.seated;
        road.scan(s);
        bool used=street&&!reset&&(keys&Mount)&&!(s.previous&Mount)&&road.use(s);
        if(used){s.previous=keys;s.pending=0;holster();fist=0;}
        else if(street&&road.driving()&&!reset&&!(keys&~s.previous&(MapKey|Journal|BoardKey|(s.mission.finished()?unsigned(Replay):0u)))){
            road.drive(s,dt,keys,dx,dy,*this);s.previous=keys;
        }else{
            s.frame(dt,keys,dx,dy);
            if(road.driving()&&!s.seated)reset=true;
            if(!reset&&!travel&&street&&!road.driving()&&s.feet.z<140&&road.occupied(s.feet,s.seated?40:26)){
                s.feet=feet;s.velocity={};s.throttle=0;
                s.seated=mounted;s.bike=bike;s.bikeYaw=bikeYaw;
            }
        }
        if(reset||travel||s.mission.inside()){
            if(!s.mission.inside()||gun||heat){*this=StreetLife{};init(s);}
            return;
        }
        if(!canArm(s)){holster();fist=0;}
        if(s.mapOpen||s.mission.screen!=Screen::Street){nearby=greeting=-1;hello=0;return;}
        pause=decay(pause,dt);hello=decay(hello,dt);hot=decay(hot,dt);hurt=decay(hurt,dt);
        delay=decay(delay,dt);flash=decay(flash,dt);hit=decay(hit,dt);
        if(gun){
            if(!ammo[gun]&&!reload)reload=gun==1?1.18f:1.68f;
            if(reload){reload=decay(reload,dt);if(!reload)ammo[gun]=gun==1?9:24;}
            s.yaw=s.look;aim(s,u,v,(cmd&Fire)!=0);
            greeting=-1;hello=0;
        }
        melee(s,cmd,dt);
        walk(s,dt);patrol(s,dt);
        road.flow(s,dt,*this);road.scan(s);
    }
};
}
