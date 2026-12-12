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
 function update(data){
   const state=typeof data==='string'?data:data.state;
   value=Object.hasOwn(labels,state)?state:'unknown';
   const text=[data.emoji,data.message].filter(Boolean).join(' ').trim();
   const image=data.image?.startsWith('https://cdn.discordapp.com/emojis/')?data.image:'';
   bubble.querySelector('span').textContent=text;
   bubble.hidden=!(text||image);
   bubble.title=text;
   card.classList.toggle('long-thought',text.length>10);
   icon.hidden=!image;
   if(image)icon.src=image;
   else icon.removeAttribute('src');
   card.classList.toggle('thinking',!bubble.hidden);
   render();
 }
 if(window.io) io().on('update',update).on('disconnect',()=>update({}));
})();
