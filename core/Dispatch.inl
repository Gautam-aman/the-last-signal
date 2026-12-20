float hiddenTime=0,detain=0;
bool spotted=false;
int lastVehicle=-1;
bool travelLocked()const{
    return heat>0||(book[18]==3&&book[19]==1)||(book[18]==2&&book[19]==1)||(book[18]==11&&book[19]==2);
}
void boardUnseen(int id){
    if(search&&!spotted&&lastVehicle!=id){
        heat=int(high(0,heat-8));quiet=0;
        lastVehicle=id;
    }
}
float radius()const{return 2700+stars()*570;}
void incident(const State& s,int points,float lag){
    if(!witnessed(s))return;
    if(!heat){dispatch=lag;lastVehicle=road.driver;}
    heat=int(low(20,heat+points));hot=6;quiet=search=hello=0;lastSeen=ground(s.feet);
}
void recover(State& s){
    const bool medical=health==0;
    stash();
    if(!medical)book[0]-=int(low(350,book[0]));
    book[15]=100;
    int mood[Residents],visits[Residents];
    for(int i=0;i<Residents;i++){mood[i]=person[i].mood;visits[i]=person[i].visits;}
    unsigned keep[32];for(int i=0;i<32;i++)keep[i]=book[i];
    s.visit(medical?4:0);*this=StreetLife{};
    for(int i=0;i<32;i++)book[i]=keep[i];
    resume();init(s);
    for(int i=0;i<Residents;i++){person[i].mood=mood[i];person[i].visits=visits[i];}
}
bool units(const State& s,float dt){
    bool eyes=false;
    for(int k=0;k<4;k++){
        int i=38+k;
        auto& car=road.cars[i];
        if(stars()<2+k){car.p={100000.f,1000.f+i*550,0};continue;}
        bool barricade=k==1;
        if(car.p.x>90000){
            if(dispatch&&!person[Residents].present)continue;
            V f=heading(s.look);
            for(int n=0;n<32;n++){
                Traffic::Car test;
                float angle=s.look+((n+1)/2)*.21f*(n%2?1:-1);
                test.p=lastSeen+heading(angle)*(barricade?3550.f:-2250.f-k*480);
                test.yaw=wrap(angle+(barricade?Pi*.5f:0.f));
                if(road.collides(test,i,s)||test.p.y< -41900||test.p.x< -49500||test.p.x>69500||absf(test.p.y)>49700)continue;
                if((test.p-s.feet).length()<1200)continue;
                car=test;break;
            }
            if(car.p.x>90000)continue;
        }
        V d=ground(s.feet)-car.p;
        if(!barricade&&d.length()<3150&&clearRay(car.p+Up*142,s.feet+Up*105)&&(!cover||d.length()<480)){
            eyes=true;lastSeen=ground(s.feet);
        }
        if(barricade)continue;
        V delta=lastSeen-car.p;
        float dist=delta.length();
        car.speed=Traffic::approach(car.speed,dist<740?0:low(1750,(dist-620)*1.75f),dt*900);
        car.braking=dist<1100;
        for(int n=0;n<9&&car.speed>0;n++){
            auto trial=car;
            float offset=(n+1)/2*(n%2?.45f:-.45f);
            trial.yaw=wrap(car.yaw+limit(wrap(face(delta)+offset-car.yaw),-dt*2.4f,dt*2.4f));
            trial.p=car.p+heading(trial.yaw)*dt*car.speed;
            if(!trial.near(s.feet,125)&&!road.collides(trial,i,s)){
                trial.spin=wrap(car.spin+car.speed*dt/32);car=trial;break;
            }
        }
    }
    return eyes;
}
