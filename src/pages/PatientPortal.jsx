import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import ChatbotWidget from '../components/ChatbotWidget';
import { hospitals, doctors, medicines, specialties, timeSlots } from '../data/mockData';
import { Heart, Calendar, Pill, FileText, Home, AlertTriangle, Send, Loader, Upload, X } from 'lucide-react';

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'book', label: 'Book', icon: Calendar },
  { id: 'ai', label: 'AI Health', icon: Heart },
  { id: 'medicines', label: 'Medicines', icon: Pill },
  { id: 'records', label: 'Records', icon: FileText },
];

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

function HomeTab() {
  const { user } = useAuth();
  const [mood, setMood] = useState(null);
  const [sos, setSos] = useState(false);
  const moods = ['😢', '😕', '😐', '🙂', '😄'];

  return (
    <div className="space-y-5 pb-24">
      {sos && (
        <div className="fixed inset-0 z-[100] bg-red-600/95 flex flex-col items-center justify-center" style={{ backdropFilter: 'blur(10px)' }}>
          <div className="text-white text-center space-y-4">
            <div className="text-8xl animate-pulse">🚨</div>
            <h2 className="text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>SOS ACTIVATED</h2>
            <p className="text-xl">Connecting to nearest hospitals...</p>
            <div className="space-y-3 mt-6">
              {hospitals.filter(h => h.status !== 'critical').slice(0, 3).map(h => (
                <div key={h.id} className="bg-white/20 rounded-2xl p-4 text-left">
                  <p className="font-bold">{h.name}</p>
                  <p className="text-sm opacity-80">{h.location} · {h.beds - h.occupied} free beds</p>
                </div>
              ))}
            </div>
            <button onClick={() => setSos(false)} className="mt-6 px-8 py-3 bg-white text-red-600 font-bold rounded-full hover:scale-105 transition-transform">
              Cancel SOS
            </button>
          </div>
        </div>
      )}

      <div className="glass p-5">
        <h2 className="text-2xl font-bold mb-1" style={{ fontFamily: 'var(--font-heading)' }}>Good morning, {user?.name?.split(' ')[0]} 👋</h2>
        <p className="text-slate-500 text-sm">How are you feeling today?</p>
        <div className="flex gap-3 mt-4">
          {moods.map((m, i) => (
            <button key={i} onClick={() => setMood(i)}
              className={`text-3xl transition-transform hover:scale-125 ${mood === i ? 'scale-125' : ''}`}
              style={{ filter: mood === i ? 'none' : 'grayscale(0.5)' }}>{m}</button>
          ))}
        </div>
        {mood !== null && <p className="text-sm text-blue-600 font-medium mt-2">{['Seek help soon', 'Consider a check-up', 'Doing okay', 'Great! Keep it up', 'Excellent health!'][mood]}</p>}
      </div>

      <div className="glass p-5">
        <h3 className="font-bold mb-3" style={{ fontFamily: 'var(--font-heading)' }}>Next Appointment</h3>
        <div className="flex items-center gap-4 p-3 bg-blue-50/50 rounded-2xl">
          <div className="neu-circle w-14 h-14 flex-shrink-0"><Calendar size={22} className="text-blue-600"/></div>
          <div>
            <p className="font-bold">Dr. Aris Thorne — Cardiology</p>
            <p className="text-sm text-slate-500">Apollo Hospital Delhi</p>
            <p className="text-sm font-bold text-blue-600 mt-1">Tomorrow, 10:30 AM</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[['📅', 'Book Appt', 'blue'], ['🔬', 'Lab Tests', 'green'], ['📋', 'Records', 'purple']].map(([e, l, c]) => (
          <div key={l} className="glass p-4 flex flex-col items-center gap-2 cursor-pointer hover:scale-105 transition-transform">
            <span className="text-2xl">{e}</span>
            <span className="text-xs font-bold text-slate-600">{l}</span>
          </div>
        ))}
      </div>

      <div className="glass p-5">
        <h3 className="font-bold mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Vitals Strip</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[['❤️', 'Heart Rate', '72 bpm', 'Normal'], ['🩸', 'BP', '120/80', 'Normal'], ['🌡️', 'Temp', '98.6°F', 'Normal'], ['🫁', 'SpO2', '98%', 'Normal']].map(([e, l, v, s]) => (
            <div key={l} className="glass-sm p-3 text-center">
              <div className="text-xl mb-1">{e}</div>
              <p className="text-xs text-slate-400">{l}</p>
              <p className="font-bold text-sm">{v}</p>
              <span className="badge badge-green text-[9px] mt-1">{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <button onClick={() => setSos(true)} className="sos-btn">SOS</button>
      </div>
    </div>
  );
}

