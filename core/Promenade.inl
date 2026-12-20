// A closed route along the two sides of the pavement. Position and gait
// share arc length. Tread never reverses at the ends of a route.
struct Promenade {
    static constexpr int Count=5;
    static int model(int i){constexpr int mesh[]={3,0,5,4,1};return mesh[i];}
    static void place(const State& player,State& walker,int i){
        constexpr float distance[]={3050,5400,8350,10200,11240};
        const float pace=109+7*i;
        const float x0=-810,x1=5480,r=104,L=x1-x0;
        const float perimeter=2*(L+Pi*r);
        const float path=distance[i]+player.clock*pace;
        float d=path-int(path/perimeter)*perimeter;
        const bool back=d>L+Pi*r;
        if(back)d-=L+Pi*r;
        const float sign=back?-1.f:1.f;
        const float t=high(0,d-L)/r;
        walker.yaw=(back?Pi:0)+t;
        const float x=(back?x1:x0)+sign*(low(d,L)+r*sinf(t));
        walker.feet={x,-41305-sign*r*cosf(t),0};
        // Leave space for Meera on the promenade, including the parked bike.
        const V avoid=(walker.feet-player.bike).length()<(walker.feet-player.feet).length()?player.bike:player.feet;
        const V gap=walker.feet-avoid;
        if(absf(gap.y)<96 && absf(gap.x)<285 && avoid.z<150)
            walker.feet.y+=(gap.y<0?-1:1)*(96-absf(gap.y))*ease((285-absf(gap.x))/167);
        walker.phase=path/22.5f;
        walker.velocity=heading(walker.yaw)*pace;
        walker.clock=player.clock+i*1.27f;
    }
};
