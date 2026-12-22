// The clock advances half a town minute per real second. The early evening
// start keeps the first deliveries and the last commuter shift in view.
float minute=1000,elapsedDay=0;
bool wet=false,slow=false;
int calls=0,recordings=0,awake=0;
enum Reaction {Calm,Flee,Cower,Call,Film,Resist};
static constexpr int clockIn(int i){return 350+(i*17)%180;}
static constexpr int clockOut(int i){return 1010+(i*29)%110;}
static constexpr int closing(int i){return 1200+(i*19)%98;}
static V shiftPoint(const Body& b,int i){
    const auto& r=Errands[i];
    if(b.route==r.work)return b.station;
    return Footpath[b.route];
}
void beginRoute(int i,Body& b){
    const auto& r=Errands[i];b.route=r.work;
    b.station=i<14?b.p:Footpath[r.work];
    b.p=b.station;
    if(i>=14){
        V axis=(Footpath[r.work-1]-b.p).unit();
        b.start=b.p;b.end=mix(b.p,Footpath[r.work-1],.72f);b.dir=1;
        b.yaw=face(axis);
    }
    b.lag=.12f*(i%9);
}
// Each person pauses at their own door, workplace and market stall. The
// offscreen simulation advances along the very same walkable segments.
V itinerary(int i,Body& b){
    const auto& r=Errands[i];
    const int previous=(b.route==r.home?r.finish-1:b.route-1);
    if(b.route==r.work&&minute>=clockIn(i)&&minute<clockOut(i)&&!b.commuting){
        if((b.p-(b.dir>0?b.end:b.start)).length()<32)b.dir*=-1;
        return b.dir>0?b.end:b.start;
    }
    V dest=shiftPoint(b,i);
    if((b.p-dest).length()>6)return dest;
    b.p=dest;
    if(b.route==r.finish)b.route=r.home;
    if(b.route==r.home){
        b.task=0;
        if(minute<clockIn(i)||minute>=closing(i))return b.p;
        b.task=1;
    }
    if(b.route==r.work){
        b.commuting=false;b.task=1;
        if(minute>=clockIn(i)&&minute<clockOut(i))return b.p;
        b.task=2;
    }
    if(b.route==r.market){
        if(minute>=clockOut(i)&&minute<closing(i))return b.p;
        b.task=3;
    }
    ++b.route;b.commuting=true;
    return shiftPoint(b,i);
}
void alarm(const State& s,V where,float radius){
    for(int j=0;j<Residents;j++){
        Body& b=person[j];
        if(!b.present||b.down)continue;
        float d=(b.p-s.feet).length();
        if(d>radius&&(b.p-where).length()>radius*.48f)continue;
        bool witness=d<2100&&clearRay(b.p+Up*139,s.feet+Up*118);
        if(!b.fear){
            b.reaction=witness?1+j%5:Flee;
            if(b.reaction==Resist&&d>720)b.reaction=Flee;
            b.cool=b.reaction==Resist?.65f:1.35f;
            b.reported=false;
        }
        b.mood=-2;b.fear=9;
        b.dir=(b.p-s.feet).dot(b.end-b.start)<0?-1:1;
    }
}
bool react(Body& b,State& s,float dt,float dist){
    b.strike=decay(b.strike,dt);
    if(!b.fear){b.reaction=Calm;return false;}
    b.cool=decay(b.cool,dt);
    if(b.reaction==Calm)b.reaction=Flee;
    if(b.reaction==Flee)return false;
    b.yaw=face(s.feet-b.p);b.pace=0;
    if(b.reaction==Call||b.reaction==Film){
        if(!b.cool&&!b.reported){
            b.reported=true;
            if(b.reaction==Call){
                calls++;lastSeen=ground(s.feet);
                if(heat){dispatch=low(dispatch,.22f);hot=high(hot,4);}
            }else recordings++;
        }
        if(b.fear<5)b.reaction=Flee;
    }else if(b.reaction==Resist){
        if(s.seated||dist>820||b.fear<2){b.reaction=Flee;return false;}
        if(dist>105){
            const float reach=low(dist-85,235*dt);
            V next=b.p+heading(b.yaw)*reach;
            if(free(next)&&!road.occupied(next,26)){b.p=next;b.pace=235;b.phase=advance(b.phase,reach,b.tempo,b.trot);}
        }else if(!b.cool&&clearRay(b.p+Up*110,s.feet+Up*110)){
            b.strike=.46f;b.cool=1.7f;health=int(high(0,health-6));hurt=.4f;
            if(!health){arrest=2.8f;holster();}
        }
    }
    return true;
}
