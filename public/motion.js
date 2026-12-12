// Measure the stationary card, never the moving artwork.
(() => {
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 function animateArtwork(area, layer){
  let frame=0, lastTime=0, x=0, y=0, targetX=0, targetY=0, pointer=null, bounds=null, hovering=false;
  function invalidateBounds(){bounds=null}
  new ResizeObserver(invalidateBounds).observe(area);
  window.addEventListener('scroll',invalidateBounds,{passive:true,capture:true});
  function paint(time){
   if(pointer){
    bounds??=area.getBoundingClientRect();
    const relativeX=(pointer.x-bounds.left)/bounds.width-.5;
    const relativeY=(pointer.y-bounds.top)/bounds.height-.5;
    targetX=-28*Math.max(-.5,Math.min(.5,relativeX));
    targetY=-20*Math.max(-.5,Math.min(.5,relativeY));
    pointer=null;
   }
   const dt=lastTime?Math.min(time-lastTime,50):16;
   lastTime=time;
   const fraction=1-Math.exp(-dt/62);
   x+=(targetX-x)*fraction;
   y+=(targetY-y)*fraction;
   const settled=Math.abs(x-targetX)+Math.abs(y-targetY)<.04;
   if(settled){x=targetX;y=targetY}
   layer.style.transform='translate3d('+x+'px,'+y+'px,0)';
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
   }else wake();
  }
  area.addEventListener('pointerleave',reset);
  area.addEventListener('pointercancel',reset);
  reduced.addEventListener('change',reset);
 }
 for(const area of document.querySelectorAll('.showcase,.project,.nav-card,.credential,.intro,.presence')){
  if(area.matches('.showcase')){
   const layer=document.createElement('div');
   layer.className='drift';
   layer.append(...area.children);
   area.append(layer);
   animateArtwork(area,layer);
   continue;
  }
  const picture=area.querySelector('.scene svg,.mini svg,aside,.art,.presence-art');
  if(!picture)continue;
  const large=area.matches('.intro,.presence');
  const tile=area.querySelector('.avatar');
  let pending=0,px,py;
  function shift(x,y){
   if(tile){
    tile.style.rotate=(x*3)+'deg';
    const snap=n=>Math.round(n*devicePixelRatio)/devicePixelRatio;
    picture.style.translate=x||y?snap(-x*14)+'px '+snap(-y*10)+'px':'none';
    return;
   }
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
