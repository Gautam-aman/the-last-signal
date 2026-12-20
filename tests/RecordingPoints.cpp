// Optional fixtures for the browser integration run. Use fixtures only in a fresh profile.
#include "SignalSave.h"
#include <cassert>
#include <cstdio>
using namespace Relay;
int main(int argc,char** argv){
 const V points[]={{55200,-39590,0},{61800,-39200,0},{-14070,-44120,0},{2410,-40500,0},{-480,-40500,0},{1060,-40694,0},{0,-40500,0}};
 for(int i=0;i<7;i++){
   State s;s.feet=points[i];if(i<2)s.look=.72f;
   if(i==2)s.look=-.08f;
   Recording tape;assert(tape.capture(s,25,500));
   if(argc<2)continue;
   char file[512];snprintf(file,sizeof file,"%s/point%d.tls",argv[1],i);
   auto f=fopen(file,"wb");assert(f);fwrite(tape.bytes,1,80,f);fclose(f);
 }
}
