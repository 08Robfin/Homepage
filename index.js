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
for(const page of ['hosting','setup','3dprint']){
  app.get(['/'+page,'/'+page+'/index.html'],(_,res)=>res.redirect('/'+page+'.html'));
}
app.use(express.static(__dirname+'/public'));
const server = createServer(app);
const io = new Server(server);
let status = {state:'unknown'};
io.on('connection', socket=>socket.emit('update',status));
function publish(value, presence){
  const custom = presence?.activities.find(activity=>activity.type===4);
  const emoji = custom?.emoji;
  status = {
    state:value || 'unknown',
    message:custom?.state || '',
    emoji:emoji?.id ? '' : emoji?.name || '',
    image:emoji?.id ? emoji.imageURL({size:64}) : ''
  };
  io.emit('update',status);
}
const {DISCORD_TOKEN,DISCORD_USER_ID:id} = process.env;
if(DISCORD_TOKEN && id){
  const bot = new Client({intents:[Intents.Guilds,Intents.GuildPresences,Intents.GuildMembers]});
  async function refresh(){
    for(const guild of bot.guilds.cache.values()){
      const member = await guild.members.fetch(id).catch(()=>null);
      if(member) return publish(member.presence?.status || 'offline',member.presence);
    }
    publish('unknown');
  }
  bot.on('ready',refresh);
  bot.on('shardResume',refresh);
  bot.on('shardDisconnect',()=>publish('unknown'));
  bot.on('presenceUpdate',(_,presence)=>{
    if(presence.userId===id) publish(presence.status,presence);
  });
  bot.login(DISCORD_TOKEN).catch(()=>console.error('Discord unavailable'));
}
server.listen(3000);
