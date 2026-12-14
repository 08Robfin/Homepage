const {spawn}=require('node:child_process');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {EventEmitter}=require('node:events');
const {test}=require('node:test');
const watchPresence=require('./index.js');

test('Discord presence survives repeats, missing snapshots and reconnects',async t=>{
  t.mock.timers.enable({apis:['Date','setTimeout','setInterval'],now:1000});
  const bot=new EventEmitter();
  const presence=(...activities)=>({userId:'me',status:'online',activities});
  const first={type:4,state:'A',emoji:{name:'🙂'},timestamps:{end:new Date(301000)}};
  const second={type:4,state:'B',emoji:{id:'123',animated:true},timestamps:{end:401000}};
  let snapshot=presence(first);
  const guild={
    presences:{cache:new Map([['me',snapshot]])},
    members:{fetch:async()=>new Map([['me',{presence:snapshot}]])}
  };
  bot.guilds={cache:new Map([['guild',guild]])};
  bot.isReady=()=>true;
  let current;
  watchPresence(bot,'me',next=>{current=next});
  const update=(...activities)=>bot.emit('presenceUpdate',null,presence(...activities));
  bot.emit('clientReady');
  assert.equal(current.message,'A');
  update(second);
  assert.match(current.image,/123\.gif/);
  update(first);
  update(first);
  assert.equal(current.message,'A');
  assert.equal(current.emoji,'🙂');
  bot.emit('presenceUpdate',null,{...presence(),userId:'someone else'});
  bot.emit('presenceUpdate',null,{userId:'me',status:'online'});
  snapshot=null;
  t.mock.timers.tick(90000);
  await new Promise(setImmediate);
  assert.equal(current.message,'A');
  bot.emit('shardDisconnect');
  t.mock.timers.tick(10000);
  assert.equal(current.message,'A');
  snapshot=presence(second);
  bot.emit('shardResume');
  await new Promise(setImmediate);
  assert.equal(current.message,'B');
  bot.emit('shardResume');
  update();
  await new Promise(setImmediate);
  assert.deepEqual(current,{state:'online',message:'',emoji:'',image:''});
  update({...first,timestamps:{end:Date.now()+500}});
  t.mock.timers.tick(500);
  assert.equal(current.message,'');
  update(first);
  bot.emit('shardDisconnect');
  t.mock.timers.tick(60000);
  assert.equal(current.state,'unknown');
  assert.equal(current.message,'');
});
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
