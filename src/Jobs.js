// Each waypoint carries both the prompt and the required interaction.
const destinations=[
 ['Radio Works',0,-40500],['Fish landing',-15500,-40500],['Lighthouse',15900,-40500],
 ['Clinic',6500,-21100],['Hospital',29000,-5700],['Railway halt',6500,22700],
 ['Ferry pier',-33400,-40500],['Spice market',-15500,-23000],['Coconut grove',-33400,32900],
 ['Cape Road grid',50800,-40500],['North bend',68200,-40500],['Slipway',-15500,-43300],['Back counter',-710,-40500]
];
export const jobs=[
 ['Ice run','A trawler needs new relay coils.',[[0,'Load the coils'],[1,'Deliver to the boat crew']]],
 ['Late fare','A porter missed his bus. Bring a car or an auto.',[[5,'Pick up Ajith','cab'],[6,'Drop off at the ferry','cab']]],
 ['Salt sprint','Take a supercar to Cape Road. Race two rivals over 174 m. Accept from inside a GT to go straight to the grid.',[[9,'Start in a supercar','gt'],[10,'Finish','finish']]],
 ['Evening catch','Watch the float and strike on the tug.',[[11,'Cast from the jetty','fish']]],
 ['Valve service','A receiver whistles at the top of the dial.',[[12,'Tune the receiver','tune']]],
 ['The brass token','A passenger left an unclaimed locker key.',[[6,'Collect a key'],[5,'Open the locker'],[1,'Return the net weights']]],
 ['A song for Babu','The children want to play a get-well song.',[[3,'Take Babu’s request'],[0,'Record the chorus','tune'],[4,'Play the song']]],
 ['Ink in the tide','A dye stain on the nets threatens the catch.',[[1,'Collect a stained float','fish'],[7,'Trace the indigo'],[3,'Hand over the sample']]],
 ['Four empty chairs','A school reunion is missing its photograph.',[[8,'Check the old class bench'],[5,'Claim the photo envelope'],[7,'Give the print to the tea stall']]],
 ['False sunrise','A stray lamp is turning the boats inland.',[[2,'Read the keeper’s log'],[6,'Retune the berth light','tune'],[2,'Confirm the bearing']]],
 ['The last matinee','Save a travelling cinema’s final screening.',[[7,'Find a drive belt'],[5,'Collect the projectionist','cab'],[8,'Start the projector','tune']]]
];
export function current(b){
 const row=jobs[b[18]-1],step=row?.[2][b[19]];
 if(!step)return null;
 const [id,text,mode]=step,[place,x,y]=destinations[id];
 return {title:row[0],place,x,y,text,mode}
}
export function passenger(book,model){
 if(model<0||model>6)return null;
 if(book[18]===2&&book[19]===1)return 'Ajith';
 if(book[18]===11&&book[19]===2)return 'Projectionist';
 return null
}
export function admissible(mode,a){
 if(mode==='gt'||mode==='finish')return a[97]>=0&&a[100]>=1&&a[100]<=3;
 if(mode==='cab')return a[97]>=0&&a[100]<=6;
 return true
}
export function sprintRank(x,traffic){
 return 1+Number(traffic[8+12*42]>x)+Number(traffic[8+12*43]>x)
}
export function sprintLabel(ms){
 return ms<3000?'Get ready　'+Math.ceil((3000-ms)/1000):'Go　'+((ms-3000)/1000).toFixed(1)+' s'
}
