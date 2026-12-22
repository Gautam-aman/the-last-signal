// The fun has to be fair. Rides every ramp, reaches every stray signal, and checks that
// tricks pay, knocks cost, dares move on, reputation counts and older saves still load.
#include "StreetLife.h"
#include "SignalSave.h"
#include <cassert>
#include <cmath>
#include <cstdio>
#include <initializer_list>
using namespace Relay;
using L=StreetLife;
static void astride(State& s,V at,float yaw,float speed=0){
    s.bike=s.feet=at;s.bikeYaw=s.course=s.yaw=s.look=yaw;s.seated=true;s.throttle=speed;s.boarding=9;s.aloft=false;s.rise=s.nose=s.arms=s.airtime=0;s.grip=1;
}
struct Told {int landed[L::TrickCount]={},banked=0,lost=0,dares=0,ranks=0,found=0;float cash=0,jump=0,wheelie=0;};
static void go(State& s,L& l,unsigned keys,float seconds,Told& t,unsigned& seen){
    for(float q=0;q<seconds-.001f;q+=1/60.f){
        l.frame(s,1/60.f,keys,0,0,0,0,0);
        assert(l.noted-seen<=unsigned(L::Notes));
        for(;seen<l.noted;seen++){
            const auto& e=l.notes[seen%L::Notes];
            if(e.kind==L::Landed){t.landed[int(e.a)]++;if(e.a==L::Jump)t.jump=std::fmax(t.jump,e.b);if(e.a==L::Wheelie)t.wheelie=std::fmax(t.wheelie,e.b);}
            if(e.kind==L::Banked){t.banked++;t.cash+=e.a;}
            if(e.kind==L::Lost)t.lost++;
            if(e.kind==L::DareDone)t.dares++;
            if(e.kind==L::RankUp)t.ranks++;
            if(e.kind==L::Found)t.found++;
        }
    }
}
// An empty street, so nothing but the test decides what happens.
static void clearRoads(L& l){for(auto& c:l.road.cars){c.p={100000,100000,0};c.automatic=false;c.speed=0;}for(auto& b:l.person)b.present=false;}
int main(){
    // Every ramp, slow and fast, first bike and best bike: a real jump, and a clean landing.
    float shortest=1e9f,furthest=0;
    for(const Kicker& k:Kickers)for(int tune:{0,5})for(float from:{900.f,1700.f,2700.f}){
        State s;const V w=Lot::way(k.way);astride(s,V{k.x,k.y,0}-w*from,atan2f(w.y,w.x));s.tune=tune;
        assert(!State::bumps(s.bike,s.bikeYaw));
        V off{};bool up=false,down=false;
        for(int i=0;i<900&&!down;i++){s.tick(Forward,0);if(s.aloft&&!up){up=true;off=s.bike;}down=up&&!s.aloft;}
        assert(up&&down&&!s.knocks&&s.bike.z==0);
        const float far=(s.bike-off).length()*.01f;shortest=std::fmin(shortest,far);furthest=std::fmax(furthest,far);
    }
    printf("  %d ramps: jumps from %.0f to %.0f m, no crashes\n",KickerCount,shortest,furthest);
    assert(shortest>9&&furthest>20);
    // Every signal can be had: on foot, by climbing, or by jumping through it.
    int ground=0,ledges=0,air=0;
    for(int i=0;i<L::SignalCount;i++){
        L l;State s;l.init(s);clearRoads(l);Told t;unsigned seen=0;s.bike={2000,-40700,0};
        const V at=L::signal(i);
        if(at.z==0){assert(!State::barred(at,40));s.feet=at+V{60,0,0};go(s,l,0,.1f,t,seen);ground++;}
        else if(at.z<130){
            const auto& plan=town();const Cell& cell=plan.around(at);const Lot* top=nullptr;
            for(int c=0;c<cell.used;c++){const auto& b=plan.lots[cell.refs[c]];if(b.ledge&&b.near(at,1)&&std::fabs(b.height-at.z)<1)top=&b;}
            assert(top);
            for(int k=0;k<4&&!t.found;k++){
                const V f=heading(k*Pi*.5f);const float half=k%2?top->dy:top->dx,across=k%2?top->dx:top->dy;
                for(float side=0;side<across-40&&!t.found;side+=60)for(int sign:{1,-1}){
                    State q;q.bike={2000,-40700,0};q.feet=V{at.x,at.y,0}-f*(half+60)+Up.cross(f)*(side*sign);q.yaw=q.look=k*Pi*.5f;
                    if(State::barred(q.feet,30))continue;
                    l.climbing=false;go(q,l,Climb,.02f,t,seen);go(q,l,0,2,t,seen);
                    if(q.feet.z<at.z-1)continue;
                    q.look=atan2f(at.y-q.feet.y,at.x-q.feet.x);go(q,l,Forward,2,t,seen);
                    if(t.found)break;
                }
            }
            ledges++;
        }else{
            for(const Kicker& k:Kickers){
                const V w=Lot::way(k.way),d=at-V{k.x,k.y,0};
                if(d.dot(w)<0||d.dot(w)>1500||std::fabs(d.dot(Up.cross(w)))>150)continue;
                astride(s,V{k.x,k.y,0}-w*1700,atan2f(w.y,w.x));go(s,l,Forward,4,t,seen);
            }
            air++;
        }
        if(!t.found)printf("  signal %d at %.0f,%.0f,%.0f was not reached\n",i,at.x,at.y,at.z);
        assert(t.found==1&&l.heard(i)&&l.signalsFound()==1);
    }
    printf("  %d signals: %d on the ground, %d up on ledges, %d in the air\n",L::SignalCount,ground,ledges,air);
    // A run on the back lane: wheelie, jump, hands in the air, let it settle, get paid.
    {
        L l;State s;l.init(s);clearRoads(l);Told t;unsigned seen=0;l.book[24]=0xffffff;
        go(s,l,0,.05f,t,seen);const unsigned cash=l.book[0];
        astride(s,{-3300,-38500,0},0);
        go(s,l,Forward,1,t,seen);go(s,l,Forward|Run,1.2f,t,seen);go(s,l,Forward,.2f,t,seen);
        while(!s.aloft)go(s,l,Forward,1/60.f,t,seen);
        go(s,l,Forward|Run,.55f,t,seen);go(s,l,Forward,.5f,t,seen);
        assert(!s.aloft&&!s.knocks);
        assert(l.run.pot>100&&l.run.mult>=3);
        go(s,l,0,4.5f,t,seen);
        printf("  run: wheelie %.0f m, jump %.0f m, hands free %d, banked Rs %.0f\n",t.wheelie,t.jump,t.landed[L::NoHands],t.cash);
        assert(t.landed[L::Wheelie]&&t.landed[L::Jump]==1&&t.landed[L::NoHands]==1&&t.banked==1&&!t.lost&&t.cash>30);
        assert(l.book[0]>=cash+unsigned(t.cash)&&l.book[26]>0&&(l.book[27]&65535)>90);
        assert(t.dares>=1&&l.book[25]>=1);
    }
    // Hands still up at touchdown: the run is lost.
    {
        L l;State s;l.init(s);clearRoads(l);Told t;unsigned seen=0;l.book[24]=0xffffff;
        astride(s,{-2500,-38500,0},0);
        while(!s.aloft)go(s,l,Forward,1/60.f,t,seen);
        while(s.aloft)go(s,l,Forward|Run,1/60.f,t,seen);
        assert(s.knocks==1&&s.speed()<1100&&!t.landed[L::NoHands]&&!t.landed[L::Jump]&&!t.banked&&!l.run.pot);
    }
    // Pass a parked car with a hand's width to spare: a close call. Clip it: a knock.
    for(int hit=0;hit<2;hit++){
        L l;State s;l.init(s);clearRoads(l);Told t;unsigned seen=0;l.book[24]=0xffffff;
        go(s,l,0,.05f,t,seen);
        auto& car=l.road.cars[0];car.model=0;car.p={1500,-40650,0};car.yaw=0;
        astride(s,{-1200,-40650-car.halfWidth()-(hit?-30.f:84.f),0},0,1500);
        // Nothing counts until she is safely past.
        while(s.feet.x<1450&&!s.knocks)go(s,l,Forward,1/60.f,t,seen);
        assert(!t.landed[L::CloseCall]);
        go(s,l,Forward,1,t,seen);
        if(hit)assert(s.knocks>0&&!t.landed[L::CloseCall]&&!l.run.pot);else assert(t.landed[L::CloseCall]==1&&!s.knocks);
    }
    // Clean over the roof of one parked past a ramp.
    {
        L l;State s;l.init(s);clearRoads(l);Told t;unsigned seen=0;l.book[24]=0xffffff;
        auto& car=l.road.cars[0];car.model=4;car.p={1000,-38500,0};car.yaw=Pi*.5f;
        astride(s,{-2700,-38500,0},0);go(s,l,Forward,4.2f,t,seen);
        assert(t.landed[L::CarHop]==1&&t.landed[L::Jump]==1&&!s.knocks);
    }
    // Slide: the tail steps out, the bike turns tighter, and it straightens up after.
    {
        State s;astride(s,{52500,-40900,0},0,1700);float out=0;
        for(int i=0;i<70;i++){s.tick(Climb|Right,0);out=std::fmax(out,std::fabs(wrap(s.bikeYaw-s.course)));}
        assert(s.sliding&&out>.3f&&out<1&&s.throttle>1200);
        for(int i=0;i<60;i++)s.tick(Forward,0);
        assert(!s.sliding&&std::fabs(wrap(s.bikeYaw-s.course))<.06f&&!s.knocks);
    }
    // Brush a wall at a shallow angle and she keeps going. Ride straight at it and she stops.
    for(float angle:{.35f,Pi*.5f}){
        State s;astride(s,{-3000,-41500,0},-angle,1500);
        int scraped=0;for(int i=0;i<150;i++){s.tick(Forward,0);scraped+=s.jolt>0&&!s.knocks;}
        if(angle<1)assert(!s.knocks&&s.throttle>1200&&s.feet.x>-1600&&scraped>10);
        else assert(s.knocks>=1&&std::fabs(s.throttle)<900);
    }
    // Reputation: every rank is reachable, and each one makes the bike faster.
    {
        L l;State s;l.init(s);clearRoads(l);Told t;unsigned seen=0;float top=0;
        for(int r=0;r<L::Ranks;r++){l.book[25]=unsigned(L::rankAt(r));go(s,l,0,.02f,t,seen);assert(l.rank()==r&&s.tune==r&&s.topSpeed()>top);top=s.topSpeed();}
        assert(top*.036f>115);
        // Dares never repeat side by side, always have a goal, and survive being packed.
        for(int n=0;n<400;n++){
            for(int i=0;i<3;i++){const auto a=l.slot(i);assert(a.id>=0&&a.id<L::MeasureCount&&l.goal(a)>0&&l.reward(a)>0);for(int j=0;j<i;j++)assert(l.slot(j).id!=a.id);}
            const auto a=l.slot(n%3);const unsigned before=l.book[25];
            l.score(a.id,float(l.goal(a))+1);assert(l.book[25]==before+1||before>=9999);
        }
        const auto a=l.slot(0);assert(l.swap(0)&&l.slot(0).id!=a.id&&!l.swap(3));
    }
    // Nose against a wall, she can still turn the bike and ride away.
    for(unsigned way:{Left,Right}){
        State s;astride(s,{-3000,-41500,0},-Pi*.5f,1500);
        for(int i=0;i<150;i++)s.tick(Forward,0);
        assert(s.speed()<30);const V stuck=s.bike;
        for(int i=0;i<300;i++)s.tick(Forward|way,0);
        assert((s.bike-stuck).length()>350&&s.throttle>500&&s.knocks<3);
    }
    // People hear the bike and leap clear. Someone with nowhere to go is only knocked over.
    {
        // On the flat, then in the landing zone of a ramp.
        int clear=0;
        for(int jump=0;jump<2;jump++)for(int lane=-60;lane<=60;lane+=20)for(float v:{700.f,1500.f,2400.f,3300.f}){
            L l;State s;l.init(s);clearRoads(l);Told t;unsigned seen=0;go(s,l,0,.05f,t,seen);
            auto& b=l.person[20];b.present=true;b.p={jump?3000.f:4200.f,-38500.f+lane,0};b.fear=b.down=b.stagger=0;
            astride(s,{jump?-1500.f:700.f,-38500,0},0,v);s.tune=5;l.book[25]=36;
            float nearest=1e9f;
            for(int i=0;i<60*8&&s.feet.x<4700;i++){go(s,l,s.throttle<v?Forward:0,1/60.f,t,seen);nearest=std::fmin(nearest,std::hypot(b.p.x-s.feet.x,b.p.y-s.feet.y));}
            clear+=!s.knocks&&!b.stagger;
            assert(nearest>60);
        }
        assert(clear==56);
        L l;State s;l.init(s);clearRoads(l);Told t;unsigned seen=0;go(s,l,0,.05f,t,seen);
        auto& b=l.person[20];b.present=true;b.p={2400,-38500,0};b.leap=9;b.aside={};
        astride(s,{1200,-38500,0},0,1400);l.run.pot=200;
        while(!s.knocks&&s.feet.x<3000)go(s,l,0,1/60.f,t,seen);
        go(s,l,0,1/60.f,t,seen);
        assert(s.knocks==1&&b.stagger>.5f&&!b.down&&b.hp==1&&!l.heat&&s.speed()<800&&!l.run.pot);
    }
    // Her phone can bring the bike to a clear spot beside her, anywhere she can stand.
    {
        int brought=0,asked=0;
        for(const Stop& p:Places){
            L l;State s;l.init(s);s.feet=p.at;s.look=p.angle;s.bike={2000,-40700,0};
            for(int i=0;i<Traffic::Count;i++)if(l.road.cars[i].near(s.feet,60))l.road.cars[i].p={100000,0,0};
            asked++;if(!l.fetch(s))continue;
            brought++;assert(!State::bumps(s.bike,s.bikeYaw)&&s.canRide()==((s.bike-s.feet).length()<203)&&(s.bike-s.feet).length()<360);
        }
        assert(brought==asked);
    }
    // The view hangs back as she leaves a ramp, so she rises in the frame, and settles after.
    {
        State s;astride(s,{-2700,-38500,0},0);float lift=0,swung=0;
        for(int i=0;i<700;i++){s.tick(Forward,0);const View v=s.view();
            lift=std::fmax(lift,s.bike.z+120-v.aim.z);swung=std::fmax(swung,std::fabs(s.swing));
            assert(v.eye.z>11&&!State::solid(v.eye,8)&&!(std::fabs(s.swing)>.55f));}
        assert(lift>60&&swung>.2f&&s.swing<.02f&&std::fabs(s.heave)<2);
    }
    // Damaged or older slots are dealt afresh.
    {L l;State s;l.init(s);l.book[28]=31;Told t;unsigned seen=0;go(s,l,0,.05f,t,seen);for(int i=0;i<3;i++)assert(i==0?l.slot(0).id==-1||l.slot(0).id>=0:l.slot(i).id>=0);}
    // A save from before the ramps, with the bike or Meera standing where one is now.
    for(const Kicker& k:Kickers)for(int who=0;who<3;who++){
        Recording tape;State s;s.bike=who==0?V{k.x+40,k.y,0}:V{2000,-40700,0};s.feet=who==1?V{k.x,k.y+30,0}:who==2?s.bike:V{0,-40500,0};
        if(who==2){s.bike=s.feet=V{k.x,k.y,0};s.seated=true;}
        tape.capture(s,1,1);State back;assert(tape.decode(back));
        assert(!State::bumps(back.bike,back.bikeYaw)&&back.seated==(who==2));
        if(who!=2)assert(back.clear(back.feet));
    }
    puts("PASS ramps, stray signals, runs, close calls, dares, reputation and older saves");
}
