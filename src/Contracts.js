import {jobs,current,admissible,passenger,sprintLabel} from './Jobs.js';
export function contracts({book,a,w,menu,close,pane,notice}){
 let casting=0;
 function list(stories=false){
   const rows=jobs.flatMap(([name,info],id)=>{
     if(stories!==(id>=5))return [];
     const done=book[20]&(1<<(id+1));
     return [[name+(done?'　✓':''),()=>menu(name,done?[]:[['Take job',()=>{
       close();w.order(3,id+1);casting=0;
       if(id===2&&admissible('gt',a)&&w.order(7,0)){notice('');return}
       notice(name+' · Job accepted')
     }]],info+(done?'　Completed.':''))]]
   });
   if(!stories)rows.push(['Local stories　→',()=>list(true)]);
   if(book[18])rows.push(['Cancel current job',()=>{w.order(3,0);close()}]);
   menu(stories?'Local stories':'Work board',rows,'Accepting a job replaces your current route.');
 }
 function advance(){
   const amount=w.order(4,0);
   notice(amount>1?'Paid　+ ₹ '+amount:amount?'Checkpoint complete':'Time expired');
 }
 function interact(){
   const j=current(book);if(!j||Math.hypot(j.x-a[12],j.y-a[13])>610)return false;
   if(!admissible(j.mode,a)){notice(j.mode==='cab'?'Bring a car or an auto':'Bring a supercar');return true}
   if(j.mode==='gt'){if(!w.order(7,0))notice('Clear the grid and lose any pursuit');else notice('');return true}
   if(j.mode==='finish')return true;
   if(j.mode==='fish'){
     const now=a[14];if(!casting||now<casting||now>casting+3){
       casting=now+1.2;notice('Line out · Wait for the tug');return true
     }
     if(now-casting<1.25){casting=0;advance()}else{casting=0;notice('It got away · Cast again')}
   }else if(j.mode==='tune'){
     const target=87+(book[18]*7)%18;
     const dial=hz=>menu('Shortwave bench',[['− 1 MHz',()=>dial(hz-1)],['+ 1 MHz',()=>dial(hz+1)],['Lock frequency',()=>{
       if(hz===target){close();advance()}else dial(hz)
     }]],hz+' MHz　 /　 Signal '+Math.max(0,100-15*Math.abs(hz-target))+'% · Lock at 100%');
     dial(target+(book[18]%2?3:-4));
   }else advance();
   return true
 }
 function tick(){
   const j=current(book);
   if(j?.mode==='finish'){
     if(book[23]===2){w.order(3,3);notice('Sprint lost · Select Salt sprint to retry');return ''}
     if(book[23]===1){advance();return ''}
     return sprintLabel(book[21])+'　·　'+Math.max(0,Math.round((j.x-a[12])/100))+' m to finish';
   }
   if(j?.mode==='fish'&&a[14]>=casting&&casting&&a[14]-casting<1.25)notice('Tug!　F　Reel in now');
   if(!j)return '';
   const metres=Math.hypot(j.x-a[12],j.y-a[13])/100;
   const rider=passenger(book,a[97]>=0?a[100]:-1);
   return (rider?rider+' aboard · ':'')+(metres<6.1&&j.mode!=='finish'?'F　':'')+j.text+' · '+j.place+'　'+Math.round(metres)+' m'
 }
 return {list,tick,interact}
}
