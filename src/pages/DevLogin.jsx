import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { ShieldAlert, Eye, EyeOff } from 'lucide-react';

export default function DevLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(email, password);
    if (result.success && result.user.role === 'super_admin') {
      addToast('Super Admin access granted', 'success');
      navigate('/admin');
    } else {
      addToast('Access denied. Super admin credentials required.', 'error');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'linear-gradient(135deg, #0a0a1a, #0d1b2a, #0a1628)' }}>
      <div className="w-full max-w-sm animate-fadeInUp">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-600 to-red-400 flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-red-500/40">
            <ShieldAlert size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>Dev Console</h1>
          <p className="text-slate-500 text-sm mt-1">Restricted — Super Admin Only</p>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24 }} className="p-8">
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-400 mb-1 block">Email</label>
              <input className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-600 outline-none focus:ring-2 focus:ring-red-500"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
                type="email" placeholder="dev@sushrutira.com" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="relative">
              <label className="text-sm font-medium text-slate-400 mb-1 block">Secret Key</label>
              <input className="w-full px-4 py-3 rounded-xl text-white placeholder-slate-600 outline-none focus:ring-2 focus:ring-red-500 pr-12"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
                type={showPass ? 'text' : 'password'} placeholder="DEV_SECRET_****" value={password} onChange={e => setPassword(e.target.value)} required />
              <button type="button" onClick={() => setShowPass(s => !s)} className="absolute right-4 top-9 text-slate-500">
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-full font-bold text-white bg-gradient-to-r from-red-600 to-red-400 hover:scale-105 transition-transform shadow-lg shadow-red-500/30 flex items-center justify-center gap-2">
              {loading ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : 'Access Dev Console'}
            </button>
          </form>
          <p className="text-center text-xs text-slate-600 mt-5">
            <Link to="/login" className="hover:text-slate-400 transition-colors">← Back to main login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
