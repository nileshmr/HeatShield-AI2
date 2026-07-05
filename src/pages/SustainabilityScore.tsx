import { motion } from 'framer-motion';
import {
  Zap, Wind, Leaf, Droplets, Thermometer, Users,
  Award, ArrowUp,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import SectionCard from '../components/ui/SectionCard';
import Badge from '../components/ui/Badge';
import { sustainabilityMetrics } from '../data/mockData';

const iconMap: Record<string, React.ComponentType<any>> = {
  Zap, Wind, Leaf, Droplets, Thermometer, Users,
};

function ScoreRing({ score, size = 120 }: { score: number; size?: number }) {
  const circumference = 2 * Math.PI * 45;
  const progress = (score / 100) * circumference;

  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Track */}
      <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
      {/* Progress */}
      <motion.circle
        cx="50" cy="50" r="45"
        fill="none"
        stroke="url(#scoreGrad)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: circumference - progress }}
        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
        transform="rotate(-90 50 50)"
      />
      <defs>
        <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <text x="50" y="45" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold" fontFamily="Space Grotesk">{score}</text>
      <text x="50" y="60" textAnchor="middle" fill="#64748b" fontSize="8">/ 100</text>
    </svg>
  );
}

export default function SustainabilityScore() {
  const { overall, categories, monthly } = sustainabilityMetrics;

  const grade =
    overall >= 90 ? 'A+' :
    overall >= 80 ? 'A' :
    overall >= 70 ? 'B+' :
    overall >= 60 ? 'B' :
    overall >= 50 ? 'C' : 'D';

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Hero score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl border border-emerald-500/15 p-8 text-center glow-green"
        >
          <div className="flex justify-center mb-4">
            <ScoreRing score={overall} size={140} />
          </div>
          <div className="font-display font-bold text-white text-xl mb-1">Sustainability Score</div>
          <div className="flex items-center justify-center gap-2 mt-3">
            <span className="text-4xl font-display font-bold gradient-text">{grade}</span>
            <div className="text-left">
              <div className="text-xs text-emerald-400 flex items-center gap-1">
                <ArrowUp size={12} /> +5 from last month
              </div>
              <div className="text-xs text-dark-400">City-level average</div>
            </div>
          </div>
          <div className="mt-4 flex justify-center">
            <Badge label="ABOVE AVERAGE" color="green" />
          </div>
        </motion.div>

        {/* Category scores */}
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon] ?? Zap;
            const pct = (cat.score / cat.target) * 100;

            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
                whileHover={{ y: -2 }}
                className="glass rounded-2xl p-4 border border-white/5 hover:border-white/10 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${cat.color}20` }}>
                    <Icon size={15} style={{ color: cat.color }} />
                  </div>
                  <span className="text-xs font-bold" style={{ color: cat.color }}>{cat.score}</span>
                </div>
                <div className="text-xs font-medium text-white mb-2 leading-tight">{cat.name}</div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ delay: 0.5 + i * 0.07, duration: 0.8 }}
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${cat.color}, ${cat.color}80)` }}
                  />
                </div>
                <div className="flex justify-between mt-1.5 text-[10px] text-dark-500">
                  <span>{cat.score}</span>
                  <span>Target: {cat.target}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly trend */}
        <SectionCard
          title="Score Progression"
          subtitle="Monthly sustainability score — 2024"
          delay={0.3}
          headerRight={<Badge label="+7 YTD" color="green" />}
        >
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthly}>
              <defs>
                <linearGradient id="scoreLineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[50, 80]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                content={({ active, payload, label }: any) =>
                  active && payload?.length ? (
                    <div className="glass-strong rounded-xl border border-white/10 p-2.5 text-xs">
                      <p className="text-dark-400 mb-1">{label}</p>
                      <p className="text-emerald-400 font-bold">Score: {payload[0].value}</p>
                    </div>
                  ) : null
                }
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="url(#scoreLineGrad)"
                strokeWidth={2.5}
                dot={{ fill: '#10b981', r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#10b981' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </SectionCard>

        {/* Recommendations */}
        <SectionCard title="Improvement Recommendations" subtitle="AI-generated action items" delay={0.35}>
          <div className="space-y-3">
            {[
              { icon: Thermometer, label: 'Expand Green Roof Coverage', impact: '+8 pts', effort: 'High', color: '#10b981' },
              { icon: Droplets, label: 'Reduce Water Waste by 20%', impact: '+5 pts', effort: 'Medium', color: '#3b82f6' },
              { icon: Zap, label: 'Switch to Renewable Energy', impact: '+12 pts', effort: 'High', color: '#f59e0b' },
              { icon: Leaf, label: 'Plant 1,000 Urban Trees', impact: '+6 pts', effort: 'Low', color: '#34d399' },
              { icon: Wind, label: 'Implement Carbon Offset Program', impact: '+9 pts', effort: 'Medium', color: '#60a5fa' },
            ].map(({ icon: Icon, label, impact, effort, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06 }}
                className="flex items-center gap-3 p-3 glass rounded-xl hover:bg-white/5 transition-all cursor-default"
              >
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${color}20` }}>
                  <Icon size={13} style={{ color }} />
                </div>
                <span className="text-sm text-white flex-1">{label}</span>
                <span className="text-xs text-emerald-400 font-semibold">{impact}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                  effort === 'Low' ? 'bg-emerald-500/15 text-emerald-400' :
                  effort === 'Medium' ? 'bg-yellow-500/15 text-yellow-400' :
                  'bg-red-500/15 text-red-400'
                }`}>{effort}</span>
              </motion.div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Awards */}
      <SectionCard title="Climate Achievements" subtitle="Milestones reached" delay={0.45}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Green Pioneer', desc: 'First city to adopt green roofs city-wide', earned: true },
            { label: 'Carbon Reducer', desc: 'Reduced emissions by 15% YoY', earned: true },
            { label: 'Heat Resilient', desc: 'Zero heat-related fatalities this year', earned: true },
            { label: 'Climate Leader', desc: 'Top 10% globally in sustainability', earned: false },
          ].map(({ label, desc, earned }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.07 }}
              className={`glass rounded-xl p-4 text-center border transition-all ${earned ? 'border-yellow-500/20' : 'border-white/5 opacity-50'}`}
            >
              <Award size={24} className={`mx-auto mb-2 ${earned ? 'text-yellow-400' : 'text-dark-600'}`} />
              <div className={`text-xs font-semibold mb-1 ${earned ? 'text-white' : 'text-dark-500'}`}>{label}</div>
              <div className="text-[10px] text-dark-500 leading-tight">{desc}</div>
              {!earned && <div className="text-[10px] text-dark-600 mt-1">Not yet earned</div>}
            </motion.div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
