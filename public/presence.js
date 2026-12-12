(()=>{
 const labels={
  online:['Online','Pålogget','Online'],offline:['Offline','Frakoblet','Offline'],
  idle:['Away','Borte','Borta'],dnd:['Do not disturb','Ikke forstyrr','Stör ej'],
  unknown:['View Discord','Åpne Discord','Öppna Discord']
 };
 const colors={online:'#478461',idle:'#be802b',dnd:'#ba4949'};
 const row=document.querySelector('.presence .status');
 let value='unknown';
 function render(){
   const i={nb:1,no:1,sv:2}[document.documentElement.lang]||0;
   row.lastChild.textContent=labels[value][i];
   row.querySelector('.dot').style.background=colors[value]||'#878494';
 }
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 render();
 const card=row.closest('.presence');
 const bubble=card.querySelector('.thought');
 const icon=bubble.querySelector('img');
 const seat=card.querySelector('.avatar-seat');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let last='',motion,slide;
 function position(show){
   const from=seat.getBoundingClientRect();
   slide?.cancel();
   bubble.hidden=!show;
   card.classList.toggle('thinking',show);

   if(reduced.matches)return;
   const to=seat.getBoundingClientRect();
   const dx=from.left-to.left+(from.width-to.width)/2;
   const dy=from.top-to.top+(from.height-to.height)/2;
   slide=seat.animate([{translate:dx+'px '+dy+'px',scale:String(from.width/to.width)},
     {translate:'0px 0px',scale:'1'}],{duration:560,easing:'cubic-bezier(.22,.82,.25,1)'});
 }
 const label=bubble.querySelector('span');
 const desktop=matchMedia('(min-width:651px)');
 const touch=matchMedia('(hover:none)');
 let resize;
 function box(){
   return {width:bubble.offsetWidth+'px',height:bubble.offsetHeight+'px',left:bubble.offsetLeft+'px',top:bubble.offsetTop+'px'};
 }
 function fit(before){
   if(!desktop.matches || bubble.hidden)return;
   resize?.cancel();
   bubble.classList.remove('resizing');
   bubble.classList.remove('expanded','wide','multiline');
   const open=touch.matches || card.matches(':hover,:focus-visible');
   const line=parseFloat(getComputedStyle(label).lineHeight);
   if(label.scrollHeight>line+1)bubble.classList.add('wide');
   if(label.scrollHeight>label.clientHeight+1)bubble.classList.add('multiline');
   if(open && label.scrollHeight>label.clientHeight+1){
     bubble.classList.add('expanded');
     bubble.style.setProperty('--full-height',bubble.offsetHeight+'px');
   }
   const after=box();
   if(!before || reduced.matches || Object.keys(after).every(k=>before[k]===after[k]))return;
   // Keep the final text column intact. Only reveal more rows as the shell grows.
   const frames=[before,after].map(frame=>({top:frame.top,height:frame.height,bottom:'auto'}));
   if(bubble.classList.contains('multiline'))bubble.classList.add('resizing');
   resize=bubble.animate(frames,{duration:320,easing:'cubic-bezier(.22,.75,.25,1)'});
   resize.onfinish=()=>bubble.classList.remove('resizing');
 }
 for(const event of ['pointerenter','pointerleave','focus','blur']){
   card.addEventListener(event,()=>requestAnimationFrame(()=>fit(box())));
 }
 window.addEventListener('resize',()=>fit());
 function update(data){
   const state=typeof data==='string'?data:data.state;
   value=Object.hasOwn(labels,state)?state:'unknown';
   const text=[data.emoji,data.message].filter(Boolean).join(' ').trim();
   const image=data.image?.startsWith('https://cdn.discordapp.com/emojis/')?data.image:'';
   render();
   const next=text+image;
   if(next===last)return;
   const editing=!!last && !!next;
   const before=editing?box():null;
   last=next;
   if(!editing)motion?.cancel();
   if(!next){
     const clear=()=>{
       if(last)return;
       position(false);
       resize?.cancel();
       bubble.classList.remove('expanded','wide','multiline','resizing');
       bubble.querySelector('span').textContent='';
       bubble.title='';
       icon.removeAttribute('src');
     };
     if(reduced.matches)return clear();
     motion=bubble.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(10px) scale(.68)'}],
       {duration:190,easing:'ease-in'});
     motion.onfinish=clear;
     return;
   }
   bubble.querySelector('span').textContent=text;

   icon.hidden=!image;
   if(image)icon.src=image;
   else icon.removeAttribute('src');
   if(!editing)position(true);
   fit(before);
   if(editing)return;
   if(!reduced.matches)motion=bubble.animate([
     {opacity:0,transform:'translateY(12px) scale(.55)'},
     {opacity:1,transform:'translateY(-2px) scale(1.035)',offset:.7},
     {opacity:1,transform:'none'}
   ],{duration:460,delay:65,fill:'backwards',easing:'cubic-bezier(.2,.7,.3,1)'});
 }
 if(window.io) io().on('update',update).on('disconnect',()=>update({}));
})();
