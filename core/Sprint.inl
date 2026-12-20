// Closed sprint on the three clear lanes of Cape Road. Cars share the
// traffic collision checks, tyres and handling profiles with the player.
static constexpr float startLine=50800,finishLine=68200;
static constexpr int firstRival=42;
bool racing()const{return book[18]==3&&book[19]==1;}
void parkRivals(){
    for(int j=firstRival;j<Traffic::Count;j++){
        road.cars[j]=Traffic::Car{};
        road.cars[j].p={100000.f,1000.f+j*550,0};
    }
}
bool grid(State& s){
    if(!road.driving()||book[18]!=3||book[19]||heat||s.mapOpen)return false;
    auto& car=road.cars[road.driver];
    if(car.model<1||car.model>3||car.damage>=100)return false;
    Traffic::Car lineup[3];
    for(int j=0;j<3;j++){
        auto& c=lineup[j];c.model=(car.model-1+j)%3+1;
        c.p={startLine,-40500.f+(j==0?0:j==1?-326:326),0};
        if(road.collides(c,road.driver,s))return false;
    }
    lineup[0].damage=car.damage;
    car=lineup[0];road.cars[42]=lineup[1];road.cars[43]=lineup[2];
    s.feet=car.p;s.yaw=s.look=s.throttle=s.lean=s.manualLook=0;s.pitch=.23f;
    book[19]=1;book[21]=book[23]=0;
    return true;
}
void sprint(const State& s,float dt,V previous){
    if(!racing()||book[23])return;
    if(!road.driving()||absf(s.feet.y+40500)>730){book[23]=2;return;}
    unsigned before=book[21];book[21]+=unsigned(dt*1000+.5f);
    if(before<3000)return;
    float first=2;
    if(s.feet.x>=finishLine)first=(finishLine-previous.x)/high(.001f,s.feet.x-previous.x);
    for(int j=42;j<=43;j++){
        auto& rival=road.cars[j];
        const auto& spec=Traffic::setup[rival.model];
        if(before<unsigned(j==42?3180:3300)||rival.damage>=100)continue;
        float t=dt,old=rival.p.x;
        while(t>0){
            const float step=low(t,.01f);t-=step;
            auto trial=rival;
            float fraction=rival.speed/spec.limit;
            trial.speed=low(spec.limit,rival.speed+step*spec.launch*(j==42?.85f:.81f)*(1-.74f*fraction*fraction));
            trial.p.x+=trial.speed*step;
            trial.spin=wrap(trial.spin+trial.speed*step/34);
            trial.braking=false;
            if(road.collides(trial,j,s)){rival.speed=0;rival.braking=true;break;}
            rival=trial;
        }
        if(rival.p.x>=finishLine&&(finishLine-old)/high(.001f,rival.p.x-old)<first)book[23]=2;
    }
    if(first<=1.001f&&!book[23])book[23]=1;
    if(book[21]>30000)book[23]=2;
}
