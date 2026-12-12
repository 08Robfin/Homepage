// Measure the stationary card, never the moving artwork.
(() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 function animateArtwork(area, layer, presence=false){
  const tile=presence && layer.querySelector('.avatar');
  let frame=0, lastTime=0, x=0, y=0, targetX=0, targetY=0, pointer=null, bounds=null, hovering=false;
  function invalidateBounds(){bounds=null}
  new ResizeObserver(invalidateBounds).observe(area);
  window.addEventListener('scroll',invalidateBounds,{passive:true,capture:true});
  function paint(time){
   if(pointer){
    bounds??=area.getBoundingClientRect();
    const relativeX=(pointer.x-bounds.left)/bounds.width-.5;
    const relativeY=(pointer.y-bounds.top)/bounds.height-.5;
    targetX=-(presence?16:28)*Math.max(-.5,Math.min(.5,relativeX));
    targetY=-(presence?12:20)*Math.max(-.5,Math.min(.5,relativeY));
    pointer=null;
   }
   const dt=lastTime?Math.min(time-lastTime,50):16;
   lastTime=time;
   const fraction=1-Math.exp(-dt/(presence?105:62));
   x+=(targetX-x)*fraction;
   y+=(targetY-y)*fraction;
   const settled=Math.abs(x-targetX)+Math.abs(y-targetY)<.04;
   if(settled){x=targetX;y=targetY}
   layer.style.transform='translate3d('+x+'px,'+y+'px,0)';
   if(tile)tile.style.rotate=(-x*.72)+'deg';
   frame=settled?0:requestAnimationFrame(paint);
   if(settled)lastTime=0;
  }
  function wake(){
   if(!frame)frame=requestAnimationFrame(paint);
  }
  area.addEventListener('pointermove',event=>{
   if(event.pointerType!=='mouse'||reduced.matches)return;
   if(!hovering){
    hovering=true;
    invalidateBounds();
   }
   pointer={x:event.clientX,y:event.clientY};
   wake();
  },{passive:true});
  function reset(){
   pointer=null;
   hovering=false;
   targetX=targetY=0;
   if(reduced.matches){
    cancelAnimationFrame(frame);
    frame=lastTime=x=y=0;
    layer.style.removeProperty('transform');
    if(tile)tile.style.removeProperty('rotate');
   }else wake();
  }
  area.addEventListener('pointerleave',reset);
  area.addEventListener('pointercancel',reset);
  reduced.addEventListener('change',reset);
 }
 for(const area of document.querySelectorAll('.showcase,.project,.nav-card,.credential,.intro,.presence')){
  if(area.matches('.presence')){
   animateArtwork(area,area.querySelector('.presence-art'),true);
   continue;
  }
  if(area.matches('.showcase')){
   const layer=document.createElement('div');
   layer.className='drift';
   layer.append(...area.children);
   area.append(layer);
   animateArtwork(area,layer);
   continue;
  }
  const picture=area.querySelector('.scene svg,.mini svg,aside,.art');
  if(!picture)continue;
  const large=area.matches('.intro');
  let pending=0,px,py;
  function shift(x,y){
   picture.style.translate=(-x*(large?14:6)).toFixed(2)+'px '+(-y*(large?10:4)).toFixed(2)+'px';
  }
  function paint(){
   pending=0;
   const r=area.getBoundingClientRect();
   shift(2*(px-r.left)/r.width-1,2*(py-r.top)/r.height-1);
  }
  area.addEventListener('pointermove',e=>{
   if(e.pointerType!=='mouse'||reduced.matches)return;
   px=e.clientX;py=e.clientY;
   if(!pending)pending=requestAnimationFrame(paint);
  },{passive:true});
  function reset(){
   cancelAnimationFrame(pending);
   pending=0;
   shift(0,0);
  }
  area.addEventListener('pointerleave',reset);
  area.addEventListener('pointercancel',reset);
  reduced.addEventListener('change',reset);
 }
})();
