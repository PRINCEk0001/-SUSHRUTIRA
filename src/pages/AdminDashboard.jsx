import { useState } from 'react';
import Navbar from '../components/Navbar';
import CrisisBanner from '../components/CrisisBanner';
import ChatbotWidget from '../components/ChatbotWidget';
import Modal from '../components/Modal';
import CountUp from '../components/CountUp';
import HospitalMap from '../components/HospitalMap';
import { useToast } from '../components/Toast';
import { hospitals, crisisAlerts, medicines, patients, doctors } from '../data/mockData';
import { Building2, Users, AlertTriangle, DollarSign, CheckCircle, XCircle, Eye, Edit, Ban, Plus, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SECTIONS = ['Overview','Hospitals','Users','Medicine Registry','Crisis Control','Analytics','Billing','Audit Logs'];

function StatCard({ icon: Icon, label, value, prefix='', suffix='', change, color }) {
  return (
    <div className="glass p-5 flex flex-col gap-3">
      <div className="flex justify-between items-start">
        <div className="neu-circle w-11 h-11" style={{ width:44,height:44 }}><Icon size={20} className={color} /></div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${change>0?'bg-green-100 text-green-600':'bg-red-100 text-red-600'}`}>{change>0?'+':''}{change}%</span>
      </div>
      <div>
        <p className="text-slate-500 text-xs">{label}</p>
        <p className="text-3xl font-bold" style={{fontFamily:'var(--font-heading)',background:'linear-gradient(135deg,#2B7FFF,#5B9BFF)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>
          <CountUp end={value} prefix={prefix} suffix={suffix} />
        </p>
      </div>
    </div>
  );
}

function Overview() {
  const { addToast } = useToast();
  const [approvals, setApprovals] = useState([
    {id:1,name:'Fortis Memorial',loc:'Gurugram • Tier 1'},
    {id:2,name:"St. Mary's General",loc:'Pune • Tier 2'},
    {id:3,name:'Narayana Health',loc:'Kolkata • Tier 1'},
    {id:4,name:'Global Speciality',loc:'Chennai • Tier 1'},
  ]);
  const approve = id => { setApprovals(a=>a.filter(x=>x.id!==id)); addToast('Hospital approved successfully', 'success'); };
  const reject = id => { setApprovals(a=>a.filter(x=>x.id!==id)); addToast('Hospital application rejected', 'error'); };
  const [alerts, setAlerts] = useState(crisisAlerts);
  const resolveAlert = id => { setAlerts(a=>a.filter(x=>x.id!==id)); addToast('Crisis alert resolved', 'success'); };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Building2} label="Total Hospitals" value="248" change={12} color="text-blue-600"/>
        <StatCard icon={Users} label="Patients Today" value="14.4" suffix="k" change={5} color="text-blue-600"/>
        <StatCard icon={AlertTriangle} label="Crisis Alerts" value={alerts.length} change={-2} color="text-red-500"/>
        <StatCard icon={DollarSign} label="Revenue MTD" value="8.4" prefix="₹" suffix="L" change={18} color="text-blue-600"/>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 glass p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-lg" style={{fontFamily:'var(--font-heading)'}}>Live Hospital Network</h3>
            <span className="flex items-center gap-1.5 px-3 py-1 bg-green-100 text-green-600 text-xs font-bold rounded-full"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse inline-block"/>LIVE</span>
          </div>
          <HospitalMap hospitals={hospitals} />
        </div>
        <div className="lg:col-span-5 glass p-6">
          <h3 className="font-bold text-lg mb-4" style={{fontFamily:'var(--font-heading)'}}>🚨 Crisis Alerts</h3>
          <div className="space-y-3">
            {crisisAlerts.map(a=>(
              <div key={a.id} className="p-3 bg-white/40 rounded-2xl flex items-center justify-between border border-white/60">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm font-bold">{a.hospital}</p>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${a.priority==='critical'?'bg-red-100 text-red-600':'bg-yellow-100 text-yellow-600'}`}>{a.type.replace('_',' ')}</span>
                  </div>
                  <p className="text-xs text-slate-400">{a.time}</p>
                </div>
                <button onClick={() => resolveAlert(a.id)} className="px-3 py-1.5 bg-white rounded-full text-xs font-bold text-blue-600 shadow-sm hover:scale-105 transition-transform">Resolve</button>
              </div>
            ))}
            {alerts.length===0 && <p className="text-center text-slate-400 text-sm py-4">No active crisis alerts ✓</p>}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass p-6">
          <h3 className="font-bold text-lg mb-4" style={{fontFamily:'var(--font-heading)'}}>Patient Volume — 30 Days</h3>
          <div className="h-48 relative">
            <svg viewBox="0 0 400 100" className="w-full h-full" preserveAspectRatio="none">
              <defs><linearGradient id="cg" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stopColor="#2B7FFF" stopOpacity="0.3"/><stop offset="100%" stopColor="#2B7FFF" stopOpacity="0"/></linearGradient></defs>
              <path d="M0,80 Q50,40 100,60 T200,30 T300,50 T400,20 L400,100 L0,100 Z" fill="url(#cg)"/>
              <path d="M0,80 Q50,40 100,60 T200,30 T300,50 T400,20" fill="none" stroke="#2B7FFF" strokeWidth="3"/>
            </svg>
          </div>
        </div>
        <div className="glass p-6">
          <h3 className="font-bold text-lg mb-4" style={{fontFamily:'var(--font-heading)'}}>Pending Approvals</h3>
          <div className="space-y-2">
            {approvals.map(a=>(
              <div key={a.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/30 transition-colors">
                <div><p className="font-bold text-sm">{a.name}</p><p className="text-xs text-slate-400">{a.loc}</p></div>
                <div className="flex gap-2">
                  <button onClick={()=>approve(a.id)} className="neu-circle w-9 h-9"><CheckCircle size={16} className="text-green-500"/></button>
                  <button onClick={()=>reject(a.id)} className="neu-circle w-9 h-9"><XCircle size={16} className="text-red-400"/></button>
                </div>
              </div>
            ))}
            {approvals.length===0 && <p className="text-center text-slate-400 text-sm py-6">All approvals handled ✓</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

function HospitalsSection() {
  const { addToast } = useToast();
  const [list, setList] = useState(hospitals);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({ name: '', location: '', beds: 100, occupied: 0, icu: { total: 20, occupied: 0 }, status: 'active', phone: '', type: 'General' });

  const filtered = list.filter(h=>h.name.toLowerCase().includes(search.toLowerCase()));
  const suspend = id => { setList(l=>l.map(h=>h.id===id?{...h,status:h.status==='suspended'?'active':'suspended'}:h)); addToast('Hospital status updated', 'success'); };
  const remove = id => { setList(l=>l.filter(h=>h.id!==id)); addToast('Hospital deleted', 'success'); };
  
  const handleSave = () => {
    if (editItem) {
      setList(l => l.map(h => h.id === editItem.id ? { ...h, ...form } : h));
      addToast('Hospital updated', 'success');
    } else {
      setList(l => [{ ...form, id: Date.now() }, ...l]);
      addToast('Hospital added', 'success');
    }
    setShowModal(false);
  };

  const openEdit = (h) => { setEditItem(h); setForm(h); setShowModal(true); };
  const openAdd = () => { setEditItem(null); setForm({ name: '', location: '', beds: 100, occupied: 0, icu: { total: 20, occupied: 0 }, status: 'active', phone: '', type: 'General' }); setShowModal(true); };

  return (
    <div className="glass overflow-hidden">
      <div className="p-6 border-b border-white/20 flex flex-wrap gap-3 justify-between items-center">
        <h3 className="font-bold text-xl" style={{fontFamily:'var(--font-heading)'}}>All Hospitals</h3>
        <div className="flex gap-3">
          <input className="input-glass w-48 py-2 text-sm" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)}/>
          <button onClick={openAdd} className="btn-primary flex items-center gap-2 px-4 py-2 text-sm"><Plus size={16}/>Add Hospital</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead><tr><th>Hospital</th><th>Location</th><th>Capacity</th><th>Status</th><th className="text-right">Actions</th></tr></thead>
          <tbody>
            {filtered.map(h=>{
              const pct=Math.round(h.occupied/h.beds*100);
              return (
                <tr key={h.id}>
                  <td><div className="flex items-center gap-3"><div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center"><Building2 size={14} className="text-blue-600"/></div><span className="font-bold text-sm">{h.name}</span></div></td>
                  <td className="text-sm text-slate-500">{h.location}</td>
                  <td>
                    <div className="w-24">
                      <div className="progress-bar"><div className="progress-fill" style={{width:`${pct}%`,background:pct>90?'linear-gradient(135deg,#FF4757,#FF6B81)':pct>70?'linear-gradient(135deg,#FFA502,#FFCD3C)':'linear-gradient(135deg,#2ED573,#1abc9c)'}}/></div>
                      <p className="text-[10px] mt-1 text-slate-500">{h.occupied}/{h.beds}</p>
                    </div>
                  </td>
                  <td><span className={`badge ${h.status==='active'?'badge-green':h.status==='critical'?'badge-red':'badge-orange'}`}>{h.status.toUpperCase()}</span></td>
                  <td>
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openEdit(h)} className="neu-circle w-8 h-8"><Edit size={14}/></button>
                      <button onClick={() => suspend(h.id)} className="neu-circle w-8 h-8"><Ban size={14} className="text-amber-500"/></button>
                      <button onClick={() => remove(h.id)} className="neu-circle w-8 h-8"><XCircle size={14} className="text-red-500"/></button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {showModal && (
        <Modal title={editItem ? 'Edit Hospital' : 'Add Hospital'} onClose={() => setShowModal(false)}>
          <div className="space-y-4">
            <div><label className="text-sm font-medium block mb-1">Name</label><input className="input-glass" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))}/></div>
            <div><label className="text-sm font-medium block mb-1">Location</label><input className="input-glass" value={form.location} onChange={e=>setForm(f=>({...f,location:e.target.value}))}/></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="text-sm font-medium block mb-1">Total Beds</label><input type="number" className="input-glass" value={form.beds} onChange={e=>setForm(f=>({...f,beds:parseInt(e.target.value)}))}/></div>
              <div><label className="text-sm font-medium block mb-1">Type</label><input className="input-glass" value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}/></div>
            </div>
            <div className="flex gap-3 justify-end pt-2">
              <button onClick={() => setShowModal(false)} className="btn-ghost px-5 py-2">Cancel</button>
              <button onClick={handleSave} className="btn-primary px-5 py-2">Save</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function MedicineRegistry() {
  return (
    <div className="glass overflow-hidden">
      <div className="p-6 border-b border-white/20"><h3 className="font-bold text-xl" style={{fontFamily:'var(--font-heading)'}}>Medicine Registry</h3></div>
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead><tr><th>Medicine</th><th>Category</th><th>SKU</th><th>Stock (Apollo)</th><th>Status</th></tr></thead>
          <tbody>
            {medicines.map(m=>(
              <tr key={m.id}>
                <td className="font-bold text-sm">{m.name}</td>
                <td className="text-sm text-slate-500">{m.category}</td>
                <td className="text-xs text-slate-400 font-mono">{m.sku}</td>
                <td>
                  <div className="w-32"><div className="progress-bar"><div className="progress-fill" style={{width:`${Math.min(100,m.stock/m.minStock*10)}%`,background:m.status==='critical'?'linear-gradient(135deg,#FF4757,#FF6B81)':m.status==='low'?'linear-gradient(135deg,#FFA502,#FFCD3C)':'linear-gradient(135deg,#2ED573,#1abc9c)'}}/></div>
                  <p className="text-[10px] mt-1 text-slate-500">{m.stock} units</p></div>
                </td>
                <td><span className={`badge ${m.status==='stable'?'badge-green':m.status==='low'?'badge-orange':'badge-red'}`}>{m.status.toUpperCase()}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CrisisControl() {
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const hours = ['6AM','9AM','12PM','3PM','6PM','9PM'];
  const intensity = () => Math.random();
  return (
    <div className="space-y-5">
      <div className="glass p-6">
        <h3 className="font-bold text-xl mb-4" style={{fontFamily:'var(--font-heading)'}}>Crisis Heatmap</h3>
        <div className="grid gap-1" style={{gridTemplateColumns:`auto repeat(${days.length},1fr)`}}>
          <div/>
          {days.map(d=><div key={d} className="text-center text-xs font-bold text-slate-500">{d}</div>)}
          {hours.map(h=>(
            <>
              <div key={h} className="text-xs text-slate-400 pr-2 flex items-center">{h}</div>
              {days.map(d=>{
                const v=intensity();
                const bg=v>0.7?'#FF4757':v>0.4?'#FFA502':'#2ED573';
                return <div key={d} className="heatmap-cell h-8 rounded" style={{background:bg,opacity:0.3+v*0.7}} title={`${h} ${d}: ${Math.round(v*100)}% load`}/>;
              })}
            </>
          ))}
        </div>
      </div>
      <div className="glass p-6">
        <h3 className="font-bold text-xl mb-4" style={{fontFamily:'var(--font-heading)'}}>Broadcast Alert</h3>
        <div className="space-y-3">
          <textarea className="input-glass" rows={3} placeholder="Type emergency broadcast message for all hospitals..." />
          <div className="flex gap-3">
            <button className="btn-danger px-5 py-2 text-sm">🚨 Broadcast to All Hospitals</button>
            <button className="btn-ghost px-5 py-2 text-sm">Select Specific Hospitals</button>
          </div>
        </div>
      </div>
      <div className="glass p-6">
        <h3 className="font-bold text-xl mb-4" style={{fontFamily:'var(--font-heading)'}}>Active Alerts</h3>
        <div className="space-y-3">
          {crisisAlerts.map(a=>(
            <div key={a.id} className="p-4 bg-white/40 rounded-2xl flex items-center justify-between border border-white/60">
              <div>
                <div className="flex items-center gap-2"><p className="font-bold">{a.hospital}, {a.city}</p>
                  <span className={`badge ${a.priority==='critical'?'badge-red':'badge-orange'}`}>{a.type.replace('_',' ')}</span>
                </div>
                <p className="text-sm text-slate-500 mt-1">{a.message}</p>
                <p className="text-xs text-slate-400">{a.time}</p>
              </div>
              <button className="btn-primary px-4 py-2 text-xs">Resolve</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
function Analytics() {
  const data = [
    { name: 'Jan', admissions: 4000 }, { name: 'Feb', admissions: 6500 }, { name: 'Mar', admissions: 5000 },
    { name: 'Apr', admissions: 9000 }, { name: 'May', admissions: 7500 }, { name: 'Jun', admissions: 8500 },
    { name: 'Jul', admissions: 6000 }, { name: 'Aug', admissions: 4500 }, { name: 'Sep', admissions: 7000 },
    { name: 'Oct', admissions: 8000 }, { name: 'Nov', admissions: 5500 }, { name: 'Dec', admissions: 9500 },
  ];
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[{l:'Total Admissions',v:'1,24,392',c:'↑ 12%'},{l:'Avg Bed Occupancy',v:'74%',c:'↑ 4%'},{l:'Avg Stay (Days)',v:'4.2',c:'↓ 0.3'},{l:'Patient Satisfaction',v:'4.6/5',c:'↑ 0.2'}].map(s=>(
          <div key={s.l} className="glass p-5">
            <p className="text-xs text-slate-500 mb-2">{s.l}</p>
            <p className="text-2xl font-bold" style={{fontFamily:'var(--font-heading)'}}>{s.v}</p>
            <p className="text-xs text-green-600 font-bold mt-1">{s.c}</p>
          </div>
        ))}
      </div>
      <div className="glass p-6">
        <h3 className="font-bold text-lg mb-4" style={{fontFamily:'var(--font-heading)'}}>Monthly Admissions</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff30" />
              <XAxis dataKey="name" stroke="#8A9BB5" tick={{fontSize: 12}} />
              <YAxis stroke="#8A9BB5" tick={{fontSize: 12}} />
              <Tooltip contentStyle={{background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)', borderRadius: '12px', border: 'none'}} />
              <Line type="monotone" dataKey="admissions" stroke="#2B7FFF" strokeWidth={3} dot={{r: 4, fill: '#2B7FFF', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 8}} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="glass p-6">
          <h3 className="font-bold text-lg mb-4" style={{fontFamily:'var(--font-heading)'}}>Top Specialties</h3>
          {[['Cardiology',85],['General Medicine',72],['Orthopedics',63],['Neurology',55],['Pediatrics',48]].map(([s,v])=>(
            <div key={s} className="mb-3">
              <div className="flex justify-between text-sm mb-1"><span className="font-medium">{s}</span><span className="text-slate-500">{v}%</span></div>
              <div className="progress-bar"><div className="progress-fill" style={{width:`${v}%`}}/></div>
            </div>
          ))}
        </div>
        <div className="glass p-6">
          <h3 className="font-bold text-lg mb-4" style={{fontFamily:'var(--font-heading)'}}>Revenue by Hospital</h3>
          {hospitals.slice(0,5).map((h,i)=>{
            const rev=[8.4,6.2,5.8,3.1,2.4][i];
            const pct=[85,62,58,31,24][i];
            return (
              <div key={h.id} className="mb-3">
                <div className="flex justify-between text-sm mb-1"><span className="font-medium truncate mr-2">{h.name.split(' ').slice(0,2).join(' ')}</span><span className="text-slate-500">₹{rev}L</span></div>
                <div className="progress-bar"><div className="progress-fill" style={{width:`${pct}%`}}/></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Billing() {
  const invoices = [
    {id:'INV-2024-001',hospital:'Apollo Hospital Delhi',amount:'₹2,45,000',status:'paid',date:'2024-10-01'},
    {id:'INV-2024-002',hospital:'Max Healthcare',amount:'₹1,88,500',status:'pending',date:'2024-10-05'},
    {id:'INV-2024-003',hospital:'Fortis Memorial',amount:'₹1,52,000',status:'paid',date:'2024-10-10'},
    {id:'INV-2024-004',hospital:'LifeCare Hospital',amount:'₹98,000',status:'overdue',date:'2024-09-25'},
  ];
  return (
    <div className="glass overflow-hidden">
      <div className="p-6 border-b border-white/20 flex items-center justify-between">
        <h3 className="font-bold text-xl" style={{fontFamily:'var(--font-heading)'}}>Billing & Invoices</h3>
        <button className="btn-primary px-4 py-2 text-sm flex items-center gap-2"><Plus size={16}/>Generate Invoice</button>
      </div>
      <table className="data-table">
        <thead><tr><th>Invoice ID</th><th>Hospital</th><th>Amount</th><th>Date</th><th>Status</th></tr></thead>
        <tbody>
          {invoices.map(inv=>(
            <tr key={inv.id}>
              <td className="font-mono text-sm">{inv.id}</td>
              <td className="font-medium text-sm">{inv.hospital}</td>
              <td className="font-bold">{inv.amount}</td>
              <td className="text-sm text-slate-500">{inv.date}</td>
              <td><span className={`badge ${inv.status==='paid'?'badge-green':inv.status==='pending'?'badge-orange':'badge-red'}`}>{inv.status.toUpperCase()}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AuditLogs() {
  const logs = [
    {action:'Hospital suspended',user:'dev@sushrutira.com',time:'2024-10-28 14:32',ip:'192.168.1.1'},
    {action:'Crisis broadcast sent',user:'dev@sushrutira.com',time:'2024-10-28 14:15',ip:'192.168.1.1'},
    {action:'New hospital approved',user:'dev@sushrutira.com',time:'2024-10-28 13:50',ip:'192.168.1.1'},
    {action:'Medicine registry updated',user:'dev@sushrutira.com',time:'2024-10-28 12:30',ip:'192.168.1.1'},
    {action:'User account created',user:'dev@sushrutira.com',time:'2024-10-28 11:45',ip:'192.168.1.1'},
  ];
  return (
    <div className="glass overflow-hidden">
      <div className="p-6 border-b border-white/20"><h3 className="font-bold text-xl" style={{fontFamily:'var(--font-heading)'}}>Audit Logs</h3></div>
      <table className="data-table">
        <thead><tr><th>Action</th><th>User</th><th>Timestamp</th><th>IP Address</th></tr></thead>
        <tbody>
          {logs.map((l,i)=>(
            <tr key={i}>
              <td className="font-medium text-sm">{l.action}</td>
              <td className="text-sm text-slate-500">{l.user}</td>
              <td className="text-sm text-slate-500">{l.time}</td>
              <td className="font-mono text-xs text-slate-400">{l.ip}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminDashboard() {
  const [active, setActive] = useState('Overview');
  const [sideOpen, setSideOpen] = useState(false);
  const sideIcons = {Overview:'🏠',Hospitals:'🏥',Users:'👥','Medicine Registry':'💊','Crisis Control':'🚨',Analytics:'📊',Billing:'💳','Audit Logs':'📋'};
  const content = {Overview:<Overview/>,Hospitals:<HospitalsSection/>,'Medicine Registry':<MedicineRegistry/>,'Crisis Control':<CrisisControl/>,Analytics:<Analytics/>,Billing:<Billing/>,'Audit Logs':<AuditLogs/>,Users:(
    <div className="glass p-6"><h3 className="font-bold text-xl mb-4" style={{fontFamily:'var(--font-heading)'}}>Users</h3>
      <table className="data-table">
        <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Hospital</th><th>Status</th></tr></thead>
        <tbody>{[...doctors.slice(0,8)].map(d=><tr key={d.id}><td className="font-medium text-sm">{d.name}</td><td className="text-sm text-slate-500">{d.email}</td><td><span className="badge badge-blue">DOCTOR</span></td><td className="text-sm text-slate-500">{d.hospital}</td><td><span className="badge badge-green">ACTIVE</span></td></tr>)}</tbody>
      </table>
    </div>
  )};
  const sectionContent = content[active] || <div className="glass p-10 text-center text-slate-400">Section: {active}</div>;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className={`${sideOpen?'translate-x-0':'-translate-x-full'} lg:translate-x-0 fixed lg:static w-60 h-full z-50 flex flex-col py-6 px-3 transition-transform duration-300`}
        style={{background:'rgba(255,255,255,0.55)',backdropFilter:'blur(24px)',borderRight:'1px solid rgba(255,255,255,0.75)'}}>
        <div className="flex items-center gap-3 px-3 mb-6">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white font-bold text-lg">M</div>
          <div>
            <p className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400" style={{fontFamily:'var(--font-heading)'}}>SUSHRUTIRA</p>
            <p className="text-[9px] uppercase tracking-widest text-slate-500 font-bold">Super Admin</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1">
          {SECTIONS.map(s=>(
            <button key={s} onClick={()=>{setActive(s);setSideOpen(false);}}
              className={`sidebar-item w-full text-left ${active===s?'active':''}`}>
              <span>{sideIcons[s]}</span><span className="text-sm">{s}</span>
            </button>
          ))}
        </nav>
      </aside>
      {sideOpen && <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={()=>setSideOpen(false)}/>}
      <div className="flex-1 flex flex-col overflow-hidden">
        <CrisisBanner alerts={crisisAlerts}/>
        <Navbar title="Admin Dashboard" onMenuClick={()=>setSideOpen(o=>!o)}/>
        <main className="flex-1 overflow-y-auto p-5 lg:p-8">
          <div className="flex items-center gap-2 mb-6">
            <h2 className="text-2xl font-bold" style={{fontFamily:'var(--font-heading)'}}>{active}</h2>
          </div>
          {sectionContent}
        </main>
      </div>
      <ChatbotWidget role="admin" systemPrompt="You are SUSHRUTIRA Super Admin assistant. Help with hospital network management, crisis alerts, analytics, and administrative decisions."/>
    </div>
  );
}
