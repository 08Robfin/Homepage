const {spawn}=require('node:child_process');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const filter=require('./index.js')();
const old={state:'test',timestamps:{end:200}};
const newer={state:'new',timestamps:{end:300}};
assert.equal(filter(old,1),old);
assert.equal(filter(newer,2),newer);
assert.equal(filter(old,3),undefined);
assert.equal(filter(undefined,4),undefined);
const reused={state:'test',timestamps:{end:400}};
assert.equal(filter(reused,5),reused);
assert.equal(filter(reused,400),undefined);
const child=spawn(process.execPath,['index.js'],{env:{PATH:process.env.PATH,DISCORD_TOKEN:''},stdio:'inherit'});
(async()=>{
 for(let i=0;i<60;i++){
   if(child.exitCode!==null) throw Error('Startup failed');
   if(await fetch('http://127.0.0.1:3000').catch(()=>null)) break;
   await new Promise(resolve=>setTimeout(resolve,200));
 }
 for(const file of fs.readdirSync('public')){
   if(file.endsWith('.js')) new Function(fs.readFileSync('public/'+file,'utf8'));
 }
 for(const path of ['/','/Hosting','/setup','/3dprint','/socket.io/socket.io.js','/assets/a1.jpg']){
   const res=await fetch('http://127.0.0.1:3000'+path);
   assert.equal(res.status,200,path);
   if(res.headers.get('content-type').includes('text/html')){
     const html=await res.text();
     assert.ok(!html.includes('Simulated presence'));
     for(const m of html.matchAll(/<script[^>]*>([^]*?)<\/script>/g))new Function(m[1]);
   }
 }
 for(const page of ['hosting','setup','3dprint']){
   const url='http://127.0.0.1:3000/'+page;
   assert.equal((await fetch(url,{redirect:'manual'})).status,200);
   for(const suffix of ['.html','/','/index.html']){
     assert.equal((await fetch(url+suffix+'?test=1')).url,url+'?test=1');
   }
 }
 for(const path of ['/.env','/package.json','/cms/admin','/index.js']){
   assert.equal((await fetch('http://127.0.0.1:3000'+path)).status,404);
 }
})().finally(()=>child.kill());
