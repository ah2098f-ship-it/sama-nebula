
'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, Send, Mic, Paperclip, Zap, Bot, X, 
  History, Pin, Search, Trash2, Plus, Brain, Clock,
  ChevronLeft, ChevronRight, Menu 
} from 'lucide-react';
import GlassCard from '@/components/ui/GlassCard';

const initialMessages = [
  { role: 'assistant', content: 'مرحباً! أنا نبراس، مساعدك الذكي العراقي. كيف يمكنني مساعدتك اليوم؟ 😊' }
];

const quickReplies = [
  'توليد صور 🎨',
  'كتابة محتوى ✍️',
  'برمجة 💻',
  'ترجمة 🌍',
  'موسيقى 🎵',
  'بحث 🔍',
  'فيديو 🎬',
  'تحليل 📊'
];

export default function NabrasChat() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(initialMessages);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [conversations] = useState([
    { id: '1', title: 'تصميم شعار جديد', lastMessage: 'تفضل الشعار جاهز ✅', timestamp: 'منذ 5 دقائق', pinned: true },
    { id: '2', title: 'برمجة موقع متجر', lastMessage: 'سأكتب لك الكود كاملاً...', timestamp: 'منذ ساعة', pinned: false },
    { id: '3', title: 'ترجمة مستند', lastMessage: 'تمت الترجمة بنجاح ✅', timestamp: 'منذ 3 ساعات', pinned: false },
  ]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setMessage('');
    setLoading(true);

    setTimeout(() => {
      const responses = [
        '🧠 فهمت طلبك! دعني أفكر في أفضل طريقة لمساعدتك...',
        '💡 فكرة رائعة! يمكنني تنفيذ ذلك باستخدام أحد 41+ ذكاءً لدي.',
        '✨ هل تعلم؟ أنا أستخدم أحدث التقنيات العالمية لتقديم أفضل خدمة.',
        '🚀 سَما الكبرى هي أول منصة عراقية تجمع كل هذه الخدمات في مكان واحد.',
        '🇮🇶 كعراقي، أنا فخور بمساعدتك!',
        '💾 أتذكر محادثتنا السابقة... كيف يمكنني مساعدتك اليوم؟'
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      setMessages(prev => [...prev, { role: 'assistant', content: randomResponse }]);
      setLoading(false);
    }, 1000 + Math.random() * 1500);
  };

  const handleQuickReply = (text: string) => {
    setMessage(text);
    setTimeout(() => sendMessage(), 100);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 glass-glow p-4 rounded-full hover:scale-110 transition"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Sparkles className="w-6 h-6 text-baghdad" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25 }}
            className="fixed bottom-24 right-6 z-50 w-[450px] max-w-[calc(100vw-2rem)]"
          >
            <GlassCard className="p-0 overflow-hidden shadow-2xl shadow-nebula/30">
              <div className="glass px-4 py-3 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-baghdad" />
                  <span className="font-cairo font-bold">نبراس</span>
                  <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                    نشط
                  </span>
                  <span className="text-xs bg-nebula/30 text-lunar/70 px-2 py-0.5 rounded-full">
                    41+ ذكاء
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="glass p-1.5 rounded-lg hover:bg-white/10 transition"
                  >
                    <History className="w-4 h-4 text-lunar/60" />
                  </button>
                </div>
              </div>

              <AnimatePresence>
                {sidebarOpen && (
                  <motion.div
                    initial={{ x: -280 }}
                    animate={{ x: 0 }}
                    exit={{ x: -280 }}
                    transition={{ type: 'spring', damping: 25 }}
                    className="absolute left-0 top-0 h-full w-64 glass border-r border-white/5 z-10 p-4"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-cairo font-bold text-sm flex items-center gap-2">
                        <Brain className="w-4 h-4 text-baghdad" />
                        الذاكرة
                      </h3>
                      <button className="glass p-1.5 rounded-lg hover:bg-white/10 transition">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="glass rounded-lg px-3 py-1.5 flex items-center gap-2 mb-3">
                      <Search className="w-3 h-3 text-lunar/40" />
                      <input
                        type="text"
                        placeholder="بحث في المحادثات..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="bg-transparent border-0 outline-none text-xs flex-1"
                      />
                    </div>

                    <div className="space-y-1.5 max-h-96 overflow-y-auto">
                      {conversations
                        .filter(c => c.title.includes(search) || c.lastMessage.includes(search))
                        .map((conv) => (
                          <motion.div
                            key={conv.id}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`glass rounded-lg p-2.5 cursor-pointer transition hover:bg-white/5 ${conv.pinned ? 'border border-baghdad/30' : ''}`}
                          >
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-1">
                                  {conv.pinned && <Pin className="w-2.5 h-2.5 text-baghdad" />}
                                  <h4 className="font-cairo font-bold text-xs truncate">{conv.title}</h4>
                                </div>
                                <p className="text-[10px] text-lunar/50 truncate">{conv.lastMessage}</p>
                                <p className="text-[10px] text-lunar/30">{conv.timestamp}</p>
                              </div>
                              <button className="glass p-0.5 rounded opacity-0 group-hover:opacity-100 transition">
                                <Trash2 className="w-2.5 h-2.5 text-ruby" />
                              </button>
                            </div>
                          </motion.div>
                        ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="h-80 overflow-y-auto p-4 space-y-3 bg-cosmic/50">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl ${msg.role === 'user' ? 'glass bg-white/10' : 'bg-nebula/20 border border-nebula/30'}`}>
                      <p className="font-tajawal text-sm leading-relaxed">{msg.content}</p>
                    </div>
                  </motion.div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="glass px-4 py-3 rounded-2xl">
                      <span className="flex gap-1.5">
                        <span className="w-2 h-2 bg-baghdad rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-baghdad rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-baghdad rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="flex flex-wrap gap-1.5 px-4 py-2 border-t border-white/5">
                {quickReplies.map((text, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickReply(text)}
                    className="glass text-xs px-3 py-1.5 rounded-full hover:bg-white/10 transition"
                  >
                    {text}
                  </button>
                ))}
              </div>

              <div className="flex gap-2 p-3 border-t border-white/5">
                <button className="glass p-2.5 rounded-xl hover:bg-white/10 transition">
                  <Paperclip className="w-4 h-4 text-lunar/60" />
                </button>
                <button className="glass p-2.5 rounded-xl hover:bg-white/10 transition">
                  <Mic className="w-4 h-4 text-lunar/60" />
                </button>
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="اكتب رسالتك..."
                  className="flex-1 glass rounded-xl px-4 py-2.5 bg-transparent border-0 focus:ring-2 focus:ring-nebula outline-none text-sm font-tajawal"
                />
                <button
                  onClick={sendMessage}
                  disabled={loading}
                  className="glass-glow p-2.5 rounded-xl hover:scale-105 transition disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

              <div className="glass px-4 py-1.5 border-t border-white/5 flex justify-between items-center">
                <span className="text-[10px] text-lunar/40">🟢 41+ ذكاء نشط</span>
                <span className="text-[10px] text-lunar/40">💾 ذاكرة فولاذية</span>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
