import { useState, useEffect, useRef } from 'react';
import { Bell, Moon, Sun, LogOut, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { notifications as mockNotifs } from '../data/mockData';
import { useToast } from './Toast';

export default function Navbar({ title, onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [dark, setDark] = useState(() => localStorage.getItem('sushrutira_dark') === 'true');
  const [showNotifs, setShowNotifs] = useState(false);
  const [notifs, setNotifs] = useState(mockNotifs);
  const notifRef = useRef(null);
  const unread = notifs.filter(n => !n.read).length;

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('sushrutira_dark', dark);
  }, [dark]);

  useEffect(() => {
    const handler = (e) => { if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifs(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => {
    logout();
    addToast('Logged out successfully', 'success');
    navigate('/login');
  };

  const markRead = (id) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  const iconColor = { alert: 'text-red-500', warning: 'text-amber-500', info: 'text-blue-500', success: 'text-green-500' };

  return (
    <header className="sticky top-0 z-40 h-20 flex items-center justify-between px-6 bg-white/40 backdrop-blur-[24px] border-b border-white/75">
      <div className="flex items-center gap-4">
        {onMenuClick && (
          <button onClick={onMenuClick} className="neu-circle w-10 h-10 lg:hidden">
            <Menu size={18} />
          </button>
        )}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white font-bold text-xl shadow-lg">M</div>
          <div>
            <h1 className="font-['Clash_Display',sans-serif] text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-blue-400 leading-none">SUSHRUTIRA</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">{title}</p>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => setDark(d => !d)} className="neu-circle w-10 h-10">
          {dark ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-600" />}
        </button>
        <div className="relative" ref={notifRef}>
          <button onClick={() => setShowNotifs(s => !s)} className="neu-circle w-10 h-10 relative">
            <Bell size={18} className="text-slate-600" />
            {unread > 0 && <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] flex items-center justify-center font-bold">{unread}</span>}
          </button>
          {showNotifs && (
            <div className="glass absolute right-0 top-12 w-80 p-3 shadow-2xl z-50 animate-fadeInUp">
              <div className="flex items-center justify-between mb-3 px-2">
                <span className="font-bold text-sm">Notifications</span>
                <button onClick={() => setNotifs(n => n.map(x => ({ ...x, read: true })))} className="text-xs text-blue-500">Mark all read</button>
              </div>
              <div className="space-y-2 max-h-72 overflow-y-auto">
                {notifs.map(n => (
                  <div key={n.id} onClick={() => markRead(n.id)} className={`p-3 rounded-2xl cursor-pointer transition-all hover:bg-white/30 ${!n.read ? 'bg-blue-50/50' : ''}`}>
                    <p className={`text-xs font-semibold ${iconColor[n.type]}`}>{n.type.toUpperCase()}</p>
                    <p className="text-xs text-slate-700 mt-0.5">{n.message}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 pl-3 border-l border-white/30">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-300 flex items-center justify-center text-white font-bold text-sm shadow">
            {user?.avatar || user?.name?.[0]}
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-bold leading-none">{user?.name}</p>
            <p className="text-[10px] text-slate-500 capitalize">{user?.role?.replace('_', ' ')}</p>
          </div>
        </div>
        <button onClick={handleLogout} className="neu-circle w-10 h-10">
          <LogOut size={16} className="text-red-500" />
        </button>
      </div>
    </header>
  );
}
