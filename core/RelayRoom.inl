// The hatch loads a self-contained 3D room using the same metre scale as the jetty.
inline void relayRoom(Pen d){
    d.origin=RoomBase;
    d.box(0x263a44,{0,0,-13},{1380,1270,26});
    d.box(0x142936,{0,-620,215},{1380,30,450});
    d.box(Stone,{0,615,210},{1380,30,420});
    d.box(Indigo,{0,0,426},{1380,1270,30});
    for(int i=-6;i<=6;i++){
        d.box(Stone,{i*100.f,0,.5f},{2,1220,1});
        d.box(Stone,{0,i*100.f,.5f},{1330,2,1});
        d.box(Teal,{i*105.f,-599,168},{99,7,325});
        d.box(Indigo,{i*105.f,-592,214},{97,8,212});
        d.box(White,{i*105.f,-587,316},{91,7,4});
    }
    for(int side=-1;side<=1;side+=2){
        float k=float(side);
        d.box(Dark,{680*k,0,205},{31,1230,420});
        for(int i=-4;i<=5;i++){
            d.box(Indigo,{663*k,i*105.f,200},{10,99,380});
            d.box(Teal,{656*k,i*105.f,64},{9,98,119});
        }
        for(int i=0;i<4;i++)d.rod(i%2?Brass:Silver,{635*k,-590,255+i*25.f},{635*k,590,255+i*25.f},12);
        d.box(Iron,{400*k,-282,49},{195,180,98});
        d.box(Timber,{400*k,-282,98},{202,181,8});
        d.box(Teal,{400*k,-341,143},{190,50,82});
        for(int j=0;j<7;j++){
            const float x=400*k-75+j*25.f;
            d.box(Coal,{x,-315,149},{19,5,42});
            d.box(j==2?Red:Lime,{x,-311,156},{11,3,8});
            d.rod(Silver,{x,-315,139},{x,-302,139},9);
        }
        d.box(0x152630,{273*k,-350,190},{17,18,380});
        d.box(Brass,{273*k,-339,185},{5,4,359});
        d.box(Iron,{473*k,-361,200},{382,20,400});
        for(int row=0;row<5;row++)d.box(Teal,{458*k,-348,222+row*24.f},{329,8,12});
        d.box(Brass,{409*k,-342,352},{235,7,6});
    }
    d.box(Indigo,{0,-358,47},{538,22,94});
    d.box(Iron,{0,-353,355},{550,21,72});
    d.box(White,{0,-340,323},{388,8,9});
    d.box(Silver,{0,-354,92},{542,17,8});
    // Narrow reflections and wire on the viewing pane.
    for(int j=-3;j<=3;j++)d.box(0x577782,{j*72.f+25,-353,212},{1,1,223});
    d.box(Iron,{0,-450,80},{274,116,92});
    d.box(White,{0,-450,129},{270,112,18});
    d.ball(Lime,{-92,-450,150},{78,87,30});
    if(d.cast){
        // Local up follows the length of the bed, with the arms lying flat beneath the cover.
        const Basis reclining{{0,0,1},{0,1,0},{-1,0,0}};
        d.box(0x010105u,{75,-452,161},{1,1,1},reclining);
        d.ball(0x4a8788,{22,-450,154},{186,98,68});
        d.ball(0x689798,{-58,-450,158},{32,94,59});
        for(int k=0;k<6;k++){
            const V at{-50.f+k*26,-450,155};
            d.ball(0x4a8788,at,{51,97,67.f-k},turn(.12f*sinf(k*1.6f)));
        }
        d.ball(0x4a8788,{74,-450,162},{54,93,58});
        d.rod(Silver,{-118,-399,138},{-118,-399,211},3);
        d.rod(Silver,{-118,-399,211},{-118,-431,211},3);
        d.box(White,{-118,-422,196},{5,13,24});
        d.box(Teal,{-118,-422,192},{6,14,9});
    }else{
    d.ball(Hair,{-89,-450,170},{46,43,42});
    d.ball(Skin,{-82,-440,174},{41,36,34});
    d.ball(Hair,{-96,-445,182},{28,36,31});
    d.ball(Skin,{-80,-423,179},{7,8,7});
    d.rod(Coal,{-87,-424,179},{-83,-423,181},1.7f);
    d.rod(Skin,{-69,-445,165},{-53,-445,164},21);
    d.ball(0x4a9798,{24,-452,157},{191,97,63});
    d.ball(Skin,{-17,-411,160},{28,16,12});
    d.rod(White,{-56,-409,166},{-28,-410,159},17);
    }
    d.box(Teal,{0,-329,99},{66,40,19});
    d.rod(Coal,{-23,-318,118},{23,-318,118},10);
    for(int i=-1;i<=1;i+=2)d.ball(Coal,{i*23.f,-318,113},{18,16,17});
    d.box(Indigo,{-400,-245,106},{110,90,7});
    d.box(White,{-400,-245,111},{102,80,5});
    for(int i=0;i<6;i++)d.box(i==2?Red:Iron,{-400,-268+i*9.f,114},{68,2,1});
    for(int i=0;i<2;i++){
        const float x=354+i*92.f;
        d.box(i?Teal:Red,{x,-246,111},{63,67,17});
        d.rod(Brass,{x,-246,116},{x,-267,162},8);
        d.ball(i?Lime:Marigold,{x,-267,162},{27,27,27});
    }
    for(int i=0;i<11;i++)d.rod(Silver,{484,-544,10+i*24.f},{484,-544,31+i*24.f},150);
    d.rod(Brass,{484,-544,273},{484,-544,285},186);
    d.rod(Brass,{335,-202,2},{335,411,2},4);
    d.rod(Brass,{-335,-202,2},{-335,411,2},4);
    bystander(d,RoomBase+V{-545,-294,0},1.2f,2);
    bystander(d,RoomBase+V{181,-424,0},1.96f,4);
}
inline void worldScene(Pen d,const State& s){
    const auto& m=s.mission;
    if(m.cutaway()>=0){
        if(m.posted()){
            const V box=Letters[5].point;
            scenery(d,box);
            d.origin=box;
            d.rod(Iron,{0,0,0},{0,0,32},50);d.rod(Red,{0,0,28},{0,0,147},47);
            d.ball(Red,{0,0,146},{59,59,28});d.box(Coal,{0,23,122},{31,5,9});d.box(White,{0,24,101},{22,4,18});
            bystander(d,box+V{-118,8,0},1.42f,1);
            bystander(d,box+V{137,-12,0},2.19f,2);
            for(int i=0;i<5;i++)bystander(d,box+V{-315+i*118.f,-139,0},1.2f+.2f*i,6+i);
            d.box(White,{108,7,105},{33,3,42});
            return;
        }
        const auto& actor=People[m.cutaway()];
        scenery(d,actor.at);
        d.origin=actor.at;
        if(m.cutaway()==1){
            d.basis=turn(actor.facing);
            if(m.ch.letters==8){
                for(int i=-1;i<=1;i+=2){
                    const float y=i*96.f;
                    d.box(Teal,{0,y,45},{50,49,8});
                    d.box(Teal,{-23,y,67},{6,49,47});
                    for(int j=-1;j<=1;j+=2)for(int k=-1;k<=1;k+=2)
                        d.box(Teal,{j*20.f,y+k*20.f,21},{6,6,42});
                }
            }else d.box(Teal,{0,74,30},{54,59,60});
        }
        if(m.cutaway()==3&&m.ch.ward==7){
            d.ball(Timber,{-80,0,62},{49,36,130});
            d.box(White,{-94,-12,82},{19,19,26});
        }
        return;
    }
    if(m.inside()){relayRoom(d);return;}
    scenery(d,s.feet);
    const auto& c=m.ch;
    auto close=[&](V p){return (s.feet-p).length()<7200;};
    if(close(Ward[0].point)){
        d.origin=Ward[0].point;
        for(int i=0;i<6;i++){
            float y=-i*145.f;
            d.box(Teal,{165,y,36},{213,98,12});
            d.box(White,{165,y,51},{202,94,18});
            d.ball(Lime,{234,y,65},{52,80,15});
            for(int j=-1;j<=1;j+=2){
                d.box(Silver,{65,y+j*48.f,42},{7,7,84});d.box(Silver,{266,y+j*48.f,42},{7,7,84});
                d.rod(Iron,{65,y+j*48.f,79},{266,y+j*48.f,79},4);
            }
        }
        d.ball(Timber,{150,0,76},{138,64,34});d.box(Brass,{150,0,93},{25,33,4});
        d.rod(Coal,{80,0,76},{0,0,4},5);d.rod(Coal,{0,0,4},{0,995,4},5);
        d.origin=Ward[2].point;
        d.box(Timber,{107,209,48},{114,610,96});
        d.box(White,{107,209,97},{124,620,6});
        d.box(Teal,{96,0,127},{74,137,54});
        for(int j=-1;j<=1;j+=2)d.rod(Silver,{57,j*33.f,130},{48,j*33.f,130},51);
        d.box(Stone,{86,462,105},{67,80,6});d.rod(White,{84,481,109},{84,481,138},25);
        if(c.ward<2)d.rod(Brass,{80,435,113},{80,456,113},9);
    }
    if(close(Letters[2].point)){
        d.origin=Letters[5].point;
        d.rod(Iron,{0,0,0},{0,0,32},50);d.rod(Red,{0,0,28},{0,0,147},47);
        d.ball(Red,{0,0,146},{59,59,28});d.box(Coal,{0,23,122},{31,5,9});d.box(White,{0,24,101},{22,4,18});
        d.origin=Letters[2].point;
        for(int i=-3;i<=3;i++)d.box(Iron,{0,i*26.f,110},{5,4,180});
        d.box(Iron,{0,0,200},{5,160,5});
    }
    if(close(Letters[1].point)){
        d.origin=Letters[1].point;d.rod(Sand,{0,0,0},{0,0,37},71);
        for(int i=0;i<4;i++)d.rod(Timber,{0,0,i*10.f},{0,0,i*10.f+3},74);
        d.origin=Letters[0].point;d.box(Teal,{73,0,35},{58,65,70});d.box(Silver,{73,0,72},{60,68,5});
    }
    if(m.stage>=6&&m.stage<8)for(int i=1;i<=3;i++)if(c.letters<=i&&close(Letters[i].point)){
        d.origin=Letters[i].point+Up*(i==1?42.f:i==2?118.f:10.f);
        d.box(0x388de0,{0,0,0},{37,6,27});
        for(int j=-1;j<=1;j+=2)d.rod(White,{0,4,-3},{j*18.f,4,12},2);
    }
    if(close(Ward[4].point)){d.origin=Ward[4].point;d.box(Indigo,{0,0,49},{44,45,98});d.box(Sand,{0,0,106},{41,45,14});}
    if(m.stage>=8&&m.stage<=11&&close(m.task().point)){
        d.origin=m.task().point+V{85,0,m.stage==8?100.f:0.f};
        d.box(Timber,{0,0,27},{56,26,54});d.box(Stone,{0,-14,27},{54,3,48});
        for(int j=-1;j<=1;j+=2)d.rod(White,{j*13.f,-17,37},{j*13.f,-20,37},22);
    }
    if(m.stage>=15&&c.outcome==2&&close(Route[0].point)){
        bystander(d,{509,-39985,0},-1.18f,5);
        d.origin=Route[0].point;
        for(int i=0;i<3;i++)d.rod(Lime,{44+i*18.f,-21,101},{44+i*18.f,-21,115},13);
    }
    if(m.finished()&&c.outcome==1&&close(Route[0].point)){
        d.origin=Route[0].point;d.box(Timber,{0,68,162},{187,41,9});d.box(Teal,{0,68,188},{67,26,44});
    }
}
