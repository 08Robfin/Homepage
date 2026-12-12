// Discord can briefly revert to a previous timed status when a newer one clears.
// Match the original expiry too, so reusing the same text is allowed.
function statusFilter(){
  const seen=new Map();
  let latest;
  return (activity,now=Date.now())=>{
    const end=Number(activity?.timestamps?.end);
    if(!end)return activity;
    if(end<=now)return undefined;
    const key=JSON.stringify([end,activity.state,activity.emoji?.id,activity.emoji?.name]);
    if(key!==latest && seen.has(key))return undefined;
    latest=key;
    seen.set(key,end);
    for(const [k,expires] of seen)if(expires<=now || seen.size>24)seen.delete(k);
    return activity;
  };
}
module.exports=statusFilter;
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
const filter=statusFilter();
let expiration;
function publish(value, presence){
  const custom = filter(presence?.activities?.find(activity=>activity.type===4));
  clearTimeout(expiration);
  const remaining=Number(custom?.timestamps?.end)-Date.now();
  if(remaining>0 && remaining<=2147483647){
    expiration=setTimeout(()=>publish(status.state),remaining);
  }
  const emoji = custom?.emoji;
  status = {
    state:value || 'unknown',
    message:custom?.state || '',
    emoji:emoji?.id ? '' : emoji?.name || '',
    image:emoji?.id ? 'https://cdn.discordapp.com/emojis/'+emoji.id+(emoji.animated?'.gif':'.png')+'?size=64' : ''
  };
  io.emit('update',status);
}
const {DISCORD_TOKEN,DISCORD_USER_ID:id} = process.env;
if(DISCORD_TOKEN && id){
  const bot = new Client({intents:[Intents.Guilds,Intents.GuildPresences,Intents.GuildMembers]});
  let guildId,nonce;
  async function refresh(){
    for(const guild of bot.guilds.cache.values()){
      const member = await guild.members.fetch(id).catch(()=>null);
      if(member){
        guildId=guild.id;
        publish(member.presence?.status || 'offline',member.presence);
        return checkPresence();
      }
    }
    publish('unknown');
  }
  bot.on('ready',refresh);
  bot.on('shardResume',refresh);
  bot.on('shardDisconnect',()=>publish('unknown'));
  function checkPresence(){
    const guild=bot.guilds.cache.get(guildId);
    if(!guild || !bot.isReady())return;
    nonce='homepage-'+Date.now();
    guild.members.fetch({user:[id],withPresences:true,nonce,time:15000}).catch(()=>{});
  }
  setInterval(checkPresence,90000).unref();
  bot.on('raw',({t,d})=>{
    if(t==='PRESENCE_UPDATE' && d.user.id===id && Array.isArray(d.activities)){
      nonce=null;
      publish(d.status,d);
    }
    if(t==='GUILD_MEMBERS_CHUNK' && nonce && d.nonce===nonce && d.guild_id===guildId){
      nonce=null;
      const current=d.presences?.find(p=>p.user.id===id);
      if(current)publish(current.status,current);
      else if(d.members.some(m=>m.user.id===id))publish('offline');
    }
  });
  bot.login(DISCORD_TOKEN).catch(()=>console.error('Discord unavailable'));
}
server.listen(3000);
