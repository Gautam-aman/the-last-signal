import {TOWN} from './Residents.js';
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
export function phone({menu,close,book,work,notice}){
 function route(i){book[22]=i+1;close();notice('Pinned · '+dest(i)[0])}
 function dest(i){if(i<0)return null;if(i<stops.length)return stops[i];const c=contacts[i-stops.length];return c&&[c[0],...c[2]]}
 function open(l){
   menu('Meera’s phone',[
    ['Work board',()=>work.list()],['Local stories',()=>work.list(true)],
    ['Contacts',()=>menu('Contacts',contacts.map(([who,quote],i)=>[who,()=>menu(who,[['Pin meeting point',()=>route(i+stops.length)],['Work board',()=>work.list()]],quote)]))],
    ['Waypoints',()=>menu('Where to?',stops.map(([label],i)=>[label,()=>route(i)]).concat([['Clear pin',()=>{book[22]=0;close()}]]))],
    ['Save or load',()=>{close();document.getElementById('saveButton').click()}],
    ['Blood effects · '+(book[17]?'On':'Off'),()=>{book[17]^=1;open(l)}]
   ],clock(l[TOWN])+'　·　'+(l[TOWN+1]?'Monsoon':'Neeram coast'));
 }
 return {open,target:()=>dest(book[22]-1)}
}
