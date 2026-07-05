import { motion } from 'framer-motion';

interface BadgeProps {
  label: string;
  color?: 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'gray' | 'purple';
  size?: 'sm' | 'md';
  pulse?: boolean;
  dot?: boolean;
}

const colorMap: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  red:    { bg: 'bg-red-500/12',     text: 'text-red-400',     border: 'border-red-500/25',    dot: 'bg-red-500' },
  orange: { bg: 'bg-orange-500/12',  text: 'text-orange-400',  border: 'border-orange-500/25', dot: 'bg-orange-400' },
  yellow: { bg: 'bg-yellow-500/12',  text: 'text-yellow-400',  border: 'border-yellow-500/25', dot: 'bg-yellow-400' },
  green:  { bg: 'bg-emerald-500/12', text: 'text-emerald-400', border: 'border-emerald-500/25',dot: 'bg-emerald-400' },
  blue:   { bg: 'bg-blue-500/12',    text: 'text-blue-400',    border: 'border-blue-500/25',   dot: 'bg-blue-400' },
  purple: { bg: 'bg-purple-500/12',  text: 'text-purple-400',  border: 'border-purple-500/25', dot: 'bg-purple-400' },
  gray:   { bg: 'bg-white/6',        text: 'text-slate-400',   border: 'border-white/12',      dot: 'bg-slate-400' },
};

export default function Badge({ label, color = 'gray', size = 'sm', pulse = false, dot = true }: BadgeProps) {
  const c = colorMap[color];
  return (
    <span className={`inline-flex items-center gap-1.5 font-semibold border rounded-full ${c.bg} ${c.text} ${c.border} ${size === 'sm' ? 'text-[10px] px-2.5 py-[3px]' : 'text-xs px-3 py-1'}`}>
      {(pulse || dot) && (
        <span className="relative flex shrink-0" style={{ width: 6, height: 6 }}>
          {pulse && (
            <motion.span
              className={`absolute inset-0 rounded-full ${c.dot}`}
              animate={{ scale: [1, 2.2], opacity: [0.7, 0] }}
              transition={{ repeat: Infinity, duration: 1.4, ease: 'easeOut' }}
            />
          )}
          <span className={`relative rounded-full ${c.dot}`} style={{ width: 6, height: 6 }} />
        </span>
      )}
      {label}
    </span>
  );
}
