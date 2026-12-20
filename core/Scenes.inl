// Included in Frequency. Conditional lines are evaluated when displayed.
    Chapter ch{};
    SceneId scene=SceneId::Tin;
    int page=0;
    float charge=0,awake=0;
    bool slipped=false,steady=false;
    bool inside()const{return stage>=12&&stage<=14;}
    int cutaway()const{
        if(screen!=Screen::Scene)return -1;
        if(scene==SceneId::DawnRavi)return 1;
        if(scene==SceneId::DawnWard)return ch.ward==6?4:3;
        return -1;
    }
    bool posted()const{return cutaway()==1&&ch.letters==7;}
    bool shopScene()const{return screen==Screen::Scene&&(stage==15||stage==16);}
    int regionKey()const{
        return stage*10000+ch.letters*100+ch.ward*10+(cutaway()+1)+ch.outcome*1000;
    }
    bool sideOpen(int id)const{
        if(id==0)return true;
        if(stage>=8)return false;
        return id==1?stage>=6&&ch.letters<7:stage>=7&&ch.ward<6;
    }
    const char* routeName()const{
        if(ch.track==1)return "Letters Never Sent";
        if(ch.track==2)return "The Empty Ward";
        return stage<6?"Dead Frequency":stage<12?"The Missing Hour":"The Last Signal";
    }
    const char* stamp()const{
        if(stage<6)return "01    /    DUSK";
        if(ch.track)return "SIDE MISSION    /    BEFORE 02:00";
        if(stage==6)return "02    /    19:20";
        if(stage==7)return "02    /    01:55";
        if(stage==8)return "02    /    02:00";
        if(stage==9)return "02    /    02:20";
        if(stage==10)return "02    /    02:59";
        if(stage==11)return "02    /    03:00";
        if(inside())return "03    /    03:04";
        return ch.outcome==1?"REMEMBER    /    DAWN":"FORGET    /    ONE WEEK LATER";
    }
    const char* progress(int id)const{
        if(id==0)return finished()?(ch.outcome==1?"Remember":"Forget"):Route[stage].title;
        if(id==1&&ch.letters>=7)return ch.letters==7?"Complete / Statement posted":"Complete / Letters kept";
        if(id==2&&ch.ward>=6)return ch.ward==6?"Complete / Evidence filed":"Complete / Tape delivered";
        if(!sideOpen(id))return stage>=8?"Closed at 02:00":id==1?"Opens after Dead Frequency":"Opens after the clinic";
        return id==1?Letters[ch.letters].title:Ward[ch.ward].title;
    }
    float markerHeight()const{
        constexpr float offsets[]={174,216,199,187,102,170};
        return stage<6?offsets[stage]:inside()?152:ch.track==1&&ch.letters==3?85:187;
    }
    void show(SceneId id){screen=Screen::Scene;scene=id;page=0;error=0;}
    Page current()const{
        using I=SceneId;
        // Unused pages return a null speaker, which terminates a sequence.
        const auto at=[&](const Page* lines,int count)->Page{return page<count?lines[page]:Page{};};
#define PAGES(...) {const Page lines[]={__VA_ARGS__};return at(lines,int(sizeof(lines)/sizeof(*lines)));}
        switch(scene){
        case I::Tin:PAGES({"RAVI","Somebody leaves me a letter every morning. Looks like my writing."},
            {"RAVI","The wind got into the tin last night. If you find any, please don't read them out here."})
        case I::Ice:PAGES({"BLUE ENVELOPE  /  1","A wet blue corner sticks out from under a basket. The address is yours."})
        case I::Grille:PAGES({"BLUE ENVELOPE  /  2","You tease a second letter out of the grille. Another blue corner flaps above you."})
        case I::Roof:PAGES({"BLUE ENVELOPE  /  3","The last one is addressed to Ravi. It's in the same hand."})
        case I::ReadLetters:PAGES({"RAVI","You'd better read them. My glasses went in with the first one."},
            {"MEERA","Dear Meera. I cut the rope. Same thing on the second one."},{"RAVI","And the third?"},
            {"MEERA","Dear Ravi. She sat with you till the rain stopped. You told her. You can stop writing now."},
            {"RAVI","Did I?"},{"MEERA","In February. Then in March. You started bringing a second chair."},
            {"RAVI","And you kept coming?"},{"MEERA","I liked having somewhere to sit."},
            {"RAVI","I've got the names of the five I brought home. Do I put them in?",
             "Let them tell it with you. Sign your name first.","Keep the names. Tomorrow, ask them yourself."})
        case I::Mail:PAGES({"RAVI","Give me your pen. Mine runs in the rain. Post it in the red box by the ferry."})
        case I::Keep:PAGES({"RAVI","Will you be here?"},{"MEERA","There's a chair with my name on it."})
        case I::Posted:PAGES({"LETTERS NEVER SENT","The statement slides into the red box. Five witnesses will meet Ravi at dawn."})
        case I::Chairs:PAGES({"LETTERS NEVER SENT","The latch clicks. Ravi sets out two chairs under the shelter."})
        case I::Bed:PAGES({"BED SIX","Five pillows have a groove down the middle. The sixth bed holds a violin case."},
            {"MEERA","A cable under the lining. It runs to the nurses' desk."})
        case I::Fuse:PAGES({"TEA TRAY","A glass fuse rolls against a saucer. The filament is still good."})
        case I::Selector:PAGES({"NURSES' DESK","The new fuse lights the selector. Press the number of Leela's bed, from 1 to 6."})
        case I::Leela:PAGES({"LEELA  /  TAPE","Joseph, if you're listening, you've turned this thing on again."},
            {"LEELA  /  TAPE","I know you. You'll sit up all night to hear me swear at a violin."},
            {"LEELA  /  TAPE","I agreed to one night. Make her stick to it. And give that girl her instrument back."},
            {"CARBON COPY","Six signatures. ONE NIGHT ONLY. Underneath, an extension signed by Nila alone."})
        case I::Carbon:PAGES({"NILA","The floors are still wet in there. Did you find my name?"},
            {"MEERA","I found the bit where you signed for everybody else."},
            {"NILA","The magistrate comes Monday. If you post that, I'll need a lawyer by breakfast.",
                "File the evidence. You have the weekend, then.","Let Joseph hear the part before the music."})
        case I::File:PAGES({"NILA","The legal pouch is on the veranda. I'll add my address."})
        case I::Deliver:PAGES({"MEERA","I'll take the tape and the copy to Joseph myself."})
        case I::Filed:PAGES({"NILA","If they ask you, tell them where the originals are. Under bed six."},
            {"THE EMPTY WARD","Nila fastens the clasp. The pouch goes on the first bus."})
        case I::Returned:PAGES({"JOSEPH","She'd lend anything to anybody. I thought it was hers."},
            {"THE EMPTY WARD","Joseph writes MUSIC SCHOOL on the luggage tag and fetches the case."})
        case I::ClinicVisit:PAGES({"NILA",chat.answers[9]?"That trial I told you about. It started as a hearing test.":"It's a hearing test. We gave them to the trawler crews."},
            {"MEERA","On a reel with my handwriting?"},
            {"NILA","You fixed half the things in here.","Play Joseph's reel backwards.","Tell me he was warm."})
        case I::Reverse:PAGES({"NILA  /  TAPE","Trial six. Extend recall to the whole transmission area."},
            {"MEERA","How far does that go, Doctor?"},{"NILA","About as far as you can walk before the sea gets in your way."})
        case I::Coat:PAGES({"MEERA","You were the last person to see him."},{"NILA","I put my own coat on him. It's still down there."})
        case I::Trial:PAGES({"NILA","I built a way to take the memory of an hour out of a person and give it back later."},
            {"NILA","We had six volunteers. The night of the cyclone we ran it through the lighthouse."},
            {"MEERA","At two they go on cooking, playing cards, working. At three they forget. Why do I remember?"},
            {"NILA","The operator has to remember. Otherwise who would know to switch it off?"},
            {"MEERA","Then why don't I remember switching it on?"},
            {"NILA","Record all three frequencies. Your voice is the key. The old ward still has what I signed."},
            {"RECORDER ACQUIRED","Asha is waiting at the shop. Press B to follow either side mission before you start."})
        case I::Deadline:PAGES({"01:55  /  LAST CALL","Starting the recorder closes all unfinished side missions. You can still step away.",
            "Start recording at 02:00","Stay out and investigate"})
        case I::AshaTruth:PAGES({"ASHA",chat.answers[1]==1?"I promised I'd pick up. Thought I'd save you the call.":"I heard him through the back of the set. You forget who put that speaker in."},
            {"ASHA","I took the set from the tower. I burned your confession last year."},
            {"ASHA","I thought if you heard yourself begging, you'd never forgive yourself."},{"MEERA","What changed?"},
            {"ASHA","Yesterday I heard Arun begging too. You deserve to hear him. Where do you need me?",
             "Stay. If I nod off, ask what I'm fixing.","Watch the street. Write what you see on your arm."})
        case I::Stay:PAGES({"ASHA","And if you say your brother?"},{"MEERA","Ask me again."})
        case I::StreetWatch:PAGES({"ASHA","Give me the waterproof one."})
        case I::First:PAGES({"MEERA  /  TAPE","Check. This is Meera, radio mechanic, Neeram. It's two forty in the morning."},
            {"MEERA  /  TAPE","I'm going to say this once while I know it's true."},
            {"MEERA","Hear that fan belt squeal? I changed it the day after the storm."})
        case I::Second:PAGES({"NILA  /  TAPE","His heart's stopping. I can hold him here between beats."},
            {"NILA  /  TAPE","Every night the relay will need an hour from everyone within range."},{"MEERA  /  TAPE","Take mine."},
            {"NILA  /  TAPE","Yours goes first. You'll forget this hour. Then you'll remember every night it runs."},
            {"MEERA  /  TAPE","Just till morning. By morning we'll know what to do."})
        case I::StayAwake:PAGES({"ASHA","What are you fixing?"},{"MEERA","My brother."},{"ASHA","What are you fixing, Meera?"},{"MEERA","A tape recorder. Hold this."})
        case I::WalkTogether:PAGES({"ASHA  /  INK ON HER ARM","MEERA KEEPS FALLING ASLEEP ON HER FEET. Underneath, in smaller letters, SO DO I."},
            {"MEERA","Pass me the pen. You've missed a bit."},{"ON ASHA'S ARM","WALK WITH ME."})
        case I::Third:PAGES({"MEERA  /  TAPE","I'm the operator. My name is Meera. Start the hold."},
            {"03:00","The town clock strikes. Asha looks down at the heavy thing in her hands."},
            {"ASHA","Did we get it?"},{"MEERA","You held the microphone so close I can hear your teeth."},
            {"ASHA","Good. I'd like to hear what I sound like when I'm brave."})
        case I::Lock:PAGES({"VOICE LOCK","Rewind the reel. Which words started the hold?","Take mine.","Start the hold."})
        case I::Descent:PAGES({"THE HATCH","The bolts slide back. Asha holds the door as you take the stairs below."})
        case I::Log:PAGES({"MEERA",chat.answers[3]==1?"Recovered alive. Crossed out. Whose pen?":"The book in your pocket. Open it to the night of the storm."},
            {"DEV","Mine. Forty people at the gate. Someone had petrol. I said he'd gone under. They went home."},
            {"MEERA","And in the morning?"},{"DEV","In the morning I had a false report with my name on it."},
            {"JOSEPH","I kept the motor running. I said it was for the boy. Every night I could hear Leela."},
            {"NILA","Each hour bought him another day. That was the last spool. We've filled the drum."},
            {"MEERA","Put another one in."},{"NILA","There's nowhere left. We can return the hours or spend them to start his heart."},
            {"MEERA","If I give them back?"},{"NILA","His heart finishes stopping. I'll be with him."},
            {"MEERA","If I use them?"},{"NILA","He lives. The hours are gone. Either way, tomorrow at three everyone remembers two."})
        case I::Glass:PAGES({"BEHIND THE GLASS","A drop of water hangs motionless from Arun's ear. The handset rings once, then twice."},
            {"MEERA","You told me not to trust you."},
            {"ARUN","I said the sea was quiet. I could hear the warning on the set. I turned it down."},
            {"MEERA","Why were you going out?"},{"ARUN","Double pay. I put a deposit on the shop next door. You said you needed space."},
            {"MEERA","I meant for a shelf."},{"ARUN","I lied when I said I could let go. I want to come home.",
             "Ravi still has that chair you fixed.","I still turn your shirts inside out to dry."})
        case I::Chair:PAGES({"ARUN","The green plastic one? Mind the back leg."})
        case I::Shirt:PAGES({"ARUN","My red one?"},{"MEERA","Pink now. I tried."})
        case I::Sign:PAGES({"MEERA","I told them I'd fix it by morning. I knew I couldn't."},
            {"ARUN","You always say that. It's on the sign."},
            {"CHECKPOINT  /  THE SWITCH","Inspect both contacts at the right console. Back away freely. The choice has no timer."})
        case I::Switch:PAGES({"THE LAST SIGNAL  /  OPERATOR","The last turn of wire comes free. Inspect a contact before you commit.",
            "Aerial  /  Return the hours","Bed  /  Restart Arun's heart"})
        case I::Aerial:PAGES({"AERIAL  /  REMEMBER","Everyone regains every lost hour, including the painful ones. Arun dies. The nightly loss ends.",
            "Confirm. Return the hours.","Look at both contacts again."})
        case I::Heart:PAGES({"BED  /  FORGET","Arun lives. The stolen hours are gone forever. Evidence survives. The nightly loss ends.",
            "Confirm. Restart his heart.","Look at both contacts again."})
        case I::Remember:PAGES({"03:07  /  REMEMBER","Silver wire unwinds. A pressure cooker. A child spelling a name. Rain from a year ago."},
            {"MEERA  /  MEMORY","We'll do it for one night. I'll sit here with him."},
            {"MEERA","I was here. I thought you were on your own."},
            {"ARUN","Your elbow was in my ribs for an entire year."},{"ARUN","There. That's better."},
            {"THE LIGHTHOUSE","The drop falls. The speaker goes quiet. Nila draws the curtain."})
        case I::Forget:PAGES({"03:07  /  FORGET","The wire burns white. A thousand voices narrow to a single wet cough."},
            {"NILA","On your side. That's it. Again."},{"ARUN","Did I get the shop?"},{"MEERA","I think you lost the deposit."},
            {"ARUN","How long?"},{"MEERA","A year. And about seven minutes."},
            {"THE LIGHTHOUSE","She puts the handset down. She can hear him laughing through the wall."})
        case I::DawnRavi:
            if(ch.letters==7)PAGES({"FERRY PIER","Five people stand beside Ravi at the red box. Dev brings a fresh page."},{"RAVI","I'll go first. You lot tell me when I get it wrong."})
            if(ch.letters==8)PAGES({"FISH LANDING","Ravi tests the back leg of the second chair. He unfolds a letter."},
                {"RAVI",ch.outcome==1?"February. Of course it was February.":"I hope she comes today."})
            PAGES({"FISH LANDING","Ravi finds the empty tin and slips a fresh page into it. He gets to work."})
        case I::DawnWard:
            if(ch.ward==6)PAGES({"CLINIC","The pouch leaves on the first bus. Nila puts out six chairs. She remains standing."},{"NILA","Leave the door open. They'll want to bring their families."})
            if(ch.ward==7)PAGES({"JOSEPH","It goes sharp when it rains. I ought to write that down on the music school tag."})
            PAGES({"KEEPER'S KITCHEN","Joseph reaches to turn down the music. His hand finds a bare patch of paint."})
        case I::ShopA:PAGES({"06:15  /  MEERA RADIO WORKS","Two sets of measurements for a shelf, drawn from opposite ends of the sign."},
            {"ASHA","This ticket says 'Asha, I forgive you.' I remember now. I heard him turn the warning down."},
            {"MEERA","I saw the storm flags. Gave him the key anyway. I let you think it was your fault."},
            {"ASHA","For a year I've carried that piece of paper."},{"MEERA","I'm sorry, Asha."},
            {"MEERA","Can you hold this end?"},{"ASHA","How high?"},{"MEERA","Where he marked it."})
        case I::ShopB:PAGES({"ONE WEEK LATER  /  02:59","Three people sit under the shutter. Asha makes tea. Arun turns the battery screw."},
            {"ARUN","You still use a coin for this?"},{"MEERA","There's a screwdriver somewhere."},
            {"03:00","The clock strikes. Nobody moves."},{"ASHA","At two seventeen you dropped a screw into my tea."},
            {"ARUN","I got it out."},{"ASHA","With your finger. I remember."},
            {"ASHA","That's your writing on the back. 'Asha, I forgive you.' What did I do?"},
            {"REPAIR TICKET","02:03 on the night of the cyclone. The hour Meera gave up."},
            {"MEERA","I don't know. Tell me what you remember. Start with the tea."})
        case I::Shelf:PAGES({"THE FOURTH NOTE","You place the radio on the shelf. A student across the lane finds the fourth note. It holds."})
        case I::Tea:PAGES({"THE EXTRA CHAIR","You press Record. The spools turn as Asha begins again."})
        default:return {};
        }
#undef PAGES
    }
    bool fixedScene()const{
        using I=SceneId;
        return screen==Screen::Scene&&(scene==I::Remember||scene==I::Forget||scene==I::DawnRavi||scene==I::DawnWard);
    }
    void stepStory(){
        ++stage;screen=Screen::Street;chat.guide=-1;
        if(finished()){screen=Screen::Ending;sound(Cue::Finish);}
    }
    void startWind(bool retry=false){
        screen=Screen::Wind;charge=0;awake=18;steady=false;slipped=retry;error=0;
        frequency=stage==8?90.f:stage==9?101.f:99.f;
        sound(retry?Cue::Bad:Cue::Static);
    }
    void beginStory(){
        using I=SceneId;
        if(ch.track==1){
            constexpr I ids[]={I::Tin,I::Ice,I::Grille,I::Roof,I::ReadLetters,I::Posted,I::Chairs};
            show(ids[ch.letters]);return;
        }
        if(ch.track==2){
            constexpr I ids[]={I::Bed,I::Fuse,I::Selector,I::Carbon,I::Filed,I::Returned};
            show(ids[ch.ward]);return;
        }
        switch(stage){
        case 6:show(I::ClinicVisit);break;
        case 7:show(I::Deadline);break;
        case 8:case 9:case 10:startWind();break;
        case 11:show(I::Lock);break;
        case 12:show(I::Log);break;
        case 13:show(I::Glass);sound(Cue::Signal);break;
        case 14:show(I::Switch);break;
        case 15:show(ch.outcome==1?I::ShopA:I::ShopB);break;
        case 16:show(ch.outcome==1?I::Shelf:I::Tea);sound(ch.outcome==1?Cue::LastNote:Cue::Signal);break;
        default:break;
        }
    }
    void choosePage(int n){
        using I=SceneId;
        const bool first=n==1;
        switch(scene){
        case I::ReadLetters:show(first?I::Mail:I::Keep);break;
        case I::Carbon:show(first?I::File:I::Deliver);break;
        case I::ClinicVisit:show(first?I::Reverse:I::Coat);break;
        case I::Deadline:if(first)show(I::AshaTruth);else screen=Screen::Street;break;
        case I::AshaTruth:show(first?I::Stay:I::StreetWatch);break;
        case I::Lock:if(first){error=2;sound(Cue::Bad);}else{show(I::Descent);sound(Cue::Signal);}break;
        case I::Glass:show(first?I::Chair:I::Shirt);break;
        case I::Switch:show(first?I::Aerial:I::Heart);break;
        case I::Aerial:case I::Heart:
            if(!first){show(I::Switch);break;}
            ch.outcome=scene==I::Aerial?1:2;
            show(ch.outcome==1?I::Remember:I::Forget);sound(ch.outcome==1?Cue::Melody:Cue::Signal);
            break;
        default:break;
        }
    }
    void nextPage(){
        using I=SceneId;
        ++page;
        if(current().name){
            if(scene==I::Leela&&page==2)sound(Cue::LastNote);
            return;
        }
        switch(scene){
        case I::Tin:case I::Ice:case I::Grille:case I::Roof:++ch.letters;break;
        case I::Mail:ch.letters=5;break;
        case I::Keep:ch.letters=6;break;
        case I::Posted:case I::Chairs:ch.letters=scene==I::Posted?7:8;ch.track=0;break;
        case I::Bed:case I::Fuse:case I::Leela:++ch.ward;break;
        case I::File:ch.ward=4;break;
        case I::Deliver:ch.ward=5;break;
        case I::Filed:case I::Returned:ch.ward=scene==I::Filed?6:7;ch.track=0;break;
        case I::Reverse:case I::Coat:ch.clinic=scene==I::Reverse?1:2;show(I::Trial);return;
        case I::Stay:case I::StreetWatch:ch.asha=scene==I::Stay?1:2;stepStory();return;
        case I::Second:show(ch.asha==1?I::StayAwake:I::WalkTogether);return;
        case I::Chair:case I::Shirt:ch.arun=scene==I::Chair?1:2;show(I::Sign);return;
        case I::Remember:case I::Forget:show(I::DawnRavi);return;
        case I::DawnRavi:show(I::DawnWard);return;
        default:stepStory();return;
        }
        chat.guide=-1;screen=Screen::Street;sound(ch.track?Cue::Dot:Cue::Finish);
    }
    void leaveScene(){
        if(stage==6)ch.clinic=0;
        if(stage==13)ch.arun=0;
        screen=Screen::Street;pressing=false;
    }
    void storyInput(float dt,unsigned keys,unsigned pressed){
        if(screen==Screen::Board){
            if(pressed&BoardKey)screen=Screen::Street;
            for(int i=0;i<3;i++)if(pressed&(SelectFirst<<i)){
                if(sideOpen(i)){ch.track=i;chat.guide=-1;screen=Screen::Street;}
                else{error=1.4f;sound(Cue::Bad);}
            }
        }else if(screen==Screen::Scene){
            if(scene==SceneId::Selector){
                if(pressed&(SelectFirst<<5)){show(SceneId::Leela);sound(Cue::Melody);}
                else if(pressed&(31u*SelectFirst)){error=1.5f;sound(Cue::Bad);}
                return;
            }
            if(current().one){
                if(pressed&SelectFirst)choosePage(1);
                else if(pressed&(SelectFirst<<1))choosePage(2);
            }else if(pressed&Use)nextPage();
        }else if(screen==Screen::Wind||screen==Screen::Record){
            awake-=dt;
            if(awake<=0){startWind(true);return;}
            if(screen==Screen::Wind){
                const float before=charge;
                if(keys&Climb)charge=low(1,charge+dt/(steady?2.4f:1.5f));
                else if(steady)charge=high(0,charge-dt*.25f);
                if(steady&&int(before*3)<int(charge*3))sound(before<.3f?Cue::Dot:Cue::Dash);
                if(charge>=1){
                    if(steady){show(SceneId::Third);sound(Cue::Signal);}
                    else{screen=Screen::Record;sound(Cue::Dot);}
                }
            }else{
                turnDial(dt,keys,pressed);
                if(pressed&Use){
                    if(!tuned()){error=1.5f;sound(Cue::Bad);}
                    else if(stage==10){steady=true;screen=Screen::Wind;charge=0;awake=18;error=0;}
                    else{show(stage==8?SceneId::First:SceneId::Second);sound(Cue::Signal);}
                }
            }
        }
    }
