// Binary decisions are shared by the engine and the standalone build.
// The first five belong to the mission. The other ten are optional conversations.
struct Witness { V at; float facing; int stop,threshold; const char *name,*role,*where; };
constexpr Witness People[]={
    {{801,-39986,0},-1.98f,0,1,"Asha","Mechanic","Beside the radio bench"},
    {{-16034,-44700,0},.36f,1,3,"Ravi","Fisherman","Outside the blue ice shed"},
    {{15310,-42965,0},1.64f,2,4,"Inspector Dev","Police inspector","Left of the sea steps"},
    {{17074,-43818,0},-2.74f,2,5,"Joseph","Lighthouse keeper","By the keeper's house"},
    {{7720,-21350,0},2.92f,3,6,"Dr. Nila","Physician","Under the clinic canopy"}
};
constexpr int PersonCount=sizeof(People)/sizeof(People[0]);
struct Answer {
    const char* option;
    const char* reply;
    const char* note;
};
struct Exchange {
    int who;
    const char* question;
    Answer paths[2];
};
constexpr Exchange Conversations[]={
    {-1,"Meera? Say something. The light's coming round again.",{
        {"What did you buy with my first week's wages?",
         "Two tickets to Kochi. You were so angry you made me walk there.",
         "Only Arun knew about the bus tickets."},
        {"Tell me one thing you can see.",
         "A light going round. Each time it comes past I can see my toes.",
         "Arun can see a rotating light."}}},
    {0,"Stay here. I'll get Dev.",{
        {"He's alive. Don't tell Dev until we know where.",
         "All right. Call me when you get to the light. I'll pick up this time.",
         "I trusted Asha with the live message."},
        {"Old cassette. Nothing else came through.",
         "You always turn the volume down before you lie.",
         "I hid the live message from Asha."}}},
    {1,"Don't pull on that rope. There's hardly anything left of it.",{
        {"Did he wave you off with his life belt, too?",
         "He was on my boat. I've told that lie so often I see him standing here.",
         "I confronted Ravi about the float."},
        {"I can turn around if it's easier to say it to my back.",
         "Would you? Just for a minute. He was on my boat, Meera.",
         "I gave Ravi room to confess."}}},
    {2,"See that gate? My name goes in the book if you get through.",{
        {"Walk up with me. You can arrest me on the way down.",
         "I'll wait at the foot. I've put enough names in that book.",
         "Dev left the police log by the hatch."},
        {"Fine. I'll go the way Joseph goes.",
         "Mind the winch. If anybody asks, I never saw you here.",
         "Dev slipped the log into his pocket."}}},
    {3,"She's about to try the fourth note. I always stop it here.",{
        {"Let the lesson play.",
         "There. She got it. I've never let it run that far.",
         "Joseph heard Leela play the fourth note."},
        {"Turn the dial back. That was private.",
         "Thank you. Comes through the pipes when I wash up.",
         "I turned off Leela's lesson."}}},
    {0,"You can keep the radio. Just give me back the wrapping.",{
        {"Since when do you collect old newspapers?",
         "Since somebody wrapped a radio in a police inventory sheet.",
         "The set was wrapped in a police inventory."},
        {"There's salt on it. Where did you really find it?",
         "At the tower. I told Dev it was scrap. You'd have gone there alone.",
         "Asha brought the set from the tower."}}},
    {1,"I only sell the catch. Ask somebody else about the storm.",{
        {"Who keeps buying all that blue rope?",
         "I do. Every morning there's a fresh length cut. I hide the knife at night.",
         "Ravi keeps cutting the same blue rope."},
        {"Why are there two cups here?",
         "I keep making two. By three the other one's cold. I wish I knew who sits there.",
         "Ravi forgets who shares his tea."}}},
    {2,"Tower's closed. A storm can loosen a step without leaving a mark.",{
        {"Why does a broken step need a police guard?",
         "Forty people at that gate last year. One had petrol. I won't see that again.",
         "Dev feared another crowd at the tower."},
        {"Can I see the incident report?",
         "You'd only see the fair copy. The first one stayed in my pocket.",
         "Dev kept a second incident report."}}},
    {3,"If you're here about the music, it's a fishing boat's radio.",{
        {"Does the boat take violin lessons?",
         "My wife did. Leela. I tell people it's a boat so they'll leave the power on.",
         "Joseph wants the power on for Leela."},
        {"Then why is the volume knob on your wall?",
         "I wired it myself. I thought one night of her music would be enough.",
         "Joseph wired a private receiver."}}},
    {4,"You used to fix our hearing testers. I still owe you for a fuse.",{
        {"Why did a hearing tester need a transmitter?",
         "It was a memory trial. Six volunteers. I called it a hearing test to keep my licence.",
         "Six people took part in Nila's memory trial."},
        {"Why is the old ward locked?",
         "I signed an extension without asking the patients. The forms are still there.",
         "Nila extended the trial without consent."}}},
    {0,"I've got something of yours. It's only the plastic case now.",{
        {"What was on the tape?",
         "Your voice. You were begging. I burned it because I thought I was protecting you.",
         "Asha burned a recording of me."},
        {"Why bring the radio back now?",
         "Yesterday I heard him begging too. I couldn't choose between you again.",
         "Asha heard Arun before I did."}}},
    {1,"I can still feel that knife in my hand.",{
        {"What happened to the others?",
         "Five made it home. I can name every one. Only your brother got a memorial.",
         "Five survivors can confirm Ravi's account."},
        {"How did you know it was Joseph's boat?",
         "Red hull. A lamp on a crooked pole. I bent it myself, bringing it in last June.",
         "Ravi recognised the rescue boat by its lamp."}}},
    {2,"I thought if I wrote it down once, I'd never have to say it.",{
        {"What did you cross out?",
         "Recovered alive. I put missing at sea over the top. People went home.",
         "Dev replaced 'recovered alive' with 'missing at sea'."},
        {"Why leave it that way for a year?",
         "By morning I had a false report with my name on it. I was saving my job.",
         "Dev hid the false report to keep his job."}}},
    {3,"Leela used to write her name on everything except that violin.",{
        {"Whose violin was it?",
         "A student's. Leela borrowed it for one night. I've kept it a year.",
         "The violin belonged to a student."},
        {"Who kept the relay running?",
         "I oiled the motor. I said it was for the boy. I wanted to hear her again.",
         "Joseph kept the motor running to hear Leela."}}},
    {4,"You have the reel. Before I touch it, tell me what you need to know.",{
        {"What would I hear if I played it backwards?",
         "My voice. 'Trial six. Extend recall to the whole transmission area.' I gave the order.",
         "Nila ordered a town-wide transmission."},
        {"Was he cold when Joseph brought him in?",
         "I put my own coat on him. It's still down there.",
         "Nila left her coat with Arun."}}}
};
constexpr int ExchangeCount=sizeof(Conversations)/sizeof(Conversations[0]);
static_assert(ExchangeCount==5+2*PersonCount,"A first and later topic for every contact");
struct ConversationsState {
    // 0 = unanswered, 1 or 2 = committed reply.
    int answers[ExchangeCount]={};
    int active=0,guide=-1;
    bool returning=false;
    const Exchange& topic()const{return Conversations[active];}
    bool asking()const{return answers[active]==0;}
    int freeTopic(int who,int stage)const{return 5+who+(stage>=People[who].threshold?PersonCount:0);}
    const char* name()const{return topic().who<0?"Arun  /  Live":People[topic().who].name;}
    const char* note(int id)const{return answers[id]?Conversations[id].paths[answers[id]-1].note:"";}
    const char* opening()const{
        // Context is read at the instant Meera starts a topic.
        switch(active){
        case 3:
            if(answers[2]==2)return "Ravi called. Said you'd let him talk. Can I ask the same?";
            break;
        case 5:
            if(answers[7]==2)return "Dev showed you his report? Then you'll recognise this wrapping.";
            break;
        case 7:
            if(answers[5]==1)return "That inventory sheet was meant to stay in the evidence room.";
            break;
        case 8:
            if(answers[6]==2)return "Ravi still puts a cup out? Leela used to bring him tea.";
            break;
        case 9:
            if(answers[5]==2)return "Asha went back to the tower? I asked her to leave the set alone.";
            break;
        case 10:
            if(answers[1]==1)return "You told me he's alive. I owe you the truth about the tape.";
            return "You said it was a cassette. I heard him through the back of the set.";
        case 11:
            if(answers[2]==2)return "Thanks for looking away. I think I can look at you now.";
            return "I deserved what you said about his belt. Go on. Ask me.";
        case 12:
            if(answers[3]==1)return "You saw the log I left out. The ink ran but you can still read it.";
            return "You saw me pocket the book. Go on then. Ask.";
        case 13:
            if(answers[4]==1)return "Funny. I spent a year afraid she'd miss that note.";
            return "Thank you for turning the dial back. The rest belongs to her.";
        case 14:
            if(answers[12]==1)return "Dev admitted it? Then you know Arun was alive when I took him in.";
            if(answers[10]==1)return "Asha burned the tape. She never said she'd told you.";
            if(answers[0]==1)return "Two tickets to Kochi. He told me that story while I dried his hair.";
            break;
        default:break;
        }
        return topic().question;
    }
    const char* speech()const{
        if(asking())return opening();
        if(returning && active>=5){
            // A distinct follow-up when revisiting a person in the same story phase.
            static constexpr const char* echoes[][2]={
                {"The case number's still on that wrapping. Dev knows it.","Take the coast road. This time, let somebody know."},
                {"I put the knife in the loft. It was back by the kettle at dawn.","I washed both cups today. It felt rude not to."},
                {"I still smell petrol when a crowd gathers.","There's a line in that book I can't scrub out."},
                {"I hear the first note before I even turn the switch.","The dial's worn down where my thumb rests."},
                {"Six signatures. There should have been hundreds.","I kept the carbon copy. I wanted someone to find it."},
                {"I kept the empty cassette case. You can have it.","I didn't tell Dev. You decide when he knows."},
                {"I can give you the names. Just give me a minute.","You can see the bend in that lamp from here."},
                {"I pressed so hard the pen cut through two pages.","I had a pension to lose. Arun had a life."},
                {"The school's address is inside the case.","I've turned down the speaker. I can hear the sea now."},
                {"That was my voice on the order. I'll put it in writing.","There was a bus ticket in the pocket. I hope it's still there."}
            };
            return echoes[active-5][answers[active]-1];
        }
        return topic().paths[answers[active]-1].reply;
    }
    void begin(int id){active=id;returning=answers[id]!=0;}
};
