
// ================================================================
// 🧠 قائمة الـ 41+ ذكاءً - سَما الكبرى
// ================================================================

export const aiModels = [
  // === الذكاءات الأساسية (22) ===
  { id: 1, name: 'Groq', secret: 'مسرع نبض', type: 'نصوص سريعة', api: 'GROQ_API_KEY' },
  { id: 2, name: 'DeepSeek', secret: 'روح بلاد', type: 'نصوص عربية', api: 'DEEPSEEK_API_KEY' },
  { id: 3, name: 'Kimi', secret: 'حكيم بغداد', type: 'تحليل ملفات', api: 'KIMI_API_KEY' },
  { id: 4, name: 'Pollinations', secret: 'رسام سومر', type: 'صور', api: 'POLLINATIONS_API_KEY' },
  { id: 5, name: 'Suno', secret: 'مطرب دجلة', type: 'موسيقى', api: 'SUNO_API_KEY' },
  { id: 6, name: 'Whisper', secret: 'سامع نينوى', type: 'صوت لنص', api: 'WHISPER_API_KEY' },
  { id: 7, name: 'RunwayML', secret: 'مصور بابل', type: 'فيديو', api: 'RUNWAYML_API_KEY' },
  { id: 8, name: 'Stable Diffusion', secret: 'نقاش آشور', type: 'صور HD', api: 'STABLE_DIFFUSION_API_KEY' },
  { id: 9, name: 'LLaMA 3', secret: 'فيلسوف الحلة', type: 'محادثات', api: 'LLAMA_API_KEY' },
  { id: 10, name: 'Perplexity', secret: 'باحث الكوفة', type: 'بحث', api: 'PERPLEXITY_API_KEY' },
  { id: 11, name: 'Wolfram Alpha', secret: 'حاسب الخوارزمي', type: 'رياضيات', api: 'WOLFRAM_API_KEY' },
  { id: 12, name: 'Flux.1', secret: 'مصور الرافدين', type: 'صور فائقة', api: 'FLUX_API_KEY' },
  { id: 13, name: 'CogVideoX', secret: 'سينمائي الموصل', type: 'فيديو طويل', api: 'COGVIDEO_API_KEY' },
  { id: 14, name: 'Kolors', secret: 'خطاط بغداد', type: 'صور بالعربي', api: 'KOLORS_API_KEY' },
  { id: 15, name: 'Coqui TTS', secret: 'صوت الكرخ', type: 'نص لصوت', api: 'COQUI_API_KEY' },
  { id: 16, name: 'Whisper v3', secret: 'سامع البصرة', type: 'تفريغ دقيق', api: 'WHISPER_V3_API_KEY' },
  { id: 17, name: 'MusicGen', secret: 'ملحن سامراء', type: 'موسيقى', api: 'MUSICGEN_API_KEY' },
  { id: 18, name: 'NLLB', secret: 'ترجمان الزبيدية', type: 'ترجمة 200 لغة', api: 'NLLB_API_KEY' },
  { id: 19, name: 'Gemma 2', secret: 'حكيم النجف', type: 'محادثات', api: 'GEMMA_API_KEY' },
  { id: 20, name: 'Qwen 2.5', secret: 'عالم كربلاء', type: 'نصوص متعددة', api: 'QWEN_API_KEY' },
  { id: 21, name: 'SearXNG', secret: 'منقب الكاظمية', type: 'بحث خاص', api: 'SEARXNG_API_KEY' },
  { id: 22, name: 'Open WebUI', secret: 'منصة بغداد', type: 'واجهة محلية', api: 'OPENWEBUI_API_KEY' },

  // === الذكاءات المفتوحة المصدر الإضافية (14+) ===
  { id: 23, name: 'Phi-3', secret: 'فيلسوف ميسان', type: 'نصوص خفيفة', local: true },
  { id: 24, name: 'Falcon', secret: 'صقر الرمادي', type: 'نصوص متعددة', local: true },
  { id: 25, name: 'GPT-NeoX', secret: 'شاعر الديوان', type: 'نصوص إبداعية', local: true },
  { id: 26, name: 'Zephyr', secret: 'نسيم الفرات', type: 'محادثات', local: true },
  { id: 27, name: 'Playground v2.5', secret: 'ملعب سومر', type: 'صور إبداعية', local: true },
  { id: 28, name: 'SDXL Turbo', secret: 'برق آشور', type: 'صور سريعة', local: true },
  { id: 29, name: 'AnimateDiff', secret: 'روح الحركة', type: 'فيديو متحرك', local: true },
  { id: 30, name: 'Bark', secret: 'نباح دجلة', type: 'صوت طبيعي', local: true },
  { id: 31, name: 'VALL-E', secret: 'صدى الجبل', type: 'تقليد أصوات', local: true },
  { id: 32, name: 'RVC', secret: 'صوت الرافدين', type: 'تغيير صوت', local: true },
  { id: 33, name: 'BERT', secret: 'فقيه البصرة', type: 'تحليل نصوص', local: true },
  { id: 34, name: 'RoBERTa', secret: 'محقق الكوفة', type: 'تحليل مشاعر', local: true },
  { id: 35, name: 'Mixtral', secret: 'ساحر الأنبار', type: 'نصوص متقدمة', local: true },
  { id: 36, name: 'Claude (مجاني)', secret: 'أمير الحيرة', type: 'محادثات ذكية', local: true },

  // === الذكاءات الجديدة (2026) ===
  { id: 37, name: 'Command A+', secret: 'سيد الرافدين', type: 'شامل (نصوص+صور)', api: 'COHERE_API_KEY' },
  { id: 38, name: 'North Mini Code', secret: 'مهندس دجلة', type: 'برمجة متخصصة', api: 'NORTH_API_KEY' },
  { id: 39, name: 'Gemma 4 12B', secret: 'حكيم سومر', type: 'شامل (نصوص+صور+صوت+فيديو)', api: 'GEMMA4_API_KEY' },
  { id: 40, name: 'Qwen3-Omni', secret: 'عالم الأنبار', type: 'شامل (صوت+مرئي فوري)', api: 'QWEN3_API_KEY' },
  { id: 41, name: 'Cohere Aya 23', secret: 'مترجم الزوراء', type: 'ترجمة متقدمة', api: 'COHERE_AYA_API_KEY' },
];

export const getAIModel = (id: number) => {
  return aiModels.find(model => model.id === id);
};

export const getRandomAI = () => {
  return aiModels[Math.floor(Math.random() * aiModels.length)];
};

export const getAIModelsByType = (type: string) => {
  return aiModels.filter(model => model.type === type);
};

export const getLocalModels = () => {
  return aiModels.filter(model => model.local === true);
};

export const getCloudModels = () => {
  return aiModels.filter(model => model.api && !model.local);
};
