import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
import { formatCurrency } from '@/services/format';

interface TotalSummaryProps {
  total: number;
  count: number;
}

function AnimatedNumber({ value }: { value: number }) {
  const spring = useSpring(0, { stiffness: 50, damping: 20 });
  const display = useTransform(spring, (v) => formatCurrency(Math.round(v)));
  const [displayValue, setDisplayValue] = useState(formatCurrency(0));
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useEffect(() => {
    const unsubscribe = display.on('change', (v) => {
      setDisplayValue(v);
    });
    return unsubscribe;
  }, [display]);

  return <span ref={ref}>{displayValue}</span>;
}

export function TotalSummary({ total, count }: TotalSummaryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-gradient-to-l from-primary-600 to-primary-700 rounded-2xl p-6 text-white shadow-card mb-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-primary-100 text-sm font-light">סה״כ הוצאות</p>
          <div className="text-3xl font-bold mt-1">
            <AnimatedNumber value={total} />
          </div>
        </div>
        <div className="text-left">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
            <p className="text-2xl font-bold">{count}</p>
            <p className="text-xs text-primary-100">רשומות</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
