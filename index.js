function watchPresence(bot,id,send){
  let revision=0, expiration, disconnect, known=false;
  function publish(presence){
    revision++;
    clearTimeout(disconnect);
    disconnect=null;
    clearTimeout(expiration);
    known=!!presence;
    const state=presence?.status || 'unknown';
    const custom=state==='offline' ? null : presence?.activities?.find(a=>a.type===4);
    const end=Number(custom?.timestamps?.end);
    if(end){
      // Expiry clears only the message, independently of connection state.
      function schedule(){
        const left=end-Date.now();
        if(left<=0){
          send({state,message:'',emoji:'',image:''});
          return false;
        }
        expiration=setTimeout(schedule,Math.min(left,2147483647)).unref();
        return true;
      }
      if(!schedule())return;
    }
    const emoji=custom?.emoji;
    send({
      state,
      message:custom?.state || '',
      emoji:emoji?.id ? '' : emoji?.name || '',
      image:emoji?.id ? 'https://cdn.discordapp.com/emojis/'+emoji.id+(emoji.animated?'.gif':'.png')+'?size=64' : ''
    });
  }
  async function refresh(){
    if(!bot.isReady())return;
    const start=++revision;
    let foundMember=false;
    for(const guild of bot.guilds.cache.values()){
      const members=await guild.members.fetch({user:[id],withPresences:true,time:15000}).catch(()=>null);
      // A live update received while fetching takes priority over the snapshot.
      if(start!==revision)return;
      const member=members?.get(id);
      if(member?.presence)return publish(member.presence);
      if(member)foundMember=true;
    }
    // A missing presence in a member chunk is not a status deletion.
    if(foundMember && !known)publish({status:'offline'});
  }
  bot.on('clientReady',()=>{
    for(const guild of bot.guilds.cache.values()){
      const presence=guild.presences.cache.get(id);
      if(presence)return publish(presence);
    }
    return refresh();
  });
  bot.on('presenceUpdate',(_,presence)=>{
    if(presence?.userId===id && Array.isArray(presence.activities))publish(presence);
  });
  bot.on('shardDisconnect',()=>{
    revision++;
    disconnect ??= setTimeout(()=>publish(null),60000).unref();
  });
  bot.on('shardResume',()=>{
    clearTimeout(disconnect);
    disconnect=null;
    return refresh();
  });
  setInterval(refresh,90000).unref();
}
module.exports=watchPresence;
if(require.main!==module)return;
const express = require('express');
const {createServer} = require('node:http');
const {Server} = require('socket.io');
const {Client, GatewayIntentBits: Intents} = require('discord.js');
require('dotenv').config();

const app = express();
app.disable('x-powered-by');
app.use((req,res,next)=>{
  res.set('X-Content-Type-Options','nosniff');
  res.set('Referrer-Policy','strict-origin-when-cross-origin');
  next();
});
for(const page of ['index','hosting','setup','3dprint']){
  const url=page==='index'?'/':'/'+page;
  app.get([url,'/'+page+'.html','/'+page+'/index.html'],(req,res)=>{
    if(req.path!==url)return res.redirect(301,url+req.originalUrl.slice(req.path.length));
    res.sendFile(__dirname+'/public/'+page+'.html');
  });
}
// The private notification service verifies the original signed bytes.
app.post('/hooks/resend-contact',express.raw({type:'*/*',limit:'256kb'}),async(req,res)=>{
  const headers={'content-type':'application/json'};
  for(const name of ['svix-id','svix-timestamp','svix-signature']){
    if(!req.get(name))return res.sendStatus(400);
    headers[name]=req.get(name);
  }
  try{
    const response=await fetch('http://kontakt-notify:8080/',{
      method:'POST',body:req.body,headers,redirect:'error',signal:AbortSignal.timeout(4500)
    });
    res.sendStatus(response.status);
  }catch{res.sendStatus(503)}
});
app.use(express.static(__dirname+'/public'));
const server = createServer(app);
const io = new Server(server);
let status = {state:'unknown'};
io.on('connection', socket=>socket.emit('update',status));
const {DISCORD_TOKEN,DISCORD_USER_ID:id} = process.env;
if(DISCORD_TOKEN && id){
  const bot = new Client({intents:[Intents.Guilds,Intents.GuildPresences,Intents.GuildMembers]});
  watchPresence(bot,id,next=>{
    status=next;
    io.emit('update',status);
  });
  bot.login(DISCORD_TOKEN).catch(()=>console.error('Discord unavailable'));
}
server.listen(3000);
