import { useEffect, useState, useRef } from 'react';

export default function CountUp({ end, duration = 1500, prefix = '', suffix = '' }) {
  const [value, setValue] = useState(0);
  const startTime = useRef(null);
  const raf = useRef(null);

  useEffect(() => {
    const numEnd = parseFloat(String(end).replace(/[^0-9.]/g, ''));
    const animate = (ts) => {
      if (!startTime.current) startTime.current = ts;
      const progress = Math.min((ts - startTime.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * numEnd));
      if (progress < 1) raf.current = requestAnimationFrame(animate);
      else setValue(numEnd);
    };
    raf.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf.current);
  }, [end, duration]);

  const formatted = typeof end === 'string' && end.includes('.')
    ? value.toFixed(1)
    : value.toLocaleString('en-IN');

  return <span>{prefix}{formatted}{suffix}</span>;
}
