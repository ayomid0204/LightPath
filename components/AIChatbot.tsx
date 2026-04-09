
import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Minimize2, Lightbulb, Terminal, Sparkles, Zap } from 'lucide-react';
import { chatWithGemini } from '../services/gemini';
import { Message } from '../types';

const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Hello! I am your LightPath assistant. How can I help you today? Whether you need help with JAMB, WAEC, or your business registration, I am here to help.' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithGemini(messages.map(m => ({ role: m.role, text: m.text })), input);
      setMessages(prev => [...prev, { role: 'model', text: response || 'Sorry, I had trouble connecting. Can you say that again?' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Sorry, I am offline right now. Please try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-12 right-12 z-[100]">
      {isOpen ? (
        <div className="w-[450px] h-[650px] bg-black rounded-[3rem] shadow-2xl flex flex-col border border-white/10 overflow-hidden">
          <div className="p-8 bg-white/5 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-yellow rounded-xl flex items-center justify-center">
                <Zap className="w-6 h-6 text-slate-950" />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-widest text-white">LightPath Assistant</p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-[10px] font-black uppercase text-slate-500">Online</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg"><Minimize2 className="w-5 h-5 text-slate-600" /></button>
          </div>

          <div className="flex-grow overflow-y-auto p-8 space-y-6 custom-scrollbar bg-black">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-5 rounded-2xl text-[14px] leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-brand-yellow text-slate-950 rounded-tr-none' 
                    : 'bg-white/5 text-slate-300 border border-white/10 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 text-slate-500 p-5 rounded-2xl rounded-tl-none flex items-center gap-3">
                  <Loader2 className="w-4 h-4 animate-spin text-brand-cyan" />
                  <span className="text-[10px] font-black uppercase">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-8 border-t border-white/5 bg-black">
            <div className="relative flex gap-3">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSend()}
                placeholder="Type your question..."
                className="flex-grow px-6 py-4 bg-black border border-white/10 rounded-xl outline-none focus:border-brand-yellow text-sm text-white"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="bg-white text-slate-950 px-4 rounded-xl transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-slate-900 text-white p-6 rounded-full shadow-2xl transition-all hover:scale-105 group border border-white/10"
        >
          <Lightbulb className="w-8 h-8 text-brand-yellow" />
          <div className="absolute -top-12 right-0 bg-white text-slate-950 text-[10px] font-black px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-all uppercase tracking-widest">
            Need Help?
          </div>
        </button>
      )}
    </div>
  );
};

export default AIChatbot;
