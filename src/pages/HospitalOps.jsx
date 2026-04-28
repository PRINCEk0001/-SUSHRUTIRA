import { useState } from 'react';
import Navbar from '../components/Navbar';
import ChatbotWidget from '../components/ChatbotWidget';
import Modal from '../components/Modal';
import { beds, medicines, otSchedule, opdQueue } from '../data/mockData';
import { Plus, X, Edit, ChevronLeft, ChevronRight } from 'lucide-react';

const SECTIONS = ['Bed Board','OT Schedule','Admissions','Discharge Queue','Staff Roster','Pharmacy','Billing'];

function CircleGauge({ label, pct, color, critical }) {
  const r = 42, circ = 2 * Math.PI * r;
  const dash = circ * (1 - pct / 100);
  return (
    <div className={`glass p-5 flex flex-col items-center gap-3 ${critical ? 'border-red-200' : ''}`}>
      <div className="relative w-28 h-28">
        <svg className="w-full h-full -rotate-90">
          <circle cx="56" cy="56" r={r} fill="transparent" stroke="#E8F0FB" strokeWidth="10"/>
          <circle cx="56" cy="56" r={r} fill="transparent" stroke={color} strokeWidth="10"
            strokeDasharray={circ} strokeDashoffset={dash} strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease' }}/>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)', color }}>{pct}%</span>
        </div>
      </div>
      <span className={`text-xs font-bold uppercase tracking-wider ${critical ? 'text-red-500' : 'text-slate-500'}`}>{label}</span>
    </div>
  );
}

