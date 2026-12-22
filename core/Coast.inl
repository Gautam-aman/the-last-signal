// Shared low-poly environment, local axes +X along a frontage, -Y out to the street.
constexpr unsigned Lime=0xffe1ad,Teal=0x13706e,Tile=0xb74529,Iron=0x233748,
    Timber=0x794638,Glass=0x264859,Sand=0xc59569,Leaf=0x257151,Moss=0x417446;
inline Basis slope(float a){return {{1,0,0},{0,cosf(a),sinf(a)},{0,-sinf(a),cosf(a)}};}
inline void roof(Pen d,float a,float b,float h,bool close,unsigned color=Tile){
    for(int k=-1;k<=1;k+=2){
        const float v=float(k);
        const Basis angle=slope(-v*.267f);
        d.box(color,{0,v*(b+52)*.5f,h+b*.124f},{2*a+108,(b+60)*1.04f,31},angle);
        d.box(Timber,{0,v*(b+45),h-15},{2*a+105,20,23});
        if(close)for(float x=-a-40;x<a+50;x+=41)
            d.box(0xcf5c34,{x,v*(b+55)*.5f,h+b*.124f+16},{8,(b+62)*1.04f,9},angle);
    }
    d.box(color,{0,0,h+b*.26f+14},{2*a+124,31,27});
}
constexpr unsigned LitGlass=0xe3b474, Bulb=0xffdf8c;
inline void planter(Pen d,V p,int j){
    d.rod(0xaa472b,p,p+Up*44,47);
    d.rod(0xe07740,p+Up*39,p+Up*50,55);
    d.rod(Timber,p+Up*49,p+Up*51,48);
    for(int i=0;i<8;i++){
        const V v=heading(i*2.4f+j)*float(21+i%4*9)+Up*float(27+15*(i%5));
        const V base=p+Up*48;
        d.ball(i%2?Leaf:0x5a9951,base+v*.48f,{24,10,v.length()*1.18f},axis(v));
        if(i%2==0)d.ball(j>0?0xe45262:Sun,base+v,{19,19,16});
    }
}
inline void facade(Pen d,const Lot& b,bool close){
    const float w=b.dx,t=b.dy,h=b.height;
    const bool shop=b.kind==Market||b.kind==Radio||b.kind==Ferry;
    constexpr unsigned paints[]={0xf7c16b,0x75baba,0xf7dba0,0xe68968,0xa7c98a,0xede0c1,0x70a9bf,0xfac795};
    const unsigned color=b.x==-16450&&b.y==-45200?0x327cb5:b.kind==Radio?0xf5bd55:paints[b.style%8];
    const unsigned trim=b.kind==Radio?Teal:(b.style%3==0?Timber:Teal);
    if(b.style>=8 || b.kind==Station)d.basis=turn(Pi);
    if(b.kind==Ferry)d.basis=turn(Pi);
    d.box(color,{0,0,h*.5f},{w*2,t*2,h});
    d.box(trim,{0,0,40},{2*w+6,2*t+6,80});
    d.box(Lime,{0,0,h-22},{w*2+13,t*2+14,36});
    roof(d,w,t,h,close,b.style%4==1?0x9e3a27:Tile);
    for(int level=0;level<(h>490?2:1);level++){
        const float z=level*335.f;
        if(level){
            d.box(Lime,{0,-t-48,z},{w*2,126,22});
            d.box(trim,{0,-t-105,z+90},{w*2,12,12});
            for(float x=-w;x<=w;x+=close?42:154)d.box(trim,{x,-t-105,z+46},{7,7,89});
        }
        for(int k=-1;k<=1;k++){
            const float x=w*k*.59f;
            const bool door=(k==0&&!level),wide=shop&&!level;
            const float width=wide?w*.47f:116.f,height=door?212.f:139.f;
            const V p{x,-t-6,z+222-height/2};
            d.box(door?Timber:trim,p,{width+25,15,height+24});
            d.box(door?0x563431:(level>0&&((k+b.style)%2==0))?LitGlass:Glass,p+V{0,-9,0},{width,10,height});
            if(close){
                d.box(Lime,p+V{0,-18,-height/2},{width+28,28,10});
                d.box(trim,p+V{0,-20,0},{9,10,height});
                d.box(Timber,p+V{0,-20,26},{width,10,9});
                if(!door)for(int j=-1;j<=1;j+=2){
                    d.box(trim,p+V{j*(width*.5f+35),-22,0},{44,13,height});
                    if(b.kind==Radio)for(int n=-3;n<=3;n++)
                        d.box(Indigo,p+V{j*(width*.5f+35),-31,n*17.f},{38,6,7});
                }
                if(level&&k!=0){
                    d.box(Timber,{x,-t-99,z+78},{126,26,30});
                    for(int n=-2;n<=2;n++){
                        d.ball(n%2?Leaf:Moss,{x+n*25.f,-t-119,z+94},{50,36,47});
                        d.ball(n%2?0xd73a50:0xff8259,{x+n*25.f,-t-133,z+107+n*3},{23,22,23});
                    }
                }
            }
        }
        for(int k=-1;k<=1;k+=2)for(int j=-1;j<=1;j+=2){
            d.box(trim,{k*(w+3),j*t*.51f,z+161},{12,163,146});
            d.box(Glass,{k*(w+11),j*t*.51f,z+161},{10,133,122});
            d.box(Lime,{k*(w+26),j*t*.51f,z+248},{84,197,11},turn(Pi));
        }
    }
    if(shop){
        const unsigned banner=b.kind==Radio?Teal:(b.style%2?Red:Iron);
        d.box(banner,{0,-t-33,288},{w*1.93f,55,81});
        if(close){
            for(int i=0;i<16;i++){
                const float u=w*((i+.5f)/8.f-1);
                d.box(i%2?White:banner,{u,-t-101,241},{w/8,183,10},slope(.16f));
                d.box(i%2?White:banner,{u,-t-190,218},{w/8,8,24});
            }
            for(int i=-1;i<=1;i+=2){
                planter(d,{i*w*.88f,-t-92,0},i);
                d.rod(trim,{i*w*.95f,-t-164,0},{i*w*.95f,-t-164,230},12);
                d.rod(Brass,{i*w*.95f,-t-164,8},{i*w*.95f,-t-164,44},18);
                for(int n=1;n<=3;n++){
                    const float x=i*w*n*.255f;
                    d.rod(Iron,{x,-t-153,232},{x,-t-153,205},2);
                    d.rod(Timber,{x,-t-153,202},{x,-t-153,211},16);
                    d.ball(Bulb,{x,-t-153,195},{17,17,19});
                }
            }
        }
    }
    if(shop&&close){
        // Hinged shutters, narrow brass handles and panel mouldings.
        for(int i=-1;i<=1;i+=2){
            const float x=i*w*.119f;
            d.box(Brass,{i*16.f,-t-34,105},{4,6,29});
            d.box(Timber,{x,-t-23,115},{6,6,209});
            for(int j=0;j<5;j++)
                d.box(Timber,{x,-t-23,30+38.f*j},{w*.19f,7,5});
            for(int j=-3;j<=3;j++)
                d.box(Iron,{i*w*.59f+w*.056f*j,-t-24,152},{2,5,139});
            if(b.kind==Market){
                // Produce in slatted crates under the awning.
                const V crate{i*w*.56f,-t-94,57};
                d.box(Timber,crate-Up*29,{166,88,57});
                d.box(Iron,crate,{160,86,6});
                for(int n=0;n<3;n++)d.box(Sand,crate+V{0,-45.f,n*12.f-23},{170,4,8});
                for(int j=0;j<3;j++)for(int k=0;k<7;k++)
                    d.ball(i>0?0xdf8721:0x75a035,crate+V{(k-3)*21.f,24.f*(j-1),9+4.f*sinf(k*3.f+j)},{22,22,23});
                d.box(Timber,crate+V{0,32,46},{6,5,61});
                d.box(Iron,crate+V{0,30,69},{85,5,34});
                for(int j=0;j<3;j++)d.box(Lime,crate+V{-21+18.f*j,26,68},{14,4,3});
            }
        }
    }
    if(b.kind==Radio&&close){
        // A pair of old speaker cabinets flanking the workshop.
        for(int k=-1;k<=1;k+=2){
            const float x=k*392.f;
            d.box(Timber,{x,-t-78,68},{106,69,136});
            d.box(0x413334,{x,-t-115,68},{98,8,127});
            for(int j=0;j<2;j++){
                d.rod(Brass,{x,-t-121,43+j*60.f},{x,-t-126,43+j*60.f},63-j*29);
                d.rod(Dark,{x,-t-126,43+j*60.f},{x,-t-130,43+j*60.f},57-j*28);
            }
            d.box(Lime,{x,-t-78,145},{86,57,16});
        }
    }
    if(b.kind==Radio){
        d.rod(Iron,{0,0,h},{0,0,h+555},13);
        for(int i=0;i<5;i++)d.rod(Silver,{0,-135,h+355+i*45},{0,135,h+355+i*45},9);
    }
}
inline void tower(Pen d){
    for(int i=0;i<9;i++){
        const float bottom=380.f*i;
        d.rod(i%2?Red:White,{0,0,bottom},{0,0,bottom+381},960-i*55.f);
        for(int j=0;j<4;j++){
            const V dir=heading(j*Pi*.5f);
            d.box(Iron,dir*(480-27.5f*i)+Up*(bottom+190),{24,78,148},turn(j*Pi*.5f));
        }
    }
    d.rod(Iron,{0,0,3410},{0,0,3480},866);
    d.rod(Bulb,{0,0,3480},{0,0,3850},465);
    d.rod(Iron,{0,0,3850},{0,0,3910},720);
    d.ball(Red,{0,0,3910},{662,662,403});
    d.rod(Iron,{0,0,4060},{0,0,4340},24);
    for(int i=0;i<16;i++){
        const V v=heading(i*Pi/8),w=heading((i+1)*Pi/8);
        d.rod(Iron,v*417+Up*3475,v*417+Up*3580,8);
        d.rod(Iron,v*417+Up*3580,w*417+Up*3580,9);
        if(i%2==0)d.rod(Iron,v*234+Up*3475,v*234+Up*3850,20);
    }
    for(int j=0;j<8;j++){
        const V dir=heading(j*Pi/4);
        d.rod(Iron,dir*247+Up*3470,dir*247+Up*3870,24);
        d.rod(White,dir*254+Up*3495,dir*390+Up*3412,18);
    }
    for(int i=0;i<9;++i){
        const float z=380.f*i;
        d.rod(i%2?0x9d2f1e:0xead5b4,{0,0,z+354},{0,0,z+378},970-i*55.f);
    }
    d.box(Timber,{473,0,146},{22,143,292});
}
inline void clinic(Pen d,const Lot& b){
    const float w=b.dy,t=b.dx,h=b.height;
    d.basis=turn(-Pi/2);
    d.box(b.kind==Clinic?White:0xb6a886,{0,0,h/2},{2*w,2*t,h});
    for(int i=0;i<(b.kind==Clinic?2:3);i++){
        const float z=i*(b.kind==Clinic?338.f:386.f);
        d.box(Teal,{0,0,z+311},{2*w+70,2*t+70,36});
        for(float x=-w+175;x<w-40;x+=310){
            d.box(Iron,{x,-t-10,z+167},{155,30,191});
            d.box(Stone,{x,-t-25,z+170},{12,12,194});
            d.box(Glass,{x,t+10,z+167},{155,30,191});
        }
        for(int k=-1;k<=1;k+=2)for(float y=-t+140;y<t;y+=341)
            d.box(Iron,{k*(w+8),y,z+167},{20,176,192});
    }
    d.box(Teal,{0,-t-116,280},{839,313,40});
    d.box(Iron,{0,-t-21,123},{338,43,246});
    d.box(White,{0,-t-50,440},{319,57,324});
    for(int i=0;i<2;i++)d.box(Red,{0,-t-83,440},{i?71.f:241.f,28,i?241.f:71.f});
    if(b.kind==Hospital){
        d.rod(Stone,{610,0,h},{610,0,h+410},485);
        for(int i=-7;i<=7;i++)d.box(Timber,{i*310.f,-t-41,168},{194,14,43},slope(0));
    }
}
inline void tree(Pen d,const Lot& b,bool close){
    const float h=b.height,offset=b.style*.69f;
    const V p=heading(offset)*(h*.083f)+Up*h;
    const bool palm=b.kind==Palm;
    d.rod(0x764936,{0,0,0},p,palm?41.f:89.f);
    if(!palm){
        for(int j=0;j<5;j++)
            d.ball(j%2?Moss:Leaf,p+heading(j*1.25f)*201+Up*(j%3*79.f),{591,555,407});
        return;
    }
    if(d.foliage)return;
    if(close)for(int i=1;i<15;i++)d.rod(Timber,p*(i/16.f),p*(i/16.f)+Up*4,45);
    for(int i=0;i<(close?12:7);i++){
        const float angle=i*2.4f+offset;
        const V dir=heading(angle);
        const V side=Up.cross(dir);
        const float length=264+(i%4)*31.f;
        const float droop=float(i%3)*84-148;
        const V end=p+dir*length+Up*droop;
        const unsigned green=i%2?0x328057:0x175844;
        if(close){
            const V mid=p+dir*(length*.51f)+Up*(98+droop*.48f);
            d.ball(green,mix(p,mid,.5f),{69,23,(mid-p).length()*1.25f},axis(mid-p));
            d.ball(green,mix(mid,end,.5f),{54,17,(end-mid).length()*1.14f},axis(end-mid));
            for(int j=1;j<=8;j++){
                const float u=j/9.f;
                const V a=(u<.5f?mix(p,mid,u*2):mix(mid,end,2*u-1));
                for(int k=-1;k<=1;k+=2){
                    const V edge=dir*66+side*(k*60.f)-Up*(29+u*46);
                    d.ball(green,a+edge*.46f,{30,11,edge.length()*1.25f},axis(edge));
                }
            }
        }else d.ball(green,mix(p,end,.5f),{123,37,(end-p).length()*1.1f},axis(end-p));
    }
}
inline void pushcart(Pen d,bool close,int style){
    const unsigned color=style?0x107677:0xb43520;
    d.box(color,{0,0,76},{242,111,53});
    d.box(Timber,{0,0,105},{267,130,9});
    d.box(Brass,{0,0,95},{246,114,5});
    for(int k=-1;k<=1;k+=2){
        for(int j=-1;j<=1;j+=2){
            const float x=k*104.f,y=j*45.f;
            d.rod(Timber,{x,y,20},{x,y,225},5);
            d.rod(Iron,{x,y-6,29},{x,y+6,29},59);
            d.rod(Silver,{x,y-7,29},{x,y+7,29},49);
            d.rod(Stone,{x,y-8,29},{x,y+8,29},43);
            if(close)for(int u=0;u<5;u++){
                const V wheel{x,y+9*j,29},r{22*cosf(.628f*u),0,22*sinf(.628f*u)};
                d.rod(Silver,wheel-r,wheel+r,1.7f);
            }
        }
        d.rod(Bulb,{k*99.f,45,184},{k*99.f,45,212},17);
        d.rod(Iron,{k*99.f,45,212},{k*99.f,45,220},22);
        d.box(color,{0,k*86.f,201},{292,5,25});
        d.box(Lime,{0,k*86.f,193},{292,7,4});
        for(int n=0;n<12;++n)d.box(n%2?color:White,{(n-5.5f)*24.f,k*43.f,227},{24,94,8},slope(k*-.32f));
    }
    if(!close)return;
    // Enamel kettle, stacked tea glasses and wicker fruit trays.
    d.rod(Stone,{-71,0,107},{-71,0,126},51);
    d.rod(Silver,{-71,0,126},{-71,0,167},39);
    d.rod(Brass,{-71,0,167},{-71,0,171},46);
    d.rod(Coal,{-71,0,171},{-71,0,177},12);
    d.rod(Silver,{-68,0,139},{-33,0,166},8);
    for(int k=0;k<5;k++)d.rod(White,{-95+k*18.f,39,109},{-95+k*18.f,39,131},12);
    d.box(Timber,{49,0,116},{102,83,15});
    for(int j=0;j<4;j++)for(int n=0;n<5;n++)
        d.ball(style?0xe9861b:0x739d2a,{12+18.f*n,j*17.f-28,130+5.f*sinf(float(n+j))},{21,21,23});
    for(int i=0;i<6;i++)d.box(Brass,{-118+42.f*i,59,76},{31,4,21});
}
inline void autoRickshaw(Pen d){
    d.box(0x292b30,{0,0,67},{267,143,75});
    d.box(Marigold,{0,0,100},{280,148,21});
    d.box(Glass,{0,0,134},{262,138,57});
    d.box(Coal,{0,0,171},{274,153,26});
    for(int k=-1;k<=1;k+=2){
        d.box(Marigold,{115,k*70.f,132},{11,8,77});
        d.box(Coal,{-70,k*70.f,133},{109,8,61});
        d.ball(White,{133,k*46.f,67},{12,25,26});
    }
    for(int i=0;i<3;i++){
        V axle{i? -90.f:95.f,i?(i==1?67.f:-67.f):0.f,27};
        d.rod(Coal,axle-V{0,10,0},axle+V{0,10,0},54);
        d.rod(Silver,axle-V{0,11,0},axle+V{0,11,0},25);
    }
}
inline void boat(Pen d,int m){
    d.ball(m%2?Teal:Red,{0,0,-135},{1010,285,182});
    d.ball(White,{0,0,-86},{944,247,61});
    d.box(0x4a919c,{0,0,-45},{650,165,27});
    d.box(White,{-125,0,42},{244,180,171});
    d.box(Iron,{-125,0,78},{251,185,61});
    d.box(m%2?Brass:Red,{-125,0,146},{294,209,24});
    d.rod(Timber,{60,0,-31},{60,0,505},12);
    d.rod(Timber,{60,0,329},{380,0,27},8);
    d.box(Red,{128,0,439},{139,7,109});
    for(int j=-1;j<=1;j+=2){
        d.rod(Iron,{-423,93.f*j,-56},{421,93.f*j,-55},9);
        d.rod(White,{-277,90.f*j,27},{-277,90.f*j,119},7);
        for(int k=0;k<4;k++)d.box(LitGlass,{-210+k*53.f,93.f*j,80},{37,6,33});
        d.rod(Stone,{60,0,412},{-391,106.f*j,-55},4);
        d.rod(Stone,{60,0,327},{451,78.f*j,-55},4);
        for(int k=0;k<4;k++)d.ball(k%2?Red:Lime,{-247+k*160.f,j*128.f,-94},{51,47,85});
    }
    d.rod(Timber,{-369,0,-45},{-369,0,256},11);
    d.rod(Iron,{-369,0,249},{60,0,322},4);
    d.ball(Bulb,{-369,0,259},{26,26,26});
    d.ball(Bulb,{60,0,508},{25,25,25});
}
#include "North.inl"
inline void streetSet(Pen d,V eye){
    d.box(0x286f77,{0,-50600,-153},{280000,280000,18});
    d.box(0x929252,{10000,4000,-104},{120000,92000,188});
    d.box(0xc6a47a,{10000,-38200,-10},{120000,7600,10});
    for(auto j:Docks){
        d.box(j.x==15900?0x9d9b55:Deck,{j.x,-42000-j.length/2,-124},{2*j.half,j.length+4,237});
        d.box(Sand,{j.x,-41500-j.length/2,-6},{747,j.length+1200,6});
    }
    for(int i=0;i<8;i++){
        float a=Avenues[i],x=Streets[i];
        d.box(0xcfa47a,{10000,a,-7},{120000,1290,9});
        d.box(0x555960,{10000,a,-4},{120000,855,7});
        d.box(0xcfa47a,{x,4700,-8},{1240,90400,8});
        d.box(0x606164,{x,4700,-5},{809,90400,7});
        if(absf(a-eye.y)<12500){
            for(int j=-55;j<56;j++){
                const float u=int(eye.x/480+j)*480.f;
                if(u>-49800&&u<69800)d.box(0xf8deac,{u,a,.05f},{206,10,.24f});
            }
            for(int sign=-1;sign<=1;sign+=2){
                float last=-50000;
                for(int l=0;l<=8;l++){
                    const float end=l==8?70000:Streets[l]-450;
                    d.box(White,{(last+end)*.5f,a+sign*382,.15f},{end-last,7,.25f});
                    last=end+900;
                }
            }
        }
    }
    if(eye.x>38000&&eye.y< -26000)for(int end=0;end<2;end++){
        const float gx=end?68200:50800;
        for(int sign=-1;sign<=1;sign+=2){
            const float gy=-40500+sign*789.f;
            d.box(Iron,{gx,gy,319},{26,28,638});
            d.box(0x13706e,{gx,gy,136},{66,68,272});
            for(int j=0;j<3;j++)d.box(White,{gx,gy,45+j*73.f},{70,70,20});
        }
        d.box(0x13706e,{gx,-40500,610},{37,1610,111});
        d.box(0xe7a632,{gx,-40500,552},{42,1610,12});
        if(absf(gx-eye.x)<8800){
            for(int j=-14;j<=14;j++){
                d.box(j%2?White:Iron,{gx-25,-40500+51.f*j,610},{15,51,55});
                for(int r=0;r<2;r++)d.box((j+r)%2?White:Iron,{gx+46.f*r,-40500+46.f*j,2},{46,46,1});
            }
        }
    }
    d.box(0x555960,{60000,-40500,0},{19999,1450,1});
    d.box(0x606164,{59400,4700,-4},{1340,90900,8});
    d.box(0xcfa47a,{55600,-39100,-2},{2960,1720,6});
    for(int i=0;i<39;i++){
        float x=50200+i*505.f;
        for(int k=-1;k<=1;k+=2)d.box(White,{x,-40500+360.f*k,1},{270,11,1});
        d.box(0xe7a632,{x,-40500,1},{505,15,1});
    }
    d.box(0x876755,{0,22700,-6},{100000,590,6});
    for(int k=-1;k<=1;k+=2)d.box(Stone,{0,22700+k*83.f,1},{100000,16,5});
    if(absf(eye.y-22700)<13500)for(int i=-129;i<=129;i++){
        float x=int(eye.x/111+i)*111.f;
        if(absf(x)<49980)d.box(Timber,{x,22700,.3f},{31,301,2});
    }
    for(int j=-7;j<8;j++)for(int s=-1;s<=1;s+=2){
        d.ball(0x637864,{(s>0?81700.f:-59800.f),j*8050.f,0},{19950,17500,9000+5310*sinf(j*10.f)});
        d.ball(0x668778,{j*8200.f,59800,0},{19950,18100,9500+4600*sinf(j*7.f)});
    }
    for(int i=0;i<3;i++){
        Jetty j=Docks[i];
        for(int k=-1;k<=1;k+=2)for(int l=0;l<2;l++){
            if(i==1&&k==1)continue;
            d.origin={j.x+k*(j.half+490.f),-43800-1780.f*l,0};
            if((d.origin-eye).length()<20600){d.basis=turn(Pi*.5f+.04f*l);boat(d,i+l);}
        }
    }
    for(int i=0;i<3;i++){
        d.origin={2660+2230.f*i,-45100-1330.f*i,0};
        if((d.origin-eye).length()<18200){d.basis=turn(.89f*i-.52f);boat(d,i);}
    }
    for(int j=0;j<39;j++){
        d.origin={j*2500.f-47000,-53400+5200*sinf(j*6.9f),0};
        if((d.origin-eye).length()>29000 || d.origin.y>-50600)continue;
        d.basis=turn(j*.97f);boat(d,j);
    }
    d.basis={};d.origin={};
    if(absf(eye.y+40500)<6800){
        for(int i=-18;i<=18;i++){
            float x=i*670.f;
            if(absf(eye.x-x)>5400)continue;
            d.box(0xb59072,{x,-40967,2},{665,39,8});
            if(i%2==0){
                d.rod(Iron,{x,-41875,0},{x,-41875,137},17);
                d.rod(Brass,{x,-41875,91},{x,-41875,101},20);
                d.rod(Iron,{x,-41875,144},{x,-41875,152},35);
                d.rod(Bulb,{x,-41875,115},{x,-41875,144},23);
            }
        }
        // Low basalt steps and painted bollards on the coastal promenade.
        for(int i=-3;i<14;i++){
            const float x=670.f+i*1190.f;
            if(absf(eye.x-x)>5500)continue;
            d.rod(Teal,{x,-41101,0},{x,-41101,62},25);
            d.rod(White,{x,-41101,37},{x,-41101,46},27);
            d.ball(Brass,{x,-41101,64},{30,30,16});
        }
    }
    // Strings of pendant bulbs over the market lane.
    for(int j=0;j<4;j++){
        float x=1450+j*1380.f;
        if(absf(eye.y+40500)>13000 || absf(eye.x-x)>16500)continue;
        for(int k=0;k<24;k++){
            const float t=k/24.f,y=-41670+2110*t,z=654-164*sinf(t*Pi);
            const V p{x+310*t,y,z};
            const V q{x+310*(t+1.f/24),y+2110.f/24,654-164*sinf((t+1.f/24)*Pi)};
            d.rod(Iron,p,q,2);
            const V hook=mix(p,q,.5f);
            if(k%3==1&&j%2==0){
                d.box(k%2?0xab4434:0x217478,hook-Up*26,{2,37,50},turn(.34f*k));
                continue;
            }
            const float length=12+(k%4)*4.f;
            d.rod(Iron,hook,hook-Up*length,3);
            d.rod(Timber,hook-Up*length,hook-Up*(length+7),10);
            d.ball(Bulb,hook-Up*(length+11),{14,14,17});
        }
    }
    for(int j=0;j<4;j++){
        float x=1100+j*3800.f;
        d.rod(Iron,{x,-39960,0},{x,-39960,874},18);
        for(int i=0;i<2;i++)for(int k=0;k<10;k++){
            const float t=k*.1f;
            d.rod(Iron,{x+t*3800,-39960.f+45*i,837-123*sinf(Pi*t)},
               {x+(t+.1f)*3800,-39960.f+45*i,837-123*sinf(Pi*(t+.1f))},3);
        }
    }
}
#include "SignalProps.inl"
inline void scenery(Pen d,V eye){
    missionProps(d,eye);
    streetSet(d,eye);
    const auto& plan=town();
    for(int i=0;i<plan.count;i++){
        const Lot& b=plan.lots[i];
        const float w=b.dx,t=b.dy,h=b.height;
        d.origin={b.x,b.y,0};d.basis={};
        const float range=(d.origin-eye).length();
        const bool close=range<5700;
        if(b.kind==Boundary){
            d.box(0xb18a61,{0,0,34},{2*w,2*t,100});
            d.box(White,{0,0,84},{2*w+5,2*t+5,8});
            continue;
        }
        if(range>26500 && b.kind!=Beacon)continue;
        if(range>13900 && b.kind!=Beacon){
            if(b.kind==Palm || b.kind==Banyan){
                if(i%3==0){
                    d.box(Timber,{0,0,h/2},{42,42,h});
                    d.ball(Leaf,{0,0,h},{531,529,233});
                }
            }else if(h>260){
                d.box(Sand,{0,0,h/2},{w*2,t*2,h});
                d.box(Tile,{0,0,h+20},{w*2+51,t*2+51,91});
            }
            continue;
        }
        switch(b.kind){
        case Pump:forecourt(d,close);break;
        case Factory:factory(d,close);break;
        case Radio: case Home: case Market: case Ferry:facade(d,b,close);break;
        case Clinic:case Hospital:clinic(d,b);break;
        case Beacon:tower(d);break;
        case Palm:case Banyan:tree(d,b,range<3550);break;
        case TeaCart:pushcart(d,close,b.style);break;
        case Taxi:autoRickshaw(d);break;
        case Mast:
            d.rod(Iron,{0,0,0},{0,0,h},14);
            d.rod(Iron,{0,0,h},{0,169,h+42},11);
            d.box(Bulb,{0,164,h+38},{58,101,13});
            d.box(Teal,{0,0,411},{13,127,202});break;
        case Kiosk:
            d.box(Timber,{0,0,46},{w*2,t*2,95});
            for(int k=-1;k<=1;k+=2)for(int j=-1;j<=1;j+=2)
                d.rod(Timber,{k*w,j*t,68},{k*w,j*t,281},13);
            for(int j=-4;j<=4;j++)d.box((j+b.style)%2?White:Red,{j*w*.25f,0,h},{w*.25f,2*t+64,18},slope(.13f));
            for(int j=-2;j<=2;j++)d.ball((j+b.style)%3?Brass:Red,{j*87.f,0,108},{77,282,56});
            break;
        case SeaStep:
            d.box(0xe6dfbf,{0,0,h/2},{2*w,2*t,h});
            d.box(Brass,{0,t,h-10},{2*w,8,20});
            for(int j=-2;j<=2;j++){
                d.box(Teal,{j*180.f,t+3,h-61},{79,9,12});
                d.box(Teal,{j*180.f,t+4,h-43},{38,9,12});
            }
            break;
        case Crate:case Cargo:
            d.box(b.kind==Cargo?Teal:Timber,{0,0,h/2},{2*w,2*t,h});
            d.box(Brass,{0,0,h-7},{2*w+4,2*t+4,14});
            for(int j=-3;j<=3;j++)d.box(Stone,{j*w*.3f,t, h/2},{9,8,h-18});
            break;
        case Ramp:{
            // Weathered planks on two rails, with a painted lip and arrows up the deck.
            const float half=b.style%2?t:w;
            d.basis=turn(b.style*Pi*.5f);
            for(int j=0;j<10;j++){
                const float a=j/10.f,c=(j+1)/10.f,x0=half*(2*a-1),x1=half*(2*c-1);
                const float z0=h*(.75f*a+.25f*a*a),z1=h*(.75f*c+.25f*c*c),tip=atan2f(z1-z0,x1-x0);
                const Basis up{{cosf(tip),0,sinf(tip)},{0,1,0},{-sinf(tip),0,cosf(tip)}};
                d.box(j==9?White:j%2?0x9a7650:0x86643f,{(x0+x1)*.5f,0,(z0+z1)*.5f-3.4f},{(x1-x0)/cosf(tip)+.6f,248,7},up);
                if(j>1&&j<9&&j%2==0)for(int k=-1;k<=1;k+=2)
                    d.box(Marigold,{(x0+x1)*.5f-9,k*27.f,(z0+z1)*.5f+.6f},{13,64,1.2f},Basis{up.x*.82f+up.y*(k*-.57f),up.y*.82f+up.x*(k*.57f),up.z});
            }
            for(int k=-1;k<=1;k+=2){
                d.box(Timber,{half-8,k*112.f,h*.5f-6},{12,12,h-10});
                d.box(Timber,{half*.35f,k*112.f,h*.3f-4},{12,12,h*.6f-8});
                d.rod(Iron,{half-8,k*112.f,6},{half*.35f,k*112.f,h*.52f},4);
                d.box(Red,{half+1,k*104.f,h-12},{5,26,10});
                // Festival banners on tall poles, square on to the run-up, to find it by from down the
                // road. They hang above the path the camera takes over the lip.
                const float x=half-10,y=k*128.f;
                d.rod(Iron,{x,y,0},{x,y,710},5);d.box(Bulb,{x,y,717},{13,13,13});
                for(int j=0;j<7;j++)
                    d.box(j%3==2?White:0xcf2f10,{x+(j%2?3.f:-2.f),y+k*(38.f-j*1.5f),678-j*43.f},{2.4f,72-j*3.f,43.5f});
                for(int j=0;j<4;j++)d.box(j%2?White:Red,{x,y,30+j*46.f},{7.4f,7.4f,23});
            }
            d.basis={};break;
        }
        case Station:
            facade(d,b,close);d.basis={};d.box(Lime,{0,450,254},{3040,354,23});
            d.box(Brass,{-1300,480,212},{14,266,136});break;
        case Shrine:
            d.box(0xffc16c,{0,0,168},{880,880,336});
            d.box(Timber,{-444,0,121},{15,216,243});
            roof(d,530,550,332,close);
            roof(d,304,320,514,close);
            d.rod(Brass,{0,0,581},{0,0,708},37);break;
        default:break;
        }
    }
}
