import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useToast } from '../components/Toast';
import { Activity } from 'lucide-react';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', dob: '', gender: 'Male', password: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { addToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { addToast('Passwords do not match', 'error'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    addToast('Registration successful! Please log in.', 'success');
    navigate('/login');
    setLoading(false);
  };

  const field = (key) => ({ value: form[key], onChange: e => setForm(f => ({ ...f, [key]: e.target.value })) });

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 bg-slate-50">
      <div className="w-full max-w-md animate-fadeInUp">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-400/40">
            <Activity size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Create Patient Account</h1>
          <p className="text-slate-500 text-sm mt-1">Join SUSHRUTIRA — your health, managed smartly</p>
        </div>
        <div className="glass p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-600 mb-1 block">Full Name</label>
              <input className="input-glass" placeholder="Aditi Sharma" required {...field('name')} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-slate-600 mb-1 block">Email</label>
                <input className="input-glass" type="email" placeholder="you@email.com" required {...field('email')} />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 mb-1 block">Phone</label>
                <input className="input-glass" type="tel" placeholder="9876543210" required {...field('phone')} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-slate-600 mb-1 block">Date of Birth</label>
                <input className="input-glass" type="date" required {...field('dob')} />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-600 mb-1 block">Gender</label>
                <select className="input-glass" {...field('gender')}>
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600 mb-1 block">Password</label>
              <input className="input-glass" type="password" placeholder="Min 8 characters" required {...field('password')} />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600 mb-1 block">Confirm Password</label>
              <input className="input-glass" type="password" placeholder="Repeat password" required {...field('confirm')} />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3 flex items-center justify-center gap-2 mt-2">
              {loading ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : 'Create Account'}
            </button>
          </form>
          <p className="text-center text-sm text-slate-500 mt-5">
            Already have an account? <Link to="/login" className="text-blue-600 font-semibold hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
