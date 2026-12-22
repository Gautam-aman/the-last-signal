// A controller, for anyone who has one plugged in. Sticks and triggers go straight to the
// game; buttons press the same keys a keyboard would, so every screen understands them.
const W=1,S=2,A=4,D=8,SHIFT=16,SPACE=32,ENTER='Enter';
const names={'WASD':'LS','W / S':'RT / LT','A / D':'LS','Shift':'RB','Space':'A','E':'Y','T':'X','F':'X','U':'RT','X':'D-pad ▸','Z':'D-pad ◂','N':'D-pad ▸','R':'D-pad ▾','↑':'Start','↔':'RS','Click':'RT','Right drag':'LT','Shift E':'RB + Y'};
export function gamepad(a,s,fun,{look,aim}){
 const held=new Map(),was=[],$=id=>document.getElementById(id),pocket=$('pocket');
 let bits=0,last=0,active=false,share=0,knocks=-1,landings=-1,buzz=0,then=performance.now();
 // Only let go of an aim this controller took, so an idle one never fights the mouse.
 let aiming=false;const sight=on=>{if(on!==aiming){aiming=on;aim(on)}};
 const shown=el=>!!el&&!el.hidden&&el.getClientRects().length>0;
 function key(code,down){
   if(!!held.get(code)===down)return;held.set(code,down);
   const name=code.startsWith('Key')?code.slice(3).toLowerCase():code.startsWith('Digit')?code.slice(5):code;
   document.body.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,key:name,bubbles:true,cancelable:true}));
 }
 const tap=code=>{key(code,true);key(code,false)};
 function step(root,way){
   const all=[...root.querySelectorAll('button')].filter(b=>shown(b)&&!b.disabled);if(!all.length)return;
   const at=all.indexOf(document.activeElement);all[(at<0?way>0?0:all.length-1:at+way+all.length)%all.length].focus();
 }
 function rumble(pad,strong,weak,ms){pad.vibrationActuator?.playEffect?.('dual-rumble',{duration:ms,strongMagnitude:Math.min(1,strong),weakMagnitude:Math.min(1,weak)})?.catch?.(()=>{})}
 // The hints on screen name the buttons in her hands.
 function label(on){
   const talk=shown($('callout'));
   for(const b of document.querySelectorAll('#prompt b,#callout b,#keys b')){
     const own=b.dataset.key??b.textContent,name=own==='F'&&talk?'D-pad ▾':names[own];
     if(on&&name){if(b.dataset.key===undefined)b.dataset.key=own;if(b.textContent!==name)b.textContent=name}
     else if(!on&&b.dataset.key!==undefined){b.textContent=own;delete b.dataset.key}
   }
 }
 addEventListener('keydown',e=>{if(e.isTrusted&&active){active=false;label(false)}},true);
 // Reads the controller. Called every frame, menus included.
 function read(){
   bits=0;
   const pad=[...navigator.getGamepads?.()??[]].find(p=>p?.connected&&p.mapping==='standard');
   const now=performance.now(),dt=Math.min(.05,(now-then)/1000);then=now;
   if(!pad){if(last){last=0;for(const [code,on] of held)if(on)key(code,false);sight(false)}return}
   last=1;
   const on=i=>pad.buttons[i].pressed||pad.buttons[i].value>.35,hit=i=>on(i)&&!was[i];
   const [lx,ly,rx,ry]=pad.axes.map(v=>Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84);
   if(pad.buttons.some((b,i)=>on(i))||lx||ly||rx||ry)active=true;
   const title=$('titleScreen'),chat=$('encounter'),done=()=>{for(let i=0;i<pad.buttons.length;i++)was[i]=on(i)};
   const list=shown(pocket)?pocket:!$('quality').hidden?$('quality'):!$('saves').hidden?$('saves'):$('help')?.open?$('help'):shown(chat)?chat:null;
   if(title?.offsetWidth&&!$('help')?.open){if(hit(0)||hit(9))$('begin')?.click();done();return}
   const riding=!!a[10],free=!list&&!a[16]&&!a[25];
   if(!free)for(const code of [ENTER])key(code,false);
   if(list){
     if(hit(12))step(list,-1);if(hit(13))step(list,1);
     if(hit(0)&&list.contains(document.activeElement))document.activeElement.click();
     if(hit(1))tap(list===chat?'KeyQ':list===$('help')?'KeyX':'Escape');
     if(hit(1)&&list===$('help'))$('help').close();
     sight(false);done();return;
   }
   if(a[16]){
     if(hit(14)||hit(12))tap('Digit'+((a[17]+8)%9+1));if(hit(15)||hit(13))tap('Digit'+((a[17]+1)%9+1));
     if(hit(0))tap('Space');if(hit(3))tap(ENTER);if(hit(2))tap('KeyC');if(hit(1)||hit(8))tap('KeyM');
     done();return;
   }
   if(a[25]){
     // At a radio, a lock or a reel.
     key('KeyF',on(0));if(hit(1))tap('KeyQ');if(hit(2))tap('Digit1');if(hit(3))tap('Digit2');if(hit(4))tap('Digit3');if(hit(5))tap('Digit4');
     key('Space',on(7));if(lx<-.3||on(14))bits|=A;if(lx>.3||on(15))bits|=D;
     done();return;
   }
   key('KeyF',false);key('Space',false);
   if(rx||ry)look(rx*Math.abs(rx)*2.9*dt,ry*Math.abs(ry)*1.7*dt);
   if(hit(3))tap('KeyE');if(hit(8))tap('KeyM');if(hit(9)||hit(12))tap('ArrowUp');
   if(on(5)||on(10))bits|=SHIFT;if(on(0))bits|=SPACE;
   if(riding){
     if(on(7))bits|=W;if(on(6))bits|=S;if(on(2))bits|=SHIFT;
     // The bars answer to how far the stick is pushed: held for that share of the frames.
     share+=Math.min(1,Math.abs(lx)*1.15);if(share>=1){share-=1;bits|=lx<0?A:D}if(!lx)share=0;
     if(hit(15))tap('KeyN');
     if(hit(4)&&a[97]>=0)tap('ShiftLeft');
     sight(false);key(ENTER,false);
   }else{
     if(Math.hypot(lx,ly)>.25){const way=Math.round(Math.atan2(lx,-ly)/(Math.PI/4));if(Math.abs(way)<2)bits|=W;if(Math.abs(way)>2)bits|=S;if(way>0&&way<4)bits|=D;if(way<0&&way>-4)bits|=A}
     const armed=!!s[0]&&s[0]!==5;sight(armed&&on(6));
     if(armed)key(ENTER,on(7));else{key(ENTER,false);if(hit(7))tap('KeyU')}
     if(hit(2))tap(shown($('callout'))?'KeyT':'KeyF');
     if(hit(1))tap(armed&&on(6)?'KeyQ':'KeyC');
     if(hit(13))tap(armed?'KeyR':'KeyF');if(hit(14))tap('KeyZ');if(hit(15))tap('KeyX');
   }
   // What the road says through the handles.
   if(knocks<0){knocks=a[111];landings=a[112]}
   if(a[111]!==knocks){knocks=a[111];rumble(pad,.4+.6*a[110],.5,240)}
   if(a[112]!==landings){landings=a[112];rumble(pad,.25+.5*a[113],.2,140)}
   if(riding&&a[115]&&now>buzz){buzz=now+120;rumble(pad,.05,.35,130)}
   done();
 }
 return {read,label:()=>label(active),bits:()=>bits};
}
