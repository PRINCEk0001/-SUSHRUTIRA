import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEMO_USERS } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('sushrutira_user');
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const found = DEMO_USERS.find(u => u.email === email && u.password === password);
    if (found) {
      const u = { ...found };
      delete u.password;
      setUser(u);
      localStorage.setItem('sushrutira_user', JSON.stringify(u));
      return { success: true, user: u };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sushrutira_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (!user) navigate('/login');
      else if (allowedRoles && !allowedRoles.includes(user.role)) {
        const map = { super_admin: '/admin', hospital_admin: '/hospital-admin', hospital_ops: '/hospital-ops', patient: '/patient' };
        navigate(map[user.role] || '/login');
      }
    }
  }, [user, loading, allowedRoles, navigate]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-12 h-12 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin" />
    </div>
  );
  if (!user) return null;
  if (allowedRoles && !allowedRoles.includes(user.role)) return null;
  return children;
}
