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
app.use(express.static(__dirname+'/public'));
const server = createServer(app);
const io = new Server(server);
let status = {state:'unknown'};
io.on('connection', socket=>socket.emit('update',status));
function publish(value, presence){
  const custom = presence?.activities?.find(activity=>activity.type===4);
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
