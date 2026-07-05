import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';

const orbitItems = [
  { size: 7, color: '#10b981', r: 68, duration: 5, delay: 0 },
  { size: 5, color: '#3b82f6', r: 68, duration: 5, delay: 1.25 },
  { size: 6, color: '#f97316', r: 68, duration: 5, delay: 2.5 },
  { size: 4, color: '#a855f7', r: 68, duration: 5, delay: 3.75 },
];

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#020817] flex flex-col items-center justify-center z-50 overflow-hidden">
      {/* Background radial */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(16,185,129,0.08) 0%, transparent 60%)' }} />
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="scanline" />

      <motion.div
        initial={{ scale: 0.75, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        className="relative flex flex-col items-center gap-8"
      >
        {/* Orbital ring system */}
        <div className="relative flex items-center justify-center" style={{ width: 160, height: 160 }}>
          {/* Outer ring */}
          <motion.div
            className="absolute rounded-full border border-emerald-500/15"
            style={{ width: 152, height: 152 }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
          />
          {/* Middle ring */}
          <motion.div
            className="absolute rounded-full border border-blue-500/10"
            style={{ width: 116, height: 116, borderStyle: 'dashed' }}
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 10, ease: 'linear' }}
          />

          {/* Orbiting dots */}
          {orbitItems.map((o, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{ width: o.size, height: o.size, borderRadius: '50%', background: o.color, boxShadow: `0 0 10px ${o.color}` }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: o.duration, ease: 'linear', delay: -o.delay }}
              transformTemplate={({ rotate }) => `rotate(${rotate}) translateX(${o.r / 2}px)`}
            />
          ))}

          {/* Center logo */}
          <motion.div
            className="w-16 h-16 rounded-2xl flex items-center justify-center relative z-10"
            style={{ background: 'linear-gradient(135deg, #10b981, #0284c7)' }}
            animate={{ boxShadow: ['0 0 20px rgba(16,185,129,0.4)', '0 0 40px rgba(16,185,129,0.7)', '0 0 20px rgba(16,185,129,0.4)'] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
          >
            <Shield size={28} className="text-white" />
          </motion.div>
        </div>

        {/* Text */}
        <div className="text-center space-y-2">
          <motion.div
            className="font-display font-bold text-white text-2xl tracking-tight"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
          >
            HeatShield <span className="gradient-text">AI</span>
          </motion.div>
          <div className="text-sm text-slate-500">Initializing climate intelligence...</div>
        </div>

        {/* Progress bar */}
        <div className="w-48 h-0.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #10b981, #3b82f6)' }}
            initial={{ width: '0%' }}
            animate={{ width: ['0%', '100%'] }}
            transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
          />
        </div>
      </motion.div>
    </div>
  );
}
