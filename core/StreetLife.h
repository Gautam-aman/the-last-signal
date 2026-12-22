#pragma once
#include "Traffic.h"
namespace Relay {
#include "Routes.inl"
// Street encounters are intentionally transient. None of these fields is in a Recording.
struct StreetLife {
    static constexpr int Residents=68, Max=Residents+5;
    enum Command { Draw=1,Switch=2,Fire=4,Reload=8,Speak=16,LeaveChat=32,Punch=64 };
    struct Body {
        V p{},start{},end{};
        float stagger=0,yaw=0,phase=0,pace=0,fear=0,down=0,cool=0,flash=0,greeted=0;
        bool looted=false;int wound=0;
        int hp=1,dir=1;
        bool present=true,commuting=false,reported=false;
        int route=0,task=1,mood=0,reaction=0,visits=0;
        V station{};
        float lag=0,strike=0;
        float gait=0,tempo=0,trot=0; // stride amount, walking tempo and run blend for the body
        float leap=0;V aside{};      // jumping clear of the motorbike, and which way
        void smooth(float dt){
            const float target=limit(pace/45,0,1);
            gait+=(target-gait)*low(1,dt*(target>gait?10.f:4.6f));
            if(pace>5){tempo+=(pace-tempo)*low(1,dt*8);trot+=(runBlend(pace)-trot)*low(1,dt*6);}
        }
    } person[Max];
    Traffic road;
    // Cash, vehicle deeds, weapons, ammunition, armour, wardrobe and jobs.
    unsigned book[32]={4200,0,7,9,24,24,6,36,72,72,18};
    bool witnessed(const State& s)const{
        for(auto& b:person)if(b.present&&!b.down&&(s.feet-b.p).length()<2350&&clearRay(b.p+Up*135,s.feet+Up*123))return true;
        return false;
    }
    bool garage(State& s,int model){
        if(model<0||model>8||s.seated||!canArm(s)||!(book[1]&(1u<<model)))return false;
        auto& slot=road.cars[34];
        if(slot.p.x<90000&&slot.model==model&&(slot.p-s.feet).length()<780){slot.p={100000,0,0};return true;}
        Traffic::Car c;c.model=model;
        for(int k=0;k<18;k++){
            c.p=s.feet+V{(k%2?-1.f:1.f)*(350+280*(k/6)),(k/2%3-1)*275.f,0};
            if(!road.collides(c,34,s)){slot=c;return true;}
        }
        return false;
    }
    // Bring the motorbike to a clear spot beside her.
    int fetch(State& s)const{
        if(s.seated||!canArm(s))return 0;
        for(int k=0;k<36;k++){
            const V p=ground(s.feet)+heading(s.look+(k%2?-1.f:1.f)*(1.3f+.3f*(k/2%6)))*(170.f+90*(k/12));
            bool room=!State::bumps(p,s.look)&&!road.occupied(p,120)&&clearRay(p+Up*90,ground(s.feet)+Up*90);
            for(auto& b:person)if(b.present&&(b.p-p).length()<115)room=false;
            if(!room)continue;
            s.bike=p;s.bikeYaw=s.course=s.look;s.bar=s.nose=s.rise=s.heave=s.swing=0;s.prop=1;s.aloft=false;
            return 1;
        }
        return 0;
    }
    // Riding into someone: they stumble, she is knocked, and a run of tricks is over.
    void clip(State& s){
        if(!s.seated||road.driving()||s.speed()<150||s.feet.z>120)return;
        const V f=heading(s.bikeYaw);
        for(int i=0;i<Max;i++){
            Body& b=person[i];
            if(!b.present||b.down||b.stagger>0)continue;
            const V rel=ground(b.p-s.bike),near=f*limit(rel.dot(f),-72,72),off=rel-near;
            if(off.length()>38||(rel.dot(heading(s.course))*(s.throttle<0?-1.f:1.f)<-20))continue;
            const V away=off.length()>1?off.unit():Up.cross(f)*(i%2?1.f:-1.f);
            b.stagger=.86f;b.pace=b.leap=0;b.mood=-2;contacts++;hit=.2f;
            for(float r=60;r>0;r-=20)if(free(ground(s.bike)+near+away*r)){b.p=ground(s.bike)+near+away*r;break;}
            s.knock(s.speed());s.throttle*=.45f;
            if(i>=Residents)incident(s,3,2.1f);
            return;
        }
    }
    int swings=0,contacts=0;
    float fist=0;
    bool connected=false;
    bool initialized=false;
    int gun=0,lastGun=1,ammo[6]={0,9,24,24,6,0},health=100,heat=0,meeting=-1,greeting=-1,nearby=-1;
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
    #include "Neighbourhood.inl"
    #include "Arsenal.inl"
    #include "Dispatch.inl"
    #include "Sprint.inl"
    #include "Jobs.inl"
    #include "Thrills.inl"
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
            }else if(i<14){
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
            b.yaw=face((b.end-b.start)*float(b.dir));b.phase=i*1.37f;beginRoute(i,b);
        }
    }
    bool canArm(const State& s)const{
        return !s.seated&&!s.busy()&&!s.climb&&!s.air&&!s.mapOpen&&!s.mission.inside()&&s.mission.screen==Screen::Street&&meeting<0&&!arrest;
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
        if(!gun||gun==5||!canArm(s)){
            View view=s.view();
            if(fist>0&&canArm(s)){
                float shift=ease((.46f-fist)/.14f)*ease(fist/.19f);
                V off=Up.cross(heading(s.look))*shift*65;
                if(clearRay(view.eye,view.eye+off))view.eye=view.eye+off;
            }
            return view;
        }
        V f=heading(s.look),side=Up.cross(f),anchor=s.feet+Up*(crouch?116.f:149.f);
        for(int i=0;i<17&&!State::solid(anchor+side*4,7);i++)anchor=anchor+side*4;
        float tilt=s.pitch-.083f-recoil;
        V back=Up*sinf(tilt)-f*cosf(tilt);
        float reach=8;
        while(reach<168&&!State::solid(anchor+back*reach,8)&&(anchor+back*reach).z>12)reach+=4;
        return {anchor+back*(reach-4),anchor};
    }
    void holster(){tracking=-1;recoil=0;gun=0;reload=flash=0;}
    void aim(const State& s,float u,float v,bool trigger){
        View cam=view(s);
        V forward=(cam.aim-cam.eye).unit(),right=Up.cross(forward).unit();
        V ray=(forward+right*u+right.cross(forward)*v).unit();
        V hand=s.feet+Up*(crouch?98.f:131.f);
        tracking=-1;float best=rangeCm[gun];
        if(lock){
            float distance=best;
            for(auto& b:person){
                V to=b.p+Up*108-cam.eye;
                if(!b.present||b.down||to.length()>=distance||to.unit().dot(forward)<.965f)continue;
                if(clearRay(hand,b.p+Up*108)&&clearRay(cam.eye,b.p+Up*108)){
                    distance=to.length();tracking=int(&b-person);
                    float weight=limit(1-11/high(distance*.27f,1),.925f,.998f);
                    ray=(forward*(1-weight)+to.unit()*weight).unit();
                }
            }
        }
        if(trigger){
            float spread=scatter[gun]*(lock?.5f:1)*(crouch?.65f:1);
            ray=(ray+right*(spread*sinf(shot*2.4f))+Up*(spread*sinf(shot*4.31f))).unit();
        }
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
        if(!trigger||delay>0||reload>0||!ammo[gun])return;
        target=q;
        if(who<0){
            for(int j=1;j*20<best;j++){
                V sample=cam.eye+ray*(j*20.f);
                if(sample.z<1||State::solid(sample,6)){target=sample;break;}
            }
        }
        shot++;flash=.095f;delay=cycle[gun];recoil+=kick[gun];
        if(--ammo[gun]<=0&&book[gun+6])reload=gun==1?1.18f:1.68f;
        incident(s,who<0?1:who<Residents?6:5,1.8f);
        if(who>=0){
            Body& b=person[who];hit=.22f;
            zone=bodyZone(q.z-b.p.z);b.wound=zone;b.looted=false;
            b.stagger=zone==1?.79f:zone==3?.51f:.24f;
            b.hp-=zone==3||gun==4?2:1;
            if(b.hp<=0){b.stagger=0;b.down=who<Residents?32.f:9.f;b.pace=0;fallen++;}
        }
        alarm(s,target,2700);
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
        if((gun&&gun!=5)||!canArm(s)){fist=0;return;}
        if(((cmd&Punch)||(gun==5&&(cmd&Fire)))&&fist<=0){
            int i=opponent(s,gun==5?219:147);
            swings++;fist=.46f;connected=false;
            s.yaw=i<0?s.look:face(person[i].p-s.feet);
        }
        if(!fist)return;
        int i=opponent(s,gun==5?219:147);
        if(i>=0&&fist>.31f){
            V gap=person[i].p-s.feet;
            float step=limit(gap.length()-77,0,465*low(dt,fist-.31f));
            V next=s.feet+gap.unit()*step;
            if(s.clear(next)&&!road.occupied(next,27))s.feet=next;
            s.yaw=face(gap);
        }
        fist=decay(fist,dt);
        if(fist>.31f||connected)return;
        connected=true;i=opponent(s,gun==5?188:106);
        if(i<0)return;
        Body& b=person[i];contacts++;hit=.2f;
        incident(s,i<Residents?3:5,2.1f);
        greeting=nearby=-1;
        bool knock=gun==5?true:i<Residents?b.stagger>0:--b.hp<=0;
        b.pace=0;b.stagger=knock?0:.86f;b.yaw=face(s.feet-b.p);
        if(knock){b.down=i<Residents?32.f:9.f;fallen++;}
        alarm(s,b.p,1250);
    }
    void walk(State& s,float dt){
        nearby=-1;float closest=330;awake=0;
        minute+=dt*.5f;if(minute>=1440)minute-=1440;
        elapsedDay+=dt;
        const float delta=dt;
        // The motorbike's path over the next two thirds of a second.
        const bool riding=s.seated&&!road.driving()&&s.speed()>170;
        const V go=heading(s.course)*(s.throttle<0?-1.f:1.f),across=Up.cross(go);
        const float reach=riding?90+.66f*s.speed():0;
        for(int i=0;i<Residents;i++){
            Body& b=person[i];
            dt=delta;
            const float range=(b.p-s.feet).length();
            const bool local=range<(slow?3150:9000);
            if(!local&&!b.fear&&!b.down&&!b.stagger){
                b.lag+=dt;if(b.lag<1.15f)continue;
                dt=b.lag;b.lag=0;
            }else {b.lag=0;awake++;}
            b.smooth(dt);
            if(b.stagger>0){b.stagger=decay(b.stagger,dt);continue;}
            if(b.down){
                b.down=decay(b.down,dt);
                if(!b.down){b.hp=1;b.fear=3;}
                continue;
            }
            b.fear=decay(b.fear,dt);b.greeted=decay(b.greeted,dt);
            V gap=s.feet-b.p;
            float dist=gap.length();
            if(react(b,s,dt,dist))continue;
            bool calm=dist<420&&!fist&&!b.fear&&!gun&&!heat&&!s.seated&&!s.air&&!s.climb&&!s.feet.z&&s.speakerNear()<0;
            if(calm&&dist<closest&&clearRay(b.p+Up*105,s.feet+Up*105)){
                closest=dist;nearby=i;
            }
            if(calm&&dist<306&&!b.greeted&&!pause&&clearRay(b.p+Up*105,s.feet+Up*105)){
                greeting=i;hello=5.7f;b.greeted=49;pause=10;
            }
            if(calm&&((greeting==i&&hello&&dist<410)||dist<144)){
                b.yaw=face(gap);b.pace=0;continue;
            }
            V dst=itinerary(i,b);
            if(b.fear){
                V away=heading(face(b.p-s.feet));dst=b.p+away*580;
            }
            V f=(dst-b.p).unit();
            float speed=b.fear?415:(b.commuting?164:104)+(i%5)*8;
            if(wet&&!b.fear)speed*=1.31f;
            V next=b.p+f*(low((dst-b.p).length(),speed*dt));
            // Round the motorbike from end to end, not only its middle.
            const V along=heading(s.bikeYaw),frame=s.bike+along*limit((b.p-s.bike).dot(along),-60,60);
            V obst=ground((b.p-frame).length()<dist?frame:s.feet);
            if((next-obst).length()<(s.seated?74:90)&&(next-obst).dot(f)<0){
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
            // Someone in the way of the motorbike hears it and leaps clear.
            const V rel=ground(b.p-s.feet);
            if(riding&&b.leap<=0&&rel.dot(go)>-30&&rel.dot(go)<reach&&absf(rel.dot(across))<92){
                b.aside=across*(rel.dot(across)<0?-1.f:1.f);
                if(!free(b.p+b.aside*70)||road.occupied(b.p+b.aside*70,24))b.aside=b.aside*-1;
                b.leap=.34f;if(b.mood>-1)b.mood--;
            }
            if(b.leap>0){b.leap=decay(b.leap,dt);next=b.p+b.aside*(460*dt);}
            if(local&&(!free(next)||road.occupied(next,24))){
                for(int k=1;k<=8;k++){
                    float turn=((k+1)/2)*.52f*((k%2)?1:-1);
                    V test=b.p+heading(face(f)+turn)*(dt*speed);
                    if(free(test)&&!road.occupied(test,24)){next=test;break;}
                }
            }
            if(free(next)&&(!local||!road.occupied(next,24))){
                V step=next-b.p;
                b.pace=step.length()/high(dt,.001f);
                if(b.pace>0)b.yaw=wrap(b.yaw+limit(wrap(face(step)-b.yaw),-dt*6,dt*6));
                b.p=next;b.phase=advance(b.phase,step.length(),b.tempo,b.trot);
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
        bool seen=units(s,dt),close=false;
        dispatch=decay(dispatch,dt);
        for(int i=Residents;i<Max;i++){
            Body& b=person[i];
            b.smooth(dt);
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
            bool eyes=range<(cover&&!flash?465:crouch?1720:3250)&&clearRay(b.p+Up*131,s.feet+Up*106);
            if(eyes&&range<950&&!gun&&!s.seated&&s.speed()<45)close=true;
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
                    b.pace=move.length()/high(.001f,dt);b.p=next;b.phase=advance(b.phase,move.length(),b.tempo,b.trot);break;
                }
            }
            if(eyes&&range<1510&&!b.cool){
                b.cool=2.05f-.13f*stars()+.095f*(i%3);b.flash=.14f;policeShot++;
                int damage=cover?2:s.speed()>490?4:9;
                const int absorbed=int(low(book[11],damage));book[11]-=absorbed;damage-=absorbed;
                health=int(high(0,health-damage));hurt=.46f;
                if(!health){arrest=2.8f;holster();break;}
            }
        }
        spotted=seen;
        detain=close?detain+dt:0;
        if(detain>2&&!arrest){arrest=2.8f;holster();return;}
        if(!heat){
            search=quiet=0;
            if(!hurt&&health<100){pauseHeal+=dt;if(pauseHeal>.13f){health++;pauseHeal=0;}}
            return;
        }
        if(seen&&road.driving())lastVehicle=road.driver;
        if(seen||hot){hiddenTime=quiet=search=0;return;}
        hiddenTime+=dt;
        quiet+=dt*((s.feet-lastSeen).length()>radius()?2.6f:cover||crouch?1.55f:1.f);search=1;
        if(quiet>5.5f){heat=int(high(0,heat-4));quiet=0;if(!heat)search=0;}
    }
    float pauseHeal=0;
    void frame(State& s,float elapsed,unsigned keys,float dx,float dy,int cmd,float u,float v){
        float dt=limit(elapsed,0,.1f);
        if(!initialized)init(s);
        if(arrest){
            arrest=decay(arrest,dt);
            if(!arrest)recover(s);
            return;
        }
        wet=cmd&128;slow=cmd&256;
        if(meeting>=0){
            if(cmd&512)person[meeting].mood=int(high(-2,person[meeting].mood-1));
            if(cmd&1024)person[meeting].mood=int(low(2,person[meeting].mood+1));
            if(cmd&LeaveChat){meeting=-1;s.previous=keys;pause=6;}
            return;
        }
        if(!s.mapOpen&&s.mission.screen==Screen::Street&&!s.mission.inside()){
            if((cmd&Speak)&&!fist&&nearby>=0&&!gun&&!heat&&s.speakerNear()<0){
                meeting=nearby;score(Chats,1);person[meeting].visits++;person[meeting].yaw=face(s.feet-person[meeting].p);
                person[meeting].pace=0;s.velocity={};s.pending=0;hello=0;greeting=-1;return;
            }
            if(canArm(s)){
                if(cmd&Draw){if(gun)holster();else gun=lastGun;}
                if(cmd&Switch){lastGun=lastGun==1?2:1;gun=lastGun;reload=0;}
                if((cmd&Reload)&&gun&&gun<5&&book[gun+6]&&ammo[gun]<capacity[gun]&&!reload)reload=gun==1?1.18f:1.68f;
            }
        }
        bool reset=keys&Reset&&!(s.previous&Reset)&&!s.mission.fixedScene();
        if(s.mapOpen&&travelLocked())keys&=~Visit;
        bool travel=s.mapOpen&&keys&Visit;
        bool street=!s.mapOpen&&s.mission.screen==Screen::Street&&!s.mission.inside();
        V feet=s.feet,bike=s.bike;
        float bikeYaw=s.bikeYaw;
        bool mounted=s.seated;
        brace(s,cmd);
        if(crouch){keys&=~Run;if(cover&&gun&&!(cmd&8192))keys&=~(Forward|Back);}
        road.scan(s);
        if(racing()){
            keys&=~ClearPin;
            if(book[21]<3000)keys&=~(Forward|Back|Left|Right);
        }
        bool pull=road.nearby>=0&&road.atDoor(s)&&road.cars[road.nearby].automatic&&(keys&Run);
        bool used=street&&!reset&&(keys&Mount)&&!(s.previous&Mount)&&road.use(s);
        if(used&&!mounted&&road.driving()&&!pull)boardUnseen(road.driver);
        if(used&&pull&&road.driving()){
            incident(s,4,1);
            V outside;
            if(road.exitAt(s,outside)){
                int id=14;
                for(int j=15;j<Residents;j++)if((person[j].p-s.feet).length()>(person[id].p-s.feet).length())id=j;
                auto& b=person[id];b.p=outside;b.down=0;b.hp=1;b.fear=6;b.reaction=Flee;b.mood=-2;
            }
            alarm(s,s.feet,1400);
        }
        if(used){s.previous=keys;s.pending=0;holster();fist=0;}
        else if(street&&road.driving()&&!reset&&!(keys&~s.previous&(MapKey|Journal|BoardKey|(s.mission.finished()?unsigned(Replay):0u)))){
            road.drive(s,dt,keys,dx,dy,*this);s.previous=keys;
        }else{
            s.frame(dt,keys,dx,dy);
            if(road.driving()&&!s.seated)reset=true;
            if(!reset&&!travel&&street&&!road.driving()&&s.seated&&mounted&&s.feet.z<140)road.brush(s,bike,bikeYaw);
            else if(!reset&&!travel&&street&&!road.driving()&&s.feet.z<140&&road.occupied(s.feet,s.seated?40:26)){
                s.feet=feet;s.velocity={};s.throttle=0;
                s.seated=mounted;s.bike=bike;s.bikeYaw=s.course=bikeYaw;
            }
        }
        if(reset||travel||s.mission.inside()){
            if(reset){stash();StreetLife fresh;
                for(int k=0;k<32;k++)fresh.book[k]=book[k];
                *this=fresh;resume();init(s);}
            else if(travel||gun||heat){
                holster();fist=0;heat=0;hello=pause=0;nearby=meeting=greeting=-1;
                for(int j=Residents;j<Max;j++)person[j].present=false;
                road=Traffic{};road.init(s);
            }
            run=Streak{};
            return;
        }
        thrill(s,dt);
        if(!canArm(s)){holster();fist=0;cover=crouch=false;}
        if(s.mapOpen||s.mission.screen!=Screen::Street){nearby=greeting=-1;hello=0;return;}
        pause=decay(pause,dt);hello=decay(hello,dt);hot=decay(hot,dt);hurt=decay(hurt,dt);
        delay=decay(delay,dt);flash=decay(flash,dt);hit=decay(hit,dt);
        recoil=decay(recoil,dt*.12f);
        if(gun&&gun<5){
            if(!ammo[gun]&&book[gun+6]&&!reload)reload=gun==1?1.18f:1.68f;
            if(reload){reload=decay(reload,dt);if(!reload)refill();}
            s.yaw=s.look;aim(s,u,v,(cmd&Fire)!=0);
            greeting=-1;hello=0;
        }
        melee(s,cmd,dt);takeDrop(s);
        sprint(s,dt,feet);
        walk(s,dt);patrol(s,dt);clip(s);
        road.flow(s,dt,*this);road.scan(s);
    }
};
}
