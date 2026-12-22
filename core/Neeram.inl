// Included in namespace Relay. Global positions are in centimetres.
// The coast faces west. One square of the plan is 1000 m by 1000 m.
enum Site { Boundary, Home, Palm, Market, Cargo, Beacon, Clinic, Hospital,
            Station, Mast, Banyan, Radio, Ferry, Kiosk, Taxi, Crate, Shrine, Fence, SeaStep, Workbench, NetRack, CableBox, TeaCart, Pump, Factory, Ramp };
struct Lot : Block {
    Site kind; int style;
    // A ramp climbs one of four ways, given by its style. Height of its deck under a
    // point, or at the nearest edge: a gentle foot that steepens into a kick.
    static V way(int k){return {k==0?1.f:k==2?-1.f:0.f,k==1?1.f:k==3?-1.f:0.f,0};}
    float deck(V p)const{
        const float half=style%2?dy:dx,u=limit(((p-V{x,y,0}).dot(way(style))/half+1)*.5f,0,1);
        return height*(.75f*u+.25f*u*u);
    }
};
// Old slipway ramps, dragged ashore by people with motorbikes. Each has a clear run-up
// of 30 m and 48 m to land in, off the traffic lanes and footpaths.
struct Kicker {float x,y;int way;float length,height;const char* name;};
constexpr Kicker Kickers[]={
 {200,-38500,0,380,95,"Back lane"},
 {-15700,-41800,1,380,95,"Jetty leap"},
 {14700,-39800,0,380,95,"Lighthouse walk"},
 {-34000,-42100,3,380,95,"Ferry run"},
 {4700,-20300,2,380,95,"Clinic yard"},
 {27200,-5800,2,380,95,"Hospital green"},
 {5100,24000,0,380,95,"Goods yard"},
 {-17300,-25000,3,380,95,"Pepper alley"},
 {-35200,34300,0,380,95,"Coconut flip"},
 {53800,-39900,0,460,125,"Cape Road kicker"}
};
constexpr int KickerCount=sizeof(Kickers)/sizeof(Kickers[0]);
struct Stop { V at; float angle; const char* title; };
constexpr Stop Places[]={
 {{0,-40500,0},0,"Meera Radio Works"},
 {{-15500,-40500,0},-Pi*.5f,"Fish landing"},
 {{15900,-40500,0},-Pi*.5f,"Lighthouse"},
 {{6500,-21100,0},0,"Dr. Nila's clinic"},
 {{29000,-5700,0},0,"Old hospital"},
 {{6500,22700,0},0,"Railway halt"},
 {{-33400,-40500,0},-Pi*.5f,"Ferry pier"},
 {{-15500,-23000,0},0,"Spice market"},
 {{-33400,32900,0},0,"Coconut grove"}
};
constexpr int PlaceCount=sizeof(Places)/sizeof(Places[0]);
constexpr float Streets[]={-45000,-33400,-15500,-4800,6500,15900,29000,43700};
constexpr float Avenues[]={-40500,-33100,-23000,-9600,3200,15200,31200,44800};
struct Jetty {float x,length,half;};
constexpr Jetty Docks[]={{-33400,8000,1160},{-15500,6500,1600},{15900,5100,3100}};
constexpr int Side=48;
struct Cell {int used;unsigned short refs[100];};
struct Plan {
    int count;
    bool overflow;
    Lot lots[5000];
    Cell grid[Side*Side];
    static int index(float v){return int(limit((v+50000)/2500,0,Side-1));}
    const Cell& around(V v)const{return grid[index(v.x)*Side+index(v.y)];}
    void add(Site kind,float x,float y,float dx,float dy,float height,int style=0){
        if(count>=5000){overflow=true;return;}
        lots[count]={{x,y,dx,dy,height,kind==Cargo || kind==Crate || kind==SeaStep},kind,style};
        for(int i=index(x-dx-180);i<=index(x+dx+180);i++)
            for(int j=index(y-dy-180);j<=index(y+dy+180);j++){
                Cell& cell=grid[i*Side+j];
                if(cell.used>=100)overflow=true;
                else cell.refs[cell.used++]=static_cast<unsigned short>(count);
            }
        count++;
    }
    void build(){
        // Sea walls are split at three openings onto wide jetties.
        add(Boundary,-50050,0,50,50100,85);
        add(Boundary,70050,0,50,50100,85);
        add(Boundary,10000,50050,60000,50,85);
        float last=-50000;
        for(Jetty j:Docks){
            const float a=j.x-j.half,b=j.x+j.half;
            add(Boundary,(a+last)/2,-42050,(a-last)/2,50,85);
            for(int k=-1;k<=1;k+=2)add(Boundary,j.x+(j.half+50)*k,-42000-j.length/2,50,j.length/2,85);
            add(Boundary,j.x,-42050-j.length,j.half+100,50,85);
            last=b;
        }
        add(Boundary,(70000+last)/2,-42050,(70000-last)/2,50,85);
        // Each destination is approached from a through road.
        add(Radio,500,-39310,650,540,683);
        add(Beacon,15900,-45300,470,470,3480);
        add(Home,17800,-44000,590,680,356,5);
        add(Cargo,-33400,-45000,235,160,110);
        add(Cargo,-33400,-45320,235,160,245);
        add(Ferry,-32700,-46400,340,630,365);
        add(Clinic,8700,-21100,790,990,690);
        add(Hospital,32200,-5700,1240,2450,1170);
        add(Station,9100,22000,1320,430,390);
        add(Shrine,-31500,32900,530,550,400);
        add(Cargo,-14900,-43400,360,160,108);
        add(Cargo,-14900,-43720,360,160,249,1);
        add(Market,-16450,-45200,335,560,370,4);
        for(int i=0;i<4;i++)add(Crate,-14600-i*173,-46600,74,97,110,i);
        for(int k=-1;k<=1;k+=2)for(int m=0;m<4;m++)
            add(Kiosk,-14400+m*670,-23000+k*760,248,212,285,m+(k+1));
        for(int i=0;i<7;i++)add(Kiosk,-16300-i*695,-39800,256,186,270,i);
        for(int i=-20;i<=20;i++){
            float x=2300.f*i+570;
            bool junction=false;
            for(float r:Streets)if(absf(r-x)<650)junction=true;
            if(!junction && absf(x-15900)>2100 && absf(x+15500)>1500 && absf(x+33400)>1100){
                add(Palm,x,-41670,26,26,890+float((i+21)%4)*133,i+20);
                if(i%2==0 && i!=0)add(Mast,x+65,-41100,16,16,695,1);
            }
        }
        add(TeaCart,1420,-41729,132,63,238,0);
        add(TeaCart,3730,-41729,132,63,238,1);
        add(TeaCart,-2010,-41729,132,63,238,1);
        // Shop row beside the starting point.
        for(int i=-2;i<=3;i++)if(i!=0)
            add(Market,i*1360.f+500,-39310,637,530,i%3?680:360,4+i);
        // Small orchards and marker lamps flank the three piers.
        for(int j=0;j<3;j++){
            const Jetty dock=Docks[j];
            for(int k=-1;k<=1;k+=2)for(int i=0;i<4;i++){
                const float u=dock.x+k*(dock.half-104);
                const float v=-42400-i*(dock.length-860)/3;
                add(Mast,u,v,22,22,445,i);
            }
        }
        add(Palm,13750,-43200,28,28,1130,17);
        add(Palm,14100,-44600,28,28,947,2);
        for(int k=-1;k<=1;k+=2)for(int i=-2;i<=2;i++)
            add(Palm,-31100+i*760.f,32900+float(k)*(940+100*(i%2)),26,26,1020+60*i,i+3);
        add(Workbench,650,-39955,102,43,100);
        add(NetRack,-15500,-45500,121,21,161);
        add(SeaStep,15900,-42700,508,173,115);
        add(SeaStep,15900,-43080,508,207,242);
        add(CableBox,16930,-44000,78,46,95);
        for(const auto& actor:People)add(Fence,actor.at.x,actor.at.y,20,20,165);
        unsigned seed=8077;
        auto dice=[&](int n){seed=1664525u*seed+1013904223u;return int((seed>>8)%unsigned(n));};
        auto vacant=[&](float x,float y,float a,float b){
            for(int i=0;i<count;i++)
                if(absf(lots[i].x-x)<lots[i].dx+a+125 && absf(lots[i].y-y)<lots[i].dy+b+125)return false;
            return true;
        };
        auto street=[&](float x,float y,float a,float b){
            for(float u:Streets)if(absf(x-u)<a+560)return true;
            for(float u:Avenues)if(absf(y-u)<b+560)return true;
            if(absf(y-22700)<b+390)return true;
            return false;
        };
        auto reserved=[](float x,float y){
            // Keep the approach and long view to each named building clear.
            for(const auto& p:Places)if(absf(x-p.at.x)<3800 && absf(y-p.at.y)<1700)return true;
            return false;
        };
        for(int i=0;i<8;i++){
            const float y=Avenues[i];
            for(int sign=-1;sign<=1;sign+=2){
                if(i==0 && sign<0)continue;
                for(float x=-48100;x<48700;x+=1400+dice(1030)){
                    float a=450+dice(290),b=465+dice(265);
                    const float v=y+sign*(b+610+dice(480));
                    if(street(x,v,a,b)||reserved(x,v)||!vacant(x,v,a,b))continue;
                    const bool shop=i<=2 && dice(3)!=0;
                    const int h=dice(4);add(shop?Market:Home,x,v,a,b,345+335*(h==0),dice(8)+(sign<0?8:0));
                }
            }
        }
        for(int i=0;i<440;i++){
            float x=dice(95600)-47800.f,y=dice(85900)-38900.f;
            if(street(x,y,703,615)||reserved(x,y)||!vacant(x,y,703,615))continue;
            if(y>24000 && x<-22000)continue;
            const int h=dice(4);add(Home,x,y,701,615,h?353:681,dice(16));
        }
        for(int i=0;i<2280;i++){
            const float x=dice(98300)-49150.f,y=dice(88200)-39100.f;
            if(street(x,y,95,95)||!vacant(x,y,120,120))continue;
            if(reserved(x,y)&& absf(y-31200)>2100)continue;
            const bool palm=(dice(3)!=0 || y>28000);
            const int h=palm?756+dice(590):625+dice(350);add(palm?Palm:Banyan,x,y,palm?26:55,palm?26:55,h,dice(50));
        }
        for(int i=0;i<170;i++){
            float x=dice(96400)-48200.f;
            float y=Avenues[1+dice(7)]+(dice(2)?-560.f:560.f);
            if(!street(x,y,160,-150)&&vacant(x,y,160,93)&&!reserved(x,y))
                add(Crate,x,y,132,76,114,i);
        }
        for(int i=0;i<2;i++)for(int j=-1;j<=1;j+=2)add(Boundary,i?68200:50800,-40500+j*789.f,33,34,640);
        for(int k=-1;k<=1;k++)add(Pump,55600+550*k,-39100,111,56,485);
        add(Market,55600,-38000,710,496,381,2);
        for(int i=0;i<4;i++){
            add(Factory,64200,-37600+i*5240,1330,860,702,i);
            for(int n=0;n<5;n++)add(Cargo,62250,-37700+i*5240+n*355,158,105,196,n);
        }
        for(int i=0;i<22;i++){
            add(Palm,50700+i*866,-41570,26,26,865+(i%7)*92,i);
            add(Palm,57730,-37900+i*2360,28,28,954,i);
        }
        for(int j=0;j<6;j++)for(int i=0;i<4;i++)
            add(Home,52500+j*2750,6200+i*10200,700,613,456,3+i);
        for(const Kicker& k:Kickers)add(Ramp,k.x,k.y,k.way%2?125:k.length*.5f,k.way%2?k.length*.5f:125,k.height,k.way);
    }
};
inline const Plan& town(){
    static Plan plan{};
    if(!plan.count)plan.build();
    return plan;
}
