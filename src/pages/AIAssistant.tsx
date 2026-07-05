import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Thermometer, Brain, Leaf, Globe, Zap, RotateCcw } from 'lucide-react';
import type { ChatMessage } from '../types';
import { aiResponses } from '../data/mockData';

const suggestedQuestions = [
  { label: 'Current heat risk?', icon: Thermometer, key: 'risk' },
  { label: 'Temperature prediction', icon: Brain, key: 'predict' },
  { label: 'Best cooling strategies', icon: Leaf, key: 'cooling' },
  { label: 'CO₂ levels today', icon: Globe, key: 'co2' },
  { label: 'Heat index analysis', icon: Zap, key: 'heat' },
];

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3">
      {[0, 1, 2].map(i => (
        <motion.div
          key={i}
          className="w-2 h-2 bg-emerald-400 rounded-full"
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }}
        />
      ))}
    </div>
  );
}

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      <div className={`w-8 h-8 rounded-xl flex-shrink-0 flex items-center justify-center ${
        isUser ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-emerald-500 to-emerald-600'
      }`}>
        {isUser ? <User size={14} className="text-white" /> : <Bot size={14} className="text-white" />}
      </div>
      <div className={`max-w-[75%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? 'bg-blue-500/20 border border-blue-500/20 text-white rounded-tr-sm'
            : 'glass border border-white/8 text-dark-200 rounded-tl-sm'
        }`}>
          {msg.content.split('**').map((part, i) =>
            i % 2 === 1
              ? <strong key={i} className={isUser ? 'text-white' : 'text-emerald-400'}>{part}</strong>
              : <span key={i}>{part}</span>
          )}
        </div>
        <div className="text-[10px] text-dark-600 mt-1 px-1">
          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </motion.div>
  );
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '0',
      role: 'assistant',
      content: aiResponses.default,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const getResponse = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes('risk') || q.includes('danger') || q.includes('alert')) return aiResponses.risk;
    if (q.includes('predict') || q.includes('forecast') || q.includes('future')) return aiResponses.predict;
    if (q.includes('cool') || q.includes('strategy') || q.includes('mitigation')) return aiResponses.cooling;
    if (q.includes('co2') || q.includes('carbon') || q.includes('emission')) return aiResponses.co2;
    if (q.includes('heat') || q.includes('temperature') || q.includes('hot')) return aiResponses.heat;
    return "I can help you with heat risk analysis, temperature predictions, cooling strategies, and carbon monitoring. Try asking about the current heat index, best cooling methods, or upcoming temperature forecasts for specific regions.";
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = getResponse(text);
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setIsTyping(false);
      setMessages(prev => [...prev, aiMsg]);
    }, 1200 + Math.random() * 800);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="p-4 lg:p-6 h-full flex flex-col" style={{ maxHeight: 'calc(100vh - 4rem)' }}>
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 flex-1 min-h-0">
        {/* Chat */}
        <div className="xl:col-span-3 flex flex-col glass rounded-2xl border border-white/5 overflow-hidden min-h-0" style={{ minHeight: '500px' }}>
          {/* Chat header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center">
                <Bot size={16} className="text-white" />
              </div>
              <div>
                <div className="font-semibold text-white text-sm">HeatShield AI</div>
                <div className="text-[11px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full pulse-glow" />
                  Online — Climate Intelligence Mode
                </div>
              </div>
            </div>
            <button
              onClick={() => setMessages([{ id: '0', role: 'assistant', content: aiResponses.default, timestamp: new Date() }])}
              className="p-1.5 glass rounded-lg hover:bg-white/10 transition-all text-dark-400 hover:text-white"
            >
              <RotateCcw size={14} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            <AnimatePresence>
              {messages.map(msg => (
                <MessageBubble key={msg.id} msg={msg} />
              ))}
            </AnimatePresence>
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Bot size={14} className="text-white" />
                </div>
                <div className="glass rounded-2xl rounded-tl-sm border border-white/8">
                  <TypingIndicator />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggested questions */}
          <div className="px-5 py-3 border-t border-white/5 flex-shrink-0">
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map(({ label, icon: Icon, key }) => (
                <button
                  key={key}
                  onClick={() => sendMessage(label)}
                  disabled={isTyping}
                  className="flex items-center gap-1.5 text-xs glass px-3 py-1.5 rounded-full border border-white/8 text-dark-300 hover:text-white hover:border-white/20 transition-all disabled:opacity-50"
                >
                  <Icon size={11} className="text-emerald-400" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="px-4 py-4 border-t border-white/5 flex-shrink-0">
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask about heat risks, predictions, cooling strategies..."
                className="flex-1 bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder:text-dark-500 outline-none focus:border-emerald-500/40 transition-colors"
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim() || isTyping}
                className="btn-primary px-4 py-3 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Info panel */}
        <div className="space-y-4">
          <div className="glass rounded-2xl border border-white/5 p-5">
            <h4 className="font-semibold text-white mb-3 flex items-center gap-2">
              <Brain size={15} className="text-emerald-400" />
              Capabilities
            </h4>
            <div className="space-y-2.5">
              {[
                { label: 'Real-time Heat Analysis', icon: Thermometer, color: 'text-orange-400' },
                { label: 'AI Temperature Forecasting', icon: Brain, color: 'text-blue-400' },
                { label: 'Cooling Strategy Guidance', icon: Leaf, color: 'text-emerald-400' },
                { label: 'Global Risk Assessment', icon: Globe, color: 'text-cyan-400' },
                { label: 'Carbon Impact Analysis', icon: Zap, color: 'text-yellow-400' },
              ].map(({ label, icon: Icon, color }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <Icon size={13} className={color} />
                  <span className="text-xs text-dark-300">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl border border-white/5 p-5">
            <h4 className="font-semibold text-white mb-3">Quick Stats</h4>
            <div className="space-y-3">
              {[
                { label: 'Response accuracy', value: '94.2%', color: 'text-emerald-400' },
                { label: 'Data sources', value: '2,400+', color: 'text-blue-400' },
                { label: 'Cities covered', value: '10,000+', color: 'text-cyan-400' },
                { label: 'Avg response time', value: '1.2s', color: 'text-yellow-400' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-xs text-dark-400">{label}</span>
                  <span className={`text-xs font-bold ${color}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-2xl border border-emerald-500/15 p-5">
            <div className="text-xs text-dark-400 leading-relaxed">
              <strong className="text-emerald-400">Tip:</strong> Ask specific questions like "What's the heat risk in Delhi next week?" or "How can a city of 2M people reduce its heat island effect?"
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
