// NS01 18..21 hold contract, checkpoint, completed errands and race time.
static constexpr int fees[]={0,560,790,1450,310,440,600,820,650,850,900,1150};
int work(int op,int arg){
    if(op==3){
        if(arg<0||arg>11||(arg>5&&(book[20]&(1<<arg))))return 0;
        if(racing())parkRivals();
        book[23]=0;book[18]=arg;book[19]=book[21]=0;return 1;
    }
    int job=int(book[18]);if(job<=0||job>11)return 0;
    if(op==4){
        int steps=job<=3?2:job<=5?1:3;
        if(job==3){
            if(book[23]!=1||!racing())return 0;
            parkRivals();book[23]=0;
        }
        if(++book[19]<unsigned(steps))return 1;
        if(job>5)book[20]|=1<<job;
        book[0]+=fees[job];book[18]=book[19]=book[21]=0;
        score(Jobs,1);
        return fees[job];
    }
    return 0;
}
int shop(int arg){
    unsigned cost=arg==0?60:arg==1?450:200;
    if(arg<0||arg>5||book[0]<cost)return 0;
    if(arg==0)health=int(low(100,health+50));
    else if(arg==1)book[11]=100;
    else book[12]=arg-2;
    book[0]-=cost;return 1;
}
