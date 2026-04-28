import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader } from 'lucide-react';
import { useToast } from './Toast';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

export default function ChatbotWidget({ systemPrompt = 'You are SUSHRUTIRA, a helpful AI assistant for a hospital management system. Be concise, professional, and helpful.', role = 'general' }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Hello! I\'m SUSHRUTIRA Assistant. How can I help you today?' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const { addToast } = useToast();

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    try {
      if (!GEMINI_API_KEY) throw new Error('No API key');
      
      const contents = [...messages, userMsg].map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          contents,
          systemInstruction: { role: 'user', parts: [{ text: systemPrompt }] }
        }),
      });
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.candidates[0].content.parts[0].text }]);
    } catch {
      const demoReplies = {
        general: "I'm here to help with hospital management queries. You can ask about bed availability, appointments, medications, or general health questions.",
        patient: "Based on your symptoms, I recommend consulting with a doctor. For emergency symptoms like chest pain or difficulty breathing, please call emergency services immediately.",
        admin: "AI analysis complete. Current hospital network shows 74% average bed occupancy. Crisis alert at City Hospital requires immediate attention.",
        ops: "Bed board shows 26% availability in General Ward A. ICU is at critical capacity (92%). Recommend activating overflow protocol.",
      };
      setMessages(prev => [...prev, { role: 'assistant', content: demoReplies[role] || demoReplies.general }]);
      if (GEMINI_API_KEY) addToast('AI temporarily unavailable', 'warning');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button onClick={() => setOpen(o => !o)} className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 text-white shadow-2xl shadow-blue-400/40 flex items-center justify-center transition-transform hover:scale-110 active:scale-95">
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
      {open && (
        <div className="glass fixed bottom-24 right-6 z-50 w-80 h-[420px] flex flex-col animate-fadeInUp shadow-2xl">
          <div className="flex items-center gap-3 p-4 border-b border-white/30">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-300 flex items-center justify-center">
              <span className="text-white text-xs font-bold">AI</span>
            </div>
            <div>
              <p className="text-sm font-bold">SUSHRUTIRA Assistant</p>
              <p className="text-[10px] text-green-500 font-bold">● Online</p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>
                {m.content}
              </div>
            ))}
            {loading && (
              <div className="chat-bubble-ai flex items-center gap-2">
                <Loader size={14} className="animate-spin text-blue-500" />
                <span className="text-xs text-slate-500">Thinking...</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
          <div className="p-3 border-t border-white/30 flex gap-2">
            <input
              className="input-glass flex-1 text-sm py-2"
              placeholder="Ask anything..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
            />
            <button onClick={send} disabled={loading || !input.trim()} className="btn-primary px-4 py-2 text-sm disabled:opacity-50">
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
