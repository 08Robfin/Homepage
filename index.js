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
let status = 'unknown';
io.on('connection', socket=>socket.emit('update',status));
function publish(value){
  status = value || 'unknown';
  io.emit('update',status);
}
const {DISCORD_TOKEN,DISCORD_USER_ID:id} = process.env;
if(DISCORD_TOKEN && id){
  const bot = new Client({intents:[Intents.Guilds,Intents.GuildPresences,Intents.GuildMembers]});
  async function refresh(){
    for(const guild of bot.guilds.cache.values()){
      const member = await guild.members.fetch(id).catch(()=>null);
      if(member) return publish(member.presence?.status || 'offline');
    }
    publish('unknown');
  }
  bot.on('ready',refresh);
  bot.on('shardResume',refresh);
  bot.on('shardDisconnect',()=>publish('unknown'));
  bot.on('presenceUpdate',(_,presence)=>{
    if(presence.userId===id) publish(presence.status);
  });
  bot.login(DISCORD_TOKEN).catch(()=>console.error('Discord unavailable'));
}
server.listen(3000);
