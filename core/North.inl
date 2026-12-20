// Cape Road service area and coir processing sheds.
inline void forecourt(Pen d,bool close){
    d.box(Stone,{0,0,12},{220,112,24});
    for(int s=-1;s<=1;s+=2){
        float x=s*76.f;
        d.box(White,{x,0,220},{21,28,440});
        d.box(0x13706e,{x,0,93},{26,31,103});
    }
    d.box(White,{0,0,111},{93,73,162});
    d.box(0xb74529,{0,0,64},{98,79,70});
    d.box(White,{0,0,443},{510,528,42});
    d.box(0x13706e,{0,0,466},{521,539,35});
    d.box(0xca4327,{0,0,490},{523,541,10});
    if(close)for(int s=-1;s<=1;s+=2){
        d.box(Iron,{0,s*39.f,152},{71,6,38});
        d.box(Bulb,{0,s*43.f,153},{55,3,20});
        d.box(Bulb,{0,s*143.f,421},{224,25,4});
        d.rod(Iron,{45,0,175},{63,s*27.f,72},4);
        d.rod(Iron,{63,s*27.f,72},{44,s*40.f,115},4);
    }
}
inline void factory(Pen d,bool close){
    d.box(0xb2c0bc,{0,0,336},{2660,1720,672});
    d.box(Iron,{0,0,690},{2740,1800,53});
    for(int j=-1;j<=1;j++){
        float x=j*852.f;
        d.box(0x13706e,{x,-875,231},{665,50,455});
        d.box(LitGlass,{x,-864,565},{763,14,100});
        d.box(0x794638,{x,-953,472},{778,241,19});
        if(close)for(int i=0;i<15;i++)d.box(Iron,{x,-903,23+i*29.f},{657,5,4});
    }
    for(int j=0;j<3;j++){
        V base={j*310.f-790,466,705};
        d.rod(Stone,base,base+Up*704,82);d.rod(Red,base+Up*704,base+Up*841,84);
        d.ball(Bulb,base+Up*848,{20,20,16});
    }
    if(close)for(int i=0;i<25;i++)d.box(White,{-1310+i*109.f,0,330},{12,1742,646});
}
