import { useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import {
  Shield, ArrowRight, Brain, Map, Bell, Leaf,
  MessageSquare, Zap, Globe, TrendingUp, Activity,
  Cpu, BarChart3, Thermometer, ChevronRight, Sparkles,
} from 'lucide-react';

/* ── Animated counter ── */
function Counter({ to, duration = 2, suffix = '' }: { to: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = to / (duration * 60);
    const t = setInterval(() => {
      start += step;
      if (start >= to) { setCount(to); clearInterval(t); } else { setCount(Math.floor(start)); }
    }, 1000 / 60);
    return () => clearInterval(t);
  }, [inView, to, duration]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ── Floating particle ── */
function Particle({ x, y, size, color, delay }: { x: string; y: string; size: number; color: string; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{ left: x, top: y, width: size, height: size, background: color, filter: `blur(${size * 0.4}px)` }}
      animate={{ y: [0, -30, 0], opacity: [0.3, 0.7, 0.3], scale: [1, 1.2, 1] }}
      transition={{ repeat: Infinity, duration: 6 + delay, delay, ease: 'easeInOut' }}
    />
  );
}

const particles = [
  { x: '8%',  y: '20%', size: 120, color: 'rgba(16,185,129,0.12)',  delay: 0 },
  { x: '80%', y: '10%', size: 160, color: 'rgba(59,130,246,0.1)',   delay: 1.5 },
  { x: '60%', y: '60%', size: 100, color: 'rgba(249,115,22,0.08)',  delay: 0.8 },
  { x: '15%', y: '65%', size: 140, color: 'rgba(16,185,129,0.07)',  delay: 2.2 },
  { x: '45%', y: '5%',  size: 80,  color: 'rgba(168,85,247,0.07)', delay: 1 },
];

const features = [
  { icon: Map,          label: 'Global Heat Map',       desc: 'Real-time satellite temperature visualization across 180+ countries',   gradient: 'from-blue-500 to-cyan-400',   border: 'hover:border-blue-500/30',   path: '/heatmap' },
  { icon: Brain,        label: 'AI Prediction',         desc: 'LSTM neural network 14-day forecasts with 94% accuracy',                gradient: 'from-violet-500 to-blue-500', border: 'hover:border-violet-500/30', path: '/prediction' },
  { icon: Thermometer,  label: 'Cooling Simulator',     desc: 'Model urban heat mitigation strategies and their impact',               gradient: 'from-emerald-500 to-teal-400',border: 'hover:border-emerald-500/30',path: '/simulator' },
  { icon: Bell,         label: 'Heatwave Alerts',       desc: 'Live emergency notifications for at-risk cities and populations',        gradient: 'from-red-500 to-orange-400',  border: 'hover:border-red-500/30',    path: '/alerts' },
  { icon: Leaf,         label: 'Sustainability Score',  desc: 'Track climate impact metrics and get AI-powered improvement plans',     gradient: 'from-green-500 to-emerald-400',border: 'hover:border-green-500/30', path: '/sustainability' },
  { icon: MessageSquare,label: 'AI Climate Assistant',  desc: 'Conversational intelligence trained on 40 years of climate data',       gradient: 'from-cyan-500 to-blue-500',   border: 'hover:border-cyan-500/30',   path: '/assistant' },
];

const stats = [
  { value: 180,  suffix: '+', label: 'Countries Monitored',  icon: Globe,      color: 'text-emerald-400' },
  { value: 94,   suffix: '%', label: 'Prediction Accuracy',  icon: TrendingUp, color: 'text-blue-400' },
  { value: 12,   suffix: 'M+',label: 'Data Points Daily',    icon: Activity,   color: 'text-purple-400' },
  { value: 2,    suffix: 'ms',label: 'Response Latency',     icon: Zap,        color: 'text-orange-400' },
];

const heroBars = [35, 38, 42, 47, 52, 55, 58, 56, 51, 46, 40, 36];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: '#020817' }}>
      {/* ── Global ambient background ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map((p, i) => <Particle key={i} {...p} />)}
        <div className="absolute inset-0 bg-grid opacity-50" />
        {/* Scan line */}
        <div className="scanline" />
        {/* Center radial */}
        <div className="absolute top-0 left-0 right-0 h-[70vh]" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(16,185,129,0.09) 0%, rgba(59,130,246,0.06) 45%, transparent 70%)' }} />
      </div>

      {/* ── Navbar ── */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-20 flex items-center justify-between px-6 lg:px-14 py-5"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#10b981,#0284c7)', boxShadow: '0 0 20px rgba(16,185,129,0.4)' }}>
            <Shield size={17} className="text-white" />
          </div>
          <div>
            <span className="font-display font-bold text-white text-[18px] tracking-tight">HeatShield</span>
            <span className="gradient-text font-display font-bold text-[18px] tracking-tight"> AI</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-1">
          {['Features', 'Technology', 'About', 'Docs'].map((item) => (
            <button key={item} className="btn-ghost text-[13px]">{item}</button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden sm:block btn-ghost text-[13px]">Sign in</button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/dashboard')}
            className="btn-primary flex items-center gap-2 text-[13px] px-5 py-2.5"
          >
            <Sparkles size={13} />
            Launch App
            <ArrowRight size={13} />
          </motion.button>
        </div>
      </motion.nav>

      {/* ── Hero ── */}
      <section className="relative z-10 px-6 lg:px-14 pt-20 pb-28 max-w-6xl mx-auto">
        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/8 text-[12px] text-emerald-400 font-semibold">
            <motion.span
              className="w-1.5 h-1.5 bg-emerald-400 rounded-full"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
            Live Climate Intelligence · 238 Active Alerts Worldwide
          </div>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-center mb-8"
        >
          <h1 className="font-display font-bold text-white leading-[1.04] mb-6 tracking-tight"
            style={{ fontSize: 'clamp(2.6rem, 6vw, 5rem)' }}>
            Defend Against the
            <br />
            <span className="gradient-text-warm">Global Heat Crisis</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.2rem)' }}>
            HeatShield AI fuses satellite data, machine learning, and real-time monitoring
            to predict, track, and mitigate extreme heat events worldwide.
          </p>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/dashboard')}
            className="btn-primary flex items-center gap-2 text-[15px] px-8 py-4 w-full sm:w-auto justify-center"
          >
            <BarChart3 size={17} />
            Open Dashboard
            <ArrowRight size={15} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/assistant')}
            className="btn-secondary flex items-center gap-2 text-[15px] px-8 py-4 w-full sm:w-auto justify-center"
          >
            <Brain size={17} />
            Try AI Assistant
          </motion.button>
        </motion.div>

        {/* Hero dashboard preview */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.93 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="relative float"
        >
          {/* Glow behind card */}
          <div className="absolute inset-0 rounded-3xl blur-3xl" style={{ background: 'radial-gradient(ellipse at 50% 80%, rgba(16,185,129,0.15), rgba(59,130,246,0.08), transparent)' }} />

          <div className="relative rounded-3xl overflow-hidden border border-white/10" style={{ background: 'rgba(6,12,28,0.9)', backdropFilter: 'blur(24px)', boxShadow: '0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06) inset' }}>
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-5 py-3.5 border-b border-white/[0.06]" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <div className="flex-1 flex justify-center">
                <div className="flex items-center gap-2 px-4 py-1 rounded-md bg-white/[0.04] border border-white/[0.07]">
                  <Shield size={10} className="text-emerald-400" />
                  <span className="text-[11px] text-slate-500 font-mono">heatshield.ai/dashboard</span>
                </div>
              </div>
              <motion.div
                className="text-[10px] text-emerald-400 font-semibold"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >● LIVE</motion.div>
            </div>

            {/* Dashboard content preview */}
            <div className="p-5">
              {/* Mini stat cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {[
                  { label: 'Global Heat Index', value: '47°C', color: 'text-orange-400', bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.2)', bar: '78%' },
                  { label: 'Active Alerts',      value: '238',  color: 'text-red-400',    bg: 'rgba(239,68,68,0.1)',  border: 'rgba(239,68,68,0.2)',  bar: '62%' },
                  { label: 'CO₂ Level',          value: '421ppm',color:'text-blue-400',  bg: 'rgba(59,130,246,0.1)',border: 'rgba(59,130,246,0.2)', bar: '85%' },
                  { label: 'At-Risk Pop.',       value: '82M',  color: 'text-emerald-400',bg: 'rgba(16,185,129,0.1)',border: 'rgba(16,185,129,0.2)', bar: '55%' },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl p-3 relative overflow-hidden" style={{ background: item.bg, border: `1px solid ${item.border}` }}>
                    <div className={`text-xl font-display font-bold ${item.color}`}>{item.value}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5 mb-2">{item.label}</div>
                    <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: item.bar, background: item.color.replace('text-', '').replace('-400','') === 'orange' ? '#f97316' : item.color.includes('red') ? '#ef4444' : item.color.includes('blue') ? '#3b82f6' : '#10b981' }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Mini chart */}
              <div className="rounded-xl p-4 border border-white/[0.06]" style={{ background: 'rgba(255,255,255,0.02)' }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[12px] text-slate-400 font-medium">Temperature Trend · 2024</span>
                  <div className="flex items-center gap-3">
                    {[{ c: '#f97316', l: 'Temp' }, { c: '#ef4444', l: 'Feels' }, { c: '#3b82f6', l: 'Humid' }].map(x => (
                      <div key={x.l} className="flex items-center gap-1">
                        <div className="w-2 h-0.5 rounded" style={{ background: x.c }} />
                        <span className="text-[9px] text-slate-500">{x.l}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-end gap-1 h-16">
                  {heroBars.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${(h / 60) * 100}%` }}
                      transition={{ delay: 0.7 + i * 0.05, duration: 0.6, ease: 'easeOut' }}
                      className="flex-1 rounded-t-sm"
                      style={{ background: `linear-gradient(to top, rgba(249,115,22,${0.4 + (h / 70) * 0.6}), rgba(239,68,68,${0.2 + (h / 80)}))` }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-1">
                  {['J','F','M','A','M','J','J','A','S','O','N','D'].map(m => (
                    <span key={m} className="text-[8px] text-slate-600 flex-1 text-center">{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Floating widgets */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="absolute -left-5 top-20 rounded-xl px-3 py-2.5 border border-emerald-500/20 hidden lg:block"
            style={{ background: 'rgba(6,18,36,0.95)', backdropFilter: 'blur(20px)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
          >
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.15)' }}>
                <Cpu size={12} className="text-emerald-400" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-white">AI Model Active</div>
                <div className="text-[9px] text-emerald-400">94.2% accuracy</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
            className="absolute -right-5 top-16 rounded-xl px-3 py-2.5 border border-red-500/20 hidden lg:block"
            style={{ background: 'rgba(6,18,36,0.95)', backdropFilter: 'blur(20px)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
          >
            <div className="flex items-center gap-2">
              <motion.div
                className="w-2 h-2 bg-red-500 rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              />
              <div className="text-[11px] font-bold text-red-400">3 Critical Alerts</div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 1 }}
            className="absolute -right-3 bottom-20 rounded-xl px-3 py-2.5 border border-blue-500/20 hidden xl:block"
            style={{ background: 'rgba(6,18,36,0.95)', backdropFilter: 'blur(20px)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
          >
            <div className="flex items-center gap-2">
              <Globe size={13} className="text-blue-400" />
              <div className="text-[11px] font-bold text-blue-400">82M at risk</div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── Stats strip ── */}
      <section className="relative z-10 border-y border-white/[0.06] py-14" style={{ background: 'rgba(255,255,255,0.015)' }}>
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ value, suffix, label, icon: Icon, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center group"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <Icon size={18} className={color} />
              </div>
              <div className={`font-display font-bold text-4xl mb-1 ${color}`}>
                <Counter to={value} suffix={suffix} />
              </div>
              <div className="text-[13px] text-slate-500 font-medium">{label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section className="relative z-10 px-6 lg:px-14 py-24 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-[11px] text-slate-400 font-semibold mb-5 tracking-wider uppercase">
            <Zap size={11} className="text-emerald-400" /> Platform Modules
          </div>
          <h2 className="font-display font-bold text-white text-4xl lg:text-5xl tracking-tight mb-4">
            Everything You Need to<br /><span className="gradient-text">Fight the Heat</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">Six powerful modules working in concert to deliver actionable climate intelligence.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ icon: Icon, label, desc, gradient, border, path }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              onClick={() => navigate(path)}
              className={`relative glass-card rounded-2xl p-6 cursor-pointer group border border-transparent ${border} transition-all duration-300`}
            >
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.03), transparent)' }} />

              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                <Icon size={20} className="text-white" />
              </div>

              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-semibold text-white text-[15px] leading-tight">{label}</h3>
                <ChevronRight size={15} className="text-slate-600 group-hover:text-white group-hover:translate-x-1 transition-all duration-200 flex-shrink-0 mt-0.5" />
              </div>
              <p className="text-[13px] text-slate-500 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative z-10 px-6 lg:px-14 py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center relative"
        >
          {/* Card */}
          <div className="relative rounded-3xl p-12 overflow-hidden border border-emerald-500/15" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(59,130,246,0.05), rgba(6,12,28,0.95))', boxShadow: '0 0 80px rgba(16,185,129,0.1)' }}>
            <div className="absolute inset-0 bg-dots opacity-30" />
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(16,185,129,0.5), rgba(59,130,246,0.3), transparent)' }} />

            <motion.div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
              style={{ background: 'linear-gradient(135deg, #10b981, #0284c7)', boxShadow: '0 0 40px rgba(16,185,129,0.4)' }}
              animate={{ boxShadow: ['0 0 30px rgba(16,185,129,0.3)', '0 0 60px rgba(16,185,129,0.6)', '0 0 30px rgba(16,185,129,0.3)'] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <Shield size={28} className="text-white" />
            </motion.div>

            <h2 className="font-display font-bold text-white text-3xl lg:text-4xl tracking-tight mb-4">
              Ready to shield your city?
            </h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto text-[15px] leading-relaxed">
              Join climate scientists, urban planners, and policymakers using HeatShield AI to build resilient, cooler cities.
            </p>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/dashboard')}
              className="btn-primary inline-flex items-center gap-2 text-base px-10 py-4"
            >
              Get Started Free <ArrowRight size={16} />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer className="relative z-10 border-t border-white/[0.05] px-6 py-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#10b981,#0284c7)' }}>
              <Shield size={12} className="text-white" />
            </div>
            <span className="text-[13px] text-slate-500 font-medium">HeatShield AI</span>
          </div>
          <p className="text-[12px] text-slate-700">© 2024 HeatShield AI · Climate Intelligence Platform · Built with React + Vite</p>
          <div className="flex items-center gap-4">
            {['Privacy', 'Terms', 'Contact'].map(l => (
              <button key={l} className="text-[12px] text-slate-600 hover:text-slate-400 transition-colors">{l}</button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
