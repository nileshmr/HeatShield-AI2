import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Map, Brain, Thermometer, Bell,
  Leaf, MessageSquare, Shield, X, Flame, Activity, Wifi,
} from 'lucide-react';

const navItems = [
  { path: '/dashboard',     label: 'Dashboard',         icon: LayoutDashboard },
  { path: '/heatmap',       label: 'Heat Map',           icon: Map },
  { path: '/prediction',    label: 'AI Prediction',      icon: Brain },
  { path: '/simulator',     label: 'Cooling Simulator',  icon: Thermometer },
  { path: '/alerts',        label: 'Heatwave Alerts',    icon: Bell, badge: 3 },
  { path: '/sustainability', label: 'Sustainability',    icon: Leaf },
  { path: '/assistant',     label: 'AI Assistant',       icon: MessageSquare },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

function SidebarContent({ onClose }: { onClose: () => void }) {
  const location = useLocation();

  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/[0.06]">
        <div className="relative">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #10b981 0%, #0284c7 100%)', boxShadow: '0 0 20px rgba(16,185,129,0.4)' }}
          >
            <Shield size={17} className="text-white" />
          </div>
          <motion.div
            className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#020817]"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </div>
        <div>
          <div className="font-display font-bold text-white text-[15px] leading-tight tracking-tight">HeatShield</div>
          <div className="text-[9px] text-emerald-400 font-semibold tracking-[0.15em] uppercase mt-px">AI Platform</div>
        </div>
      </div>

      {/* Live status card */}
      <div className="mx-3 mt-4 rounded-xl overflow-hidden border border-emerald-500/15" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.08), rgba(59,130,246,0.04))' }}>
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Wifi size={12} className="text-emerald-400" />
              <span className="text-[11px] text-emerald-400 font-semibold">System Online</span>
            </div>
            <motion.div
              className="flex items-center gap-1"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <div className="w-1 h-1 bg-emerald-400 rounded-full" />
              <span className="text-[9px] text-emerald-500 font-bold tracking-wider">LIVE</span>
            </motion.div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Flame size={11} className="text-orange-400" />
              <span className="text-[10px] text-slate-400">Global Index</span>
            </div>
            <div className="flex items-center gap-1">
              <motion.div
                className="w-1.5 h-1.5 bg-red-500 rounded-full"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
              />
              <span className="text-[10px] text-red-400 font-bold">HIGH ALERT</span>
            </div>
          </div>
        </div>
        {/* Mini temp bar */}
        <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, #10b981, #f97316, #ef4444)' }} />
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 mt-5 space-y-0.5 overflow-y-auto">
        <p className="text-[9px] text-slate-600 font-bold uppercase tracking-[0.15em] px-3 mb-3">Navigation</p>
        {navItems.map(({ path, label, icon: Icon, badge }) => {
          const isActive = location.pathname === path;
          return (
            <NavLink key={path} to={path} onClick={onClose} className="block">
              <motion.div
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
                style={isActive ? {
                  background: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(59,130,246,0.08))',
                  border: '1px solid rgba(16,185,129,0.2)',
                  boxShadow: '0 0 20px rgba(16,185,129,0.08)',
                } : {
                  border: '1px solid transparent',
                }}
              >
                {/* Active left bar */}
                {isActive && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full"
                    style={{ background: 'linear-gradient(180deg, #10b981, #3b82f6)' }}
                  />
                )}

                <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200 ${
                  isActive ? 'text-emerald-400' : 'text-slate-500 group-hover:text-slate-300'
                }`} style={isActive ? { background: 'rgba(16,185,129,0.15)' } : {}}>
                  <Icon size={15} />
                </div>

                <span className={`text-[13px] font-medium flex-1 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                  {label}
                </span>

                {badge && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full text-white"
                    style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)' }}>
                    {badge}
                  </span>
                )}
              </motion.div>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-white/[0.05]">
        <div className="flex items-center gap-2 mb-2">
          <Activity size={11} className="text-slate-600" />
          <span className="text-[10px] text-slate-600">All systems operational</span>
        </div>
        <div className="text-[9px] text-slate-700 font-medium">v2.4.1 · Climate Intelligence Platform</div>
      </div>
    </div>
  );
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Desktop */}
      <aside
        className="hidden lg:flex flex-col w-[220px] shrink-0 h-screen sticky top-0 border-r border-white/[0.06]"
        style={{ background: 'linear-gradient(180deg, rgba(2,8,23,0.98) 0%, rgba(4,12,28,0.98) 100%)', backdropFilter: 'blur(24px)' }}
      >
        <SidebarContent onClose={onClose} />
      </aside>

      {/* Mobile */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md lg:hidden"
            />
            <motion.aside
              initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-[240px] border-r border-white/[0.07] lg:hidden"
              style={{ background: 'rgba(4,10,26,0.98)', backdropFilter: 'blur(32px)' }}
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/10 text-slate-500 hover:text-white transition-all z-10"
              >
                <X size={16} />
              </button>
              <SidebarContent onClose={onClose} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
