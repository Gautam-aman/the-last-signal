// Magazine and reserve slots in the NS01 extension are shared with the shop.
static constexpr int capacity[]={0,9,24,24,6,0};
static constexpr float cycle[]={0,.29f,.117f,.077f,.82f,0};
static constexpr float rangeCm[]={0,4200,6100,3100,2030,0};
static constexpr float scatter[]={0,.004f,.002f,.023f,.047f,0};
static constexpr float kick[]={0,.018f,.011f,.013f,.059f,0};
bool cover=false,crouch=false,lock=false;
float recoil=0;
int zone=0,tracking=-1;
static int bodyZone(float height){return height>142?3:height<72?1:2;}
void stash(){
    for(int i=1;i<=4;i++)book[i+2]=ammo[i];
    book[14]=unsigned(minute*60)+1;book[15]=health;
}
void resume(){
    if(racing()){book[19]=book[21]=book[23]=0;}
    for(int i=1;i<=4;i++)ammo[i]=int(low(book[i+2],capacity[i]));
    if(book[14])minute=(book[14]-1)%86400/60.f;
    if(book[15])health=int(low(book[15],100));
}
bool equip(const State& s,int n){
    if(n<0||n>5||!canArm(s)||!(book[2]&(1u<<n)))return false;
    holster();gun=n;if(n&&n<5)lastGun=n;return true;
}
void brace(const State& s,int cmd){
    if(!canArm(s)){cover=crouch=lock=false;return;}
    if(cmd&2048){cover=false;crouch=!crouch;}
    bool near=State::solid(s.feet+Up*55,110)||road.occupied(s.feet,128);
    if(!near&&cover)cover=crouch=false;
    if(cmd&4096)cover=crouch=near&&!cover;
    lock=cmd&8192;
}
void refill(){
    unsigned& reserve=book[gun+6];
    int rounds=int(low(reserve,capacity[gun]-ammo[gun]));
    reserve-=rounds;ammo[gun]+=rounds;
}
void takeDrop(State& s){
    for(int j=Residents;j<Max;j++){
        auto& b=person[j];
        if(b.down&&!b.looted&&(s.feet-b.p).length()<166){b.looted=true;book[2]|=8;book[9]+=24;}
    }
}
