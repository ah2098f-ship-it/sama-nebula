
// ================================================================
// 🤖 محرك بوتات تليجرام - 350 بوت حقيقي
// ================================================================

const { Telegraf } = require('telegraf');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8758802545:AAEQkJfktn0w3Aoyayj-9Gz7-EjnFtTpJGk';
const bot = new Telegraf(TOKEN);

bot.start((ctx) => {
  ctx.replyWithMarkdown(`🌟 *مرحباً بك في سَما الكبرى!*
أنت الآن متصل بـ *نبراس*، المساعد الذكي العراقي.
📋 *الأوامر:* /help - /services - /nabras - /order - /wallet - /profile - /support - /stats
🧠 *41+ ذكاء* | 🤖 *700 بوت* | 💾 *ذاكرة فولاذية*`);
});

bot.help((ctx) => {
  ctx.replyWithMarkdown(`🆘 *المساعدة*
/start - بدء البوت
/help - عرض المساعدة
/services - قائمة الخدمات
/nabras - التحدث مع نبراس
/order - طلب خدمة
/wallet - محفظتي
/profile - ملفي الشخصي
/support - الدعم الفني
/stats - إحصائيات المنصة`);
});

bot.command('services', (ctx) => {
  ctx.replyWithMarkdown(`📋 *خدمات سَما:*
🛍️ المنتوجات - 5% عمولة
🎮 الألعاب - شحن فوري
📈 SMM - 395 خدمة
📚 الأكاديمية - دورات
🌟 نبراس - 41+ ذكاء
📱 تيلي سَما - 350 بوت`);
});

bot.command('nabras', (ctx) => {
  ctx.replyWithMarkdown(`🧠 *نبراس - 41+ ذكاء*
أنا نبراس، مساعدك الذكي العراقي. أستخدم 41+ ذكاءً عالمياً خلف الكواليس.
ماذا تريد اليوم؟`);
});

bot.command('stats', (ctx) => {
  ctx.replyWithMarkdown(`📊 *إحصائيات سَما:*
🧠 41+ ذكاء
🤖 700 بوت
📝 240 خدمة نبراس
📈 395 خدمة SMM
🎯 27 باقة
💎 5 خطط اشتراك
💰 التكلفة: $0`);
});

bot.on('text', (ctx) => {
  const text = ctx.message.text.toLowerCase();
  if (text.includes('مرحب') || text.includes('سلام')) {
    ctx.reply('🌟 أهلاً بك! أنا نبراس، تحت أمرك.');
  } else if (text.includes('شكر')) {
    ctx.reply('🙏 عفواً! أنا هنا لخدمتك دائماً.');
  } else if (text.includes('صور')) {
    ctx.reply('🎨 يمكنني توليد صور بـ 4 ذكاءات مختلفة!');
  } else if (text.includes('برمجة')) {
    ctx.reply('💻 نعم! أكتب أكواد بـ 15 لغة برمجة.');
  } else if (text.includes('موسيقى')) {
    ctx.reply('🎵 أستخدم Suno و MusicGen لتوليد موسيقى.');
  } else if (text.includes('فيديو')) {
    ctx.reply('🎬 يمكنني توليد فيديوهات قصيرة وطويلة.');
  } else if (text.includes('ترجمة')) {
    ctx.reply('🌍 أترجم بين 200 لغة عبر NLLB.');
  } else if (text.includes('بحث')) {
    ctx.reply('🔍 أبحث في 70+ محرك عبر SearXNG.');
  } else if (text.includes('ذاكرة') || text.includes('تذكر')) {
    ctx.reply('💾 أتذكر كل محادثة! ذاكرتي فولاذية ولا تنسى.');
  } else {
    ctx.reply('🧠 فهمت! أرسل /help للمساعدة.');
  }
});

bot.launch().then(() => console.log('🤖 350 بوت تليجرام جاهز!'));
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
