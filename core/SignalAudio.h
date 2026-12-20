#pragma once
#include "SignalMotion.h"
namespace Relay {
// Original mono cues. Both front ends render the same PCM at 24 kHz.
constexpr int SampleRate=24000, MaxSamples=SampleRate*3;
inline int synth(Cue cue,short* samples){
    const float seconds[]={0,.42f,2.04f,.21f,.14f,.49f,1.53f,1.68f,1.18f};
    const int count=int(seconds[int(cue)]*SampleRate);
    unsigned seed=3691;
    float noise=0;
    for(int i=0;i<count;i++){
        const float t=i/float(SampleRate);
        seed=seed*1664525u+1013904223u;
        noise=.72f*noise+.28f*(float(seed>>16)/32768.f-1);
        auto tone=[&](float start,float duration,float hz,float volume){
            float u=t-start;
            if(u<0||u>duration)return 0.f;
            const float a=2*Pi*hz*u+.11f*sinf(33*u);
            return volume*ease(u/.014f)*ease((duration-u)/.061f)*
                (.72f*sinf(a)+.21f*sinf(2*a)+.07f*sinf(3*a));
        };
        float v=0;
        switch(cue){
        case Cue::Static:v=noise*.45f*ease((.42f-t)/.2f)+tone(.14f,.16f,910,.06f);break;
        case Cue::Signal:v=.08f*noise+tone(.1f,.14f,630,.31f)+tone(.46f,.49f,630,.3f)+tone(1.2f,.49f,630,.28f);break;
        case Cue::Bad:v=tone(0,.2f,156,.22f);break;
        case Cue::Dot:case Cue::Dash:v=tone(0,seconds[int(cue)],630,.28f);break;
        case Cue::Melody:v=tone(0,.43f,293.66f,.28f)+tone(.55f,.4f,349.23f,.27f)+tone(1.06f,.41f,392,.27f);break;
        case Cue::LastNote:v=tone(0,1.13f,440,.27f);break;
        case Cue::Finish:v=tone(0,1.5f,220,.2f)+tone(.15f,1.4f,329.63f,.16f)+tone(.38f,1.28f,523.25f,.22f);break;
        default:break;
        }
        samples[i]=short(limit(v,-1,1)*32767*ease(t/.006f)*ease((count-i)/360.f));
    }
    return count;
}
}
