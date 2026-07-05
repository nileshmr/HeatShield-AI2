import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  unit?: string;
  change?: number;
  trend?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  color?: 'green' | 'blue' | 'orange' | 'red' | 'purple';
  delay?: number;
  description?: string;
  sparkline?: number[];
}

const colorMap = {
  green:  { icon: 'text-emerald-400', bg: 'from-emerald-500/20 to-emerald-500/5', ring: 'ring-emerald-500/20', accent: '#10b981', glow: 'hover:shadow-[0_0_32px_rgba(16,185,129,0.2)]' },
  blue:   { icon: 'text-blue-400',    bg: 'from-blue-500/20 to-blue-500/5',       ring: 'ring-blue-500/20',    accent: '#3b82f6', glow: 'hover:shadow-[0_0_32px_rgba(59,130,246,0.2)]' },
  orange: { icon: 'text-orange-400',  bg: 'from-orange-500/20 to-orange-500/5',   ring: 'ring-orange-500/20',  accent: '#f97316', glow: 'hover:shadow-[0_0_32px_rgba(249,115,22,0.25)]' },
  red:    { icon: 'text-red-400',     bg: 'from-red-500/20 to-red-500/5',         ring: 'ring-red-500/20',     accent: '#ef4444', glow: 'hover:shadow-[0_0_32px_rgba(239,68,68,0.2)]' },
  purple: { icon: 'text-purple-400',  bg: 'from-purple-500/20 to-purple-500/5',   ring: 'ring-purple-500/20',  accent: '#a855f7', glow: 'hover:shadow-[0_0_32px_rgba(168,85,247,0.2)]' },
};

const defaultSparklines: Record<string, number[]> = {
  green:  [40, 45, 42, 55, 58, 62, 67],
  blue:   [410, 412, 415, 413, 418, 421, 421],
  orange: [38, 41, 44, 42, 46, 45, 47],
  red:    [180, 195, 210, 220, 228, 231, 238],
  purple: [60, 58, 62, 65, 63, 66, 67],
};

export default function StatCard({
  label, value, unit, change, trend = 'neutral',
  icon, color = 'green', delay = 0, description, sparkline,
}: StatCardProps) {
  const c = colorMap[color];
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendColor = trend === 'up' ? 'text-emerald-400 bg-emerald-500/10' : trend === 'down' ? 'text-red-400 bg-red-500/10' : 'text-slate-400 bg-white/5';
  const bars = sparkline ?? defaultSparklines[color];
  const maxBar = Math.max(...bars);
  const minBar = Math.min(...bars);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`stat-card group ${c.glow} hover:border-white/14 transition-all duration-300`}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-6 right-6 h-px" style={{ background: `linear-gradient(90deg, transparent, ${c.accent}40, transparent)` }} />

      <div className="flex items-start justify-between mb-4">
        {/* Icon */}
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${c.bg} flex items-center justify-center ${c.icon} ring-1 ${c.ring} group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>

        {/* Trend badge */}
        {change !== undefined && (
          <div className={`flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${trendColor}`}>
            <TrendIcon size={11} />
            <span>{Math.abs(change)}%</span>
          </div>
        )}
      </div>

      {/* Value */}
      <div className="mb-1.5">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + 0.15, duration: 0.4 }}
          className="flex items-end gap-1 leading-none"
        >
          <span className="text-[28px] font-display font-bold text-white tracking-tight">{value}</span>
          {unit && <span className="text-sm text-slate-400 mb-1 font-medium">{unit}</span>}
        </motion.div>
      </div>

      <div className="text-[13px] text-slate-300 font-medium mb-0.5">{label}</div>
      {description && <div className="text-[11px] text-slate-500">{description}</div>}

      {/* Sparkline */}
      <div className="mt-4 flex items-end gap-0.5 h-8">
        {bars.map((v, i) => {
          const pct = maxBar === minBar ? 50 : ((v - minBar) / (maxBar - minBar)) * 100;
          const isLast = i === bars.length - 1;
          return (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${Math.max(pct, 8)}%` }}
              transition={{ delay: delay + 0.3 + i * 0.04, duration: 0.5, ease: 'easeOut' }}
              className="flex-1 rounded-t-sm transition-opacity"
              style={{
                background: isLast ? c.accent : `${c.accent}50`,
                opacity: isLast ? 1 : 0.5 + (i / bars.length) * 0.5,
              }}
            />
          );
        })}
      </div>
    </motion.div>
  );
}
