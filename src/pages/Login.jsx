import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { Eye, EyeOff, Activity } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const roleRoutes = { super_admin: '/admin', hospital_admin: '/hospital-admin', hospital_ops: '/hospital-ops', patient: '/patient' };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(email, password);
    if (result.success) {
      addToast(`Welcome back, ${result.user.name}!`, 'success');
      navigate(roleRoutes[result.user.role] || '/patient');
    } else {
      addToast('Invalid credentials. Try demo accounts below.', 'error');
    }
    setLoading(false);
  };

  const demoLogins = [
    { label: 'Hospital Admin', email: 'hospital_admin@apollo.com', password: 'apollo123', color: 'from-blue-500 to-blue-400' },
    { label: 'Ops Staff', email: 'staff@apollo.com', password: 'staff123', color: 'from-violet-500 to-violet-400' },
    { label: 'Patient', email: 'patient@test.com', password: 'patient123', color: 'from-green-500 to-green-400' },
    { label: 'Doctor', email: 'doctor@apollo.com', password: 'doctor123', color: 'from-amber-500 to-amber-400' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-slate-50">
      <div className="w-full max-w-md animate-fadeInUp">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-400/40">
            <Activity size={32} className="text-white" />
          </div>
          <h1 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400">SUSHRUTIRA</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">AI Hospital Management System</p>
        </div>

        <div className="glass p-8">
          <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-heading)' }}>Sign In</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-600 mb-1 block">Email</label>
              <input className="input-glass" type="email" placeholder="your@email.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600 mb-1 block">Password</label>
              <div className="relative">
                <input className="input-glass pr-12" type={showPass ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} required />
                <button type="button" onClick={() => setShowPass(s => !s)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
              {loading ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : 'Sign In'}
            </button>
          </form>

          <div className="divider" />
          <button type="button" onClick={() => setShowDemo(d => !d)} className="w-full text-xs text-slate-500 mb-3 font-medium flex items-center justify-between hover:text-slate-700">
            <span>Quick demo access</span>
            <span className="bg-slate-100 rounded-full px-2 py-0.5">{showDemo ? 'Hide ▲' : 'Show ▼'}</span>
          </button>
          
          {showDemo && (
            <div className="grid grid-cols-2 gap-2 mb-4 animate-fadeInUp">
              {demoLogins.map(d => (
                <button key={d.label} type="button" onClick={() => { setEmail(d.email); setPassword(d.password); }}
                  className={`text-xs font-semibold px-3 py-2 rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors border border-slate-200`}>
                  {d.label}
                </button>
              ))}
            </div>
          )}

          <Link to="/public" className="btn-ghost w-full py-3 flex items-center justify-center gap-2 mt-4 text-sm font-bold border-2 border-slate-200">
            Continue as Guest →
          </Link>

          <p className="text-center text-sm text-slate-500 mt-5">
            New patient? <Link to="/register" className="text-blue-600 font-semibold hover:underline">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
