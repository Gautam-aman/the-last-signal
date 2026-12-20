#pragma once
#include "SignalMotion.h"
namespace Relay {
// Use the same solid footprints as the follow camera. This code has no
// side effects, so reframing a shot never alters the save or the mission.
inline float photoReach(V aim,V arm,float requested){
    const float limitRange=limit(requested,48.f,1040.f);
    for(float s=9;s<limitRange;s+=5){
        const V sample=aim+arm*s;
        if(sample.z<14||State::solid(sample,10))return high(5,s-5);
    }
    return limitRange;
}
inline V rainPoint(unsigned index,float t,V center){
    const unsigned seed=(index+9471u)*2891336453u;
    const unsigned b=(seed^(seed>>16))*747796405u;
    auto frac=[](float f){return f-int(f);};
    const float x=float(seed&65535u)/65536.f;
    const float y=float(b&65535u)/65536.f;
    const float z=float(b>>16)/65536.f;
    const float phase=t*.93f*(.75f+y*.54f);
    return {center.x+1990*(frac(x+t*.083f)-.5f),center.y+1990*(frac(y+t*.023f)-.5f),12.f+(1-frac(z+phase))*995.f};
}
}
