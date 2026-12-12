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
 if(window.io) io().on('update',s=>{value=Object.hasOwn(labels,s)?s:'unknown';render()})
   .on('disconnect',()=>{value='unknown';render()});
})();
