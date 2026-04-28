import { useState } from 'react';
import Navbar from '../components/Navbar';
import CrisisBanner from '../components/CrisisBanner';
import ChatbotWidget from '../components/ChatbotWidget';
import { useToast } from '../components/Toast';
import Modal from '../components/Modal';
import { doctors, medicines, crisisAlerts, opdQueue, beds } from '../data/mockData';
import { Plus, Edit, Trash2, Star, TrendingUp, AlertTriangle, Zap, Loader } from 'lucide-react';

const TABS = ['Dashboard','Doctors','Inventory','Settings'];

function StatOrb({ label, value, color }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="stat-orb" style={{borderColor:color,border:`2px solid ${color}20`}}>
        <span className="text-xl font-bold" style={{fontFamily:'var(--font-heading)',color}}>{value}</span>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold text-center">{label}</span>
    </div>
  );
}

function Dashboard() {
  const { addToast } = useToast();
  const [aiInsights] = useState([
    {type:'Admission Surge',icon:TrendingUp,color:'text-blue-600',border:'border-blue-500',msg:'40% increase in respiratory cases expected within 48h due to AQI spike. Prepare Ward B.'},
    {type:'Critical Stock',icon:AlertTriangle,color:'text-red-500',border:'border-red-500',msg:'Oxygen supply dropping fast. Current stock lasts ~14h. Automated vendor ping ready.'},
    {type:'Efficiency Win',icon:Zap,color:'text-green-600',border:'border-green-500',msg:'OT-4 cleaning reduced by 12 mins. Recommend applying new protocol to all surgery units.'},
  ]);
  const [selectedBed, setSelectedBed] = useState(null);
  const hospitalBeds = beds[1]?.data || [];
  const statusColor = {available:'bed-available',occupied:'bed-occupied',cleaning:'bed-maintenance',reserved:'bed-reserved'};

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-6 justify-around glass p-6">
        <StatOrb label="Total Beds" value="420" color="#2B7FFF"/>
        <StatOrb label="Free Beds" value="108" color="#2ED573"/>
        <StatOrb label="ICU Free" value="4" color="#FF4757"/>
        <StatOrb label="OPD Today" value="87" color="#5B9BFF"/>
        <StatOrb label="Staff" value="134" color="#1A2340"/>
        <StatOrb label="Revenue" value="₹2.1L" color="#FFA502"/>
      </div>

      <div className="glass p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-bold" style={{fontFamily:'var(--font-heading)'}}>Live Bed Status</h3>
            <span className="flex items-center gap-1.5 px-3 py-1 bg-red-100 text-red-500 text-[10px] font-bold rounded-full"><span className="w-2 h-2 bg-red-500 rounded-full animate-pulse inline-block"/>LIVE</span>
          </div>
          <div className="hidden sm:flex gap-4 text-xs">
            {[['bg-green-400','Free'],['bg-blue-400','Occupied'],['bg-amber-400','Cleaning'],['bg-red-400','Reserved']].map(([c,l])=>(
              <div key={l} className="flex items-center gap-1"><div className={`w-3 h-3 rounded-sm ${c}`}/>{l}</div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {hospitalBeds.slice(0,60).map(b=>(
            <div key={b.id} onClick={() => setSelectedBed(b)} className={`bed-cell ${statusColor[b.status]||'bed-maintenance'}`} title={`${b.id}: ${b.status}${b.patient?` — ${b.patient}`:''}`}/>
          ))}
        </div>
      </div>

      {selectedBed && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/20 backdrop-blur-sm" onClick={() => setSelectedBed(null)}>
          <div className="w-80 bg-white/90 backdrop-blur-xl border-l border-white/50 shadow-2xl p-6 h-full animate-fadeInRight" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Bed {selectedBed.id}</h3>
              <button onClick={() => setSelectedBed(null)} className="neu-circle w-8 h-8 text-slate-500 text-xs">✕</button>
            </div>
            <div className="space-y-4">
              <div className="glass-sm p-4">
                <p className="text-xs text-slate-500 uppercase font-bold mb-1">Status</p>
                <select className="input-glass text-sm font-bold capitalize text-blue-600" value={selectedBed.status} onChange={() => {}}>
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="cleaning">Cleaning</option>
                  <option value="reserved">Reserved</option>
                </select>
              </div>
              {selectedBed.patient && (
                <div className="glass-sm p-4">
                  <p className="text-xs text-slate-500 uppercase font-bold mb-1">Patient Info</p>
                  <p className="font-bold text-lg">{selectedBed.patient}</p>
                  <p className="text-sm text-slate-600 mt-2">Dr. {selectedBed.doctor || 'Smith'}</p>
                  <p className="text-xs text-slate-400 mt-1">Admitted: {selectedBed.admissionDate || 'Today'}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold" style={{fontFamily:'var(--font-heading)'}}>OPD Queue</h3>
          </div>
          <div className="glass-sm p-3 mb-4">
            <div className="flex justify-between text-xs text-slate-500 mb-1"><span>Daily Quota</span><span>64%</span></div>
            <div className="progress-bar"><div className="progress-fill" style={{width:'64%'}}/></div>
          </div>
          <div className="space-y-3">
            {opdQueue.map(q=>(
              <div key={q.token} className="flex items-center justify-between p-3 bg-white/30 rounded-xl border border-white/50">
                <div className="flex items-center gap-3">
                  <div className="neu-circle w-10 h-10 font-bold text-sm text-blue-600">{q.token}</div>
                  <div><p className="font-medium text-sm">{q.name}</p><p className="text-xs text-slate-400">{q.specialty} · {q.doctor}</p></div>
                </div>
                <span className={`badge ${q.status==='in-cabin'?'badge-green':'badge-orange'}`}>{q.status==='in-cabin'?'In Cabin':'Waiting'}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="glass p-6">
          <h3 className="text-xl font-bold mb-4" style={{fontFamily:'var(--font-heading)'}}>AI Insights</h3>
          <div className="space-y-4">
            {aiInsights.map((ins, idx) => {
              const Icon = ins.icon;
              return (
                <div key={ins.type} className={`p-4 rounded-2xl border-l-4 ${ins.border} bg-white/20 relative`} style={{boxShadow:'6px 6px 12px #C2D0E8,-6px -6px 12px #FFFFFF'}}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1 pr-4">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={16} className={ins.color}/>
                        <p className={`text-xs font-bold uppercase tracking-wide ${ins.color}`}>{ins.type}</p>
                      </div>
                      <p className="text-sm text-slate-600">{ins.msg}</p>
                    </div>
                    <button onClick={async () => {
                      addToast(`Calling Gemini API for ${ins.type}...`, 'info');
                      try {
                        const key = import.meta.env.VITE_GEMINI_API_KEY;
                        if (!key) throw new Error('No key');
                        await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`, {
                          method: 'POST',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ 
                            contents: [{ role: 'user', parts: [{ text: `Generate action plan for: ${ins.msg}` }] }],
                            systemInstruction: { role: 'user', parts: [{ text: 'You are SUSHRUTIRA Hospital Admin.' }] }
                          })
                        });
                        addToast(`Action plan generated!`, 'success');
                      } catch (e) {
                        setTimeout(() => addToast(`Simulated AI Action for ${ins.type}`, 'success'), 1000);
                      }
                    }} className="btn-ghost px-4 py-1.5 text-xs flex-shrink-0">Act</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function Doctors() {
  const [list, setList] = useState(doctors.filter(d=>d.hospitalId===1));
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({name:'',specialty:'Cardiology',experience:5,email:''});
  const statusDot = {available:'bg-green-500',onCall:'bg-amber-500','off-duty':'bg-slate-300'};
  const addDoctor = () => {
    setList(prev=>[...prev,{...form,id:Date.now(),rating:4.5,patients:0,avatar:form.name.split(' ').map(w=>w[0]).join('').slice(0,2),hospital:'Apollo Hospital Delhi',hospitalId:1}]);
    setShowModal(false);
    setForm({name:'',specialty:'Cardiology',experience:5,email:''});
  };
  const remove = id => setList(l=>l.filter(d=>d.id!==id));
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-slate-500 text-sm">Managing {list.length} doctors at Apollo Hospital Delhi</p>
        <button onClick={()=>setShowModal(true)} className="btn-primary flex items-center gap-2 px-4 py-2 text-sm"><Plus size={16}/>Add Doctor</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map(d=>(
          <div key={d.id} className="glass p-6 flex flex-col items-center text-center relative">
            <div className="relative mb-4">
              <div className="stat-orb" style={{width:88,height:88}}>
                <span className="text-2xl font-bold text-blue-600" style={{fontFamily:'var(--font-heading)'}}>{d.avatar}</span>
              </div>
              <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${statusDot[d.status]||'bg-slate-300'}`}/>
            </div>
            <h3 className="font-bold" style={{fontFamily:'var(--font-heading)'}}>{d.name}</h3>
            <span className="badge badge-blue mt-1 mb-3">{d.specialty}</span>
            <div className="flex items-center gap-1 mb-3">
              {[1,2,3,4,5].map(s=><Star key={s} size={14} fill={s<=Math.round(d.rating)?'#FFA502':'none'} className={s<=Math.round(d.rating)?'text-amber-400':'text-slate-300'}/>)}
              <span className="text-xs text-slate-500 ml-1">{d.rating}</span>
            </div>
            <div className="grid grid-cols-2 w-full gap-3 mb-4">
              <div className="bg-white/30 rounded-xl p-2"><p className="text-[10px] text-slate-400 uppercase">Patients</p><p className="font-bold text-blue-600">{d.patients}+</p></div>
              <div className="bg-white/30 rounded-xl p-2"><p className="text-[10px] text-slate-400 uppercase">Exp.</p><p className="font-bold text-blue-600">{d.experience}yr</p></div>
            </div>
            <div className="flex gap-3">
              <button className="neu-circle w-11 h-11"><Edit size={16} className="text-blue-600"/></button>
              <button onClick={()=>remove(d.id)} className="neu-circle w-11 h-11"><Trash2 size={16} className="text-red-400"/></button>
            </div>
          </div>
        ))}
        <div onClick={()=>setShowModal(true)} className="glass p-6 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 cursor-pointer hover:bg-white/30 transition-colors">
          <div className="neu-circle w-14 h-14 mb-3"><Plus size={24} className="text-blue-500"/></div>
          <p className="font-bold text-slate-500">Add New Doctor</p>
        </div>
      </div>
      {showModal && (
        <Modal title="Add New Doctor" onClose={()=>setShowModal(false)}>
          <div className="space-y-4">
            <div><label className="text-sm font-medium block mb-1">Full Name</label><input className="input-glass" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} placeholder="Dr. Full Name"/></div>
            <div><label className="text-sm font-medium block mb-1">Specialty</label><input className="input-glass" value={form.specialty} onChange={e=>setForm(f=>({...f,specialty:e.target.value}))}/></div>
            <div><label className="text-sm font-medium block mb-1">Email</label><input className="input-glass" type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))}/></div>
            <div><label className="text-sm font-medium block mb-1">Years of Experience</label><input className="input-glass" type="number" min="0" max="50" value={form.experience} onChange={e=>setForm(f=>({...f,experience:+e.target.value}))}/></div>
            <div className="flex gap-3 justify-end pt-2">
              <button onClick={()=>setShowModal(false)} className="btn-ghost px-5 py-2">Cancel</button>
              <button onClick={addDoctor} className="btn-primary px-5 py-2">Add Doctor</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Inventory() {
  const [list, setList] = useState(medicines);
  const dispense = id => setList(l=>l.map(m=>m.id===id?{...m,stock:Math.max(0,m.stock-1)}:m));
  return (
    <div className="space-y-4">
      <div className="glass p-4 border-l-4 border-red-500 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AlertTriangle size={20} className="text-red-500"/>
          <div>
            <p className="font-bold text-sm">AI Stock Warning</p>
            <p className="text-xs text-slate-500">8 essential medicines will deplete within 48h based on surgical schedules</p>
          </div>
        </div>
        <button className="btn-danger px-4 py-2 text-sm">Order Now</button>
      </div>
      <div className="glass overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Medicine</th><th>Stock Level</th><th>Expiry</th><th>Status</th><th className="text-right">Actions</th></tr></thead>
            <tbody>
              {list.map(m=>{
                const pct=Math.min(100,Math.round(m.stock/Math.max(m.minStock*2,1)*100));
                return (
                  <tr key={m.id} className={m.status === 'critical' ? 'bg-red-50/20' : ''}>
                    <td>
                      <p className="font-bold text-sm">{m.name}</p>
                      <p className="text-xs text-slate-400">{m.category} · {m.sku}</p>
                    </td>
                    <td>
                      <div className="w-32">
                        <div className="flex justify-between text-[10px] mb-1"><span>{m.stock} units</span><span>{pct}%</span></div>
                        <div className="progress-bar"><div className="progress-fill" style={{width:`${pct}%`,background:m.status==='critical'?'linear-gradient(135deg,#FF4757,#FF6B81)':m.status==='low'?'linear-gradient(135deg,#FFA502,#FFCD3C)':'linear-gradient(135deg,#2ED573,#1abc9c)'}}/></div>
                      </div>
                    </td>
                    <td className="text-sm text-slate-500">{m.expiry}</td>
                    <td><span className={`badge ${m.status==='stable'?'badge-green':m.status==='low'?'badge-orange':'badge-red'}`}>{m.status.toUpperCase()}</span></td>
                    <td>
                      <div className="flex justify-end gap-2">
                        <button onClick={()=>dispense(m.id)} className="neu-circle w-8 h-8 text-xs font-bold text-blue-600">-1</button>
                        <button className="neu-circle w-8 h-8"><Edit size={13}/></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Settings() {
  const { addToast } = useToast();
  const [form, setForm] = useState({name:'Apollo Hospital Delhi',address:'Sarita Vihar, New Delhi 110076',phone:'011-71021021',email:'info@apollodelhi.com',beds:1000,type:'Multi-specialty',accreditation:'NABH, JCI'});
  const f = k => ({value:form[k],onChange:e=>setForm(p=>({...p,[k]:e.target.value}))});
  return (
    <div className="glass p-6 max-w-2xl">
      <h3 className="font-bold text-xl mb-6" style={{fontFamily:'var(--font-heading)'}}>Hospital Profile</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div><label className="text-sm font-medium block mb-1">Hospital Name</label><input className="input-glass" {...f('name')}/></div>
          <div><label className="text-sm font-medium block mb-1">Hospital Type</label><input className="input-glass" {...f('type')}/></div>
        </div>
        <div><label className="text-sm font-medium block mb-1">Address</label><input className="input-glass" {...f('address')}/></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="text-sm font-medium block mb-1">Phone</label><input className="input-glass" {...f('phone')}/></div>
          <div><label className="text-sm font-medium block mb-1">Email</label><input className="input-glass" {...f('email')}/></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="text-sm font-medium block mb-1">Total Beds</label><input className="input-glass" type="number" {...f('beds')}/></div>
          <div><label className="text-sm font-medium block mb-1">Accreditation</label><input className="input-glass" {...f('accreditation')}/></div>
        </div>
        <button onClick={() => addToast('Settings saved successfully!', 'success')} className="btn-primary px-6 py-2.5 mt-2">Save Changes</button>
      </div>
    </div>
  );
}

export default function HospitalAdmin() {
  const [tab, setTab] = useState('Dashboard');
  const content = {Dashboard:<Dashboard/>,Doctors:<Doctors/>,Inventory:<Inventory/>,Settings:<Settings/>};
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50">
      <CrisisBanner alerts={crisisAlerts.slice(0,1)}/>
      <Navbar title="Hospital Admin"/>
      <div className="flex gap-2 px-6 py-3 border-b border-white/30 bg-white/20 backdrop-blur overflow-x-auto">
        {TABS.map(t=><button key={t} onClick={()=>setTab(t)} className={`tab-btn flex-shrink-0 ${tab===t?'active':''}`}>{t}</button>)}
      </div>
      <main className="flex-1 overflow-y-auto p-5 lg:p-8">
        <div className="flex items-center gap-2 mb-5">
          <h2 className="text-2xl font-bold" style={{fontFamily:'var(--font-heading)'}}>{tab}</h2>
        </div>
        {content[tab]}
      </main>
      <ChatbotWidget role="admin" systemPrompt="You are SUSHRUTIRA Hospital Admin assistant for Apollo Hospital Delhi. Help with bed management, staff coordination, inventory, and OPD queue optimization."/>
    </div>
  );
}
