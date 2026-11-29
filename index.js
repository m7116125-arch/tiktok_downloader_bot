const TelegramBot = require('node-telegram-bot-api');

const bot = new TelegramBot(process.env.BOT_TOKEN, {
    polling: true
});

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id,
        'سلام 👋 به ربات دانلود تیک‌تاک خوش آمدی!\n\nلینک ویدیو را بفرست.'
    );
});

bot.on('message', async (msg) => {
    if (!msg.text || !msg.text.includes('tiktok.com')) return;

    bot.sendMessage(msg.chat.id,
        '⏳ لینک دریافت شد! به‌زودی ویدیو آماده می‌شود.'
    );
});

console.log('Bot is running...');
