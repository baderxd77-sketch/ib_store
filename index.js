const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`${client.user.tag} is online!`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  if (message.content.startsWith('!bc')) {
    const text = message.content.slice(3).trim();

    if (!text) {
      return message.reply('اكتب رسالة بعد الأمر.');
    }

    const members = await message.guild.members.fetch();

    let sent = 0;

    for (const [, member] of members) {
      if (!member.user.bot) {
        try {
          await member.send(text);
          sent++;
        } catch (err) {
          // تجاهل الأعضاء الذين قفلوا الخاص
        }
      }
    }

    message.reply(`تم إرسال البرودكاست إلى ${sent} عضو.`);
  }
});

client.login(process.env.TOKEN);