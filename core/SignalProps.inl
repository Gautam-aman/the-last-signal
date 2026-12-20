// Props for Dead Frequency. The local frame at each stop is shared by both renderers.
inline void bystander(Pen d,V pos,float angle,int id){
    d.origin=pos;d.basis=turn(angle);
    if(d.cast&&id>=0&&id<11){d.box(0x010100u+id,{0,0,0},{1,1,1});return;}
    const unsigned cloth[]={0xa52454,0x76aeb7,0xae8a51,0xeee1c0,0xf2e9d5,0xb24f57,0xeab452,0x3a6589,0xae5c3a,0x93a65a,0x854071};
    const unsigned skin=id==1||id==7||id==9?0x783d27:Skin;
    const unsigned hair=id==3||id==8?Silver:Hair;
    const unsigned lower=id==5?Indigo:id==0?0x3c2d57:id==1?0x336681:id==2?0x75613e:White;
    for(int i=-1;i<=1;i+=2){
        float k=float(i);
        d.ball(Coal,{6,11*k,6},{27,15,12});
        d.rod(lower,{0,10*k,11},{0,10*k,91},20);
        d.ball(cloth[id],{0,18*k,132},{19,20,19});
        d.rod(cloth[id],{0,20*k,132},{4,24*k,106},16);
        d.rod(id==0?Brass:cloth[id],{4,24*k,109},{4,24*k,104},17);
        d.rod(skin,{4,24*k,106},{10,22*k,84},11);
        d.ball(skin,{10,22*k,84},{12,11,14});
    }
    if(id==1||id==3)d.rod(lower,{0,0,37},{0,0,97},44);
    d.ball(cloth[id],{0,0,115},{36,45,68});
    d.ball(cloth[id],{0,0,94},{38,44,39});
    d.ball(cloth[id],{0,0,132},{34,49,25});
    if(id!=0){
        d.rod(cloth[id],{0,0,142},{0,0,148},22);
        for(int i=0;i<3;i++)d.ball(id==4?Teal:Brass,{18.1f,0,108+i*9.f},{1.6f,2.6f,2.6f});
    }
    d.rod(skin,{0,0,134},{0,0,150},14);
    d.ball(skin,{0,0,156},{29,26,32});
    d.ball(hair,{-4,0,164},{33,30,23});
    for(int j=-2;j<=2;j++)d.ball(hair,{6-absf(float(j))*2.2f,j*5.1f,165.5f+j*.45f},{14,11,10});
    d.ball(skin,{13.5f,0,154},{5,4,6});
    for(int i=-1;i<=1;i+=2){
        const float k=float(i);
        d.ball(skin,{0,k*12.5f,155},{5,4,8});
        d.ball(hair,{3,k*12.6f,160},{10,5,11});
        d.rod(0x422023,{12.4f,k*2.9f,158.4f},{11.7f,k*7.4f,158.8f},1);
        if(id==0){
            d.ball(Brass,{0,k*13,148},{3.5f,3.6f,4});
            d.rod(Brass,{8,23*k,92},{8,23*k,89},12.8f);
            d.rod(Teal,{8,23*k,96},{8,23*k,93},12.8f);
        }
        d.ball(White,{13,k*5,157},{2.1f,4.5f,2.75f});
        d.ball(Coal,{14,k*4.8f,157},{1.8f,2.2f,2.5f});
        d.ball(White,{14.85f,k*4.8f+.39f,157.5f},{.6f,.65f,.7f});
        d.rod(Hair,{13,k*2.8f,160},{11.2f,k*8.2f,160.6f},1.35f);
        if(id==0||id==4)d.ball(Brass,{1,k*13,151},{2,2,3.8f});
        if(id==1||id==2||id==3)d.ball(hair,{13,k*2.4f,152},{2,6,2.2f});
    }
    d.ball(0x672531,{13.2f,0,150},{2.2f,7,1.55f});
    d.ball(0xb4564a,{13.25f,0,149.4f},{2,5.4f,.9f});
    d.ball(hair,{-6,0,158},{19,27,22});
    d.ball(hair,{7,-5,166},{12,16,8});
    if(id>=6){
        if(id%2)d.ball(hair,{8,0,149},{12,21,11});
        if(id==8||id==10)d.ball(Hair,{-13,0,154},{17,18,28});
        d.box(White,{19,9,118},{2,12,14});
        return;
    }
    if(id==5){
        d.rod(White,{17,-9,135},{18,1,127},2);
        d.rod(White,{17,10,135},{18,1,127},2);
        d.ball(Hair,{6,-5,163},{15,15,14});
        return;
    }
    if(id==4){
        d.ball(Hair,{-13,0,159},{18,23,22});
        d.box(Teal,{18,0,115},{4,12,34});
        d.box(White,{17,12,121},{2,11,7});
        d.box(Red,{18.5f,12,121},{1,2,6});
        d.box(Red,{18.5f,12,121},{1,6,2});
        for(int k=-1;k<=1;k+=2)d.rod(Coal,{6,k*9.f,141},{20,0,119},1.7f);
        d.rod(Coal,{20,0,119},{22,1,105},1.6f);
        d.rod(Silver,{21,1,105},{24,1,105},6);
        return;
    }
    if(id==0){
        d.ball(Hair,{-17,0,165},{19,21,20});
        d.rod(Teal,{14,15,139},{22,-13,89},11);
        d.rod(Brass,{18,17,139},{26,-11,89},2);
        d.rod(Brass,{16,13,139},{24,-15,89},2);
        d.ball(Brass,{20,0,124},{3,6,8});
        d.ball(0x168789,{22,0,124},{2,4,5});
        d.ball(Red,{13.9f,0,161},{1.4f,1.7f,1.7f});
        d.ball(Hair,{-1,-10,163},{16,9,17});
        d.rod(Brass,{13,-12,136},{19,0,127},1.2f);
        d.rod(Brass,{13,12,136},{19,0,127},1.2f);
    }else if(id==2){
        d.rod(Indigo,{0,0,161},{0,0,174},35);
        d.ball(Brass,{17,0,170},{2,6,6});
        d.box(Coal,{15,0,165},{21,24,4});
        d.rod(Timber,{0,0,93},{0,0,102},44);
    }else{
        d.ball(hair,{7,0,145},{24,26,16});
        d.box(Teal,{12,-17,121},{10,9,52});
    }
}
inline void missionProps(Pen d,V eye){
    for(int i=0;i<PersonCount;i++){
        const Witness& w=People[i];
        if((w.at-eye).length()<9000)bystander(d,w.at,w.facing,i);
    }
    if((Route[0].point-eye).length()<10000){
        d.origin=Route[0].point;d.basis={};
        for(int k=-1;k<=1;k+=2)d.box(Timber,{k*89.f,0,46},{11,71,92});
        d.box(0xb76333,{0,0,93},{204,86,10});
        d.box(0x632d22,{0,-9,121},{75,29,46});
        d.box(Lime,{0,-24,121},{71,2,40});
        d.box(Iron,{0,-26,132},{67,2,13});
        for(int k=0;k<11;k++)d.box(Timber,{-29+k*3.f,-26,113},{1,3,16});
        for(int i=0;i<2;i++)d.rod(Teal,{11+i*15.f,-25,113},{11+i*15.f,-31,113},11);
        d.rod(Iron,{-28,0,142},{-47,0,199},2);
        d.rod(Red,{-72,-30,100},{-63,21,100},6);
        d.box(Teal,{67,0,103},{31,49,8});
    }
    if((Route[1].point-eye).length()<10000){
        d.origin=Route[2].point;d.basis={};
        for(int j=-1;j<=1;j+=2)d.rod(Timber,{j*120.f,0,0},{j*120.f,0,183},12);
        d.box(Timber,{0,0,159},{244,17,16});
        for(int i=-8;i<=8;i++)d.rod(Teal,{i*14.f,0,20},{i*14.f,0,160},1.9f);
        for(int j=1;j<=9;j++)d.rod(Sea,{-118,0,j*16.f},{118,0,j*16.f},2);
        d.rod(Indigo,{0,12,163},{0,15,37},5);
        d.ball(0xf36b23,{0,19,108},{49,41,71});
        d.rod(White,{0,19,100},{0,19,116},50);
        d.rod(Indigo,{0,19,37},{20,23,25},3);
    }
    if((Route[3].point-eye).length()<10000){
        d.origin={15532,-43160,242};d.basis={};
        d.box(Iron,{0,0,26},{141,105,52});
        d.rod(Brass,{-48,0,96},{48,0,96},88);
        for(int i=-1;i<=1;i+=2)d.rod(Red,{i*47.f,0,96},{i*56.f,0,96},119);
        d.rod(Coal,{-508+368.f,0,96},{-48,0,96},12);
        d.rod(Iron,{49,0,70},{490,-134,8},9);
        d.rod(Iron,{490,-134,8},{502,-134,-240},9);
        d.rod(Iron,{502,-134,-240},{1168,-640,-240},9);
        d.origin=Route[4].point;
        d.box(Stone,{0,0,2},{185,185,5});
        d.box(Timber,{0,0,6},{161,161,3});
        for(int i=-1;i<=1;i+=2)d.box(Iron,{i*60.f,0,9},{16,178,5});
        d.rod(Brass,{0,0,8},{0,0,18},25);
        d.origin=Route[5].point;
        d.box(Timber,{0,0,46},{156,92,92});
        d.box(White,{0,0,93},{155,90,4});
        d.rod(Coal,{0,0,95},{0,0,111},49);
        d.rod(Silver,{0,0,112},{0,0,117},56);
        for(int i=0;i<3;i++)d.rod(Iron,heading(2*Pi*i/3)*15+Up*117,heading(2*Pi*i/3)*15+Up*118,15);
        d.rod(Silver,{51,7,96},{51,7,127},15);
        for(int i=0;i<4;i++)d.rod(Teal,{51,7,96+i*3.f},{51,7,98+i*3.f},24);
    }
}
