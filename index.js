const Discord = require('discord.js');
const express = require('express');

const client = new Discord.Client({
  intents: [
    Discord.GatewayIntentBits.Guilds,
    Discord.GatewayIntentBits.GuildMessages,
    Discord.GatewayIntentBits.MessageContent,
    Discord.GatewayIntentBits.GuildMembers
  ]
});

const TOKEN = process.env.TOKEN;

const app = express();
app.get('/', (req, res) => res.send('✅ Bot is running!'));
app.listen(3000, () => console.log('🌐 Server ready'));

client.on('ready', () => console.log(`✅ ${client.user.tag} is online!`));

client.on('messageCreate', async message => {
  if (message.author.bot) return;

  if (message.content === '!ping') {
    message.reply('🏓 Pong!');
  }

  if (message.content === '!setup') {
    if (!['995225662203899904', '1391896545254838323'].includes(message.author.id)) {
      return message.reply('❌ أنت لست مشرفاً!');
    }
    message.channel.send({
      embeds: [{
        title: '🎫 نظام التذاكر',
        description: 'اكتب **!new** لفتح تذكرة جديدة!',
        color: 0x00ff00
      }]
    });
  }

  if (message.content === '!new') {
    try {
      const channel = await message.guild.channels.create({
        name: `ticket-${message.author.username}`,
        type: Discord.ChannelType.GuildText,
        parent: '1360555423870226574',
        permissionOverwrites: [
          { id: message.guild.id, deny: [Discord.PermissionFlagsBits.ViewChannel] },
          { id: message.author.id, allow: [Discord.PermissionFlagsBits.ViewChannel, Discord.PermissionFlagsBits.SendMessages] },
          { id: '995225662203899904', allow: [Discord.PermissionFlagsBits.ViewChannel, Discord.PermissionFlagsBits.SendMessages] },
          { id: '1391896545254838323', allow: [Discord.PermissionFlagsBits.ViewChannel, Discord.PermissionFlagsBits.SendMessages] }
        ]
      });
      channel.send({
        embeds: [{
          title: '🎫 تذكرة جديدة',
          description: `**صاحب التذكرة:** <@${message.author.id}>\n🆔 **معرف:** ${message.author.id}\n\nمرحباً!`,
          color: 0x00ff00
        }]
      });
      message.reply(`✅ تم إنشاء تذكرتك! ${channel}`);
    } catch (error) {
      console.error(error);
      message.reply('❌ حدث خطأ!');
    }
  }

  if (message.content === '!close') {
    if (!['995225662203899904', '1391896545254838323'].includes(message.author.id)) {
      return message.reply('❌ ليس لديك صلاحية!');
    }
    if (!message.channel.name.includes('ticket')) {
      return message.reply('❌ هذه ليست تذكرة!');
    }
    message.channel.send('🔒 سيتم الحذف خلال 5 ثواني...');
    setTimeout(() => message.channel.delete(), 5000);
  }
});

client.login(TOKEN);
