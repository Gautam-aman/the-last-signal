import {TOWN} from './Residents.js';
import {dares,ranks,pace} from './Thrills.js';
import {broadcast} from './Signals.js';
export const stops=[['Radio Works garage',-480,-40500],['Inlet Motors',2410,-40500],['Harbour Arms',-2100,-40500],['Marigold Tailors',3740,-40500],['Kaveri Meals',-3400,-40500],['Fish landing boat',-14070,-44120],['Cape Road Fuels',55600,-39600],['Coir mill',64200,-39050]];
const contacts=[
 ['Manoj · Conductor','A porter at the railway halt needs a lift to the ferry. Any car or auto will do.',[6500,22700]],
 ['Leela · Landing','Bring coils from Radio Works. Try the slipway for fish and walk along the north edge for the launch.',[-15500,-40500]],
 ['Nandu · Parts','My delivery went missing by the spice market. Check the road just east of the crossing.',[-15500,-23000]],
 ['Ambika · Garage','Buy at Inlet Motors, then collect just south of your workshop. Return here to store your vehicle.',[-480,-40500]]
];
export function clock(min){
 const n=Math.floor(min)%1440;
 return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')
}
export function phone({menu,close,book,work,notice,w,fun}){
 const v=fun.v,number=n=>Math.round(n).toLocaleString('en-IN');
 // Rank, bests and the three dares. Choosing a dare trades it for another.
 function riding(){
   w.thrills();
   const rank=v[5],more=v[7]-v[6];
   menu(ranks[rank],[0,1,2].filter(i=>v[24+4*i]>=0).map(i=>{
     const o=24+4*i,goal=v[o+1],n=Math.min(goal,Math.floor(v[o+2]));
     return [dares[v[o]][0](goal)+'<em>'+(goal>1&&n?n+' / '+goal+'　':'')+'₹ '+v[o+3]+'</em><small>'+dares[v[o]][1]+'</small>',()=>{w.order(8,i);riding()}];
   }),'Top speed '+pace(rank)+' km/h.'+(rank<5?' '+more+' more dare'+(more>1?'s':'')+' or signals to '+ranks[rank+1]+'.':' Nobody in Neeram rides better.')+
     '<span class="bests"><b>'+number(v[15])+'</b>Best run<b>'+number(v[16])+' m</b>Longest jump<b>'+number(v[17])+' m</b>Longest wheelie</span>Choose a dare to swap it for another.');
 }
 // What has been heard so far, a verse of six lines at a time.
 function log(page=Math.min(3,Math.floor(Math.max(0,v[9]-1)/6))){
   const found=v[9],pages=Math.max(1,Math.ceil(found/6)),list=[];
   if(page>0)list.push(['Earlier lines',()=>log(page-1)]);
   if(page<pages-1)list.push(['Later lines',()=>log(page+1)]);
   menu('Lost broadcast',list,found?'<span class="lines">'+broadcast.slice(page*6,Math.min(found,page*6+6)).map((l,i)=>'<span><i>'+(page*6+i+1)+'</i>'+l+'</span>').join('')+'</span>'+(found<24?(found<12?'':'The town map shows where to listen. ')+(24-found)+' still out there.':'Radio Neeram is back on the air. Press N when you ride or drive.'):
     'Twenty-four little radios are scattered around town, each holding a piece of one broadcast. Listen for static, and follow it.');
 }
 function fetch(l){
   close();
   if(l[3])return notice('Not with the police about');
   notice(w.order(9,0)?'Your motorbike is beside you':'No room for the motorbike here');
 }
 function route(i){book[22]=i+1;close();notice('Pinned · '+dest(i)[0])}
 function dest(i){if(i<0)return null;if(i<stops.length)return stops[i];const c=contacts[i-stops.length];return c&&[c[0],...c[2]]}
 function open(l){
   menu('Meera’s phone',[
    ['Work board',()=>work.list()],['Local stories',()=>work.list(true)],
    ['Dares and rank',riding],['Lost broadcast · '+v[9]+' / 24',()=>log()],
    ['Bring my motorbike here',()=>fetch(l)],
    ['Contacts',()=>menu('Contacts',contacts.map(([who,quote],i)=>[who,()=>menu(who,[['Pin meeting point',()=>route(i+stops.length)],['Work board',()=>work.list()]],quote)]))],
    ['Waypoints',()=>menu('Where to?',stops.map(([label],i)=>[label,()=>route(i)]).concat([['Clear pin',()=>{book[22]=0;close()}]]))],
    ['Save or load',()=>{close();document.getElementById('saveButton').click()}],
    ['Blood effects · '+(book[17]?'On':'Off'),()=>{book[17]^=1;open(l)}]
   ],clock(l[TOWN])+'　·　'+(l[TOWN+1]?'Monsoon':'Neeram coast'));
 }
 return {open,target:()=>dest(book[22]-1)}
}
