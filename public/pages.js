const page=document.body.dataset.page;
const pages=['hosting','3dprint','setup'];
const main=document.querySelector('main'), nav=document.querySelector('.dock');
const short=['en','nb','sv'];
let lang=0,plan=Math.min(2,details.plans.length-1),step=0;
try{lang=Number(localStorage.getItem('robfin-language'))||0}catch{}
const t=key=>words[key][lang];
const cash=n=>n.toLocaleString(['en-GB','nb-NO','sv-SE'][lang]);
const link=(href,label,cls='')=>`<a class="${cls}" href="${href}">${label}<span class="rounded-arrow" aria-hidden="true"></span></a>`;
const email=subject=>'mailto:'+details.email+'?subject='+encodeURIComponent(subject);
const box=(title,text,color)=>`<article class="tile ${color}"><h3>${title}</h3><p>${text}</p></article>`;
function hosting(){
 return `<section class="feature"><h2>${t('price')}</h2>
 <div class="config"><div class="adjust"><label for="ram">RAM</label>
 <output id="capacity" for="ram"></output>
 <input id="ram" type="range" min="0" max="${details.plans.length-1}" step="1" value="${plan}">
 <div class="ticks">${details.plans.map(([gb],i)=>`<button type="button" data-plan="${i}" aria-label="${gb} GB">${gb}</button>`).join('')}</div>
 <p id="players"></p></div>
 <div class="pricebox"><div aria-live="polite"><strong id="amount"></strong> ${t('month')}</div>
 <a class="primary" id="ask">${t('request')} <span class="rounded-arrow" aria-hidden="true"></span></a></div></div>
 <p class="note">${t('estimate')}</p></section>
 <div class="tiles">${box('Minecraft','Java & Bedrock · Vanilla, Spigot, Paper, Forge, Fabric','green')}
 ${box('PufferPanel',t('panel'),'blue')}${box(t('billing'),t('payment'),'peach')}</div>`;
}
function updatePlan(i){
 plan=i;
 const [gb,price,count]=details.plans[i];
 const range=document.querySelector('#ram');
 range.value=i;range.setAttribute('aria-valuetext',gb+' GB');
 range.style.setProperty('--fill',100*i/Math.max(1,details.plans.length-1)+'%');
 document.querySelector('#capacity').textContent=gb+' GB';
 document.querySelector('#players').textContent=count+' '+t('players');
 document.querySelector('#amount').textContent=cash(price);
 document.querySelector('#ask').href=email('Minecraft · '+gb+' GB');
 document.querySelectorAll('[data-plan]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
}
function printing(){
 return `<section class="feature"><h2>${t('how')}</h2>
 <div class="steps">${['model','offer','pay','receive'].map((key,i)=>`<button aria-pressed="${step===i}" data-step="${i}"><b>0${i+1}</b>${t(key)}</button>`).join('')}</div>
 <p class="step-copy" aria-live="polite">${t(['modelText','offerText','payText','receiveText'][step])}</p></section>
 <div class="tiles pair"><article class="tile green"><h3>${t('examples')}</h3><p>${t('exampleText')}</p><div class="model-links">${link('https://makerworld.com/','MakerWorld','textlink')}${link('https://www.printables.com/','Printables','textlink')}</div></article>
 <article class="tile blue"><h3>FINN · Fiks ferdig</h3><p>${t('payText')}</p>${link(details.finn,t('finn'),'textlink')}</article></div>`;
}
const hardware = [
 {index:0, type:'cpu', labels:['Processor','Prosessor','Processor']},
 {index:3, type:'gpu', labels:['Graphics','Skjermkort','Grafikkort']},
 {index:1, type:'board', labels:['Motherboard','Hovedkort','Moderkort']},
 {index:2, type:'memory', labels:['Memory','Minne','Minne']},
 {index:4, type:'storage', labels:['Storage','Lagring','Lagring']},
 {index:7, type:'case', labels:['Case','Kabinett','Chassi']},
 {index:5, type:'power', labels:['Power','Strømforsyning','Nätaggregat']},
 {index:6, type:'system', labels:['System','System','System']}
];
function setup(){
 const cards=hardware.map(({index,type,labels})=>`
  <div class="spec spec-${type}">
   <dt>${labels[lang]}</dt>
   <dd>${details.specs[index]}</dd>
  </div>`).join('');
 return `<section class="feature"><h2>${t('specs')}</h2><dl class="specs-grid">${cards}</dl></section>
 <section class="feature upgrades"><h2>${t('upgrades')}</h2>
 ${details.upgrades.map((u,i)=>`<details ${i===0?'open':''}><summary><small>0${i+1}</small>${u.name}<strong>${cash(u.cost)} kr</strong></summary><div><p>${t(['gpu','cpu'][i])}</p>${Object.entries(u.links).map(([name,url])=>link(url,name,'textlink')).join('')}</div></details>`).join('')}
 <div class="total">${t('sum')}<strong>${cash(details.upgrades.reduce((sum,u)=>sum+u.cost,0))} kr</strong></div><p class="note">${t('budget')}</p></section>`;
}
function render(){
 const i=pages.indexOf(page);
 document.documentElement.lang=short[lang];
 document.title=t(page)+' · robfin.';
 document.querySelector('.footer a:last-child').textContent=t('home');
 choose.querySelector('i').className='flag '+short[lang];
 choose.querySelector('strong').textContent=['EN','NO','SV'][lang];
 choose.setAttribute('aria-label',['Language','Språk','Språk'][lang]);
 [...options.children].forEach((b,j)=>b.setAttribute('aria-pressed',lang===j));
 moveLanguageHighlight();
 nav.innerHTML=['home',...pages].map(k=>`<a href="${k==='home'?'index':k}.html" ${k===page?'aria-current="page"':''}>${t(k)}</a>`).join('');
 const dest=['#ram',email(t('quote')),'#specs'][i];
 const contact=page==='setup'?'':`<section class="reach"><div><h2>${t('contact')}</h2><p>${t(page==='hosting'?'support':'idea')}</p></div><div>${link(email(t(page)),details.email,'primary')}${link(details.discord,'Discord','textlink')}</div></section>`;
 const body=[hosting,printing,setup][i]();
 const html=`<section class="lead"><div><h1>${t(page+'Title')}</h1><p>${t(page+'Intro')}</p>
 <div class="lead-actions"><a class="primary" href="${dest}">${[t('price'),t('quote'),t('specs')][i].replace(/\.$/,'')} <span class="rounded-arrow${i===1?'':' is-down'}" aria-hidden="true"></span></a>
 ${i===1?`<small class="availability">${t('norwayOnly')}</small>`:''}</div></div>
 <div class="showcase" style="background:var(--${['blue','peach','green'][i]})" aria-hidden="true">${artwork[i].replace('<svg','<svg class="current"')}</div></section>
 ${body}${contact}<div class="more"><h3>${t('next')}</h3>${pages.filter(k=>k!==page).map(k=>link(k+'.html',t(k),'textlink')).join('')}</div>`;
 const old=main.querySelector('.showcase');
 const expanded=[...main.querySelectorAll('details')].map(d=>d.open);
 main.innerHTML=html;
 if(old)main.querySelector('.showcase').replaceWith(old);
 main.querySelectorAll('details').forEach((d,j)=>{if(expanded.length)d.open=expanded[j]});
 if(page==='hosting'){
  updatePlan(plan);
  document.querySelector('#ram').oninput=e=>updatePlan(+e.target.value);
  main.querySelectorAll('[data-plan]').forEach((b,j)=>b.onclick=()=>updatePlan(j));
 }
 if(page==='setup')main.querySelector('.feature').id='specs';
 if(page==='3dprint'){
  const buttons=main.querySelectorAll('[data-step]');
  buttons.forEach((button,j)=>button.onclick=()=>{
   step=j;buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===step));
   const p=main.querySelector('.step-copy');
   p.textContent=t(['modelText','offerText','payText','receiveText'][j]);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)p.animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:270});
  });
 }
}
[...options.children].forEach((button,i)=>button.onclick=()=>{
 choose.focus();openMenu(false);lang=i;
 try{localStorage.setItem('robfin-language',lang)}catch{}
 render();
});
render();
