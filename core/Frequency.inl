// Mission 01. Included by SignalMotion.h inside namespace Relay.
// The mission owns no world state, so fast travel can preserve progress.
enum class Screen { Street, Caption, Dial, Knock, Ending, Dialogue, Notes, Board, Scene, Wind, Record };
enum class Cue { Quiet, Static, Signal, Bad, Dot, Dash, Melody, Finish, LastNote };
struct Beat {const char* speaker;const char* words;};
struct StopTask {
    V point;
    int mapStop;
    const char *title,*action,*hint;
};
constexpr StopTask Route[]={
    {{650,-39955,0},0,"Repair the radio","Inspect radio","Find the bench under the striped awning."},
    {{-16230,-44590,0},1,"Trace the signal","Match the knock","Go to the blue ice shed at the fish landing."},
    {{-15500,-45500,0},1,"Find Arun's float","Inspect float","Look for orange cork on the fishing net."},
    {{15900,-43080,242},2,"Climb the sea steps","Listen at winch","Climb both gold edges at Lighthouse Point."},
    {{16700,-43800,0},2,"Tune at the hatch","Open receiver","Follow the cable to the keeper's courtyard."},
    {{16930,-44000,0},2,"Recover the reel","Take reel","Look beside Joseph's green bangles."},
    {{7720,-21350,0},3,"Bring Nila the reel","Thread reel","Find Nila under the clinic canopy."},
    {{650,-39955,0},0,"Meet Asha at the bench","Plan recording","B opens side missions before 02:00."},
    {{650,-39955,0},0,"Record the first pulse","Seat blank reel","Wind the recorder at the shop."},
    {{-16230,-44590,0},1,"Catch the second pulse","Wind recorder","Return to the blue ice shed."},
    {{16700,-43800,0},2,"Record the final pulse","Wind recorder","Go around the steps to the hatch."},
    {{16700,-43800,0},2,"Release the lock","Play voice key","Replay the operator's first command."},
    {{15500,-44230,0},2,"Read Dev's report","Open police log","Look for the desk on the left."},
    {{15900,-44320,0},2,"Speak to Arun","Lift handset","Walk to the bed behind the glass."},
    {{16300,-44230,0},2,"Choose a contact","Inspect contacts","Both contacts are live. No time limit."},
    {{650,-39955,0},0,"Return to the shop","Raise shutter","Go home to Meera Radio Works."},
    {{650,-39955,0},0,"Finish the repair","Set down the radio","One last job at the workbench."}
};
constexpr int TaskCount=sizeof(Route)/sizeof(Route[0]);
constexpr Beat Story[]={
    {"ASHA","Found it in the scrap bin. What'll you give me for it?"},
    {"MEERA","Tetanus."},
    {"UNDER THE BATTERY COVER","Two names. MEERA and ARUN. The second is upside down."},
    {"MEERA","He wrote it from the other side of the table."},
    {"MEERA","A loose contact. There. Now to find his frequency."},
    {"ARUN  /  TAPE","Meera? Can you hear me?"},
    {"MEERA","Arun? Where are you?"},
    {"ARUN  /  TAPE","Don't trust anyone in this town. Especially me."},
    {"ARUN  /  TAPE","I can let go. Remember that."},
    {"ARUN  /  LIVE","That recording was from yesterday. Please, Meera. I don't want to die."},
    {"MEERA","Tell me one thing you can see."},
    {"ARUN  /  LIVE","A light going round. Each time it comes past I can see my toes."},
    {"THE RECEIVER","One short knock, two long. The signal they used through the bedroom wall."},
    {"ASHA","Take my bike. That same knock came through the set at the ice shed."},
    {"BLUE ICE SHED","The receiver answers. One short knock. Two long."},
    {"RAVI","If you want a lift across, the ferry's tied up till morning."},
    {"MEERA","I want to know where you last saw my brother."},
    {"RAVI","On this very jetty. Waving us off."},
    {"MEERA","Then what's that on your net?"},
    {"THE FLOAT","ARUN is cut into the cork. A frayed length of blue rope hangs from it."},
    {"MEERA","Did he wave you off with his life belt, too?"},
    {"RAVI","He was on my boat. I've told that lie so often I see him standing here."},
    {"RAVI","The boat tipped. Five of us on one side. Your brother on the other."},
    {"RAVI","I cut him loose."},
    {"MEERA","Who picked him up?"},
    {"RAVI","Joseph. I saw his little red boat. Take the sea steps at the lighthouse."},
    {"AT THE WINCH","The knock comes through the cable. One short. Two long."},
    {"DEV","The stairs went in the cyclone. You can see the damage from here."},
    {"MEERA","Somebody's just taken a hot dinner up those stairs."},
    {"AT THE WINCH","Dev pockets a police log. A cable runs to a hatch by the keeper's house."},
    {"JOSEPH","The radio room's empty. Took the last set away in June."},
    {"MEERA","Then what's your floor listening to?"},
    {"THE RECEIVER","A woman laughs. A bow catches the same string three times."},
    {"JOSEPH","My wife. First lesson at sixty-two. She died the next Tuesday."},
    {"JOSEPH","They kept her hour on the test reel. It comes through when the lamp turns."},
    {"MEERA","You've told me for a year you found nothing in the water."},
    {"JOSEPH","I was afraid you'd switch it off. I brought Arun ashore. Nila took him below."},
    {"JOSEPH","That lock needs the operator's first command, word for word."},
    {"JOSEPH","Tonight it finally replays. Take this to Nila."},
    {"OPERATOR  /  REEL 01","Three frequencies, in Meera's handwriting. The first transmission begins at 02:00."}
};
constexpr int LastBeat=sizeof(Story)/sizeof(Story[0])-1;
static_assert(LastBeat==39,"Update the mission transitions when editing script beats.");
#include "Chapters.inl"
struct Frequency {
    ConversationsState chat{};
    int stage=0,line=0,pulses=0;
    float frequency=88,hold=0,error=0;
    bool pressing=false;
    Screen screen=Screen::Street;
    Cue cue=Cue::Quiet;
    int serial=0;
#include "Scenes.inl"
    bool finished()const{return stage==TaskCount;}
    const StopTask& task()const{
        if(ch.track==1)return Letters[ch.letters];
        if(ch.track==2)return Ward[ch.ward];
        return Route[finished()?TaskCount-1:stage];
    }
    bool ready(V p)const{
        if(finished())return false;
        if(stage>=6){
            const V point=task().point;
            return absf(point.z-p.z)<.5f&&(point-p).length()<(inside()?195.f:ch.track==2?211.f:270.f);
        }
        if(stage==3)return absf(p.z-242)<.5f && absf(p.x-15900)<560 && absf(p.y+43080)<255;
        return p.z<1 && (p-task().point).length()<(stage==1?355:253);
    }
    float target()const{return stage==8?93.2f:stage==9?97.6f:stage==10?104.8f:stage==0?92.6f:103.4f;}
    bool tuned()const{return absf(frequency-target())<.24f;}
    void sound(Cue value){cue=value;serial++;}
    void read(int index){
        line=index;screen=Screen::Caption;
        if(line==5 || line==12 || line==26)sound(Cue::Signal);
        if(line==9)sound(Cue::Static);
        if(line==32)sound(Cue::Melody);
    }
    void enter(){
        error=0;
        switch(stage){
            case 0:read(0);break;
            case 1:pulses=0;hold=0;pressing=false;screen=Screen::Knock;sound(Cue::Signal);break;
            case 2:read(19);break;
            case 3:read(26);break;
            case 4:read(30);break;
            case 5:read(39);break;
            default:beginStory();break;
        }
    }
    Beat caption()const{
        if(line==0&&chat.answers[5]==2)return {"ASHA","There. Now you know where I got it. What'll you give me for it?"};
        if(line==0&&chat.answers[5]==1)return {"ASHA","Keep the paper out of sight. What'll you give me for the radio?"};
        if(line==12&&chat.answers[0]==1)return {"MEERA","You walked to the bus stand. Wait. One short knock, two long. That was our code."};
        if(line==13&&chat.answers[1]==2)return {"ASHA","Take the bike anyway. I heard that same knock at the ice shed."};
        if(line==24&&chat.answers[2]==2)return {"MEERA","I can keep looking at the sea. Just tell me who picked him up."};
        if(line==29&&chat.answers[3]==1)return {"AT THE WINCH","Dev opens the gate. The log by the hatch says 'recovered alive' under a line of ink."};
        if(line==30&&chat.answers[8])return {"JOSEPH","I showed you my set. There's nothing else down here."};
        if(line==33&&chat.answers[8]==1)return {"JOSEPH","Leela was sixty-two at her first lesson. She died the next Tuesday."};
        if(line==35&&chat.answers[4]==1)return {"MEERA","She kept trying. So did I. Why did you tell me you'd found nothing?"};
        if(line==39&&chat.answers[3]==1)return {"OPERATOR  /  REEL 01","Dev's log shows the very same time as the first frequency on my reel. 02:00."};
        return Story[line];
    }
    void open(int topic){
        chat.begin(topic);
        screen=Screen::Dialogue;
    }
    void continueTalk(){
        switch(chat.active){
            case 0:read(12);break;
            case 1:read(13);break;
            case 2:read(22);break;
            case 3:read(29);break;
            case 4:read(35);break;
            default:screen=Screen::Street;break;
        }
    }
    void advance(){
        switch(line){
            case 9:open(0);break;
            case 12:open(1);break;
            case 19:open(2);break;
            case 28:open(3);break;
            case 34:open(4);break;
            case 4:case 31:
                screen=Screen::Dial;frequency=stage==0?88.4f:107.8f;sound(Cue::Static);break;
            case 13:case 18:case 25:case 29:case 38:
                ++stage;screen=Screen::Street;break;
            case LastBeat:++stage;chat.guide=-1;screen=Screen::Ending;sound(Cue::Finish);break;
            default:read(line+1);
        }
    }
    void knock(bool longPulse){
        pressing=false;hold=0;
        if(longPulse!=(pulses>0)){error=1.55f;pulses=0;sound(Cue::Bad);return;}
        error=0;sound(longPulse?Cue::Dash:Cue::Dot);
        if(++pulses==3)read(14);
    }
    void turnDial(float dt,unsigned keys,unsigned pressed){
            const unsigned plus=Right|PanRight,minus=Left|PanLeft;
            const float sign=float(bool(keys&plus))-float(bool(keys&minus));
            if(sign!=0){
                const float move=(pressed&(plus|minus))?.1f:dt*2.5f;
                frequency=limit(frequency+move*sign,88,108);
            }
    }
    void modal(float dt,unsigned keys,unsigned pressed){
        error=high(0,error-dt);
        if((pressed&Leave)&&!fixedScene()){leaveScene();return;}
        if(screen>=Screen::Board){storyInput(dt,keys,pressed);return;}
        if(screen==Screen::Notes){
            if(pressed&Journal)screen=Screen::Street;
            if(pressed&ClearPin){chat.guide=-1;screen=Screen::Street;}
            for(int i=0;i<PersonCount;i++)if(pressed&(SelectFirst<<i)){
                chat.guide=i;screen=Screen::Street;break;
            }
            return;
        }
        if(screen==Screen::Dialogue){
            if(chat.asking()){
                const int choice=pressed&SelectFirst?1:pressed&(SelectFirst<<1)?2:0;
                if(choice){
                    chat.answers[chat.active]=choice;
                    if(chat.active==4)sound(choice==1?Cue::LastNote:Cue::Quiet);
                }
            }else if(pressed&Use)continueTalk();
            return;
        }
        if(screen==Screen::Caption){if(pressed&Use)advance();return;}
        if(screen==Screen::Ending){if(pressed&Use)screen=Screen::Street;return;}
        if(screen==Screen::Dial){
            turnDial(dt,keys,pressed);
            if(pressed&Use){
                if(tuned()){frequency=target();error=0;read(stage==0?5:32);}
                else{error=1.4f;sound(Cue::Bad);}
            }
            return;
        }
        if(screen==Screen::Knock){
            if(pressed&SelectFirst){knock(false);return;}
            if(pressed&(SelectFirst<<1)){knock(true);return;}
            if(pressed&Use){pressing=true;hold=0;}
            if(pressing){
                if(keys&Use)hold+=dt;
                else knock(hold>=.35f);
            }
        }
    }
};
