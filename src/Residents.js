export const COUNT=68, POLICE=5, META=24+8*(COUNT+POLICE), TOWN=META+4*COUNT;
export const duties=['Home','At work','Market run','Going home'];
export const names='Leela Devika Ashraf Sarita Roshan Kiran Mariam Faisal Tara Nandu Malu Vivek Anju Cyrus Jeena Amala Arvind Shyla Dinesh Subin Farah Jaya Manu Asha Veena Jomon Zoya Rekha Hari Aparna Joseph Farida Joy Geetha Ameen Sanjay Nitya Pavan Anoop Sandra Usha Rafi Lakshmi Basil Minu Renuka Ramesh Noor Akhil Roshni Vijay Hema Arathi Suresh'.split(' ');
const roles=[
['Shopkeeper','Do you still sell batteries?','Just the big torch cells. Somebody bought all the little ones before the power cut.','Who keeps the keys?','My aunt has one. There’s another on a string around the cat’s neck.','How late are you open?','Until the bus comes. Some evenings that means I sleep here.'],
['Fisher','How was the catch?','Silver bellies. Enough to feed six families if the ice holds.','Is the channel safe?','Watch the brown water past the landing. That’s where the river pushes back.','Who goes out first?','The sisters in the green boat. They read the surf better than any of us.'],
['Coast guard','How do I read the light?','Two short turns and a pause. If it stays still, call the pier.','Did you see Arun?','I saw a jacket like his drying on the rail. By morning it was gone.','What’s in the log?','A line of wet ink halfway down an otherwise dry page.'],
['Driver','What’s the fastest route?','Take Clinic Road before school lets out. After that, walk.','Do you drive at night?','Only with a passenger. The meter ticks when I’m standing still.','Can I get a lift?','I’m off duty. Flag down a car on the avenue.'],
['Nurse','Why is this wing closed?','The pipes burst years ago. We still hear the call bells.','Who kept the records?','A clerk with a red bicycle. She copied every name twice.','Are you getting any rest?','An hour on the bench between rounds. I count every minute of it.'],
['Student','What are you studying?','Acoustics. My project is a map of sounds that vanished from this town.','What’s that recorder for?','My grandmother wants to hear the last steam whistle again.','How do you get home?','The late train. I know the stops from the smell of the food.'],
['Deck officer','When does the ferry sail?','After the second bell. The first is for our dog to come aboard.','Where does it go?','Across the inlet to the old rope works. My father used to swim it.','What’s in the hold?','Empty crates. One rattles even when you turn it upside down.'],
['Market porter','What’s in the blue sacks?','Cardamom from the hills. You can tell which road I took by the scent.','Are you hiring?','Ask the traders early, before the first baskets hit the scales.','What does a day pay?','Enough for rent if my shoulder holds up. Tea comes free.'],
['Patrol officer','How is the night watch?','Quiet until the dogs start barking. Then every phone rings at once.','What happens after a report?','We check the last place a witness saw someone. A clear sighting changes the search.','Where is your post?','Under the banyan. The shade is good and the tea is better.']
];
const memories=['My mother says I waved at her from a train. I’ve never left Neeram.','The lamp was hot before I plugged it in.','There was a wet umbrella by my bed this morning. Mine is still on the bus.','I keep finding a second lunch wrapped in banana leaf.','I marked my wrist in ink. Someone had added a question mark.','The clock stopped, but the tide kept coming in.'];
export const extras=names.map((name,i)=>{
 const [role,...lines]=roles[i%9];
 return [name,role,['Meera, a word before you go?','Did your radio pick up that whistle?','I was hoping I’d run into you.','Look, the clock’s lost a minute again.','Meera, I’ve been meaning to tell you something.','Do you remember last night?'][Math.floor(i/9)],...lines,'Anything strange lately?',memories[(i+Math.floor(i/9))%6]];
});
export const third=[
 'I’m making a cradle from the last good plank in my father’s boat.',
 'Jasmine for the weddings, marigolds for the boats. My sister does the weaving.',
 'I want to be skipper before my little boy finishes school.',
 'I salt what’s left for the families who can’t get here before dawn.',
 'I keep a kettle going for the night crews. No one should have to wait in the dark.',
 'I punch a ticket for every empty seat at midnight. It helps me count who’s missing.',
 'I put a flower inside the first block every morning. It tells me how fast the ice melts.',
 'Every week I put the same red mark on the rocks. The sea keeps rubbing it out.',
 'There’s a blanket in the cab that smells of eucalyptus. It calms the children.',
 'I walk the old ward at dusk. It’s how I remember the people we lost.',
 'I collect the tickets that nobody claims. One day I’ll take that train myself.',
 'I can tell which bolt is loose from the deck above. I learned that from my father.',
 'I write the prices in chalk so the rain can have the last word.',
 'I planted two palms when my daughters were born. The taller one is the younger child.'
];
export function intent(text,person){
 const s=text.trim().toLowerCase();
 if(/sorry|thank|help you|apolog/.test(s))return 5;
 if(/lying|liar|shut up|hate/.test(s))return 6;
 if(/rain|weather|going|work|where are|home|shift/.test(s))return 4;
 if(/hour|memory|strange|night|forgot|remember/.test(s))return person.length>9?3:2;
 let best=0,index=-1;
 for(let i=3;i<person.length;i+=2){
   const score=(person[i]+' '+person[i+1]).toLowerCase().split(/\W+/).filter(w=>w.length>3&&!['have','what','from','that','this','your','with','about','they','where','does','were'].includes(w)&&s.includes(w)).length;
   if(score>best){best=score;index=(i-3)/2}
 }
 return index;
}
