import { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, Bell, Search, Thermometer, Globe, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import weatherApi from '../../services/weatherApi';
import { useSearch } from '../../contexts/SearchContext';

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/dashboard':     { title: 'Dashboard',          subtitle: 'Real-time climate intelligence overview' },
  '/heatmap':       { title: 'Heat Map',            subtitle: 'Global temperature distribution & hotspots' },
  '/prediction':    { title: 'AI Prediction',       subtitle: 'Machine learning temperature forecasts' },
  '/simulator':     { title: 'Cooling Simulator',   subtitle: 'Model urban heat mitigation strategies' },
  '/alerts':        { title: 'Heatwave Alerts',     subtitle: 'Live emergency alerts & notifications' },
  '/sustainability':{ title: 'Sustainability Score', subtitle: 'Climate impact metrics & progress' },
  '/assistant':     { title: 'AI Assistant',        subtitle: 'Conversational climate intelligence' },
};

const notifAlerts = [
  { city: 'Delhi, India',    temp: '52°C', severity: 'critical', time: '2m ago' },
  { city: 'Baghdad, Iraq',   temp: '49°C', severity: 'critical', time: '15m ago' },
  { city: 'Phoenix, USA',    temp: '46°C', severity: 'high',     time: '32m ago' },
];

interface NavbarProps { onMenuClick: () => void; }

