import {pack,valid,unpack} from './Extension.js';
const $=id=>document.getElementById(id);
export function storage(wasm,a,reset){
 const memory=new Uint8Array(wasm.memory.buffer),data=new Uint8Array(wasm.memory.buffer,wasm.tapeData(),wasm.tapeSize());
 const decoder=new TextDecoder();
 const str=i=>{const p=wasm.message(i);return decoder.decode(memory.subarray(p,memory.indexOf(0,p)))};
 const pane=$('saves'),rows=$('slots'),note=$('saveNote'),save=$('writeSlot'),load=$('readSlot'),picker=$('pickFile');
 let selected=0,slots=[],pending='',imported=null,noticeTimer,epoch=0;
 const key=(i,j)=>'last-signal.v1.'+(i+1)+'.'+j;
 function inspect(bytes){
    if(!bytes||!valid(bytes))return null;
    data.set(bytes.subarray(0,80));
    const stage=wasm.inspect(0);if(stage<0)return null;
    const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    const revision=view.getUint32(8,true),date=new Date(view.getUint32(12,true)*1000);
    const where=str(100+wasm.inspect(1)),clues=wasm.inspect(2);
    const title=str(140);
    return {bytes,revision,title,where,clues,ride:wasm.inspect(3),date:date.toLocaleString(undefined,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'})};
 }
 function parse(value){
    try{
      if(!value||value.length>320)return null;
      return inspect(Uint8Array.from(atob(value),c=>c.charCodeAt(0)));
    }catch{return null}
 }
 function read(i){
    try{
       const raw=[0,1].map(j=>localStorage.getItem(key(i,j)));
       const entries=raw.map(parse);
       const active=(entries[1]?.revision||0)>(entries[0]?.revision||0)?1:0;
       const damaged=raw.some((v,j)=>v!==null&&!entries[j]);
       return {raw,active,damaged,best:entries[active]};
    }catch{return {blocked:true}}
 }
 function detail(t){
    return t.where+'  ·  '+t.clues+(t.clues===1?' clue':' clues')+(t.ride?'  ·  On bike':'');
 }
 function show(message=''){
    slots=[0,1,2].map(read);rows.replaceChildren();
    slots.forEach((s,i)=>{
      const row=document.createElement('button'),t=s.best;
      row.setAttribute('aria-pressed',String(i===selected));
      row.innerHTML='<b>0'+(i+1)+'</b><span><strong></strong><span></span></span><time></time>';
      row.querySelector('strong').textContent=t?t.title:s.blocked?'Storage unavailable':s.damaged?'Unreadable save':'Empty slot';
      row.querySelector('span span').textContent=t?detail(t):s.blocked?'Use a backup file below':s.damaged?'Both copies unavailable':'Ready to record';
      row.querySelector('time').textContent=t?(s.damaged?'Recovered · ':'')+t.date:'';
      row.onclick=()=>select(i);rows.append(row);
    });
    const s=slots[selected];
    save.disabled=!!s.blocked;
    load.disabled=!s.best&&!imported;
    save.textContent=pending==='write'?'S   Confirm overwrite':'S   Save game';
    load.textContent=imported?'L   Load backup':pending==='read'?'L   Confirm load':'L   Load game';
    note.textContent=message||(s.blocked?'Browser storage unavailable. Download a backup to keep playing later.':
      s.damaged&&s.best?'A damaged copy was skipped. The last good save is available.':'Choose a slot with 1–3. Loading replaces your current progress.');
 }
 function select(i){selected=i;pending='';imported=null;epoch++;show()}
 function notice(text){
    const e=$('saveToast');e.textContent=text;e.hidden=false;clearTimeout(noticeTimer);
    noticeTimer=setTimeout(()=>e.hidden=true,3100);
 }
 function close(){pane.hidden=true;reset();epoch++;pending='';imported=null;$('hud').inert=false}
 function toggle(){
    if(!pane.hidden){close();return}
    if(a[16]||a[25])return;
    if(a[40]||a[41]){notice('Wait until you land to save or load.');return}
    reset();$('hud').inert=true;$('saveToast').hidden=true;
    pane.hidden=false;select(selected);
 }
 function make(rev){
    if(rev>4294967295||!wasm.record(rev,Math.floor(Date.now()/1000)))return null;
    return pack(data,new Uint32Array(wasm.memory.buffer,wasm.wallet(),32));
 }
 function write(){
    const s=read(selected);
    if(s.blocked){show();return}
    if(s.best||s.damaged){
      if(pending!=='write'||JSON.stringify(slots[selected].raw)!==JSON.stringify(s.raw)){
        imported=null;pending='write';show('Replace slot '+(selected+1)+'? Press S again to confirm.');return;
      }
    }
    pending='';imported=null;
    const bytes=make((s.best?.revision||0)+1);
    if(!bytes){show('Could not save here. Move to open ground and try again.');return}
    const name=key(selected,s.best?1-s.active:0),value=btoa(String.fromCharCode(...bytes));
    try{
       localStorage.setItem(name,value);
       if(localStorage.getItem(name)!==value||!parse(value))throw Error();
       show('Saved in slot '+(selected+1)+'. Press K to return to Neeram.');
    }catch{show('Write failed. Download a backup to keep this progress.')}
 }
 function readGame(){
    if(!imported){
      const s=read(selected);
      if(!s.best){pending='';show('No valid save in this slot.');return}
      if(pending!=='read'||JSON.stringify(slots[selected].raw)!==JSON.stringify(s.raw)){
         pending='read';show('Load slot '+(selected+1)+'? Unsaved progress will be lost. Press L to confirm.');return;
      }
    }
    const record=imported||slots[selected].best;
    data.set(record.bytes.subarray(0,80));
    if(!wasm.restore()){select(selected);note.textContent='Cannot read this save.';return}
    if(record.bytes.length>80)new Uint32Array(wasm.memory.buffer,wasm.wallet(),32).set(unpack(record.bytes));
    wasm.order(0,0);
    const from=imported?'backup':'slot '+(selected+1);
    close();notice('Loaded '+from+' · '+record.title);
 }
 function download(){
    pending='';imported=null;
    const bytes=make(1);
    if(!bytes){show('Move to open ground and try again.');return}
    const link=document.createElement('a');
    link.href=URL.createObjectURL(new Blob([bytes],{type:'application/octet-stream'}));
    link.download='Last-Signal-'+new Date().toISOString().slice(0,19).replace(/:/g,'-')+'.tls';
    link.click();setTimeout(()=>URL.revokeObjectURL(link.href),15000);
    show('Backup requested. Check Downloads for your .tls file.');
 }
 picker.onchange=async()=>{
    const file=picker.files[0];picker.value='';if(!file)return;
    const token=++epoch;pending='';imported=null;
    let record=null;
    try{if(file.size===80||file.size===216)record=inspect(new Uint8Array(await file.arrayBuffer()))}catch{}
    if(token!==epoch||pane.hidden)return;
    if(!record){show('Invalid backup. Your game is unchanged.');return}
    imported=record;show(record.title+' · '+detail(record)+' · Press L to replace your current game.');
 };
 $('saveButton').onclick=toggle;$('exitSave').onclick=close;
 save.onclick=write;load.onclick=readGame;
 $('exportSave').onclick=download;$('importSave').onclick=()=>{select(selected);picker.click()};
 addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    if(pane.hidden&&e.code!=='KeyK')return;
    e.stopImmediatePropagation();
    if(e.code==='Tab'||e.code==='Enter'||e.code==='Space')return;
    e.preventDefault();if(e.repeat)return;
    if(e.code==='KeyK'||e.code==='Escape')toggle();
    else if(/^Digit[123]$/.test(e.code))select(+e.code.slice(-1)-1);
    else if(e.code==='KeyS')write();
    else if(e.code==='KeyL')readGame();
 },true);
 return ()=>!pane.hidden;
}
