import { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function CrisisBanner({ alerts = [] }) {
  const [dismissed, setDismissed] = useState([]);
  const visible = alerts.filter(a => !dismissed.includes(a.id));
  if (!visible.length) return null;
  const alert = visible[0];
  return (
    <div className="crisis-banner flex items-center justify-between px-6 py-3 gap-4">
      <div className="flex items-center gap-3">
        <AlertTriangle size={20} className="text-red-500 flex-shrink-0 animate-pulse" />
        <div>
          <span className="font-bold text-red-700 text-sm">{alert.hospital} — {alert.type.replace(/_/g, ' ')}</span>
          <span className="text-red-600 text-xs ml-2">{alert.message}</span>
        </div>
        {visible.length > 1 && (
          <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-bold">+{visible.length - 1} more</span>
        )}
      </div>
      <button onClick={() => setDismissed(d => [...d, alert.id])} className="neu-circle w-8 h-8 flex-shrink-0">
        <X size={14} />
      </button>
    </div>
  );
}
