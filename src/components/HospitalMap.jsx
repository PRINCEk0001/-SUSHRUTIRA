import { useEffect, useRef } from 'react';

// Dynamically load Leaflet to avoid SSR issues
let L = null;

export default function HospitalMap({ hospitals = [], height = 320 }) {
  const mapRef = useRef(null);
  const instanceRef = useRef(null);

  useEffect(() => {
    let mounted = true;

    const initMap = async () => {
      if (!L) {
        const leaflet = await import('leaflet');
        await import('leaflet/dist/leaflet.css');
        L = leaflet.default;
        // Fix default icon
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
          iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
        });
      }

      if (!mounted || !mapRef.current || instanceRef.current) return;

      instanceRef.current = L.map(mapRef.current, { zoomControl: true, scrollWheelZoom: false }).setView([20.5937, 78.9629], 5);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '© OpenStreetMap contributors © CARTO',
        subdomains: 'abcd',
        maxZoom: 19
      }).addTo(instanceRef.current);

      hospitals.forEach(h => {
        if (!h.lat || !h.lng) return;
        const color = h.status === 'critical' ? '#FF4757' : h.status === 'suspended' ? '#8A9BB5' : '#2ED573';
        const circle = L.circleMarker([h.lat, h.lng], {
          radius: 10, fillColor: color, color: '#fff', weight: 2, opacity: 1, fillOpacity: 0.85,
        }).addTo(instanceRef.current);
        circle.bindPopup(`<b>${h.name}</b><br>${h.location}<br>Beds free: ${h.beds - h.occupied}`);
      });
    };

    initMap();
    return () => {
      mounted = false;
      if (instanceRef.current) { instanceRef.current.remove(); instanceRef.current = null; }
    };
  }, [hospitals]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden" style={{ height }}>
      <div ref={mapRef} style={{ height: '100%', width: '100%', borderRadius: 16 }} />
      <div className="absolute bottom-3 left-3 flex gap-2 z-[400]">
        {[['#2ED573', 'Available'], ['#FFA502', 'Filling'], ['#FF4757', 'Critical']].map(([c, l]) => (
          <div key={l} className="flex items-center gap-1 px-2 py-1 bg-white/80 rounded-full text-xs font-bold backdrop-blur">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />{l}
          </div>
        ))}
      </div>
    </div>
  );
}
