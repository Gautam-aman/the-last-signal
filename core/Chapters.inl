// Story state is independent of renderer, travel and file storage.
constexpr StopTask Letters[]={
    {{-16034,-44700,0},1,"Ask Ravi about the tin","Open the tin","Find Ravi outside the blue shed."},
    {{-16030,-45000,0},1,"Ice shed  /  1 of 3","Lift the basket","Look beside the blue wall."},
    {{-33064,-46000,0},6,"Ferry grille  /  2 of 3","Free envelope","Check the shelter beside the pier."},
    {{-33400,-45340,245},6,"Shelter roof  /  3 of 3","Take letter","Climb both gold edges with Space."},
    {{-16034,-44700,0},1,"Read the letters to Ravi","Read letters","Bring all three back to the landing."},
    {{-33750,-45900,0},6,"Post Ravi's statement","Post testimony","Use the red box beside the ferry."},
    {{-16034,-44700,0},1,"Keep the letters safe","Latch the tin","Close the tin beside Ravi."}
};
constexpr StopTask Ward[]={
    {{30500,-6220,0},4,"Find bed six","Open violin case","Search the old hospital courtyard."},
    {{30500,-5230,0},4,"Follow the cable","Pick up fuse","Check the tea tray by the desk."},
    {{30500,-5700,0},4,"Repair the recorder","Fit the fuse","Set the selector to Leela's bed."},
    {{7720,-21350,0},3,"Confront Nila","Show carbon copy","Take the recording to the clinic."},
    {{7790,-20770,0},3,"Seal the legal pouch","File evidence","Use the pouch right of the door."},
    {{17074,-43818,0},2,"Deliver Leela's words","Play for Joseph","Find Joseph by the keeper's house."}
};
constexpr V RoomBase{15900,-44000,0};
inline bool roomClear(V p,float r){
    const auto a=p-RoomBase;
    return absf(a.x)<665-r&&a.y<600-r&&a.y> -350+r&&
        !(absf(a.x)>298-r&&absf(a.x)<505+r&&a.y< -191+r);
}
struct Chapter {
    int track=0,letters=0,ward=0,clinic=0,asha=0,arun=0,outcome=0;
    bool valid(int stage)const{
        if(track<0||track>2||letters<0||letters>8||ward<0||ward>7)return false;
        if(stage<6&&(letters||track))return false;
        if(stage<7&&(ward||track==2))return false;
        if(stage>=8&&track)return false;
        if((track==1&&letters>=7)||(track==2&&ward>=6))return false;
        return (stage<7?clinic==0:clinic==1||clinic==2)&&
               (stage<8?asha==0:asha==1||asha==2)&&
               (stage<14?arun==0:arun==1||arun==2)&&
               (stage<15?outcome==0:outcome==1||outcome==2);
    }
    unsigned packed()const{
        return unsigned(track|(letters<<2)|(ward<<6)|(clinic<<9)|(asha<<11)|(arun<<13)|(outcome<<15));
    }
    bool unpack(unsigned n,int stage){
        track=n&3;letters=(n>>2)&15;ward=(n>>6)&7;clinic=(n>>9)&3;
        asha=(n>>11)&3;arun=(n>>13)&3;outcome=(n>>15)&3;
        return !(n>>17)&&valid(stage);
    }
};
// Every page can offer two replies. A decision either leads to a response or commits a task.
enum class SceneId {
 Tin,Ice,Grille,Roof,ReadLetters,Mail,Keep,Posted,Chairs,
 Bed,Fuse,Selector,Leela,Carbon,File,Deliver,Filed,Returned,
 ClinicVisit,Reverse,Coat,Trial,Deadline,AshaTruth,Stay,StreetWatch,
 First,Second,StayAwake,WalkTogether,Third,Lock,Descent,Log,Glass,Handset,
 Chair,Shirt,Sign,Switch,Aerial,Heart,Remember,Forget,DawnRavi,DawnWard,
 ShopA,ShopB,Shelf,Tea
};
struct Page {
    const char *name,*words,*one=nullptr,*two=nullptr;
};
