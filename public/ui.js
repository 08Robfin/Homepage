const artwork=["<svg viewBox=\"0 0 320 260\">\n<g transform=\"translate(67 37)\">\n<g transform=\"translate(0 96)\"><g class=\"rack\" style=\"animation-delay:-0s\">\n<path fill=\"#51719e\" d=\"M18 38L62 2H178Q188 2 188 12V43Q188 48 181 52L129 78Q126 79 121 76L18 69Z\"/>\n<path fill=\"#aecbf0\" d=\"M8 32L54 5Q60 1 68 1H175Q190 1 183 6L129 38H12Z\"/>\n<rect y=\"31\" width=\"135\" height=\"48\" rx=\"11\" fill=\"#f8fbff\"/>\n<rect x=\"12\" y=\"44\" width=\"69\" height=\"21\" rx=\"6\" fill=\"#3a4763\"/>\n<path d=\"M22 50v9m8-9v9m8-9v9m8-9v9m8-9v9\" stroke=\"#93add6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<circle cx=\"103\" cy=\"55\" r=\"5\" fill=\"#c6d8ef\"/><circle class=\"pulse\" cx=\"119\" cy=\"55\" r=\"5\" fill=\"#3cba92\"/></g></g><g transform=\"translate(0 48)\"><g class=\"rack\" style=\"animation-delay:-0.4s\">\n<path fill=\"#51719e\" d=\"M18 38L62 2H178Q188 2 188 12V43Q188 48 181 52L129 78Q126 79 121 76L18 69Z\"/>\n<path fill=\"#aecbf0\" d=\"M8 32L54 5Q60 1 68 1H175Q190 1 183 6L129 38H12Z\"/>\n<rect y=\"31\" width=\"135\" height=\"48\" rx=\"11\" fill=\"#f8fbff\"/>\n<rect x=\"12\" y=\"44\" width=\"69\" height=\"21\" rx=\"6\" fill=\"#3a4763\"/>\n<path d=\"M22 50v9m8-9v9m8-9v9m8-9v9m8-9v9\" stroke=\"#93add6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<circle cx=\"103\" cy=\"55\" r=\"5\" fill=\"#c6d8ef\"/><circle class=\"pulse\" cx=\"119\" cy=\"55\" r=\"5\" fill=\"#3cba92\"/></g></g><g transform=\"translate(0 0)\"><g class=\"rack\" style=\"animation-delay:-0.8s\">\n<path fill=\"#51719e\" d=\"M18 38L62 2H178Q188 2 188 12V43Q188 48 181 52L129 78Q126 79 121 76L18 69Z\"/>\n<path fill=\"#aecbf0\" d=\"M8 32L54 5Q60 1 68 1H175Q190 1 183 6L129 38H12Z\"/>\n<rect y=\"31\" width=\"135\" height=\"48\" rx=\"11\" fill=\"#f8fbff\"/>\n<rect x=\"12\" y=\"44\" width=\"69\" height=\"21\" rx=\"6\" fill=\"#3a4763\"/>\n<path d=\"M22 50v9m8-9v9m8-9v9m8-9v9m8-9v9\" stroke=\"#93add6\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n<circle cx=\"103\" cy=\"55\" r=\"5\" fill=\"#c6d8ef\"/><circle class=\"pulse\" cx=\"119\" cy=\"55\" r=\"5\" fill=\"#3cba92\"/></g></g></g></svg>","<svg viewBox=\"0 0 320 260\">\n<path d=\"M80 208V44Q80 34 90 34H230Q240 34 240 44V208\" fill=\"none\" stroke=\"#634956\" stroke-width=\"18\"/>\n<rect x=\"61\" y=\"196\" width=\"198\" height=\"31\" rx=\"10\" fill=\"#a15541\"/><rect x=\"61\" y=\"188\" width=\"198\" height=\"23\" rx=\"8\" fill=\"#fff6ef\"/>\n<path d=\"M78 77H241\" stroke=\"#af7665\" stroke-width=\"10\"/>\n<path d=\"M110 182H210M110 172H210M110 162H210M110 152H210M110 142H210\" stroke=\"#e78451\" stroke-width=\"9\" stroke-linecap=\"round\"/>\n<g class=\"nozzle\"><path d=\"M145 99h30l-12 27h-6Z\" fill=\"#634956\"/><rect x=\"129\" y=\"52\" width=\"62\" height=\"55\" rx=\"12\" fill=\"#fff9f4\"/><circle cx=\"160\" cy=\"79\" r=\"17\" fill=\"#f09b6d\"/><circle cx=\"160\" cy=\"79\" r=\"7\" fill=\"#aa5245\"/><path d=\"M160 126v10\" stroke=\"#e78451\" stroke-width=\"4\"/></g></svg>","<svg viewBox=\"0 0 320 260\">\n<path d=\"M145 157h30l8 40h-46Z\" fill=\"#729988\"/><rect x=\"110\" y=\"190\" width=\"100\" height=\"10\" rx=\"5\" fill=\"#45665e\"/>\n<rect x=\"40\" y=\"33\" width=\"240\" height=\"142\" rx=\"16\" fill=\"#fafdf7\"/><rect x=\"49\" y=\"42\" width=\"222\" height=\"116\" rx=\"10\" fill=\"#304c4b\"/>\n<path d=\"M74 71l13 10-13 10\" fill=\"none\" stroke=\"#9fe1ba\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n<rect class=\"pulse\" x=\"98\" y=\"86\" width=\"19\" height=\"5\" rx=\"2\" fill=\"#f6deb2\"/>\n<path d=\"M72 113h42m12 0h90m-144 16h82\" stroke=\"#729988\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n<path d=\"M83 209h128l11 17H72Z\" fill=\"#fff\"/><rect x=\"72\" y=\"224\" width=\"150\" height=\"6\" rx=\"3\" fill=\"#729988\"/><rect x=\"235\" y=\"207\" width=\"25\" height=\"21\" rx=\"10\" fill=\"white\"/></svg>"];
const language=document.querySelector('.language'),choose=document.querySelector('#choose'),options=document.querySelector('#languages');
function moveLanguageHighlight(row=options.querySelector('[aria-pressed=true]')){
 if(!row)return;
 const y=row.offsetTop;
 options.toggleAttribute('data-up',y<parseFloat(options.style.getPropertyValue('--start')));
 options.style.setProperty('--start',y+'px');
 options.style.setProperty('--end',(options.clientHeight-y-row.offsetHeight)+'px');
}
for(const row of options.children){
 row.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')moveLanguageHighlight(row)});
 row.addEventListener('focus',()=>moveLanguageHighlight(row));
}
options.addEventListener('pointerleave',()=>moveLanguageHighlight(options.querySelector(':focus-visible')||undefined));
new ResizeObserver(()=>moveLanguageHighlight()).observe(options);
function openMenu(open){
 choose.setAttribute('aria-expanded',String(open));
 options.inert=!open;
 moveLanguageHighlight();
}
choose.onclick=()=>openMenu(options.inert);
document.addEventListener('pointerdown',e=>{if(!language.contains(e.target))openMenu(false)});
language.addEventListener('focusout',e=>{if(!language.contains(e.relatedTarget))openMenu(false)});
language.addEventListener('keydown',e=>{
 if(e.key==='Escape'){choose.focus();openMenu(false)}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();openMenu(true);
  const index=[...options.children].indexOf(e.target);
  options.children[(index<0?0:index+(e.key==='ArrowDown'?1:2))%3].focus();
 }
});
