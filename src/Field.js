// Compact toolbar, with persistent key hints on request.
export function fieldTools(){
 const el=id=>document.getElementById(id);
 const scale=Array.from({length:31},(_,i)=>{
    const deg=i*8-120;
    const major=i%5===0;
    return '<g transform="rotate('+deg+')"><path stroke="'+(i>=25?'#fe936a':'#fff3cf')+'" stroke-width="'+(major?1.7:.8)+'" d="M0 -54v'+(major?10:5)+'"/>'+
       (major?'<text transform="translate(0 -36) rotate('+(-deg)+')" y="3.4">'+i*2+'</text>':'')+'</g>';
 }).join('');
 el('dash').insertAdjacentHTML('afterbegin','<svg viewBox="-60 -60 120 120" aria-hidden="true" font-family="Arial" font-size="10" text-anchor="middle" fill="#fff3cf">'+scale+'<path id="pointer" d="M-1.7 10 -.6 -49 .6 -49 1.7 10Z" fill="#ff7142"/><circle r="5" stroke="#b39f76" fill="#27241c" stroke-width="2"/></svg>');
 const icons={
  openPhoto:['Photo mode  ·  O','<path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="4"/>'],
  weather:['Weather  ·  P','<path d="M5 15a4.8 4.8 0 0 1 .7-9.5A6.2 6.2 0 0 1 17.5 8a3.6 3.6 0 0 1 .7 7H5zM8 18l-1 2m5-2-1 3m5-3-1 2"/>'],
  boardKey:['Missions  ·  B','<path d="M5 21V4m0 1c5-5 8 4 15-1v10c-6 5-10-4-15 1"/>'],
  journal:['Field notes  ·  J','<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v18M3 7h4m-4 5h4m-4 5h4m5-9h5"/>'],
  saveButton:['Save & load  ·  K','<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2.1"/><circle cx="16" cy="11" r="2.1"/><path d="M8 13h8m-11 6 2-3h10l2 3"/>'],
  soundSwitch:['Mute sound','<path d="M3 9h4l5-5v16l-5-5H3z"/><path class="waves" d="M16 8q4 4 0 8m3-11q7 7 0 14"/><path class="muted" d="m16 9 6 6m0-6-6 6"/>'],
  hints:['Controls  ·  ?','<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.8q-1 .45-1 2M12 17v-.2"/>']
 };
 for(const [id,[title,art]] of Object.entries(icons)){
   const b=el(id);
   b.setAttribute('aria-label',title);
   b.innerHTML='<svg viewBox="0 0 24 24" fill="none" width="21" height="21" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+art+'</svg>';
 }
 const help=el('hints'),hud=el('hud');
 let initial=true;
 const show=on=>{hud.classList.toggle('quiet',!on);help.setAttribute('aria-pressed',String(on))};
 function toggle(){help.dataset.manual='yes';initial=false;show(hud.classList.contains('quiet'))}
 help.onclick=toggle;
 addEventListener('keydown',e=>{
    if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||hud.hidden||hud.inert||hud.classList.contains('busy'))return;
    if(e.code==='Slash'){toggle();return}
    if(initial&&['KeyW','KeyS','KeyD','KeyA','KeyE'].includes(e.code)){
      initial=false;
      setTimeout(()=>{if(help.dataset.manual!=='yes')show(false)},4300);
    }
 });
}
