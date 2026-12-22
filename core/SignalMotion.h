#pragma once
// Centimetres, radians, +X forward, +Y right, +Z up. No renderer or platform dependencies.
#ifdef __wasm__
extern "C" float sinf(float),cosf(float),atan2f(float,float);
#else
#include <cmath>
#endif
namespace Relay
{
constexpr float Pi=3.14159265f;
inline float low(float a,float b){return a<b?a:b;}
inline float high(float a,float b){return a>b?a:b;}
inline float limit(float x,float a,float b){return low(b,high(a,x));}
inline float absf(float v){return v<0?-v:v;}
inline float root(float v){
#ifdef __wasm__
    return __builtin_sqrtf(v);
#else
    return std::sqrt(v);
#endif
}
inline float wrap(float a){while(a>Pi)a-=2*Pi;while(a<-Pi)a+=2*Pi;return a;}
inline float ease(float t){t=limit(t,0,1);return t*t*(3-2*t);}
inline float fmix(float a,float b,float t){return a+(b-a)*t;}
// Step length in cm. Walking steps lengthen with speed more slowly than running
// strides do. Phase advances by pi per step, so a stance foot that slides back
// under the body by the distance travelled stays planted on the ground.
inline float stepLength(float speed,float run){
    const float v=limit(speed,0,900),walk=8.1f+4.89f*root(v),stride=35+.235f*v;
    return fmix(walk,stride,limit(run,0,1));
}
inline float runBlend(float speed){return ease((speed-268)/90);}
inline float advance(float phase,float distance,float speed,float run){
    return wrap(phase+distance*Pi/stepLength(speed,run));
}
struct V
{
    float x=0,y=0,z=0;
    V operator+(V b) const{return {x+b.x,y+b.y,z+b.z};}
    V operator-(V b) const{return {x-b.x,y-b.y,z-b.z};}
    V operator*(float k) const{return {x*k,y*k,z*k};}
    float dot(V a) const{return x*a.x+y*a.y+z*a.z;}
    V cross(V a) const{return {y*a.z-z*a.y,z*a.x-x*a.z,x*a.y-y*a.x};}
    float length() const{return root(dot(*this));}
    V unit() const{return *this*(1/high(length(),0.0001f));}
};
constexpr V Up{0,0,1};
inline V heading(float a){return {cosf(a),sinf(a),0};}
inline V mix(V a,V b,float t){return a+(b-a)*t;}
struct Block
{
    float x,y,dx,dy,height; // half extents, base on deck
    bool ledge;
    bool near(V p,float r)const{
        const float u=high(0,absf(x-p.x)-dx),v=high(0,absf(y-p.y)-dy);
        return u*u+v*v<r*r;
    }
};
}
namespace Relay {
#include "Conversations.inl"
#include "Neeram.inl"
enum Keys : unsigned { Forward=1,Back=2,Left=4,Right=8,Run=16,Climb=32,Mount=64,Reset=128,
    PanLeft=256,PanRight=512,PanUp=1024,PanDown=2048,MapKey=4096,Visit=8192,ClearPin=16384,SelectFirst=32768,Use=1u<<24,Leave=1u<<25,Replay=1u<<26,Talk=1u<<27,Journal=1u<<28,BoardKey=1u<<29 };
#include "Frequency.inl"
struct View {V eye,aim;};
struct State
{
    V feet{0,-40500,0},bike{48,-40349,0},velocity{},start{},finish{},lip{};
    float yaw=0,bikeYaw=0,look=0,pitch=.113f,climb=0,phase=0,clock=0,throttle=0,spin=0,lean=0;
    bool seated=false,air=false;
    float blocked=0;
    // Gait smoothing for the body only: stride amount, walking tempo, run blend, lean
    // into turns, lean with acceleration and the knee bend after a landing. Not saved.
    float stride=0,tempo=0,sprint=0,bend=0,surge=0,land=0,flight=0;
    // Getting on and off the motorbike: seconds into the move, seconds of it spent
    // walking up, where that began in the bike's frame, and the side used. Not saved.
    static constexpr float Board=.85f,Leave=.75f;
    float boarding=9,approach=0,fromYaw=0;
    V from{};
    int flank=-1,lead=1;
    float eager=0; // seconds spent stepping up to a ledge before climbing it
    // Rider and view smoothing: handlebar angle, foot down at rest, throttle wrist,
    // seated amount, and how far the view still has to glide. Not saved.
    float bar=0,prop=1,twist=0,saddle=0;
    V glide{};
    // The motorbike in play: climb rate, nose angle, way of travel while sliding, time
    // off the ground, hands thrown up in the air, and the shock of the last knock.
    float rise=0,nose=0,course=0,airtime=0,arms=0,jolt=0,grip=1;
    bool aloft=false,sliding=false;
    // The view on the motorbike: a height that lags behind a jump, so she visibly rises,
    // and a swing to the side with more room, so a raised wheel can be seen.
    float heave=0,swing=0;
    int side=1;
    int tune=0;                      // each step of reputation makes it faster
    unsigned knocks=0,landings=0;
    static constexpr float Fall=1400;
    float topSpeed()const{return 2400.f+tune*190;}
    float remainder=0,manualLook=0;
    unsigned previous=0,pending=0;
    static constexpr float Step=1.f/120, Radius=30, BikeRadius=96;
    Frequency mission{};
    bool mapOpen=false;
    int selected=0,waypoint=-1;
    int speakerNear()const{
        if(mission.inside()||seated||air||climb||feet.z>1)return -1;
        int best=-1;
        float radius=357;
        for(int i=0;i<PersonCount;i++){
            const float dist=(People[i].at-feet).length();
            if(dist<radius){radius=dist;best=i;}
        }
        return best;
    }
    int portrait()const{
        return mission.screen==Screen::Dialogue?mission.chat.topic().who:-1;
    }
    int nearest()const{
        int result=0;
        for(int i=1;i<PlaceCount;i++)if((feet-Places[i].at).length()<(feet-Places[result].at).length())result=i;
        return result;
    }
    void visit(int i){
        if(i<0||i>=PlaceCount)return;
        const unsigned held=previous;
        const Frequency story=mission;
        *this=State{};mission=story;previous=held;selected=i;
        feet=Places[i].at;
        look=bikeYaw=yaw=Places[i].angle;
        bike=feet+heading(yaw)*48+heading(yaw+Pi*.5f)*151;
    }
    static bool solid(V p,float radius){
        const auto& plan=town();
        const Cell& cell=plan.around(p);
        for(int i=0;i<cell.used;i++){
            const auto& b=plan.lots[cell.refs[i]];
            if((b.kind==Boundary||p.z+.05f<b.height) && b.near(p,radius))return true;
        }
        return false;
    }
    // Whether a lot stops something at p. Unlike solid(), a ramp only blocks where its
    // deck is a step up. The bike can clear ledges in the air but nothing taller.
    static bool stops(const Lot& b,V p,bool wheels){
        if(b.kind==Ramp)return b.deck(p)>p.z+(wheels?26:18);
        return b.kind==Boundary||(wheels&&!b.ledge)||p.z+.05f<b.height;
    }
    static bool barred(V p,float radius){
        const auto& plan=town();
        const Cell& cell=plan.around(p);
        for(int i=0;i<cell.used;i++){
            const auto& b=plan.lots[cell.refs[i]];
            if(b.near(p,radius)&&stops(b,p,false))return true;
        }
        return false;
    }
    // The bike is long and narrow: three discs from wheel to wheel. Says whether it
    // touches anything and, if asked, which way that pushes back.
    static constexpr float Half=58,Slim=36;
    static bool bumps(V at,float yaw,V* push=nullptr){
        const auto& plan=town();
        const V f=heading(yaw);
        for(int k=1;k>=-1;k--){
            const V p=at+f*(Half*k);
            const Cell& cell=plan.around(p);
            for(int i=0;i<cell.used;i++){
                const auto& b=plan.lots[cell.refs[i]];
                if(!b.near(p,Slim)||!stops(b,p,true))continue;
                if(push){
                    const float u=p.x-b.x,v=p.y-b.y;
                    V n{u-limit(u,-b.dx,b.dx),v-limit(v,-b.dy,b.dy),0};
                    if(n.length()<.5f)n=b.dx-absf(u)<b.dy-absf(v)?V{u<0?-1.f:1.f,0,0}:V{0,v<0?-1.f:1.f,0};
                    *push=n.unit();
                }
                return true;
            }
        }
        return false;
    }
    // Meet something at an angle and slide off it, or square on and stop. Returns true
    // when the bike should keep to its new course.
    bool glance(V n,float hit){
        const V go=heading(course)*(throttle<0?-1.f:1.f);
        const float into=high(0,-go.dot(n));
        if(into>.74f){
            if(hit>260)knock(hit);
            throttle*=hit>260?-.14f:0;
            return false;
        }
        const V along=(go+n*into).unit()*(throttle<0?-1.f:1.f);
        const float wall=atan2f(along.y,along.x);
        course=wrap(course+wrap(wall-course)*.5f);
        bikeYaw=wrap(bikeYaw+wrap(wall-bikeYaw)*.22f);
        throttle*=1-.05f*into;
        jolt=high(jolt,low(.2f,into*.12f+hit/12000));
        return true;
    }
    // The surface under the bike: road, ramp deck or the top of a ledge it has reached.
    static float surface(V p){
        float top=0;
        const auto& plan=town();
        const Cell& cell=plan.around(p);
        for(int i=0;i<cell.used;i++){
            const auto& b=plan.lots[cell.refs[i]];
            if(b.kind==Ramp&&b.near(p,8)){const float h=b.deck(p);if(h<p.z+30)top=high(top,h);}
            else if(b.ledge&&b.height<p.z+12&&b.near(p,40))top=high(top,b.height);
        }
        return top;
    }
    // How far the camera could back away, along a heading, before meeting a wall.
    float open(float way)const{
        const V from=bike+Up*120,dir=Up*.2f-heading(way);
        for(float r=60;r<560;r+=50)if(solid(from+dir*r,14))return r;
        return 560;
    }
    // A knock ends a run of tricks and shakes the view. Harder hits shake more.
    void knock(float speed){jolt=high(jolt,limit(speed/1500,.25f,1));knocks++;arms=0;}
    bool clear(V p) const{
        const V f=heading(bikeYaw);
        const V closest=bike+f*limit((p-bike).dot(f),-69,69);
        return !barred(p,Radius) && (p.z>109 || (V{p.x,p.y,0}-closest).length()>46);
    }
    bool canRide()const{return !air && !climb && absf(feet.z-bike.z)<40 && V{bike.x-feet.x,bike.y-feet.y,0}.length()<203;}
    bool busy()const{return boarding<approach+(seated?Board:Leave);}
    // How far a leg has swung over the seat: 0 beside the bike, 1 settled on it.
    float astride()const{
        return seated?limit((boarding-approach)/Board,0,1):1-limit(boarding/Leave,0,1);
    }
    // The bike leans into turns, onto the rider's left foot at rest and onto its side
    // stand when parked. Radians, positive toward +Y.
    float upright()const{return ease((astride()-.5f)/.4f);}
    float tilt()const{return fmix(-.15f,.46f*lean-.06f*prop,upright());}
    // The way round the bike to the spot beside its seat, in the bike's own frame.
    V beside()const{return {-20,flank*42.f,0};}
    V corner()const{return absf(from.y)<40?V{from.x>0?high(from.x,90):low(from.x,-90),flank*50.f,0}:from;}
    float walkUp()const{return (corner()-from).length()+(beside()-corner()).length();}
    V onTheWay(float gone)const{
        const V c=corner(),m=beside();
        const float a=(c-from).length(),b=(m-c).length();
        return gone<a?mix(from,c,gone/a):mix(c,m,limit((gone-a)/high(b,.01f),0,1));
    }
    // Which way she faces on the way there: where she is going, unless it is only a step
    // or two, and the bike's own way at the end. Adds up how far she turns in all.
    float facing(float gone,float* turned=nullptr)const{
        const V c=corner(),m=beside();
        const float a=(c-from).length(),all=a+(m-c).length(),far=ease((all-70)/90);
        const V one=a>1?c-from:m-c,two=m-c;
        const float first=wrap(atan2f(one.y,one.x)-fromYaw)*far;
        const float second=wrap(atan2f(two.y,two.x)-fromYaw-first)*far;
        const float last=wrap(-fromYaw-first-second);
        if(turned)*turned=absf(first)+absf(second)+absf(last);
        const float in=low(60,.4f*all),out=low(90,.55f*all);
        return fromYaw+first*ease(gone/high(in,.01f))+second*ease((gone-a+30)/60)+last*ease((gone-all+out)/high(out,.01f));
    }
    bool exitPoint(V& out)const{
        // Beside the seat first, on the left where the stand is, then further round.
        for(int i=-2;i<8;++i){
            const int k=i<0?i+2:i;
            const V p=bike+heading(bikeYaw+((k%2)?1.f:-1.f)*(1.57f+(k/2)*.76f))*(i<0?66.f:124.f);
            if(clear(p) && absf(p.y)<50000 && p.x> -50000&&p.x<70000){out=p;return true;}
        }
        return false;
    }
    bool ledge(V& dst,V& edge)const{
        if(seated || air || climb>0)return false;
        const V f=heading(yaw);
        const auto& plan=town();
        const Cell& cell=plan.around(feet);
        for(int i=0;i<cell.used;i++){
            const auto& b=plan.lots[cell.refs[i]];
            const float h=b.height-feet.z;
            if(!b.ledge || h<62 || h>160)continue;
            for(int k=0;k<4;++k){
                const V n=heading(k*Pi*.5f),side=Up.cross(n),d=V{b.x,b.y,0}-feet;
                const float dist=d.dot(n)-(k%2?b.dy:b.dx);
                if(n.dot(f)<.62f || dist<Radius-.2f || dist>98 ||
                   absf(d.dot(side))>(k%2?b.dx:b.dy)-Radius-2)continue;
                edge=feet+n*dist+Up*h;
                dst=edge+n*55;
                if(!solid(dst,Radius))return true;
            }
        }
        return false;
    }
    int prompt()const{
        V a,b;
        if(blocked>0 && absf(throttle)>30)return 5;
        if(climb||eager>0)return 4;
        if(busy())return 3;
        if(seated)return absf(throttle)>30?3:2;
        if(ledge(a,b))return 1;
        return canRide()?6:0;
    }
    float speed()const{return seated?absf(throttle):V{velocity.x,velocity.y,0}.length();}
    void tick(unsigned keys,unsigned pressed){
        clock+=Step;
        float x=float(bool(keys&Forward))-float(bool(keys&Back));
        float y=float(bool(keys&Right))-float(bool(keys&Left));
        look=wrap(look+Step*2.35f*(float(bool(keys&PanRight))-float(bool(keys&PanLeft))));
        pitch=limit(pitch+Step*1.5f*(float(bool(keys&PanDown))-float(bool(keys&PanUp))),-.32f,1.12f);
        blocked=high(0,blocked-Step);
        jolt=high(0,jolt-Step*2.6f);
        boarding=low(9,boarding+Step);
        saddle+=(float(seated)-saddle)*(Step*4.5f);
        glide=glide*(1-Step*5);
        if(climb>0){
            const float height=finish.z-start.z;
            climb+=Step/(.64f+.0032f*height+.0045f*high(0,height-120));
            const V base=lip-heading(yaw)*Radius;
            const V close=V{base.x,base.y,start.z};
            feet=mix(mix(start,close,ease(climb/.21f)),finish,ease((climb-.46f)/.54f));
            feet.z=start.z+(finish.z-start.z)*ease(climb/.61f)+8*sinf(Pi*low(1,climb));
            if(climb>=1){
                // Finish standing, with the leg left behind next to step.
                feet=finish;climb=0;stride=tempo=sprint=bend=surge=0;phase=lead?-.942f:2.199f;
            }
            return;
        }
        if(busy()){x=y=0;pressed&=~(Mount|Climb);}
        if(eager>0)pressed&=~Mount;
        if(pressed&Mount){
            if(seated){
                if(aloft || absf(throttle)>30 || !exitPoint(feet))blocked=1.1f;
                else{
                    blocked=0;yaw=bikeYaw;seated=false;throttle=0;lean=0;
                    stride=tempo=sprint=bend=surge=land=flight=0;
                    boarding=approach=0;glide=bike-feet;
                    flank=(feet-bike).dot(Up.cross(heading(bikeYaw)))<0?-1:1;
                }
            }else if(canRide()){
                const V f=heading(bikeYaw),d=feet-bike;
                from={d.dot(f),d.dot(Up.cross(f)),0};fromYaw=wrap(yaw-bikeYaw);
                flank=from.y>12?1:-1;
                float turned=0;facing(0,&turned);
                boarding=0;approach=limit(walkUp()/250+.09f*turned,.1f,1.35f);
                seated=true;yaw=course=bikeYaw;grip=1;velocity={};glide=d;feet=bike;
                bar=twist=surge=0;prop=1;
            }
        }
        if(seated){
            const float before=throttle;
            const bool brake=keys&Climb,shift=(keys&Run)&&!busy();
            // Brake while turning at speed and the back wheel steps out.
            sliding=!aloft&&brake&&y!=0&&absf(throttle)>(sliding?330:560);
            const float top=topSpeed()*(nose>.25f&&!aloft?.78f:1.f),pull=limit(throttle/top,0,1);
            const float target=brake?0:x>0?top:x<0?-285.f:0;
            const float accel=aloft?0:sliding?430.f:brake || throttle*x<0?1750.f:x>0?940-690*pull*pull:x<0?595.f:330.f;
            throttle+=limit(target-throttle,-accel*Step,accel*Step);
            // With power on she can always paddle the bike round, even against a wall.
            const float moving=x&&!aloft&&absf(throttle)<118?x*118:throttle;
            const float steer=y*limit(moving/205,-1,1),held=throttle/884;
            const float faced=bikeYaw;
            bikeYaw=wrap(bikeYaw+steer*Step*2.15f/root(1+held*held)*(aloft?.3f:sliding?1.8f-1.1f*low(1,absf(wrap(bikeYaw-course))):nose>.25f?.5f:1.f));
            if(bumps(bike,bikeYaw)&&!bumps(bike,faced))bikeYaw=faced;
            lean+=(steer*limit(absf(throttle)/850,0,1)*(aloft?.5f:1.f)-lean)*Step*6;
            // Tyres pull the bike the way it points, slowly while it slides.
            const float slip=wrap(bikeYaw-course);
            grip=sliding?high(.05f,grip-Step*7):low(1,grip+Step*1.9f);
            if(!aloft)course=wrap(course+slip*low(1,Step*(1.7f+24*grip*grip)));
            // Shift lifts the front wheel under power, and throws both hands up in the air.
            const bool wheelie=shift&&x>0&&!brake&&throttle>150;
            const float want=aloft?atan2f(rise,high(absf(throttle),200))*.8f+(shift?.06f:0):
                wheelie?.66f*limit((throttle-150)/300,0,1):brake&&throttle>250&&!sliding?-.05f:0;
            nose+=(want-nose)*Step*(aloft?4.f:want>nose?3.6f:5.2f);
            arms+=(float(aloft&&shift&&airtime>.12f)-arms)*Step*(shift?9.f:12.f);
            if(manualLook<=0 && (absf(throttle)>40||busy())) look=wrap(look+wrap(bikeYaw-look)*Step*4);
            const V next=bike+heading(course)*(Step*throttle);
            V push;
            if(!bumps(next,bikeYaw,&push)){bike=next;spin=wrap(spin+Step*throttle/31);}
            else if(glance(push,absf(throttle))){
                const V off=bike+heading(course)*(Step*throttle)+push*.9f;
                if(!bumps(off,bikeYaw)){bike=off;spin=wrap(spin+Step*throttle/31);}
            }
            // Follow the ground, or fly when it drops away faster than the bike can fall.
            const float ground=surface(bike),drop=rise-Fall*Step,flown=bike.z+drop*Step;
            if(flown>ground+.05f){aloft=true;rise=drop;bike.z=flown;airtime+=Step;}
            else{
                if(aloft){
                    aloft=false;landings++;land=limit(-rise/950,.12f,1);jolt=high(jolt,land*.4f);
                    // Hands still in the air at touchdown: that hurts.
                    if(arms>.45f){knock(900);throttle*=.45f;}
                }
                rise=(ground-bike.z)/Step;bike.z=ground;airtime=0;
                if(rise<-700)rise=0;
            }
            feet=bike;yaw=bikeYaw;
            heave+=(bike.z-heave)*(Step*(aloft?2.4f:6.5f));
            const float show=manualLook>0?0:aloft?.4f:nose>.25f?.52f:0;
            if(show>0&&absf(swing)<.04f)side=open(look+.5f)>open(look-.5f)+40?1:-1;
            swing+=(show*side-swing)*(Step*(show>0?2.6f:3.4f));
            stride=tempo=sprint=bend=flight=0;land=high(0,land-Step*2.6f);
            const float v=absf(throttle);
            // Bars turn into a corner, and against a slide.
            const float turn=y*low(.32f,.62f*atan2f(132*2.15f/(root(1+held*held)*high(v,205)),1));
            bar+=((sliding?limit(-slip*.8f,-.32f,.32f):turn*(nose>.25f?.4f:1.f))-bar)*(Step*6);
            prop+=(float(v<55&&!aloft)-prop)*(Step*(v<55&&!aloft?5.f:8.f));
            twist+=(float(x>0&&!(keys&Climb))-twist)*(Step*8);
            surge+=(limit((throttle-before)*(before<0?-1.f:1.f)/(Step*1100),-1,1)-surge)*(Step*6);
            return;
        }
        const V f=heading(look);
        V input=(f*x+Up.cross(f)*y).unit();
        const float heading0=yaw,pace0=speed();
        if(x||y)yaw=wrap(yaw+limit(wrap(atan2f(input.y,input.x)-yaw),-Step*10,Step*10));
        if(((pressed&Climb)||eager>0) && ledge(finish,lip)){
            const V gap=finish-feet;
            const float facing=atan2f(gap.y,gap.x);
            pressed&=~Climb;eager+=Step;
            // Within arm's reach, climb. Otherwise step up to the wall first.
            if(V{gap.x,gap.y,0}.length()<102 || eager>.55f){
                start=feet;velocity={};climb=.001f;lead=cosf(phase)>0;yaw=facing;eager=0;return;
            }
            yaw=wrap(yaw+limit(wrap(facing-yaw),-Step*10,Step*10));input=heading(facing);
        }else eager=0;
        if((pressed&Climb)&&!air){air=true;velocity.z=408;}
        const V delta=input*((keys&Run)?578.f:246.f)-V{velocity.x,velocity.y,0};
        const V inc=delta.unit()*low(delta.length(),(air?850.f:2450.f)*Step);
        velocity=velocity+inc;
        const V old=feet;
        V next=feet;next.x+=velocity.x*Step;
        if(clear(next)||(!clear(feet)&&!barred(next,Radius)))feet=next;else velocity.x=0;
        next=feet;next.y+=velocity.y*Step;
        if(clear(next)||(!clear(feet)&&!barred(next,Radius)))feet=next;else velocity.y=0;
        const float pace=speed();
        gait(pace,wrap(yaw-heading0)/Step,(pace-pace0)/Step,Step);
        if(!air)phase=advance(phase,(feet-old).length(),tempo,sprint);
        float floorZ=0;
        const auto& plan=town();
        const Cell& cell=plan.around(feet);
        for(int i=0;i<cell.used;i++){
            const auto& b=plan.lots[cell.refs[i]];
            if(b.ledge && b.height<=feet.z+.05f && b.near(feet,Radius))floorZ=high(floorZ,b.height);
            if(b.kind==Ramp && b.near(feet,4) && b.deck(feet)<=feet.z+18)floorZ=high(floorZ,b.deck(feet));
        }
        const bool flying=air;
        const float fall=velocity.z;
        velocity.z-=1450*Step;
        feet.z+=velocity.z*Step;
        air=feet.z>floorZ;
        if(!air){feet.z=floorZ;velocity.z=0;}
        land=high(0,land-Step*3.4f);
        if(flying&&!air)land=limit(-fall/620,0,1);
        flight=air?flight+Step:0;
    }
    // Ease the gait toward the current speed. Tempo and run blend hold while the body
    // comes to rest, so the stride keeps its length and the feet settle in place.
    void gait(float pace,float turnRate,float accel,float dt){
        const float target=limit(pace/45,0,1);
        stride+=(target-stride)*low(1,dt*(target>stride?10.f:4.6f));
        if(pace>5){tempo+=(pace-tempo)*low(1,dt*8);sprint+=(runBlend(pace)-sprint)*low(1,dt*6);}
        const float into=limit(turnRate*pace/981*(.12f+.25f*sprint),-.2f,.2f);
        bend+=(into-bend)*low(1,dt*7);
        surge+=(limit(accel/2450*.09f,-.06f,.09f)-surge)*low(1,dt*5);
    }
    void roomSpawn(){
        feet=RoomBase+V{0,300,0};yaw=look=-Pi*.5f;pitch=.125f;velocity={};
        climb=throttle=lean=0;seated=air=mapOpen=false;waypoint=-1;mission.chat.guide=-1;
    }
    void frame(float dt,unsigned keys,float dx=0,float dy=0){
        if((keys&Reset) && !(previous&Reset)&&!mission.fixedScene()){
            mission.leaveScene();if(mission.inside())roomSpawn();else visit(0);
            previous=keys;return;
        }
        const unsigned pressed=keys&~previous;
        if((pressed&Replay)&&mission.finished()&&!mapOpen&&(mission.screen==Screen::Street||mission.screen==Screen::Ending)){*this=State{};previous=keys;return;}
        if((pressed&BoardKey)&&mission.finished()&&!mapOpen&&(mission.screen==Screen::Ending||mission.screen==Screen::Street)){
            mission.stage=14;mission.ch.outcome=0;mission.screen=Screen::Street;roomSpawn();previous=keys;return;
        }
        if(mission.screen!=Screen::Street){
            const bool below=mission.inside();
            const int oldTrack=mission.ch.track;
            mission.modal(limit(dt,0,.10f),keys,pressed);
            if(oldTrack!=mission.ch.track)waypoint=-1;
            if(!below&&mission.inside())roomSpawn();
            if(below&&!mission.inside()){
                feet={16690,-43600,0};velocity={};yaw=look=Pi*.5f;pitch=.113f;
                if(!clear(feet))visit(2);
            }
            previous=keys;pending=0;return;
        }
        if(!mapOpen&&(pressed&BoardKey)){
            mission.screen=Screen::Board;mission.error=0;previous=keys;pending=0;return;
        }
        if(!mapOpen && (pressed&Journal)&&!mission.inside()){
            mission.screen=Screen::Notes;previous=keys;pending=0;return;
        }
        if(!mapOpen && (pressed&Talk) && speakerNear()>=0){
            const int who=speakerNear();
            velocity={};mission.open(mission.chat.freeTopic(who,mission.stage));
            if(mission.chat.guide==who)mission.chat.guide=-1;
            previous=keys;pending=0;return;
        }
        if(!mapOpen && (pressed&Use) && !seated && !air && !climb && mission.ready(feet)){
            velocity={};mission.enter();previous=keys;pending=0;return;
        }
        if(mission.inside()){
            previous=keys;pending=0;dt=limit(dt,0,.1f);
            look=wrap(look+dx+dt*2.35f*(float(bool(keys&PanRight))-float(bool(keys&PanLeft))));
            pitch=limit(pitch+dy+dt*1.5f*(float(bool(keys&PanDown))-float(bool(keys&PanUp))),-.26f,.65f);
            const V f=heading(look);
            const V v=(f*(float(bool(keys&Forward))-float(bool(keys&Back)))+Up.cross(f)*(float(bool(keys&Right))-float(bool(keys&Left)))).unit();
            const V old=feet;
            const float heading0=yaw,pace0=speed();
            if(v.length()>0)yaw=atan2f(v.y,v.x);
            for(int i=0;i<6;i++){
                const V step=v*(dt*(keys&Run?64.f:41.f));
                if(roomClear(feet+V{step.x,0,0},Radius))feet.x+=step.x;
                if(roomClear(feet+V{0,step.y,0},Radius))feet.y+=step.y;
            }
            velocity=(feet-old)*(1/high(dt,.001f));
            const float pace=speed(),gap=high(dt,.001f);
            gait(pace,wrap(yaw-heading0)/gap,(pace-pace0)/gap,dt);
            phase=advance(phase,(feet-old).length(),tempo,sprint);
            return;
        }
        if(pressed&MapKey){
            mapOpen=!mapOpen;
            if(mapOpen)selected=mission.chat.guide>=0?People[mission.chat.guide].stop:waypoint>=0?waypoint:mission.finished()?nearest():mission.task().mapStop;
            pending=0;previous=keys;return;
        }
        if(mapOpen){
            previous=keys;
            for(int i=0;i<PlaceCount;i++)if(pressed&(SelectFirst<<i))selected=i;
            if(pressed&PanUp)selected=(selected+PlaceCount-1)%PlaceCount;
            if(pressed&PanDown)selected=(selected+1)%PlaceCount;
            if(pressed&Climb){mission.chat.guide=-1;waypoint=selected;mapOpen=false;}
            if(pressed&ClearPin){mission.chat.guide=-1;waypoint=-1;mapOpen=false;}
            if(pressed&Visit)visit(selected);
            return;
        }
        manualLook-=dt;
        if(absf(dx)>.0001f || (keys&(PanLeft|PanRight)))manualLook=1.7f;
        pending|=keys&~previous; previous=keys;
        look=wrap(look+dx);pitch=limit(pitch+dy,-.32f,1.12f);
        remainder+=limit(dt,0,.10f);
        while(remainder>=Step){
            tick(keys,pending);pending=0;remainder-=Step;
        }
    }
    View view() const{
        if(mission.posted())return {{-33810,-45460,199},{-33810,-45980,68}};
        if(mission.cutaway()>=0){
            const auto& actor=People[mission.cutaway()];
            V face=heading(actor.facing);
            return {actor.at+face*266+Up*156+Up.cross(face)*34,actor.at+Up*99};
        }
        if(mission.shopScene())return {{647,-40320,178},{648,-39964,97}};
        if(mission.inside()&&mission.screen==Screen::Scene){
            if(mission.scene==SceneId::Log)return {RoomBase+V{-204,45,182},RoomBase+V{-490,-278,125}};
            if(mission.scene==SceneId::Switch||mission.scene==SceneId::Aerial||mission.scene==SceneId::Heart)
                return {RoomBase+V{407,-61,229},RoomBase+V{400,-258,102}};
            return {RoomBase+V{-60,-194,206},RoomBase+V{-20,-443,130}};
        }
        if(portrait()>=0){
            const Witness& w=People[portrait()];
            const V face=heading(w.facing);
            return {w.at+face*102+Up*152+Up.cross(face)*15, w.at+Up*137};
        }
        V aim=feet+glide+Up*(111+9*saddle);
        if(seated)aim.z+=.66f*(heave-bike.z);
        // Lower and further back in the air, to see the drop under the wheels.
        const float tip=seated?pitch-.05f*absf(swing):pitch;
        const V dir=Up*sinf(tip)-heading(look+swing*saddle)*cosf(tip);
        const float motion=limit(speed()/(seated?1250.f:560.f),0,1);
        const float rush=seated?limit((speed()-1250)/2100,0,1):0;
        float reach=fmix(310.f+35.f*motion,468.f+64.f*motion+70*rush+80*absf(swing),saddle);
        // Cushion the camera above the hips. Very small gait displacements
        // leave aiming steady while keeping the weight of a running step.
        if(!seated&&!air&&climb<=0){
            // Lowest just after each heel strike, shifted over the stance foot.
            aim.z+=motion*1.18f*cosf(phase*2.f);
            aim=aim-Up.cross(heading(look))*(motion*1.65f*cosf(phase));
        }
        for(float s=8;s<=reach;s+=4){
            const V q=aim+dir*s;
            if(q.z<12 || (mission.inside()?(!roomClear(q,14)||q.z>390):solid(q,14))){reach=s-4;break;}
        }
        return {aim+dir*reach,aim};
    }
};
}
