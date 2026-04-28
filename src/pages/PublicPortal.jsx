import { useState } from 'react';
import { Link } from 'react-router-dom';
import ChatbotWidget from '../components/ChatbotWidget';
import { hospitals, medicines, bloodBank } from '../data/mockData';
import { Activity, Droplets, Pill, Bed, Phone, X } from 'lucide-react';
import HospitalMap from '../components/HospitalMap';

export default function PublicPortal() {
  const [sos, setSos] = useState(false);
  const [search, setSearch] = useState('');
  const [medSearch, setMedSearch] = useState('');
  const filteredMeds = medicines.filter(m => m.name.toLowerCase().includes(medSearch.toLowerCase()));
  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Govt', 'Private', '24h', 'ICU Available'];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* SOS Overlay */}
      {sos && (
        <div className="fixed inset-0 z-[200] bg-red-600/95 flex flex-col items-center justify-center" style={{ backdropFilter: 'blur(8px)' }}>
          <div className="text-white text-center space-y-5 px-4 max-w-lg">
            <div className="text-7xl animate-pulse">🚨</div>
            <h2 className="text-4xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>EMERGENCY SOS</h2>
            <p className="text-lg">Nearest 3 hospitals with available beds:</p>
            <div className="space-y-3">
              {hospitals.filter(h => h.beds - h.occupied > 20).slice(0, 3).map((h, i) => (
                <div key={h.id} className="bg-white/20 rounded-2xl p-4 text-left flex items-center justify-between">
                  <div>
                    <p className="font-bold text-lg">#{i + 1} {h.name}</p>
                    <p className="text-sm opacity-80">{h.location}</p>
                    <p className="text-sm font-bold mt-1">🛏️ {h.beds - h.occupied} beds · 🏥 {h.icu.total - h.icu.occupied} ICU</p>
                  </div>
                  <a href={`tel:${h.phone}`} className="bg-white text-red-600 font-bold px-4 py-2 rounded-full text-sm hover:scale-105 transition-transform">
                    <Phone size={16} className="inline mr-1"/>Call
                  </a>
                </div>
              ))}
            </div>
            <p className="text-sm opacity-70">National Emergency: 112 · Ambulance: 102</p>
            <button onClick={() => setSos(false)} className="px-8 py-3 bg-white text-red-600 font-bold rounded-full hover:scale-105 transition-transform">
              ✕ Close
            </button>
          </div>
        </div>
      )}

      {/* Navbar */}
      <header className="sticky top-0 z-40 h-16 flex items-center justify-between px-6 bg-white/40 backdrop-blur-[24px] border-b border-white/75">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white font-bold">M</div>
          <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400 text-xl" style={{ fontFamily: 'var(--font-heading)' }}>SUSHRUTIRA</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="btn-ghost px-4 py-2 text-sm">Login</Link>
          <button onClick={() => setSos(true)} className="btn-danger px-4 py-2 text-sm flex items-center gap-2">🚨 SOS</button>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 py-16 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-bold mb-6">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse inline-block"/>AI-Powered Healthcare Network
        </div>
        <h1 className="text-5xl font-bold mb-4 leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
          Your Health, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">Intelligently</span> Managed
        </h1>
        <p className="text-slate-500 text-lg mb-8">Real-time bed availability, medicine prices, blood bank status across 248 hospitals.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register" className="btn-primary px-8 py-3 text-base">Register as Patient</Link>
          <button onClick={() => setSos(true)} className="sos-btn w-auto h-auto px-8 py-3 rounded-full text-base">Emergency SOS</button>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-4xl mx-auto px-6 mb-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[['248', 'Hospitals', '🏥'], ['14.4k', 'Daily Patients', '👥'], ['98%', 'Satisfaction', '⭐'], ['24/7', 'AI Support', '🤖']].map(([v, l, e]) => (
            <div key={l} className="glass p-5 text-center">
              <div className="text-3xl mb-2">{e}</div>
              <p className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>{v}</p>
              <p className="text-xs text-slate-500">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bed Availability */}
      <section className="max-w-5xl mx-auto px-6 mb-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <Bed size={24} className="text-blue-600"/>
            <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Live Bed Availability</h2>
            <span className="flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-600 text-xs font-bold rounded-full"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse inline-block"/>LIVE</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${filter === f ? 'btn-primary' : 'glass hover:bg-white/40'}`}>
                {f}
              </button>
            ))}
          </div>
        </div>
        <input className="input-glass mb-4" placeholder="Search hospital..." value={search} onChange={e => setSearch(e.target.value)}/>
        <div className="glass overflow-hidden">
          <table className="data-table">
            <thead><tr><th>Hospital</th><th>Location</th><th>General</th><th>ICU</th><th>Status</th></tr></thead>
            <tbody>
              {hospitals.filter(h => h.name.toLowerCase().includes(search.toLowerCase()))
                .filter(h => {
                  if (filter === 'ICU Available') return (h.icu.total - h.icu.occupied) > 0;
                  return true; // Simplified demo filters
                })
                .map(h => {
                const free = h.beds - h.occupied;
                const icuFree = h.icu.total - h.icu.occupied;
                return (
                  <tr key={h.id}>
                    <td className="font-bold text-sm">{h.name}</td>
                    <td className="text-sm text-slate-500">{h.location}</td>
                    <td>
                      <span className={`font-bold ${free < 50 ? 'text-red-500' : 'text-green-600'}`}>{free} free</span>
                      <div className="progress-bar mt-1 w-20"><div className="progress-fill" style={{ width: `${(h.occupied / h.beds) * 100}%`, background: free < 50 ? 'linear-gradient(135deg,#FF4757,#FF6B81)' : 'linear-gradient(135deg,#2ED573,#1abc9c)' }}/></div>
                    </td>
                    <td><span className={`font-bold ${icuFree < 5 ? 'text-red-500' : 'text-green-600'}`}>{icuFree} free</span></td>
                    <td><span className={`badge ${h.status === 'active' ? 'badge-green' : 'badge-red'}`}>{h.status.toUpperCase()}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Medicine Prices */}
      <section className="max-w-5xl mx-auto px-6 mb-12">
        <div className="flex items-center gap-3 mb-5">
          <Pill size={24} className="text-blue-600"/>
          <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Medicine Price Comparison</h2>
        </div>
        <input className="input-glass mb-4" placeholder="Search medicine..." value={medSearch} onChange={e => setMedSearch(e.target.value)}/>
        <div className="glass overflow-x-auto">
          <table className="data-table text-xs">
            <thead><tr><th>Medicine</th><th>Apollo</th><th>Max</th><th>Fortis</th><th>LifeCare</th><th>Best Price</th></tr></thead>
            <tbody>
              {filteredMeds.slice(0, 10).map(m => {
                const ps = [m.prices.apollo, m.prices.max, m.prices.fortis, m.prices.lifecare];
                const minP = Math.min(...ps);
                return (
                  <tr key={m.id}>
                    <td><p className="font-bold text-sm">{m.name}</p><p className="text-[10px] text-slate-400">{m.category}</p></td>
                    {ps.map((p, i) => <td key={i} className={p === minP ? 'text-green-600 font-bold' : ''}>₹{p}</td>)}
                    <td><span className="badge badge-green">₹{minP}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Blood Bank */}
      <section className="max-w-5xl mx-auto px-6 mb-12">
        <div className="flex items-center gap-3 mb-5">
          <Droplets size={24} className="text-red-500"/>
          <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Blood Bank Status</h2>
        </div>
        <div className="glass overflow-x-auto">
          <table className="data-table text-xs">
            <thead>
              <tr>
                <th>Blood Type</th>
                {['Apollo', 'Max', 'Fortis', 'LifeCare', 'Apex', 'St. Mary', 'Narayana', 'Global'].map(h => <th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {bloodBank.map(b => {
                const vals = Object.values(b.units);
                return (
                  <tr key={b.type}>
                    <td><span className="badge badge-red font-bold">{b.type}</span></td>
                    {vals.map((v, i) => (
                      <td key={i} className={v === 0 ? 'text-red-500 font-bold' : v < 5 ? 'text-amber-500 font-bold' : 'text-green-600'}>{v === 0 ? '✕' : v}</td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Hospital Map Placeholder */}
      <section className="max-w-5xl mx-auto px-6 mb-16">
        <h2 className="text-2xl font-bold mb-5" style={{ fontFamily: 'var(--font-heading)' }}>Hospital Locations</h2>
        <HospitalMap hospitals={hospitals} height={400} />
      </section>

      <footer className="text-center py-8 text-sm text-slate-400 border-t border-white/20">
        <p>© 2024 SUSHRUTIRA — AI Hospital Management System · National Emergency: <strong>112</strong> · Ambulance: <strong>102</strong></p>
      </footer>

      <ChatbotWidget role="general" systemPrompt="You are SUSHRUTIRA public assistant. Help visitors find hospitals, check bed availability, compare medicine prices, and provide emergency guidance. No login required."/>
    </div>
  );
}