function BedBoard() {
  const [wardTab, setWardTab] = useState('General A');
  const [selected, setSelected] = useState(null);
  const wards = ['General A', 'General B', 'ICU', 'Emergency', 'NICU'];
  const wardBeds = (beds[1]?.data || []).filter(b => b.ward === wardTab);
  const statusColor = { available: 'bed-available', occupied: 'bed-occupied', cleaning: 'bed-maintenance', reserved: 'bed-reserved' };
  const statusLabel = { available: '✓ Free', occupied: 'Occupied', cleaning: '🧹 Cleaning', reserved: '📌 Reserved' };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <CircleGauge label="General Ward" pct={74} color="#2B7FFF"/>
        <CircleGauge label="ICU (Critical)" pct={92} color="#FF4757" critical/>
        <CircleGauge label="NICU" pct={80} color="#FFA502"/>
        <CircleGauge label="Emergency" pct={70} color="#2ED573"/>
      </div>
      <div className="flex gap-2 flex-wrap">
        {wards.map(w => (
          <button key={w} onClick={() => setWardTab(w)} className={`tab-btn ${wardTab === w ? 'active' : ''}`}>{w}</button>
        ))}
      </div>
      <div className="glass p-5">
        <div className="flex flex-wrap gap-3">
          {wardBeds.map(b => (
            <button key={b.id} onClick={() => setSelected(b)}
              className={`bed-cell ${statusColor[b.status] || 'bed-maintenance'} flex flex-col items-center justify-center`}
              title={`${b.id} — ${b.status}`} style={{ width: 44, height: 44 }}>
              <span className="text-[8px] text-white font-bold">{b.id.slice(-3)}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-5 mt-4 text-xs">
          {[['bed-available', 'Free'], ['bed-occupied', 'Occupied'], ['bed-maintenance', 'Cleaning'], ['bed-reserved', 'Reserved']].map(([c, l]) => (
            <div key={l} className="flex items-center gap-1.5"><div className={`bed-cell ${c}`} style={{ width: 12, height: 12, borderRadius: 3 }}/>{l}</div>
          ))}
        </div>
      </div>
      {selected && (
        <Modal title={`Bed ${selected.id}`} onClose={() => setSelected(null)}>
          <div className="space-y-4">
            <div className="flex justify-center">
              <div className="stat-orb" style={{ width: 100, height: 100 }}>
                <span className="text-xs font-bold text-blue-600">WARD</span>
                <span className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>{selected.id}</span>
              </div>
            </div>
            {selected.patient ? (
              <div className="glass-sm p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-300 flex items-center justify-center text-white font-bold">{selected.patient[0]}</div>
                  <div><p className="font-bold">{selected.patient}</p><p className="text-xs text-slate-400">{selected.doctor}</p></div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><p className="text-slate-400 text-xs">Admitted</p><p className="font-medium">{selected.admitted}</p></div>
                  <div><p className="text-slate-400 text-xs">Discharge</p><p className="font-medium">{selected.discharge}</p></div>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 text-slate-400">
                <p className="font-bold capitalize">{statusLabel[selected.status]}</p>
              </div>
            )}
            <div className="flex gap-3">
              <button className="btn-primary flex-1 py-2.5 text-sm">Update Status</button>
              <button className="btn-ghost flex-1 py-2.5 text-sm">Patient Chart</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function OTSchedule() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00'];
  const statusColor = { completed: 'badge-green', 'in-progress': 'badge-blue', scheduled: 'badge-orange' };

  return (
    <div className="space-y-5">
      <div className="glass p-5 overflow-x-auto">
        <div className="flex gap-2 min-w-[600px]">
          <div className="w-16 flex-shrink-0"/>
          {days.map(d => <div key={d} className="flex-1 text-center text-xs font-bold text-slate-500 py-2">{d}</div>)}
        </div>
        {hours.map(h => (
          <div key={h} className="flex gap-2 min-w-[600px] border-t border-white/20">
            <div className="w-16 flex-shrink-0 text-xs text-slate-400 py-3">{h}</div>
            {days.map(d => {
              const proc = otSchedule.find(s => s.start === h && s.day === d);
              return (
                <div key={d} className="flex-1 py-1 min-h-[48px]">
                  {proc && (
                    <div className="bg-blue-100 border border-blue-200 rounded-lg p-1.5 cursor-pointer hover:bg-blue-200 transition-colors" title={proc.surgeon}>
                      <p className="text-[10px] font-bold text-blue-700 truncate">{proc.procedure}</p>
                      <p className="text-[9px] text-blue-500">{proc.room}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="glass p-5">
        <h3 className="font-bold text-lg mb-4" style={{ fontFamily: 'var(--font-heading)' }}>Scheduled Procedures</h3>
        <div className="space-y-3">
          {otSchedule.map(s => (
            <div key={s.id} className="flex items-center justify-between p-3 bg-white/30 rounded-xl">
              <div>
                <p className="font-bold text-sm">{s.procedure}</p>
                <p className="text-xs text-slate-400">{s.surgeon} · {s.room} · {s.day} {s.start}–{s.end}</p>
              </div>
              <span className={`badge ${statusColor[s.status]}`}>{s.status.replace('-', ' ').toUpperCase()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Pharmacy() {
  const [list, setList] = useState(medicines);
  const [qty, setQty] = useState({});
  const dispense = (id) => {
    const q = parseInt(qty[id] || 1);
    setList(l => l.map(m => m.id === id ? { ...m, stock: Math.max(0, m.stock - q) } : m));
    setQty(q => ({ ...q, [id]: '' }));
  };
  return (
    <div className="glass overflow-hidden">
      <div className="p-5 border-b border-white/20"><h3 className="font-bold text-xl" style={{ fontFamily: 'var(--font-heading)' }}>Pharmacy — Dispense Medicines</h3></div>
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead><tr><th>Medicine</th><th>Category</th><th>In Stock</th><th>Dispense Qty</th><th>Action</th></tr></thead>
          <tbody>
            {list.map(m => (
              <tr key={m.id}>
                <td><p className="font-bold text-sm">{m.name}</p><p className="text-xs text-slate-400">{m.sku}</p></td>
                <td className="text-sm text-slate-500">{m.category}</td>
                <td>
                  <span className={`font-bold ${m.stock < m.minStock ? 'text-red-500' : 'text-green-600'}`}>{m.stock}</span>
                  <div className="progress-bar mt-1 w-20"><div className="progress-fill" style={{ width: `${Math.min(100, m.stock / (m.minStock * 2) * 100)}%`, background: m.stock < m.minStock ? 'linear-gradient(135deg,#FF4757,#FF6B81)' : 'linear-gradient(135deg,#2ED573,#1abc9c)' }}/></div>
                </td>
                <td><input type="number" min="1" max={m.stock} value={qty[m.id] || ''} onChange={e => setQty(q => ({ ...q, [m.id]: e.target.value }))} placeholder="1" className="input-glass w-20 py-1.5 text-sm text-center"/></td>
                <td><button onClick={() => dispense(m.id)} className="btn-primary px-4 py-1.5 text-xs" disabled={m.stock === 0}>Dispense</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Billing() {
  const [services] = useState([
    { name: 'Consultation', rate: 800, qty: 87 }, { name: 'Lab Tests', rate: 500, qty: 45 },
    { name: 'Bed (General)', rate: 2500, qty: 312 }, { name: 'Bed (ICU)', rate: 8000, qty: 74 },
    { name: 'Surgery', rate: 25000, qty: 8 }, { name: 'Medicines', rate: 1200, qty: 145 },
  ]);
  const total = services.reduce((a, s) => a + s.rate * s.qty, 0);
  return (
    <div className="space-y-5">
      <div className="glass p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-xl" style={{ fontFamily: 'var(--font-heading)' }}>Invoice Generation</h3>
          <button className="btn-primary px-4 py-2 text-sm">Generate PDF</button>
        </div>
        <table className="data-table">
          <thead><tr><th>Service</th><th>Rate (₹)</th><th>Quantity</th><th>Amount (₹)</th></tr></thead>
          <tbody>
            {services.map(s => (
              <tr key={s.name}>
                <td className="font-medium text-sm">{s.name}</td>
                <td className="text-sm text-slate-500">₹{s.rate.toLocaleString()}</td>
                <td className="text-sm">{s.qty}</td>
                <td className="font-bold">₹{(s.rate * s.qty).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-end mt-4 pt-4 border-t border-white/20">
          <div className="text-right">
            <p className="text-sm text-slate-500">Total Amount (MTD)</p>
            <p className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)', background: 'var(--primary-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>₹{total.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Admissions() {
  const [list, setList] = useState(opdQueue);
  return (
    <div className="glass p-6 space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-xl" style={{ fontFamily: 'var(--font-heading)' }}>Admissions Queue</h3>
        <button className="btn-primary px-4 py-2 text-sm flex items-center gap-2"><Plus size={16}/>New Admission</button>
      </div>
      {list.map(q => (
        <div key={q.token} className="flex items-center justify-between p-4 bg-white/30 rounded-2xl border border-white/50">
          <div className="flex items-center gap-4">
            <div className="neu-circle w-12 h-12 font-bold text-blue-600">{q.token}</div>
            <div><p className="font-bold">{q.name}</p><p className="text-xs text-slate-400">{q.specialty} · {q.doctor}</p></div>
          </div>
          <div className="flex items-center gap-3">
            {q.wait > 0 && <span className="text-xs text-slate-400">Wait: {q.wait}m</span>}
            <span className={`badge ${q.status === 'in-cabin' ? 'badge-green' : 'badge-orange'}`}>{q.status === 'in-cabin' ? 'In Cabin' : 'Waiting'}</span>
            <button className="btn-primary px-3 py-1.5 text-xs">Admit</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function StaffRoster() {
  const staff = [
    { name: 'Dr. Julian Vance', role: 'Senior Surgeon', dept: 'Oncology', shift: '06:00-14:00', status: 'active' },
    { name: 'Sarah Jenkins', role: 'Head Nurse', dept: 'Emergency', shift: '06:00-14:00', status: 'active' },
    { name: 'Dr. Maya Patel', role: 'Resident', dept: 'ICU', shift: '06:00-14:00', status: 'break' },
    { name: 'Mark Thompson', role: 'Anesthetist', dept: 'OT Block', shift: '06:00-14:00', status: 'active' },
    { name: 'Dr. Alex Chen', role: 'Pediatrician', dept: 'Maternity', shift: '06:00-14:00', status: 'off-duty' },
    { name: 'Linda Ross', role: 'Technician', dept: 'Radiology', shift: '06:00-14:00', status: 'active' },
  ];
  const statusDot = { active: 'bg-green-500', break: 'bg-amber-500', 'off-duty': 'bg-slate-300' };
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {['Morning', 'Evening', 'Night'].map((s, i) => <button key={s} className={`tab-btn ${i === 0 ? 'active' : ''}`}>{s}</button>)}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {staff.map(s => (
          <div key={s.name} className="glass p-5 flex flex-col items-center text-center">
            <div className="relative mb-4">
              <div className="neu-circle w-14 h-14 text-xl font-bold text-blue-600" style={{ width: 56, height: 56 }}>{s.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
              <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${statusDot[s.status]}`}/>
            </div>
            <p className="font-bold">{s.name}</p>
            <div className="flex gap-2 mt-1 flex-wrap justify-center">
              <span className="badge badge-blue">{s.role}</span>
              <span className="badge badge-green">{s.dept}</span>
            </div>
            <p className="text-xs text-slate-400 mt-2">⏰ {s.shift}</p>
            <div className="flex gap-3 mt-3">
              <button className="neu-circle w-10 h-10"><Edit size={14} className="text-blue-600"/></button>
            </div>
          </div>
        ))}
      </div>
      <button className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 text-white shadow-2xl shadow-blue-400/40 flex items-center justify-center hover:scale-110 transition-transform z-40">
        <Plus size={22}/>
      </button>
    </div>
  );
}

function DischargeQueue() {
  const discharges = [
    { name: 'Jonathan Stark', bed: 'A101', doctor: 'Dr. Sarah Miller', countdown: '14h 22m', ward: 'General A' },
    { name: 'Pooja Iyer', bed: 'B205', doctor: 'Dr. Vikram Singh', countdown: '2h 10m', ward: 'General B' },
    { name: 'Rahul Mehra', bed: 'C304', doctor: 'Dr. Elena Vance', countdown: '38m', ward: 'ICU' },
  ];
  return (
    <div className="glass p-6 space-y-4">
      <h3 className="font-bold text-xl" style={{ fontFamily: 'var(--font-heading)' }}>Discharge Queue</h3>
      {discharges.map(d => (
        <div key={d.name} className="flex items-center justify-between p-4 bg-white/30 rounded-2xl border border-white/50">
          <div className="flex items-center gap-4">
            <div className="neu-circle w-12 h-12 font-bold text-blue-600" style={{ width: 48, height: 48 }}>{d.bed}</div>
            <div><p className="font-bold">{d.name}</p><p className="text-xs text-slate-400">{d.ward} · {d.doctor}</p></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right"><p className="text-xs text-slate-400">Time left</p><p className="font-bold text-red-500">{d.countdown}</p></div>
            <button className="btn-primary px-4 py-1.5 text-xs">Discharge</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HospitalOps() {
  const [active, setActive] = useState('Bed Board');
  const [sideOpen, setSideOpen] = useState(false);
  const icons = { 'Bed Board': '🛏️', 'OT Schedule': '🗓️', Admissions: '🏥', 'Discharge Queue': '🚪', 'Staff Roster': '👨‍⚕️', Pharmacy: '💊', Billing: '🧾' };
  const content = { 'Bed Board': <BedBoard/>, 'OT Schedule': <OTSchedule/>, Admissions: <Admissions/>, 'Discharge Queue': <DischargeQueue/>, 'Staff Roster': <StaffRoster/>, Pharmacy: <Pharmacy/>, Billing: <Billing/> };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <aside className={`${sideOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static w-56 h-full z-50 flex flex-col py-6 px-3 transition-transform duration-300`}
        style={{ background: 'rgba(255,255,255,0.55)', backdropFilter: 'blur(24px)', borderRight: '1px solid rgba(255,255,255,0.75)' }}>
        <div className="px-2 mb-6">
          <h2 className="font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>Operations Hub</h2>
          <p className="text-xs text-slate-500">Apollo Hospital Delhi</p>
        </div>
        <nav className="flex-1 space-y-1">
          {SECTIONS.map(s => (
            <button key={s} onClick={() => { setActive(s); setSideOpen(false); }}
              className={`sidebar-item w-full text-left ${active === s ? 'active' : ''}`}>
              <span>{icons[s]}</span><span className="text-sm">{s}</span>
            </button>
          ))}
        </nav>
        <button className="mt-4 w-full py-3 rounded-full bg-gradient-to-r from-red-600 to-red-400 text-white font-bold text-xs shadow-lg">🚨 Emergency Alert</button>
      </aside>
      {sideOpen && <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={() => setSideOpen(false)}/>}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Hospital Operations" onMenuClick={() => setSideOpen(o => !o)}/>
        <main className="flex-1 overflow-y-auto p-5 lg:p-8">
          <h2 className="text-2xl font-bold mb-5" style={{ fontFamily: 'var(--font-heading)' }}>{active}</h2>
          {content[active]}
        </main>
      </div>
      <ChatbotWidget role="ops" systemPrompt="You are SUSHRUTIRA Operations assistant. Help with bed management, OT scheduling, staff coordination, pharmacy dispensing, and patient admissions."/>
    </div>
  );
}
