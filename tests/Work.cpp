#include "StreetLife.h"
#include <cassert>
#include <cstdio>
using namespace Relay;
int main(){
 StreetLife l;l.health=23;
 assert(l.shop(0)&&l.health==73);assert(l.shop(1)&&l.book[11]==100);
 assert(l.shop(5)&&l.book[12]==3);l.book[0]=0;assert(!l.shop(1));
 for(int i=1;i<=11;i++){
  assert(l.work(3,i));
  if(i==3){l.book[19]=1;l.book[23]=1;}
  for(int k=0;k<3&&l.book[18];k++)assert(l.work(4,0));
  assert(!l.book[18]);if(i>5)assert(!l.work(3,i));
 }
 assert(l.book[0]==l.fees[1]+l.fees[2]+l.fees[3]+l.fees[4]+l.fees[5]+l.fees[6]+l.fees[7]+l.fees[8]+l.fees[9]+l.fees[10]+l.fees[11]);
 puts("PASS eleven job ledgers, one-time rewards, shops");
}
