// The fun of the ride. Tricks chain into a run while they keep coming, a calm moment
// banks it as cash, and a knock loses it. Dares and stray signals build a reputation,
// and a reputation makes the motorbike faster. Saved in NS01 slots 24 to 30, which
// older saves leave at zero.
enum Trick {CloseCall,Wheelie,Slide,Jump,NoHands,FlatOut,CarHop,TrickCount};
enum Moment {Landed=1,Banked,Lost,DareDone,RankUp,Found,AllFound};
struct Event {int kind=0;float a=0,b=0;};
static constexpr int Notes=8;
struct Streak {
    float pot=0,quiet=0,chain=0;
    int mult=0,last=-1;
    // The trick in progress, and how far or long it has gone.
    int now=-1;
    float amount=0;
    float wheel=0,skid=0,fast=0,free=0,clean=0;
    V from{};
    bool flying=false;
    int over=-1;
} run;
Event notes[Notes];
unsigned noted=0,knockedAt=0,bumpedAt=0;
float near_[Traffic::Count]={},pass[Traffic::Count]={};
bool climbing=false;
void note(int kind,float a=0,float b=0){notes[noted++%Notes]={kind,a,b};}

// Places to listen for. Some are on ledges, and four hang where a jump would take you.
static constexpr int SignalCount=24;
static V signal(int i){
    constexpr V at[SignalCount]={
        {-1500,-37900,0},{-15500,-48300,0},{-33400,-49700,0},{17600,-46600,0},{8600,-22900,0},{31800,-3180,0},
        {9300,21000,0},{-12700,-20700,0},{-37200,30500,0},{60900,-36900,0},{54600,-37000,0},{43000,-20000,0},
        {15900,-42700,115},{-14900,-43400,108},{-33400,-45000,110},{3536,-32540,114},{27935,-9040,114},{8639,30640,114},{-6630,-23560,114},{-37835,30640,114},
        {1070,-38500,210},{-15700,-40930,210},{54830,-39900,250},{-34330,34300,210}};
    return at[i];
}
bool heard(int i)const{return book[24]&(1u<<i);}
int signalsFound()const{int n=0;for(int i=0;i<SignalCount;i++)n+=heard(i);return n;}

// Reputation: one point for every dare and every signal.
static constexpr int Ranks=6;
static int rankAt(int i){constexpr int need[Ranks]={0,3,8,15,24,36};return i<Ranks?need[i]:9999;}
int rank()const{int r=0;while(r+1<Ranks&&int(book[25])>=rankAt(r+1))r++;return r;}
void esteem(){
    const int before=rank();
    if(book[25]<9999)book[25]++;
    if(rank()>before){book[0]+=250*rank();note(RankUp,float(rank()),250.f*rank());}
}

// Dares: a measure, a first target, and how it grows with rank. The page has the words.
enum Measure {CloseCalls,WheelieMetres,JumpMetres,RunScore,HandsFree,Signals,Climbs,CleanMetres,Chats,Jobs,SlideMetres,Speed,Hops,MeasureCount};
struct Dare {int target,growth,reward;};
static Dare dare(int id){
    constexpr Dare list[MeasureCount]={{3,2,120},{25,12,130},{12,2,150},{400,350,160},{1,1,150},{1,1,140},{2,1,90},{600,300,140},{2,1,90},{1,0,200},{30,20,130},{78,6,130},{1,0,220}};
    return list[id];
}
// Three slots of five bits of dare, three of rank when set and the rest progress.
struct Slot {int id=-1,rank=0;unsigned done=0;};
Slot slot(int i)const{
    const unsigned w=book[28+i];
    if(!w)return {};
    Slot s{int(w&31)-1,int(w>>5&7),w>>8};
    if(s.id>=MeasureCount)s.id=-1;
    return s;
}
int goal(const Slot& s)const{const Dare d=dare(s.id);return d.target+d.growth*int(low(s.rank,Ranks-1));}
int reward(const Slot& s)const{return dare(s.id).reward*(4+int(low(s.rank,Ranks-1)))/4;}
void deal(int i,int id){book[28+i]=unsigned(id+1)|unsigned(rank())<<5;}
bool offered(int id)const{for(int i=0;i<3;i++)if(slot(i).id==id)return true;return false;}
bool possible(int id)const{
    if(id==Signals)return SignalCount-signalsFound()>=dare(Signals).target+rank();
    return true;
}
void redeal(int i){
    // Walk the list from a place that moves on every time, so dares keep changing.
    int id=int((book[25]*5+i*4+noted)%MeasureCount);
    const int old=slot(i).id;
    for(int k=0;k<MeasureCount;k++,id=(id+1)%MeasureCount)if(id!=old&&!offered(id)&&possible(id)){deal(i,id);return;}
    book[28+i]=0;
}
// Report something done. Sums add up; feats count only when beaten in one go.
void score(int id,float amount){
    const bool feat=id==WheelieMetres||id==JumpMetres||id==RunScore||id==CleanMetres||id==Speed;
    for(int i=0;i<3;i++){
        Slot s=slot(i);
        if(s.id!=id)continue;
        const unsigned want=unsigned(goal(s)),got=unsigned(high(0,amount)+(feat?.001f:.5f));
        s.done=feat?(got>s.done||id==CleanMetres?got:s.done):s.done+got;
        if(s.done>=want){
            const int pay=reward(s);
            book[0]+=pay;note(DareDone,float(id),float(pay));
            redeal(i);esteem();
        }else book[28+i]=unsigned(s.id+1)|unsigned(s.rank)<<5|(s.done>0xffffff?0xffffff:s.done)<<8;
    }
}
int swap(int i){if(i<0||i>2)return 0;redeal(i);return 1;}

