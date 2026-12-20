// CPU fallback for browsers without a WebGL2 context. Camera looks down -Z.
// The scene stays in Three.js. Meshes are shaded and depth tested in WASM.
using U=unsigned;
inline float lo(float x,float y){return x<y?x:y;}
inline float hi(float x,float y){return x>y?x:y;}
inline float sat(float x){return lo(1,hi(x,0));}
inline U rgb(float a,float b,float c){return 0xff000000u|U(lo(255,hi(0,a)))|(U(lo(255,hi(0,b)))<<8)|(U(lo(255,hi(0,c)))<<16);}
inline float r(U x){return x&255;}inline float g(U x){return x>>8&255;}inline float b(U x){return x>>16&255;}
struct V{float x,y,z;};
struct P{float x,y,d,u,v,l;};
struct Mat{
 float a[16];
 V point(V p,float w)const{return {a[0]*p.x+a[4]*p.y+a[8]*p.z+a[12]*w,a[1]*p.x+a[5]*p.y+a[9]*p.z+a[13]*w,a[2]*p.x+a[6]*p.y+a[10]*p.z+a[14]*w};}
};
struct Vertex{V p,n;float u,v;};
struct Skin{float i[4],w[4];};
constexpr int Max=1280*800;
static U pixels[Max];static float depth[Max];
static struct {Mat view,model,rig[17];} data;
static int W,H;
static float cx,cy,fog,night,rain;
static U haze;
constexpr float near=7.f;
extern "C" U* screen(){return pixels;}
extern "C" void* matrices(){return &data;}
extern "C" void begin(int w,int h,float fx,float fy,U tint,float dark,float wet,float sun,float sky,float time){
 W=w;H=h;cx=fx;cy=fy;haze=tint;night=dark;rain=wet;fog=wet?.00011f:.000064f;
 float horizon=h*.5f-data.view.a[10]*fy/hi(.03f,data.view.a[9]);
 for(int y=0;y<h;y++){
  float height=(horizon-y)/cy,t=sat(height*1.8f),sea=sat(-height*6);
  float red=242-t*120-sea*116,green=185-t*53-sea*48,blue=143+t*19-sea*10;
  red+=(46-red)*dark;green+=(71-green)*dark;blue+=(99-blue)*dark;
  for(int x=0;x<w;x++){
   int k=y*w+x;depth[k]=0;
   float dx=(x-sun)/cx,dy=(y-sky)/cy;
   float l=dark>.1f?0:1/(1+46*(dx*dx+dy*dy));
   if(l>.994f)l=2.3f;
   if(height<0){float n=(U(y*1973+x/19)*2654435761u>>24)/255.f;l=dark>.1f?0:(.23f+n)/(1+170*dx*dx);}
   pixels[k]=rgb(red+87*l,green+78*l,blue+49*l);
  }
 }
}
struct Paint {U color,*image;int tw,th;float glow,alpha;int ground;};
inline P cut(P a,P d){
 float t=(near-a.d)/(d.d-a.d);
 return {a.x+(d.x-a.x)*t,a.y+(d.y-a.y)*t,near,a.u+(d.u-a.u)*t,a.v+(d.v-a.v)*t,a.l+(d.l-a.l)*t};
}
inline P project(P p){
 float q=1/p.d;
 return {W*.5f+cx*p.x*q,H*.5f-cy*p.y*q,q,p.u*q,p.v*q,p.l*q};
}
static void tri(P a,P d,P e,const Paint& m){
 float x1=d.x-a.x,x2=e.x-a.x,y1=d.y-a.y,y2=e.y-a.y;
 float area=x1*y2-x2*y1;
 if(__builtin_fabsf(area)<.095f)return;
 int x0=hi(0,lo(a.x,lo(d.x,e.x))),y0=hi(0,lo(a.y,lo(d.y,e.y)));
 int xe=lo(W-1,hi(a.x,hi(d.x,e.x))),ye=lo(H-1,hi(a.y,hi(d.y,e.y)));
 if(xe<x0||ye<y0)return;
 float ax=y2/area,ay=-x2/area,bx=-y1/area,by=x1/area;
 bool large=(xe-x0)*(ye-y0)>340;
 P left=a,mid=d,right=e;
 if(large){
  if(left.y>mid.y){P tmp=left;left=mid;mid=tmp;}
  if(left.y>right.y){P tmp=left;left=right;right=tmp;}
  if(mid.y>right.y){P tmp=mid;mid=right;right=tmp;}
 }
 auto edge=[](P p,P q,float y){return p.x+(y-p.y)*(q.x-p.x)/(q.y-p.y);};
 for(int y=y0;y<=ye;y++){
  int xs=x0,end=xe;
  if(large){
   float Y=y+.5f;
   if(Y<left.y||Y>=right.y)continue;
   float x=edge(left,right,Y),v=Y<mid.y?edge(left,mid,Y):edge(mid,right,Y);
   xs=hi(xs,lo(x,v)-1);end=lo(end,hi(x,v)+1);
  }
  float A=ax*(xs+.5f-a.x)+ay*(y+.5f-a.y),B=bx*(xs+.5f-a.x)+by*(y+.5f-a.y);
  for(int x=xs;x<=end;x++,A+=ax,B+=bx){
   float C=1-A-B;
   if(A<-.00001f||B<-.00001f||C<-.00001f)continue;
   int k=y*W+x;
   float q=C*a.d+A*d.d+B*e.d;
   if(q<=depth[k])continue;
   float z=1/q,light=(C*a.l+A*d.l+B*e.l)*z;
   float R=r(m.color),G=g(m.color),D=b(m.color),alpha=m.alpha;
   if(m.image){
    float u=(C*a.u+A*d.u+B*e.u)*z,v=(C*a.v+A*d.v+B*e.v)*z;
    int X=int((u-__builtin_floorf(u))*m.tw),Y=int((v-__builtin_floorf(v))*m.th);
    U c=m.image[(Y%m.th)*m.tw+X%m.tw];
    if((c>>24)<20)continue;alpha*=float(c>>24)/255;
    if(m.ground){
     float gain=.69f+r(c)*.0027f;
     R*=gain;G*=gain;D*=gain;
    }else{R*=r(c)/255.f;G*=g(c)/255.f;D*=b(c)/255.f;}
   }
   float air=sat((z-500)*fog);air=air*air*(3-2*air);
   light=light*(1-.51f*night)+m.glow;
   R=R*light*(1.07f-night*.25f);G=G*light;D=D*light*(.94f+night*.27f);
   R+=(r(haze)-R)*air;G+=(g(haze)-G)*air;D+=(b(haze)-D)*air;
   if(alpha<1){U c=pixels[k];R=r(c)+(R-r(c))*alpha;G=g(c)+(G-g(c))*alpha;D=b(c)+(D-b(c))*alpha;}
   pixels[k]=rgb(R,G,D);depth[k]=q;
  }
 }
}
static void clipped(P a,P d,P e,const Paint& m){
 P in[]={a,d,e},out[4];int n=0;
 for(int j=0;j<3;j++){
  P x=in[j],y=in[(j+1)%3];
  if(x.d>=near)out[n++]=x;
  if((x.d>=near)!=(y.d>=near))out[n++]=cut(x,y);
 }
 if(n<3)return;
 for(int j=0;j<n;j++)out[j]=project(out[j]);
 tri(out[0],out[1],out[2],m);
 if(n==4)tri(out[0],out[2],out[3],m);
}
extern "C" void draw(const Vertex* v,int count,P* cache,const Skin* skins,int ground){
 auto& M=data.model;
 float normal[3];
 for(int k=0;k<3;k++){
  float* a=M.a+4*k;
  normal[k]=(.84f*a[0]+.34f*a[1]+.42f*a[2])/__builtin_sqrtf(.00000001f+a[0]*a[0]+a[1]*a[1]+a[2]*a[2]);
 }
 for(int i=0;i<count;i++){
  Vertex a=v[i];
  if(skins){
   const auto& s=skins[i];V p={},n={};
   for(int j=0;j<4;j++)if(s.w[j]>0){
    float w=s.w[j];auto& bone=data.rig[int(s.i[j])];
    auto q=bone.point(a.p,1),l=bone.point(a.n,0);
    p.x+=w*q.x;p.y+=w*q.y;p.z+=w*q.z;
    n.x+=w*l.x;n.y+=w*l.y;n.z+=w*l.z;
   }
   a.p=p;a.n=n;
  }
  V p=M.point(a.p,1),t=data.view.point(p,1);
  float dot=a.n.x*normal[0]+a.n.y*normal[1]+a.n.z*normal[2];
  float L=.85f+.19f*dot+.33f*hi(0,dot);
  if(ground){
    a.u=(p.x+.13f*p.z)/405;a.v=(p.y+p.z)/405;
    if(ground==2)L*=1.08f-.28f*rain;
  }
  cache[i]={t.x,t.y,-t.z,a.u,1-a.v,L};
 }
}
extern "C" void paint(const U* idx,int length,P* cache,U color,U* tex,int tw,int th,float glow,float alpha,int ground){
 Paint m={color,tex,tw,th,glow,alpha,ground};
 for(int i=0;i+2<length;i+=3){
  P a=cache[idx?idx[i]:i],d=cache[idx?idx[i+1]:i+1],e=cache[idx?idx[i+2]:i+2];
  if(a.d<near||d.d<near||e.d<near){if(a.d>=near||d.d>=near||e.d>=near)clipped(a,d,e,m);continue;}
  a=project(a);d=project(d);e=project(e);
  if((a.x<0&&d.x<0&&e.x<0)||(a.x>=W&&d.x>=W&&e.x>=W)||(a.y<0&&d.y<0&&e.y<0)||(a.y>=H&&d.y>=H&&e.y>=H))continue;
  tri(a,d,e,m);
 }
}

