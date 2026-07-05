import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, MapPin, Clock, ChevronDown, ChevronUp, AlertOctagon, Search, Filter, Loader } from 'lucide-react';
import Badge from '../components/ui/Badge';
import weatherApi from '../services/weatherApi';
import type { AlertItem } from '../types';

const severityConfig: Record<string, { color: string; bg: string; border: string; badgeColor: 'red' | 'orange' | 'yellow' | 'green' }> = {
  critical: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', badgeColor: 'red' },
  high: { color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', badgeColor: 'orange' },
  medium: { color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/20', badgeColor: 'yellow' },
  low: { color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', badgeColor: 'green' },
};

function AlertCard({ alert, index }: { alert: AlertItem; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = severityConfig[alert.severity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      className={`glass rounded-2xl border ${cfg.border} overflow-hidden transition-all`}
    >
      <div
        className="flex items-center gap-4 p-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        {/* Severity icon */}
        <div className={`w-10 h-10 rounded-xl ${cfg.bg} flex items-center justify-center flex-shrink-0`}>
          <AlertOctagon size={18} className={cfg.color} />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-semibold text-white">{alert.city}</h4>
            <span className="text-dark-400 text-sm">{alert.country}</span>
            <Badge label={alert.severity.toUpperCase()} color={cfg.badgeColor} pulse={alert.severity === 'critical'} />
          </div>
          <div className="flex items-center gap-3 mt-1 text-xs text-dark-500">
            <div className="flex items-center gap-1">
              <Clock size={10} />
              {alert.timestamp}
            </div>
            <div className="flex items-center gap-1">
              <MapPin size={10} />
              {alert.coordinates[0].toFixed(1)}°N, {Math.abs(alert.coordinates[1]).toFixed(1)}°{alert.coordinates[1] > 0 ? 'E' : 'W'}
            </div>
          </div>
        </div>

        {/* Temperature */}
        <div className="text-right flex-shrink-0">
          <div className={`text-2xl font-display font-bold ${cfg.color}`}>{alert.temperature}°C</div>
          <div className="text-[10px] text-dark-500">Current</div>
        </div>

        {/* Expand */}
        <div className="text-dark-500">
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className={`px-4 pb-4 ${cfg.bg} border-t border-white/5`}>
              <div className="pt-3">
                <p className="text-sm text-dark-300 leading-relaxed">{alert.message}</p>
                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="glass rounded-xl p-3 text-center">
                    <div className={`text-lg font-bold ${cfg.color}`}>{alert.temperature}°C</div>
                    <div className="text-[10px] text-dark-400 mt-0.5">Temperature</div>
                  </div>
                  <div className="glass rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-blue-400">64%</div>
                    <div className="text-[10px] text-dark-400 mt-0.5">Humidity</div>
                  </div>
                  <div className="glass rounded-xl p-3 text-center">
                    <div className="text-lg font-bold text-cyan-400">12km/h</div>
                    <div className="text-[10px] text-dark-400 mt-0.5">Wind</div>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <button className="btn-primary text-xs py-2">View on Map</button>
                  <button className="btn-secondary text-xs py-2">Subscribe Alert</button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function HeatwaveAlerts() {
  const [filterSev, setFilterSev] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      setLoading(true);
      try {
        const alertsData = await weatherApi.getAlerts();
        setAlerts(alertsData);
      } catch (error) {
        console.error('Error fetching alerts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
    // Refresh every 2 minutes
    const interval = setInterval(fetchAlerts, 2 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const filtered = alerts.filter(a => {
    const matchSev = filterSev === 'all' || a.severity === filterSev;
    const matchSearch = a.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.country.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSev && matchSearch;
  });

  const counts = {
    critical: alerts.filter(a => a.severity === 'critical').length,
    high: alerts.filter(a => a.severity === 'high').length,
    medium: alerts.filter(a => a.severity === 'medium').length,
    low: alerts.filter(a => a.severity === 'low').length,
  };

  if (loading) {
    return (
      <div className="p-4 lg:p-6 space-y-5 flex items-center justify-center min-h-screen">
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2 }}>
          <Loader size={48} className="text-orange-400" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Summary stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {(['critical', 'high', 'medium', 'low'] as const).map((sev, i) => {
          const cfg = severityConfig[sev];
          return (
            <motion.div
              key={sev}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              onClick={() => setFilterSev(filterSev === sev ? 'all' : sev)}
              className={`glass rounded-2xl p-5 cursor-pointer border transition-all ${
                filterSev === sev ? cfg.border : 'border-white/5 hover:border-white/10'
              }`}
            >
              <div className={`text-3xl font-display font-bold ${cfg.color}`}>{counts[sev]}</div>
              <div className="text-xs text-dark-400 capitalize mt-1">{sev} alerts</div>
            </motion.div>
          );
        })}
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-3"
      >
        <div className="flex items-center gap-2 glass px-3 py-2 rounded-xl flex-1 min-w-48">
          <Search size={14} className="text-dark-500" />
          <input
            type="text"
            placeholder="Search city or country..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm text-dark-300 placeholder:text-dark-500 outline-none flex-1"
          />
        </div>
        <div className="flex items-center gap-2 glass px-3 py-2 rounded-xl">
          <Filter size={14} className="text-dark-500" />
          {['all', 'critical', 'high', 'medium', 'low'].map((f) => (
            <button
              key={f}
              onClick={() => setFilterSev(f)}
              className={`text-xs px-2.5 py-1 rounded-lg capitalize transition-all ${
                filterSev === f ? 'bg-emerald-500/20 text-emerald-400 font-semibold' : 'text-dark-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <Badge label={`${filtered.length} ALERTS`} color="orange" pulse />
        </div>
      </motion.div>

      {/* Alert list */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filtered.length > 0 ? (
            filtered.map((alert, i) => (
              <AlertCard key={alert.id} alert={alert} index={i} />
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass rounded-2xl border border-white/5 p-16 text-center"
            >
              <Bell size={36} className="text-dark-600 mx-auto mb-3" />
              <p className="text-dark-400 font-medium">No alerts matching your filter</p>
              <p className="text-dark-500 text-sm mt-1">Try adjusting the severity filter or search query.</p>
              <button onClick={() => { setFilterSev('all'); setSearchQuery(''); }} className="btn-secondary mt-4 text-sm">
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
