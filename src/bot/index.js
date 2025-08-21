const { Telegraf, Markup } = require('telegraf');

const token = process.env.BOT_TOKEN;
const webappUrl = process.env.WEBAPP_URL;
if (!token) throw new Error('BOT_TOKEN is missing');
if (!webappUrl) console.warn('WEBAPP_URL is missing — set it in .env');

const bot = new Telegraf(token);

bot.start((ctx) => {
  const kb = Markup.inlineKeyboard([
    Markup.button.webApp('Открыть приложение', webappUrl || 'https://example.com')
  ]);
  ctx.reply('Шо похавать? Открывай приложение:', kb);
});

bot.help((ctx)=> ctx.reply('Нажми «Открыть приложение».'));

bot.launch().then(()=> console.log('Bot started')).catch(console.error);

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