export default function Navbar({ onMenuClick }: NavbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const info = pageTitles[location.pathname] ?? { title: 'HeatShield AI', subtitle: '' };
  const [time, setTime] = useState(new Date());
  const [showNotif, setShowNotif] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchStatus, setSearchStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [searchMessage, setSearchMessage] = useState('');
  const notifRef = useRef<HTMLDivElement>(null);
  const { selectedLocation, setSelectedLocation, setLastSearchQuery } = useSearch();

  const performSearch = async (query: string) => {
    if (!query.trim()) {
      setSearchStatus('error');
      setSearchMessage('Please enter a location name.');
      return;
    }

    setSearchStatus('loading');
    setSearchMessage('Searching for location...');

    try {
      const result = await weatherApi.searchWeather(query.trim());

      if (!result || result.error) {
        setSearchStatus('error');
        setSearchMessage(result?.error || 'Location not found.');
        return;
      }

      setSelectedLocation(result);
      setLastSearchQuery(query.trim());
      setSearchStatus('success');
      setSearchMessage(`Displaying weather for ${result.city}, ${result.country}`);
      navigate('/dashboard');
    } catch (error) {
      console.error('Search error:', error);
      setSearchStatus('error');
      setSearchMessage('Unable to fetch location. Try again.');
    }
  };

  const handleSearchKeyDown = async (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      await performSearch(searchQuery);
    }
  };

  const handleSearchBlur = () => {
    if (searchStatus === 'success') {
      setTimeout(() => setSearchStatus('idle'), 2200);
    }
  };

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotif(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header
      className="sticky top-0 z-30 h-[60px] flex items-center px-4 lg:px-6 gap-3 border-b border-white/[0.06]"
      style={{ background: 'rgba(2,8,23,0.85)', backdropFilter: 'blur(28px)' }}
    >
      {/* Subtle top shimmer */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(16,185,129,0.2), rgba(59,130,246,0.15), transparent)' }} />

      {/* Mobile menu */}
      <button onClick={onMenuClick} className="lg:hidden p-2 rounded-xl hover:bg-white/8 text-slate-400 hover:text-white transition-all">
        <Menu size={19} />
      </button>

      {/* Page title */}
      <div className="flex-1 min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
          >
            <h1 className="font-display font-bold text-white text-[16px] leading-none tracking-tight truncate">{info.title}</h1>
            <p className="text-[11px] text-slate-500 mt-0.5 truncate hidden sm:block font-medium">{info.subtitle}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Search */}
      <div className="hidden md:flex flex-col gap-1 w-80">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/[0.07] bg-white/[0.03] hover:border-white/[0.12] transition-colors group">
          <Search size={13} className="text-slate-600 group-hover:text-slate-400 transition-colors" />
          <input
            type="text"
            placeholder="Search locations..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            onKeyDown={handleSearchKeyDown}
            onBlur={handleSearchBlur}
            className="bg-transparent text-[13px] text-slate-300 placeholder:text-slate-600 outline-none flex-1 w-full"
          />
        </div>
        {searchStatus !== 'idle' && (
          <div className={`text-[11px] ${searchStatus === 'error' ? 'text-red-400' : 'text-emerald-300'} font-medium px-3`}>
            {searchMessage}
          </div>
        )}
      </div>
      <div className="hidden md:flex items-center gap-2 rounded-xl w-80 px-3 py-2 border border-white/[0.07] bg-white/[0.03] text-slate-300 text-[12px]">
        <span className="font-semibold text-slate-200 truncate">{selectedLocation ? `${selectedLocation.city}, ${selectedLocation.country}` : 'No search selected'}</span>
        {selectedLocation && <span className="ml-auto text-slate-500">{selectedLocation.temperature}°C</span>}
      </div>

      {/* Live heat pill */}
      <motion.div
        className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-orange-500/20 cursor-default"
        style={{ background: 'rgba(249,115,22,0.08)' }}
        animate={{ borderColor: ['rgba(249,115,22,0.2)', 'rgba(249,115,22,0.4)', 'rgba(249,115,22,0.2)'] }}
        transition={{ repeat: Infinity, duration: 3 }}
      >
        <Thermometer size={13} className="text-orange-400" />
        <span className="text-[13px] font-bold text-orange-400">47°C</span>
        <span className="text-[10px] text-slate-500 hidden lg:block">Global</span>
      </motion.div>

      {/* Globe */}
      <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass cursor-pointer hover:bg-white/8 transition-colors">
        <Globe size={13} className="text-blue-400" />
        <span className="text-[12px] text-slate-300 font-medium">Global</span>
      </div>

      {/* Clock */}
      <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass">
        <span className="text-[11px] text-slate-400 font-mono tabular-nums">
          {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
        </span>
      </div>

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowNotif(!showNotif)}
          className="relative p-2 rounded-xl hover:bg-white/8 text-slate-400 hover:text-white transition-all"
        >
          <Bell size={17} />
          <motion.span
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
        </motion.button>

        <AnimatePresence>
          {showNotif && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.93 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.93 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="absolute right-0 top-12 w-76 rounded-2xl border border-white/10 shadow-2xl overflow-hidden z-50"
              style={{ background: 'rgba(6,12,30,0.97)', backdropFilter: 'blur(32px)', width: 300 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07]">
                <div className="flex items-center gap-2">
                  <Bell size={13} className="text-slate-400" />
                  <span className="font-semibold text-white text-[13px]">Alerts</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full text-red-400 bg-red-500/12 border border-red-500/20">3 critical</span>
                  <button onClick={() => setShowNotif(false)} className="p-1 hover:bg-white/10 rounded-lg text-slate-500 hover:text-white transition-all">
                    <X size={12} />
                  </button>
                </div>
              </div>

              {/* Items */}
              <div className="py-1.5">
                {notifAlerts.map((alert, i) => (
                  <motion.div
                    key={alert.city}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.03] cursor-pointer transition-colors"
                  >
                    <motion.div
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${alert.severity === 'critical' ? 'bg-red-500' : 'bg-orange-400'}`}
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ repeat: Infinity, duration: 1.6 }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-[13px] text-white font-medium truncate">{alert.city}</div>
                      <div className="text-[10px] text-slate-500">{alert.time}</div>
                    </div>
                    <span className={`text-[13px] font-bold flex-shrink-0 ${alert.severity === 'critical' ? 'text-red-400' : 'text-orange-400'}`}>{alert.temp}</span>
                  </motion.div>
                ))}
              </div>

              <div className="px-4 py-3 border-t border-white/[0.06]">
                <button className="text-[11px] text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">View all alerts →</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Avatar */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-[11px] font-bold cursor-pointer select-none"
        style={{ background: 'linear-gradient(135deg, #10b981, #0284c7)', boxShadow: '0 0 14px rgba(16,185,129,0.35)' }}
      >
        AI
      </motion.div>
    </header>
  );
}
