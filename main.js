const bedrock = require('bedrock-protocol')
const aef = require('./config.json') 
const server = bedrock.createServer({
  host: aef.ip,       // optional. host to bind as.
  port: aef.port,           // optional
  offline: false
})

function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

client.on('join', client => {
  console.log('Bot Has Been Join.') 
  client.on('spawn', client => {
    setInterval(() => {
      client.on('text', (packet) => { // Listen for chat messages from the server and echo them back.
      if (packet.source_name != client.username) {
        client.queue('text', {
        type: 'chat', needs_translation: false, source_name: client.username, xuid: '', platform_chat_id: '', filtered_message: '',
        message: `${getRandomInt(1, 100000)} ${aef.message} | MCPE SPAM`
      })
     }
    }) 
  } 
 }) 
}) 
