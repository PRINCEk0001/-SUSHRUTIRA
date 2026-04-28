import { X } from 'lucide-react';
import { useEffect } from 'react';

export default function Modal({ title, children, onClose, size = 'md' }) {
  const sizes = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' };
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);
  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`glass w-full ${sizes[size]} mx-4 p-6 animate-fadeInUp`}>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-bold" style={{ fontFamily: 'var(--font-heading)' }}>{title}</h3>
          <button onClick={onClose} className="neu-circle w-9 h-9">
            <X size={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
