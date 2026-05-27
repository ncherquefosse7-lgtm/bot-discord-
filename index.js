const Discord = require('discord.js');

const client = new Discord.Client({
    intents: [
        Discord.GatewayIntentBits.Guilds,
        Discord.GatewayIntentBits.GuildMessages,
        Discord.GatewayIntentBits.MessageContent
    ]
});

client.on('ready', () => {
    console.log('✅ Bot connecté');
});

client.on('messageCreate', message => {

    if (message.author.bot) return;

    console.log(message.content);

    if (message.content === '!ping') {
        message.channel.send('Pong !');
    }

});

client.login(process.env.TOKEN);