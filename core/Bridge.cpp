#include "SignalSave.h"
#include "Optics.h"
#include "SignalShapes.h"
#include "SignalAudio.h"
#include "MeeraPose.h"
#include "StreetLife.h"
static Relay::State Player;
static Relay::StreetLife Life;
static Relay::Performer Stage;
static float buffer[20000*17];
static int count=0;
static void add(void*,const Relay::Part& p){
    if(count>=20000)__builtin_trap();
    float* out=buffer+17*count++;
    *out++=float(p.form);*out++=float(p.color);
    Relay::V data[]={p.p,p.size,p.axes.x,p.axes.y,p.axes.z};
    for(Relay::V v:data){*out++=v.x;*out++=v.y;*out++=v.z;}
}
extern "C" {
static Relay::Recording Tape;
unsigned* wallet(){return Life.book;}
int order(int op,int arg){
    if(op==0){Life.resume();return 1;}
    if(op==6){Life.stash();return 1;}
    if(op==5)return Life.shop(arg);
    if(op==8)return Life.swap(arg);
    if(op==9)return Life.fetch(Player);
    if(op==7)return Life.grid(Player);
    if(op==3||op==4)return Life.work(op,arg);
    if(op==2)return Life.equip(Player,arg);
    if(op==1)return Life.garage(Player,arg);
    return 0;
}
unsigned char* tapeData(){return Tape.bytes;}
int tapeSize(){return Relay::SaveBytes;}
int record(unsigned revision,unsigned timestamp){Life.stash();if(!Life.road.driving())return Tape.capture(Player,revision,timestamp);
    Relay::State saved=Player;saved.seated=false;saved.throttle=0;
    if(!Life.road.exitAt(Player,saved.feet))saved.feet=Life.road.driver==33?Relay::Places[1].at:Player.feet;
    return Tape.capture(saved,revision,timestamp);}
int restore(){if(!Tape.decode(Player))return 0;Life=Relay::StreetLife{};return 1;}
int inspect(int index){
    Relay::State tmp;
    if(!Tape.decode(tmp))return -1;
    switch(index){
        case 0:return tmp.mission.stage;
        case 1:return tmp.nearest();
        case 2:return Tape.clues();
        default:return tmp.seated;
    }
}
const char* message(int i){
    if(i>=100&&i<100+Relay::PlaceCount)return Relay::Places[i-100].title;
    if(i>=120&&i<120+Relay::TaskCount)return Relay::Route[i-120].title;
    if(i==140){Relay::State snap;if(Tape.decode(snap))return snap.mission.finished()?snap.mission.progress(0):snap.mission.task().title;return "";}
    const auto& f=Player.mission;
    const auto& chat=f.chat;
    if(i>=40 && i<55)return chat.note(i-40);
    if(i>=60 && i<65)return Relay::People[i-60].name;
    if(i>=70 && i<75)return Relay::People[i-70].where;
    if(i>=80 && i<85)return Relay::Places[Relay::People[i-80].stop].title;
    switch(i){
        case 12:return f.routeName();
        case 13:return f.stamp();
        case 14:return f.screen==Relay::Screen::Scene?f.current().name:"";
        case 15:return f.screen==Relay::Screen::Scene?f.current().words:"";
        case 16:case 17:{
            if(f.screen!=Relay::Screen::Scene)return "";
            const auto p=f.current();
            const char* choice=i==16?p.one:p.two;
            return choice?choice:"";
        }
        case 18:case 19:case 20:return f.progress(i-18);
        case 6:return chat.name();
        case 7:return chat.speech();
        case 8:case 9:return chat.topic().paths[i-8].option;
        case 10:return chat.topic().who<0?"Radio link":Relay::People[chat.topic().who].role;
        case 11:return chat.note(chat.active);
        case 0:return f.task().title;
        case 1:return f.task().hint;
        case 2:return f.task().action;
        case 3:return f.caption().speaker;
        case 4:return f.caption().words;
        default:return Relay::Places[f.task().mapStop].title;
    }
}
static short samples[Relay::MaxSamples];
short* audioData(){return samples;}
int soundCount(){return Relay::synth(Player.mission.cue,samples);}
float* atlas(){
    using namespace Relay;
    float* a=buffer;
    for(auto p:Places){*a++=p.at.x;*a++=p.at.y;}
    for(auto x:Streets)*a++=x;
    for(auto y:Avenues)*a++=y;
    for(auto j:Docks){*a++=j.x;*a++=j.half;*a++=j.length;}
    const Plan& plan=town();
    *a++=float(plan.count);
    for(int i=0;i<plan.count;i++){
        const auto& b=plan.lots[i];
        *a++=float(b.kind);*a++=b.x;*a++=b.y;*a++=b.dx;*a++=b.dy;*a++=b.height;*a++=float(b.style);
    }
    return buffer;
}
// At the controls of vehicle i: astride a scooter, otherwise at the wheel.
static void drive(Relay::MeeraPose& pose,const Relay::Traffic::Car& car){
    if(car.model==7)pose.apply(Relay::Rider::riding(Relay::Scooter,Relay::Traffic::scooter(car,Player.clock)));
    else pose.seatedDriver(car.steer);
}
// Scale and persona come from the renderer so strides match each body's size.
float* joints(int index,float seconds,float scale,int persona){
    static float matrices[Relay::SkinJoints*16+5];
    Relay::MeeraPose pose;
    if(index==101){pose.seatedDriver(0);}
    else if(index>=200&&index<200+Relay::Traffic::Count)drive(pose,Life.road.cars[index-200]);
    else if(index>=12&&index<12+Relay::StreetLife::Max){
        Relay::State walker;
        const auto& b=Life.person[index-12];
        walker.phase=b.phase;walker.clock=Life.meeting==index-12?seconds:Player.clock+index*1.27f;walker.velocity.x=b.pace;
        walker.stride=b.gait;walker.tempo=b.tempo;walker.sprint=b.trot;
        pose.update(walker,scale,persona);
        if(b.down)pose.collapse(Relay::limit(((index>=12+Relay::StreetLife::Residents?9.f:32.f)-b.down)*2.2f,0,1),b.wound);
        else if(b.stagger>0&&b.wound)pose.collapse(b.stagger*.9f,b.wound);
        else if(b.strike>0)pose.punch(.46f-b.strike,1);
        else if(b.fear>0)pose.react(b.reaction);
        else if(Life.wet&&index<12+Relay::StreetLife::Residents)pose.react(6);
        if(index>=12+Relay::StreetLife::Residents&&!b.down&&!b.stagger)pose.aim(1,0,b.flash*.6f);
    }
    else if(index){Relay::State idle;idle.clock=seconds+index*1.47f;pose.update(idle,scale,persona);}else {
        pose.visible=Relay::MeeraPose::shown(Player);
        if(Life.road.driving())drive(pose,Life.road.cars[Life.road.driver]);
        else pose.apply(Stage.perform(Player));
        // Both hands are taken while driving, climbing and getting on or off the bike.
        if(Life.road.driving()||Player.busy()||Player.climb>0){}
        else if(Life.fist>0)pose.punch(.46f-Life.fist,Life.swings%2?1:-1);
        else if(Life.gun&&Life.gun!=5)pose.aim(Life.gun,Life.aimYaw,Life.aimTilt+Life.flash-Life.reload*.37f);if(Life.crouch&&!Player.seated&&!Player.busy()&&!Player.climb)pose.kneel();}
    float* v=matrices;
    for(const auto& b:pose.bone){
        const Relay::V cols[]={b.axes.x,b.axes.y,b.axes.z,b.offset};
        for(int i=0;i<4;i++){*v++=cols[i].x;*v++=cols[i].y;*v++=cols[i].z;*v++=i==3?1:0;}
    }
    *v++=pose.visible?1:0;*v++=pose.focus.x;*v++=pose.focus.y;*v++=pose.focus.z;*v=pose.grip;
    return matrices;
}
float lensRange(float height,float x,float y,float z,float distance){
    return Relay::photoReach(Player.feet+Relay::Up*height,{x,y,z},distance);
}
// Street header, followed by eight floats per body, four social fields per resident, town counters in game coordinates.
float* walkers(){
    constexpr int base=24+8*Relay::StreetLife::Max;
    constexpr int stats=base+4*Relay::StreetLife::Residents;
    static float a[stats+16];
    a[stats+15]=Life.travelLocked();a[stats+13]=Life.tracking;a[stats+14]=Life.lock;
    a[stats+9]=Life.lastSeen.x;a[stats+10]=Life.lastSeen.y;a[stats+11]=Life.radius();a[stats+12]=Life.detain;
    a[stats+5]=Life.cover;a[stats+6]=Life.crouch;a[stats+7]=Life.zone;
    a[stats+8]=Life.gun&&Life.gun<5?Life.book[Life.gun+6]:0;
    a[stats]=Life.minute;a[stats+1]=Life.wet;a[stats+2]=Life.calls;a[stats+3]=Life.recordings;a[stats+4]=Life.awake;
    a[0]=Life.gun;a[1]=Life.ammo[Life.gun];a[2]=Life.reload;a[3]=Life.stars();a[4]=Life.health;
    a[5]=Life.hurt;a[6]=Life.arrest;a[7]=Life.search;a[8]=Life.nearby;a[9]=Life.greeting;
    a[10]=Life.meeting;a[11]=Life.flash;a[12]=Life.hit;a[13]=Life.shot;a[14]=Life.policeShot;
    a[15]=Life.target.x;a[16]=Life.target.y;a[17]=Life.target.z;
    a[18]=Life.aimYaw;a[19]=Life.aimTilt;a[20]=Life.quiet;a[21]=Life.fist;a[22]=Life.swings;a[23]=Life.contacts;
    for(int i=0;i<Relay::StreetLife::Max;i++){
        const auto &b=Life.person[i];float* out=a+24+i*8;
        out[0]=b.p.x;out[1]=b.p.y;out[2]=b.yaw;out[3]=b.present;
        out[4]=b.down;out[5]=b.flash;out[6]=b.stagger?-b.stagger:b.fear;out[7]=b.hp;
        if(i<Relay::StreetLife::Residents){
            float* meta=a+base+4*i;
            meta[0]=b.task;meta[1]=b.mood;meta[2]=b.visits;meta[3]=b.fear?b.reaction:0;
        }
    }
    return a;
}
float* traffic(){
    static float values[8+13*Relay::Traffic::Count];
    auto &road=Life.road;
    values[0]=road.driver;values[1]=road.nearby;values[2]=road.atDoor(Player);
    values[3]=road.warning;values[4]=road.impacts;values[5]=Relay::Traffic::Count;values[6]=Life.canArm(Player)&&!Life.gun?Life.opponent(Player,147):-1;
    values[7]=road.rumble;
    for(int i=0;i<Relay::Traffic::Count;i++){
        auto& c=road.cars[i];float* f=values+8+12*i;
        f[0]=c.p.x;f[1]=c.p.y;f[2]=c.yaw;f[3]=c.speed;f[4]=c.model==7?c.bar:c.steer;f[5]=c.spin;
        f[6]=c.roll;f[7]=c.nod;f[8]=c.braking;f[9]=c.automatic;f[10]=c.requested;f[11]=c.model;values[8+12*Relay::Traffic::Count+i]=c.damage;
    }
    return values;
}
// Tricks, dares, signals and reputation for the page.
float* thrills(){
    static float v[24+12+3*Relay::StreetLife::Notes+3*Relay::StreetLife::SignalCount];
    const auto& r=Life.run;
    v[0]=r.pot;v[1]=float(r.mult);v[2]=Relay::limit(1-r.quiet/3.2f,0,1);v[3]=float(r.now);v[4]=r.amount;
    v[5]=float(Life.rank());v[6]=float(Life.book[25]);v[7]=float(Life.rankAt(Life.rank()+1));v[8]=float(Life.noted);
    v[9]=float(Life.signalsFound());v[14]=-1;v[13]=1e9f;
    for(int i=0;i<Relay::StreetLife::SignalCount;i++){
        const Relay::V at=Life.signal(i),d=at-Player.feet;float* p=v+36+3*Relay::StreetLife::Notes+3*i;
        p[0]=at.x;p[1]=at.y;p[2]=Life.heard(i)?-1:at.z;
        const float far=d.length();
        if(!Life.heard(i)&&far<v[13]){v[10]=d.x;v[11]=d.y;v[12]=d.z;v[13]=far;v[14]=float(i);}
    }
    v[15]=float(Life.book[26]);v[16]=float(Life.book[27]&65535)*.1f;v[17]=float(Life.book[27]>>16)*.1f;
    for(int i=0;i<3;i++){
        const auto s=Life.slot(i);float* p=v+24+4*i;
        p[0]=float(s.id);p[1]=s.id<0?0:float(Life.goal(s));p[2]=float(s.done);p[3]=s.id<0?0:float(Life.reward(s));
    }
    for(int i=0;i<Relay::StreetLife::Notes;i++){float* p=v+36+3*i;p[0]=float(Life.notes[i].kind);p[1]=Life.notes[i].a;p[2]=Life.notes[i].b;}
    return v;
}
float* parts(){return buffer;}
int yardParts(){count=0;Relay::Pen d{nullptr,add};d.cast=true;d.foliage=true;Relay::worldScene(d,Player);return count;}
int update(float t,unsigned keys,float u,float v,int cmd,float ax,float ay){
    Life.frame(Player,t,keys,u,v,cmd,ax,ay);
    count=0;
    Relay::motor({nullptr,add},Player);

    Relay::evidence({nullptr,add},Player);
    return count;
}
float* statusData(){
    static float values[116];
    const auto view=Life.view(Player);
    values[0]=view.eye.x;values[1]=view.eye.y;values[2]=view.eye.z;
    values[3]=view.aim.x;values[4]=view.aim.y;values[5]=view.aim.z;
    values[6]=float(Player.prompt());values[7]=Player.speed();values[8]=Player.yaw;
    values[9]=Player.look;values[10]=Player.seated?1:0;values[11]=Player.feet.z;
    values[12]=Player.feet.x;values[13]=Player.feet.y;
    values[14]=Player.clock;values[15]=Player.pitch;
    values[16]=Player.mapOpen;values[17]=float(Player.selected);values[18]=float(Player.waypoint);
    values[19]=Player.bike.x;values[20]=Player.bike.y;values[21]=float(Player.nearest());
    values[22]=Relay::town().count;values[23]=Relay::town().overflow;
    const auto& f=Player.mission;
    values[24]=f.stage;values[25]=int(f.screen);values[26]=f.task().point.x;values[27]=f.task().point.y;values[28]=f.task().point.z;
    values[29]=f.ready(Player.feet)&&!Player.seated&&!Player.air&&!Player.climb;
    values[30]=f.line;values[31]=f.frequency;values[32]=f.target();values[33]=f.tuned();
    values[34]=f.pulses;values[35]=f.hold;values[36]=f.error;values[37]=f.serial;
    values[38]=f.task().mapStop;values[39]=f.finished();values[40]=Player.air;
    values[41]=Player.climb;values[42]=f.pressing;values[43]=int(f.cue);
    values[44]=Player.speakerNear();values[45]=f.chat.active;
    values[46]=f.chat.answers[f.chat.active];values[47]=f.chat.returning;
    values[48]=f.chat.guide;values[49]=f.chat.topic().who;
    for(int i=0;i<Relay::PersonCount;i++){
        const auto& person=Relay::People[i];
        const int off=50+5*i;
        values[off]=person.at.x;values[off+1]=person.at.y;
        values[off+2]=person.stop;
        values[off+3]=f.chat.answers[f.chat.freeTopic(i,f.stage)]!=0;
        values[off+4]=f.stage>=person.threshold;
    }
    values[75]=f.ch.track;values[76]=f.ch.letters;values[77]=f.ch.ward;
    values[78]=f.ch.outcome;values[79]=f.inside();values[80]=int(f.scene);
    values[81]=f.page;values[82]=f.charge;values[83]=f.awake;values[84]=f.slipped;
    values[85]=f.steady;values[86]=f.fixedScene();values[87]=f.scene==Relay::SceneId::Selector;
    values[88]=f.markerHeight();values[89]=f.sideOpen(1);values[90]=f.sideOpen(2);values[91]=f.regionKey();values[92]=f.cutaway();values[93]=Player.bikeYaw;values[94]=Player.phase;values[95]=Player.lean;
    // The motorbike's lean, handlebar angle and side stand (1 down, parked).
    const bool parked=Life.road.driving();
    values[103]=parked?-.15f:Player.tilt();values[104]=parked?0:Player.bar*Player.upright();values[105]=parked?1:1-Player.upright();
    // Its height off the road, nose angle, slide, flight, last knock and landing.
    values[106]=Player.bike.z;values[107]=Player.nose;values[108]=Relay::wrap(Player.bikeYaw-Player.course);values[109]=Player.aloft;
    values[110]=Player.jolt;values[111]=float(Player.knocks);values[112]=float(Player.landings);values[113]=Player.land;values[114]=Player.topSpeed();values[115]=Player.sliding;
    values[97]=Life.road.driver;values[98]=Player.throttle;values[99]=Life.road.impacts;
    values[100]=Life.road.driving()?Life.road.cars[Life.road.driver].model:0;
    values[101]=Life.road.nearby>=0?Life.road.cars[Life.road.nearby].model:0;
    values[102]=Life.road.driving()?Relay::Traffic::setup[int(values[100])].limit:0;
    if(Life.road.driving())values[6]=Life.road.warning?9:Relay::absf(Player.throttle)>45?0:8;
    else if(Life.road.nearby>=0&&!Life.gun)values[6]=Life.road.atDoor(Player)?7:Life.road.cars[Life.road.nearby].requested?11:10;
    else if(!Life.gun&&Life.canArm(Player)&&Life.opponent(Player,147)>=0&&!Player.canRide())values[6]=12;
    return values;
}
}