// Ground contact and short cast shadows, projected onto the street at the actor height.
extern "C" void shade(float X,float Y,float Z,float radius,float strength){
 V p=data.view.point({X,Y,Z+2},1);
 if(p.z>-near)return;
 float sx=W*.5f-cx*p.x/p.z,sy=H*.5f+cy*p.y/p.z;
 float rx=-radius*cx/p.z,ry=rx*hi(.13f,__builtin_fabsf((sy-H*.5f)/cy+data.view.a[10]));
 if(rx<1)return;
 int left=hi(0,sx-rx),right=lo(W-1,sx+rx),top=hi(0,sy-ry),bottom=lo(H-1,sy+ry);
 for(int y=top;y<=bottom;y++)for(int x=left;x<=right;x++){
  int i=y*W+x;float z=depth[i];
  if(z<=0)continue;
  float ground=((x-W*.5f)*data.view.a[8]/cx+(H*.5f-y)*data.view.a[9]/cy-data.view.a[10])/z;
  float h=ground-(data.view.a[8]*data.view.a[12]+data.view.a[9]*data.view.a[13]+data.view.a[10]*data.view.a[14]);
  if(__builtin_fabsf(h-Z)>9)continue;
  float u=(x-sx)/rx,v=(y-sy)/ry,l=1-strength*sat(1-u*u-v*v);
  U c=pixels[i];pixels[i]=rgb(r(c)*l,g(c)*l,b(c)*(.16f+.84f*l));
 }
}
