// The camera orbits the live pose. Pausing leaves held input, the save slots
// and the story's simulation clock untouched.
import * as T from 'three';
export function photo(camera,surface,clearance,canOpen,freeze,cycle){
 const $=id=>document.getElementById(id),pane=$('photo'),hud=$('hud');
 const aim=new T.Vector3(),arm=new T.Vector3();
 let open=false,draw=true,yaw=0,pitch=0,distance=0,held=false,snap=false,origin;
 const hide=()=>pane.classList.toggle('clean');
 const inputs=['height','length','iris','ev'].map(n=>$('cam-'+n));
 function read(){
   for(const i of inputs)i.nextElementSibling.textContent=i.value+i.dataset.unit;
   draw=true;
 }
 function reset(){
   yaw=origin.yaw;pitch=origin.pitch;distance=origin.distance;
   for(const i of inputs)i.value=i.defaultValue;
   $('cam-height').value=origin.aim;
   read();
 }
 for(const i of inputs)i.oninput=read;
 function toggle(){
    if(!open&&!canOpen())return;
    if(!open){
       origin=freeze();
       reset();
       pane.classList.remove('clean');
    }else{
       freeze();
       camera.fov=57;camera.updateProjectionMatrix();
    }
    open=!open;held=snap=false;pane.hidden=!open;
    document.body.classList.toggle('shooting',open);
    hud.inert=open;
    $('openPhoto').blur();
 }
 function shoot(){snap=draw=true}
 function exportFrame(){
   snap=false;
   surface.toBlob(blob=>{
     if(!blob){$('photoStatus').textContent='Capture failed';return}
     const url=URL.createObjectURL(blob),a=document.createElement('a');
     a.href=url;a.download='Neeram-'+new Date().toISOString().replaceAll(':','-')+'.png';a.click();
     setTimeout(()=>URL.revokeObjectURL(url),10000);
     $('photoStatus').textContent='PNG ready';
     setTimeout(()=>$('photoStatus').textContent='',1600);
   },'image/png');
 }
 function turnSky(){cycle();draw=true}
 $('openPhoto').onclick=$('leavePhoto').onclick=toggle;
 $('resetPhoto').onclick=reset;$('takePhoto').onclick=shoot;$('skyPhoto').onclick=turnSky;
 $('grid').onclick=()=>{pane.classList.toggle('thirds');$('grid').setAttribute('aria-pressed',String(pane.classList.contains('thirds')))};
 addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey)return;
   if(!open&&e.code!=='KeyO')return;
   e.stopImmediatePropagation();
   if(['Tab','ArrowRight','ArrowLeft','ArrowDown','ArrowUp'].includes(e.code))return;
   if(e.code==='Enter'&&e.target.tagName==='BUTTON')return;
   e.preventDefault();
   if(e.repeat)return;
   if(e.code==='KeyO'||e.code==='Escape')toggle();
   if(e.code==='KeyH')hide();
   if(e.code==='KeyP')turnSky();
   if(e.code==='KeyR')reset();
   if(e.code==='Space'||e.code==='Enter')shoot();
 },true);
 surface.addEventListener('pointerdown',e=>{if(open){held=true;surface.setPointerCapture(e.pointerId);e.stopImmediatePropagation()}},true);
 surface.addEventListener('pointermove',e=>{
    if(!open)return;
    e.stopImmediatePropagation();
    if(!held)return;
    yaw+=e.movementX*.006;
    pitch=T.MathUtils.clamp(pitch+e.movementY*.005,-.53,1.36);draw=true;
 },true);
 for(const type of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(type,()=>held=false);
 surface.addEventListener('wheel',e=>{
    if(open){e.stopImmediatePropagation();e.preventDefault();distance=T.MathUtils.clamp(distance*Math.exp(.001*e.deltaY),50,1040);draw=true}
 },{capture:true,passive:false});
 addEventListener('resize',()=>draw=true);
 function show(a,render){
   if(!draw)return;
   draw=false;
   aim.set(a[12],-a[13],a[11]+Number(inputs[0].value));
   arm.set(-Math.cos(yaw)*Math.cos(pitch),Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch));
   const reach=clearance(+inputs[0].value,arm.x,-arm.y,arm.z,distance);
   camera.position.copy(aim).addScaledVector(arm,reach);camera.lookAt(aim);
   camera.fov=2*180/Math.PI*Math.atan(12/+inputs[1].value);camera.updateProjectionMatrix();
   camera.updateMatrixWorld();
   render(reach,+inputs[2].value,Math.pow(2,+inputs[3].value));
   if(snap)exportFrame();
 }
 return {active:()=>open,show};
}