function BookTab() {
  const [step, setStep] = useState(1);
  const [selected, setSelected] = useState({ hospital: null, specialty: null, doctor: null, date: '', slot: null });
  const { addToast } = useToast();

  const filteredDoctors = doctors.filter(d => d.hospitalId === selected.hospital?.id && (selected.specialty ? d.specialty === selected.specialty : true));

  const confirm = () => { addToast('Appointment booked successfully!', 'success'); setStep(1); setSelected({ hospital: null, specialty: null, doctor: null, date: '', slot: null }); };

  return (
    <div className="space-y-5 pb-24">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {[1, 2, 3, 4].map(s => (
          <div key={s} className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${step >= s ? 'btn-primary' : 'glass text-slate-400'}`}>
            <span>{s}</span>
            <span className="hidden sm:block">{['Hospital', 'Specialty', 'Doctor', 'Slot'][s - 1]}</span>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-3">
          <h3 className="font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Select Hospital</h3>
          {hospitals.slice(0, 6).map(h => (
            <button key={h.id} onClick={() => { setSelected(s => ({ ...s, hospital: h })); setStep(2); }}
              className={`w-full glass p-4 flex items-center justify-between hover:bg-white/40 transition-colors text-left ${selected.hospital?.id === h.id ? 'border-blue-400' : ''}`}>
              <div><p className="font-bold">{h.name}</p><p className="text-xs text-slate-400">{h.location} · {h.beds - h.occupied} free beds</p></div>
              <span className={`badge ${h.status === 'active' ? 'badge-green' : 'badge-red'}`}>{h.status.toUpperCase()}</span>
            </button>
          ))}
        </div>
      )}
      {step === 2 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(1)} className="neu-circle w-9 h-9"><X size={16}/></button>
            <h3 className="font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Select Specialty</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {specialties.map(sp => (
              <button key={sp} onClick={() => { setSelected(s => ({ ...s, specialty: sp })); setStep(3); }}
                className="glass p-4 text-center hover:bg-blue-50/50 transition-colors font-medium text-sm">{sp}</button>
            ))}
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(2)} className="neu-circle w-9 h-9"><X size={16}/></button>
            <h3 className="font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Select Doctor</h3>
          </div>
          {(filteredDoctors.length ? filteredDoctors : doctors.slice(0, 5)).map(d => (
            <button key={d.id} onClick={() => { setSelected(s => ({ ...s, doctor: d })); setStep(4); }}
              className="w-full glass p-4 flex items-center gap-4 hover:bg-white/40 transition-colors text-left">
              <div className="neu-circle w-12 h-12 font-bold text-blue-600 flex-shrink-0" style={{ width: 48, height: 48 }}>{d.avatar}</div>
              <div><p className="font-bold">{d.name}</p><p className="text-xs text-slate-400">{d.specialty} · ⭐ {d.rating}</p></div>
            </button>
          ))}
        </div>
      )}
      {step === 4 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <button onClick={() => setStep(3)} className="neu-circle w-9 h-9"><X size={16}/></button>
            <h3 className="font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Select Date & Slot</h3>
          </div>
          <div><label className="text-sm font-medium block mb-1">Date</label>
            <input type="date" className="input-glass" value={selected.date} onChange={e => setSelected(s => ({ ...s, date: e.target.value }))} min={new Date().toISOString().split('T')[0]}/>
          </div>
          <div>
            <p className="text-sm font-medium mb-2">Available Slots</p>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map(sl => (
                <button key={sl} onClick={() => setSelected(s => ({ ...s, slot: sl }))}
                  className={`p-2 rounded-xl text-xs font-bold transition-all ${selected.slot === sl ? 'btn-primary' : 'glass hover:bg-blue-50/50'}`}>{sl}</button>
              ))}
            </div>
          </div>
          <div className="glass p-4">
            <p className="font-bold mb-2 text-sm">Booking Summary</p>
            <div className="space-y-1 text-sm text-slate-600">
              <p>🏥 {selected.hospital?.name}</p>
              <p>🩺 {selected.doctor?.name} — {selected.specialty}</p>
              <p>📅 {selected.date || 'Not selected'} {selected.slot || ''}</p>
            </div>
          </div>
          <button onClick={confirm} disabled={!selected.date || !selected.slot} className="btn-primary w-full py-3 disabled:opacity-50">Confirm Booking</button>
        </div>
      )}
    </div>
  );
}

function AIHealthTab() {
  const [messages, setMessages] = useState([{ role: 'assistant', content: '🏥 Hello! I\'m your AI Health Assistant. Describe your symptoms and I\'ll help assess urgency and recommend next steps.' }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [urgency, setUrgency] = useState(null);
  const bottomRef = useRef(null);
  const { addToast } = useToast();

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: 'user', content: input };
    const userInput = input;
    setMessages(p => [...p, userMsg]);
    setInput('');
    setLoading(true);
    const lw = userInput.toLowerCase();
    const det = lw.includes('chest') || lw.includes('breathe') || lw.includes('unconscious') ? 'high' : lw.includes('fever') || lw.includes('pain') ? 'medium' : 'low';
    setUrgency(det);
    try {
      if (!GEMINI_API_KEY) throw new Error('no key');
      
      const contents = [...messages, userMsg].map(m => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: m.content }]
      }));

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          contents, 
          systemInstruction: { role: 'user', parts: [{ text: 'You are SUSHRUTIRA patient health assistant. Assess symptoms, provide guidance, and always recommend professional medical consultation for serious symptoms. Be concise and empathetic.' }] }
        }),
      });
      if (!res.ok) throw new Error('err');
      const data = await res.json();
      setMessages(p => [...p, { role: 'assistant', content: data.candidates[0].content.parts[0].text }]);
    } catch {
      const replies = {
        high: '⚠️ Your symptoms sound potentially serious. Please go to the nearest Emergency Room immediately or call 102. Do not drive yourself.',
        medium: '🩺 These symptoms warrant a doctor visit. I recommend booking an appointment with a General Physician within 24 hours.',
        low: '💊 These seem like mild symptoms. Rest, stay hydrated, and monitor. If symptoms persist beyond 3 days, please consult a doctor.',
      };
      setMessages(p => [...p, { role: 'assistant', content: replies[det] }]);
    } finally { setLoading(false); }
  };

  const urgencyConfig = {
    high: { color: 'bg-red-100 border-red-300 text-red-700', label: '🚨 High Urgency — Seek Emergency Care', hospitals: hospitals.filter(h => h.icu.occupied < h.icu.total).slice(0, 3) },
    medium: { color: 'bg-amber-100 border-amber-300 text-amber-700', label: '⚠️ Medium Urgency — Visit Doctor Today', hospitals: hospitals.slice(0, 3) },
    low: { color: 'bg-green-100 border-green-300 text-green-700', label: '✅ Low Urgency — Monitor at Home', hospitals: [] },
  };

  return (
    <div className="space-y-4 pb-24">
      {urgency && (
        <div className={`p-4 rounded-2xl border ${urgencyConfig[urgency].color}`}>
          <p className="font-bold text-sm">{urgencyConfig[urgency].label}</p>
          {urgencyConfig[urgency].hospitals.length > 0 && (
            <div className="mt-2 space-y-1">
              <p className="text-xs font-bold">Nearest available hospitals:</p>
              {urgencyConfig[urgency].hospitals.map(h => (
                <p key={h.id} className="text-xs">• {h.name} — {h.icu.total - h.icu.occupied} ICU beds free</p>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="glass flex flex-col" style={{ height: 400 }}>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={m.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}>{m.content}</div>
          ))}
          {loading && <div className="chat-bubble-ai flex items-center gap-2"><Loader size={14} className="animate-spin text-blue-500"/><span className="text-xs">Analyzing...</span></div>}
          <div ref={bottomRef}/>
        </div>
        <div className="p-3 border-t border-white/30 flex gap-2">
          <input className="input-glass flex-1 text-sm py-2" placeholder="Describe your symptoms..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}/>
          <button onClick={send} disabled={loading || !input.trim()} className="btn-primary px-4 py-2 text-sm disabled:opacity-50"><Send size={16}/></button>
        </div>
      </div>
    </div>
  );
}

function MedicinesTab() {
  const [search, setSearch] = useState('');
  const filtered = medicines.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));
  const hospitals_short = ['Apollo', 'Max', 'Fortis', 'LifeCare', 'Apex'];
  const price_keys = ['apollo', 'max', 'fortis', 'lifecare', 'apex'];
  return (
    <div className="space-y-4 pb-24">
      <input className="input-glass" placeholder="Search medicines..." value={search} onChange={e => setSearch(e.target.value)}/>
      <div className="glass overflow-x-auto">
        <table className="data-table text-xs">
          <thead><tr><th>Medicine</th>{hospitals_short.map(h => <th key={h}>{h}</th>)}<th>Best</th></tr></thead>
          <tbody>
            {filtered.map(m => {
              const prices = price_keys.map(k => m.prices[k]);
              const minP = Math.min(...prices);
              return (
                <tr key={m.id}>
                  <td><p className="font-bold text-sm">{m.name}</p><p className="text-[10px] text-slate-400">{m.category}</p></td>
                  {prices.map((p, i) => (
                    <td key={i} className={p === minP ? 'text-green-600 font-bold' : ''}>₹{p}</td>
                  ))}
                  <td><span className="badge badge-green">₹{minP}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RecordsTab() {
  const [recTab, setRecTab] = useState('Prescriptions');
  const recTabs = ['Prescriptions', 'Lab Reports', 'Imaging', 'Vaccinations'];
  const records = [
    { name: 'Cardiology Consultation', date: '2024-10-15', doctor: 'Dr. Aris Thorne', type: 'Prescription' },
    { name: 'Complete Blood Count', date: '2024-10-10', doctor: 'Dr. Priya Sharma', type: 'Lab Report' },
    { name: 'Chest X-Ray', date: '2024-09-28', doctor: 'Dr. Linda Ross', type: 'Imaging' },
    { name: 'Annual Vaccination', date: '2024-08-15', doctor: 'Dr. Sarah Koven', type: 'Vaccination' },
  ];
  const filtered = records.filter(r => r.type === recTab.slice(0, -1) || recTab === 'Prescriptions' && r.type === 'Prescription');
  return (
    <div className="space-y-4 pb-24">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {recTabs.map(t => <button key={t} onClick={() => setRecTab(t)} className={`tab-btn flex-shrink-0 text-sm ${recTab === t ? 'active' : ''}`}>{t}</button>)}
      </div>
      <button className="glass w-full p-4 flex items-center justify-center gap-2 border-2 border-dashed border-slate-300 hover:bg-white/30 transition-colors">
        <Upload size={18} className="text-blue-500"/><span className="font-medium text-sm text-slate-500">Upload New Record</span>
      </button>
      <div className="space-y-3">
        {records.map(r => (
          <div key={r.name} className="glass p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="neu-circle w-10 h-10"><FileText size={18} className="text-blue-600"/></div>
              <div><p className="font-bold text-sm">{r.name}</p><p className="text-xs text-slate-400">{r.doctor} · {r.date}</p></div>
            </div>
            <span className="badge badge-blue text-[10px]">{r.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PatientPortal() {
  const [tab, setTab] = useState('home');
  const content = { home: <HomeTab/>, book: <BookTab/>, ai: <AIHealthTab/>, medicines: <MedicinesTab/>, records: <RecordsTab/> };
  const { user } = useAuth();

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50">
      <header className="h-16 flex items-center justify-between px-4 bg-white/40 backdrop-blur-[24px] border-b border-white/75 flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white font-bold">M</div>
          <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400" style={{ fontFamily: 'var(--font-heading)' }}>SUSHRUTIRA</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="neu-circle w-9 h-9 text-sm font-bold text-blue-600">{user?.avatar}</div>
        </div>
      </header>
      <main className="flex-1 overflow-y-auto px-4 pt-4">
        {content[tab]}
      </main>
      <nav className="bottom-nav">
        {TABS.map(t => {
          const Icon = t.icon;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} className={`bottom-nav-item ${tab === t.id ? 'active' : ''}`}>
              <Icon size={20}/>
              <span>{t.label}</span>
            </button>
          );
        })}
      </nav>
      <ChatbotWidget role="patient" systemPrompt="You are SUSHRUTIRA patient assistant. Help patients with health questions, symptom assessment, appointment booking, and medicine information. Always recommend professional consultation for serious symptoms."/>
    </div>
  );
}