void keepBest(unsigned amount,int slot,int shift){
    amount=amount>65535?65535:amount;
    const unsigned old=book[slot]>>shift&65535;
    if(amount>old)book[slot]=(book[slot]&~(65535u<<shift))|amount<<shift;
}
void land(int trick,float amount,float points){
    // A change of trick is worth a whole step, a repeat a third of one.
    run.chain+=trick!=run.last?1:.34f;run.last=trick;
    run.mult=int(low(8,run.chain));if(run.mult<1)run.mult=1;
    run.pot+=points;run.quiet=0;
    note(Landed,float(trick),amount);
}
void lose(){
    if(run.pot>25)note(Lost,run.pot*run.mult);
    run=Streak{};
}
void thrill(State& s,float dt){
    s.tune=rank();
    for(int i=0;i<3;i++)if(!book[28+i]){constexpr int first[]={WheelieMetres,JumpMetres,Signals};if(!book[25]&&!book[24])deal(i,first[i]);else redeal(i);}
    // Listen for signals on foot or on wheels.
    for(int i=0;i<SignalCount;i++)if(!heard(i)){
        const V d=signal(i)-s.feet;
        if(V{d.x,d.y,0}.length()<150&&absf(d.z)<115){
            book[24]|=1u<<i;book[0]+=150;
            const int n=signalsFound();
            note(Found,float(i),float(n));score(Signals,1);esteem();
            if(n==SignalCount){book[0]+=5000;note(AllFound,5000);}
        }
    }
    if(climbing&&s.climb<=0&&!s.air)score(Climbs,1);
    climbing=s.climb>0;
    const bool bike=s.seated&&!road.driving()&&!s.busy(),wheels=bike||road.driving();
    if(s.knocks!=knockedAt||unsigned(road.impacts)!=bumpedAt){knockedAt=s.knocks;bumpedAt=unsigned(road.impacts);lose();for(auto& p:pass)p=0;}
    if(!wheels){if(run.pot>0)cashIn();run=Streak{};return;}
    const float v=s.speed(),metres=v*dt*.01f;
    run.clean+=metres;score(CleanMetres,run.clean);
    if(bike)score(Speed,v*.036f);
    bool busy=false;run.now=-1;
    // Pass close to a vehicle at speed without touching it.
    const float reach=road.driving()?road.cars[road.driver].halfWidth()+62:112;
    for(int i=0;i<Traffic::Count;i++){
        if(i==road.driver)continue;
        near_[i]=high(0,near_[i]-dt);
        const auto& c=road.cars[i];
        if(pass[i]>0){pass[i]-=dt;if(pass[i]<=0){pass[i]=0;near_[i]=5;land(CloseCall,v*.036f,35+v*.02f);score(CloseCalls,1);}}
        else if(v>720&&near_[i]<=0&&s.feet.z<60&&c.near(s.feet,reach))pass[i]=.32f;
        if(bike&&s.aloft&&s.feet.z>120&&run.over!=i&&c.near(s.feet,0)){run.over=i;near_[i]=5;land(CarHop,1,150);score(Hops,1);}
    }
    if(bike){
        // One wheel up.
        if(!s.aloft&&s.nose>.3f&&v>120){run.wheel+=metres;run.pot+=metres*1.4f;busy=true;run.now=Wheelie;run.amount=run.wheel;}
        else if(run.wheel>0){if(run.wheel>8){land(Wheelie,run.wheel,0);keepBest(unsigned(run.wheel*10),27,16);}score(WheelieMetres,run.wheel);run.wheel=0;}
        // Tail out.
        if(s.sliding&&absf(wrap(s.bikeYaw-s.course))>.12f){run.skid+=metres;run.pot+=metres*2.6f;busy=true;run.now=Slide;run.amount=run.skid;}
        else if(run.skid>0&&!s.sliding){if(run.skid>5)land(Slide,run.skid,0);score(SlideMetres,run.skid);run.skid=0;}
        // Off the ground.
        if(s.aloft){
            if(!run.flying){run.flying=true;run.from=s.feet;run.free=0;}
            if(s.arms>.5f)run.free+=dt;
            const V d=s.feet-run.from;
            busy=true;run.now=Jump;run.amount=V{d.x,d.y,0}.length()*.01f;
        }else if(run.flying){
            run.flying=false;run.over=-1;
            const V d=s.feet-run.from;const float far=V{d.x,d.y,0}.length()*.01f;
            if(far>4){land(Jump,far,far*11);keepBest(unsigned(far*10),27,0);score(JumpMetres,far);}
            if(run.free>.22f&&s.arms<.45f){land(NoHands,run.free,50+run.free*130);score(HandsFree,1);}
            run.free=0;
        }
    }
    const float top=road.driving()?Traffic::setup[road.cars[road.driver].model].limit:s.topSpeed();
    if(v>top*.93f&&!busy){run.fast+=dt;if(run.fast>2.4f){run.fast=0;land(FlatOut,v*.036f,55);}}else run.fast=0;
    if(run.pot<=0)return;
    run.quiet=busy?0:run.quiet+dt;
    if(run.quiet>3.2f)cashIn();
}
void cashIn(){
    const float total=run.pot*high(1,run.mult),clean=run.clean;
    if(total>25){
        const int cash=int(total*.11f*(1+.1f*rank()));
        book[0]+=cash;note(Banked,float(cash),total);
        if(total>book[26])book[26]=unsigned(total);
        score(RunScore,total);
    }
    run=Streak{};run.clean=clean;
}
